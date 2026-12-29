import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

const zoomSteps = [0.75, 1, 1.25, 1.5, 2, 2.5, 3]
const fit = zoomSteps.indexOf(1)

export function initReader(root: HTMLElement) {
  const src = root.dataset.src!
  const key = 'reading:' + src
  const view = root.querySelector<HTMLElement>('.viewport')!
  const sheet = root.querySelector<HTMLElement>('.sheet')!
  const status = root.querySelector<HTMLElement>('[role=status]')!
  const input = root.querySelector('input')!
  const outline = root.querySelector('select')!
  const expand = root.querySelector<HTMLButtonElement>('[data-expand]')!
  const controls = root.querySelectorAll<HTMLButtonElement>('[data-step],[data-zoom]')
  const controller = new AbortController()
  const { signal } = controller
  let doc: PDFDocumentProxy
  let task: RenderTask | undefined
  let page = 1
  let zoom = fit
  let revision = 0

  function updateControls() {
    input.disabled = false
    input.value = String(page)
    for (const button of controls) {
      const { step, zoom: delta } = button.dataset
      if (step) button.disabled = Number(step) < 0 ? page === 1 : page === doc.numPages
      if (delta) {
        button.disabled = zoom + Number(delta) < 0 || zoom + Number(delta) >= zoomSteps.length
        if (delta === '0') button.textContent = zoom === fit ? '适宽' : zoomSteps[zoom] * 100 + '%'
      }
    }
  }

  function failed() {
    status.hidden = false
    status.textContent = '暂时无法预览，请用上方的「打开原件」或「下载」。'
    sheet.replaceChildren()
  }

  async function draw(reset = false) {
    const seq = ++revision
    task?.cancel()
    updateControls()
    try {
      const pdfPage = await doc.getPage(page)
      if (seq !== revision || signal.aborted) return
      const width = view.clientWidth - 2 * parseFloat(getComputedStyle(view).paddingLeft)
      const scale =
        (Math.min(width, 960) / pdfPage.getViewport({ scale: 1 }).width) * zoomSteps[zoom]
      const viewport = pdfPage.getViewport({ scale })
      const canvas = document.createElement('canvas')
      // Cap bitmap memory on phones and on unusually tall scans.
      const density = Math.min(
        Math.max(1.5, devicePixelRatio),
        2,
        Math.sqrt(12_000_000 / (viewport.width * viewport.height))
      )
      canvas.width = Math.ceil(viewport.width * density)
      canvas.height = Math.ceil(viewport.height * density)
      canvas.style.width = viewport.width + 'px'
      canvas.style.height = viewport.height + 'px'
      canvas.setAttribute('aria-label', '第 ' + page + ' 页')
      task = pdfPage.render({ canvas, viewport, transform: [density, 0, 0, density, 0, 0] })
      await task.promise
      if (seq !== revision || signal.aborted) return
      status.hidden = true
      const layer = document.createElement('div')
      layer.className = 'pdf-text'
      layer.style.setProperty('--total-scale-factor', String(viewport.scale * viewport.userUnit))
      sheet.replaceChildren(canvas, layer)
      if (reset) view.scrollTo(0, 0)
      try {
        localStorage.setItem(key, String(page))
      } catch {
        /* Private browsing */
      }
      const { TextLayer } = await import('pdfjs-dist')
      const text = new TextLayer({
        container: layer,
        viewport,
        textContentSource: pdfPage.streamTextContent()
      })
      await text.render().catch(() => layer.remove())
    } catch {
      if (seq === revision && !signal.aborted) failed()
    }
  }

  function go(n: number) {
    if (!doc) return
    page = Number.isInteger(n) ? Math.min(doc.numPages, Math.max(1, n)) : page
    void draw(true)
  }
  async function loadOutline() {
    const bookmarks = await doc.getOutline()
    for (const { title, dest } of bookmarks ?? []) {
      const target = typeof dest === 'string' ? await doc.getDestination(dest) : dest
      const ref = target?.[0]
      if (ref == null) continue
      const index = typeof ref === 'number' ? ref : await doc.getPageIndex(ref)
      outline.add(new Option(`${index + 1} · ${title}`, String(index + 1)))
    }
    outline.hidden = outline.options.length === 1
  }
  outline.addEventListener(
    'change',
    () => {
      if (outline.value) go(Number(outline.value))
      outline.selectedIndex = 0
    },
    { signal }
  )
  for (const button of controls) {
    button.addEventListener(
      'click',
      () => {
        const { step, zoom: delta } = button.dataset
        if (step) go(page + Number(step))
        else {
          zoom = delta === '0' ? fit : zoom + Number(delta)
          void draw()
        }
      },
      { signal }
    )
  }
  input.addEventListener('change', () => go(input.valueAsNumber), { signal })
  input.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Enter') input.blur()
    },
    { signal }
  )
  view.addEventListener(
    'keydown',
    (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return
      e.preventDefault()
      go(page + (e.key === 'ArrowLeft' ? -1 : 1))
    },
    { signal }
  )
  if (document.fullscreenEnabled) {
    expand.hidden = false
    expand.addEventListener(
      'click',
      () => {
        const change = document.fullscreenElement
          ? document.exitFullscreen()
          : root.requestFullscreen()
        change.catch(() => {
          expand.hidden = true
        })
      },
      { signal }
    )
    document.addEventListener(
      'fullscreenchange',
      () => {
        expand.textContent = document.fullscreenElement === root ? '退出全屏' : '全屏'
      },
      { signal }
    )
  }
  let timer = 0
  const observer = new ResizeObserver(() => {
    clearTimeout(timer)
    if (doc) timer = window.setTimeout(() => void draw(), 140)
  })
  observer.observe(view)
  async function open() {
    const { GlobalWorkerOptions, getDocument } = await import('pdfjs-dist')
    if (signal.aborted) return
    GlobalWorkerOptions.workerSrc = workerUrl
    const load = getDocument({ url: src, wasmUrl: new URL('/pdf-engine/', location.origin).href })
    signal.addEventListener(
      'abort',
      () => {
        void load.destroy()
      },
      { once: true }
    )
    doc = await load.promise
    let saved = 1
    try {
      saved = Number(localStorage.getItem(key)) || 1
    } catch {
      /* Private browsing */
    }
    if (!signal.aborted) {
      go(saved)
      void loadOutline().catch(() => {
        outline.hidden = true
      })
    }
  }
  open().catch(failed)
  return () => {
    controller.abort()
    observer.disconnect()
    clearTimeout(timer)
    task?.cancel()
  }
}

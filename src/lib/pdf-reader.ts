import type { PDFDocumentProxy, PDFPageProxy, TextLayer } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

import { jumpTop, readingWindow, type PageBox } from './pdf-layout'

const zoomSteps = [0.75, 1, 1.25, 1.5, 2, 2.5, 3]
const fit = zoomSteps.indexOf(1)

function renderPage(pdf: PDFPageProxy, sheet: HTMLElement, width: number, Layer: typeof TextLayer) {
  const viewport = pdf.getViewport({ scale: width / pdf.getViewport({ scale: 1 }).width })
  const canvas = document.createElement('canvas')
  // Several sheets can be live at once. Limit each bitmap, especially on HiDPI screens.
  const density = Math.min(
    Math.max(1.5, devicePixelRatio),
    2,
    Math.sqrt(8_000_000 / (viewport.width * viewport.height))
  )
  canvas.width = Math.ceil(viewport.width * density)
  canvas.height = Math.ceil(viewport.height * density)
  canvas.setAttribute('aria-label', '第 ' + pdf.pageNumber + ' 页')
  const task = pdf.render({ canvas, viewport, transform: [density, 0, 0, density, 0, 0] })
  let text: TextLayer | undefined
  let cancelled = false
  sheet.dataset.placeholder = '正在加载第 ' + pdf.pageNumber + ' 页…'
  task.promise
    .then(() => {
      if (cancelled) return
      const layer = document.createElement('div')
      layer.className = 'pdf-text'
      layer.style.setProperty('--total-scale-factor', String(viewport.scale * viewport.userUnit))
      sheet.replaceChildren(canvas, layer)
      text = new Layer({ container: layer, viewport, textContentSource: pdf.streamTextContent() })
      return text.render().catch(() => layer.remove())
    })
    .catch(() => {
      if (!cancelled)
        sheet.dataset.placeholder = '第 ' + pdf.pageNumber + ' 页加载失败，请打开原件查看。'
    })
  return () => {
    cancelled = true
    task.cancel()
    text?.cancel()
    sheet.replaceChildren()
    canvas.width = canvas.height = 0
    pdf.cleanup()
  }
}

export function initReader(root: HTMLElement) {
  const src = root.dataset.src!
  const key = 'reading:' + src
  const view = root.querySelector<HTMLElement>('.viewport')!
  const pages = root.querySelector<HTMLElement>('.pages')!
  const pan = root.querySelector<HTMLElement>('.pan')!
  const panTrack = pan.querySelector('div')!
  const tools = root.querySelector<HTMLElement>('.tools')!
  const header = document.querySelector<HTMLElement>('.site-header')
  const status = root.querySelector<HTMLElement>('[role=status]')!
  const input = root.querySelector('input')!
  const outline = root.querySelector('select')!
  const expand = root.querySelector<HTMLButtonElement>('[data-expand]')!
  const controls = root.querySelectorAll<HTMLButtonElement>('[data-step],[data-zoom]')
  const controller = new AbortController()
  const { signal } = controller
  let doc: PDFDocumentProxy
  let Layer: typeof TextLayer
  let sheets: { pdf: PDFPageProxy; element: HTMLElement }[] = []
  let boxes: PageBox[] = []
  const active = new Map<number, () => void>()
  let page = 1
  let zoom = fit
  let width = 0
  let frame = 0
  let headerHeight = 0
  let fullscreen = false
  let anchor: number | undefined

  function updateControls() {
    input.disabled = false
    if (document.activeElement !== input) input.value = String(page)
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
  }

  // All offsets are relative to the first sheet. In normal mode the browser
  // scrolls the whole article. Only the fullscreen reader owns a vertical scroll.
  function visibleArea() {
    const top = (fullscreen ? 0 : headerHeight) + tools.offsetHeight
    return {
      top: top - pages.getBoundingClientRect().top,
      height: fullscreen ? view.clientHeight : window.innerHeight - top
    }
  }

  function sync() {
    if (!boxes.length || fullscreen !== (document.fullscreenElement === root)) return
    const { top, height } = visibleArea()
    const { current, start, end } = readingWindow(boxes, top, height)
    const box = boxes[current]
    anchor = top < 0 ? undefined : (top + height / 2 - box.top) / box.height
    if (page !== current + 1) {
      page = current + 1
      updateControls()
      try {
        localStorage.setItem(key, String(page))
      } catch {
        /* Private browsing */
      }
    }
    for (const [index, release] of active) {
      if (index < start || index > end) {
        release()
        active.delete(index)
      }
    }
    function mount(index: number) {
      if (active.has(index)) return
      const { pdf, element } = sheets[index]
      active.set(index, renderPage(pdf, element, width, Layer))
    }
    mount(current)
    for (let i = start; i <= end; i++) mount(i)
  }

  function onScroll() {
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      sync()
    })
  }
  window.addEventListener('scroll', onScroll, { passive: true, signal })
  view.addEventListener(
    'scroll',
    () => {
      if (fullscreen) onScroll()
      else if (!pan.hidden) pan.scrollLeft = view.scrollLeft
    },
    { passive: true, signal }
  )
  pan.addEventListener(
    'scroll',
    () => {
      if (!pan.hidden) view.scrollLeft = pan.scrollLeft
    },
    { passive: true, signal }
  )

  function scrollBy(delta: number) {
    const scroller = fullscreen ? view : window
    scroller.scrollBy({ top: delta, behavior: 'instant' })
    sync()
  }

  function go(n: number) {
    if (!boxes.length) return
    const target = Number.isInteger(n) ? Math.min(boxes.length, Math.max(1, n)) : page
    const { top, height } = visibleArea()
    const padding = parseFloat(getComputedStyle(view).paddingTop)
    const y = jumpTop(boxes[target - 1], height, padding)
    scrollBy(y - top)
    input.value = String(page)
  }

  function layout(resume?: number) {
    headerHeight = header?.offsetHeight ?? 0
    root.style.setProperty('--header-height', headerHeight + 'px')
    if (!sheets.length) return
    const entering = !fullscreen && document.fullscreenElement === root
    fullscreen = document.fullscreenElement === root
    const available = view.clientWidth - 2 * parseFloat(getComputedStyle(view).paddingLeft)
    if (available <= 0) return
    const nextWidth = Math.min(Math.floor(available), 960) * zoomSteps[zoom]
    if (width !== nextWidth) {
      for (const release of active.values()) release()
      active.clear()
      width = nextWidth
      pages.style.width = width + 'px'
      boxes = sheets.map(({ element }) => ({
        top: element.offsetTop,
        height: element.offsetHeight
      }))
      view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2
    }
    pan.hidden = fullscreen || view.scrollWidth <= view.clientWidth
    if (!pan.hidden) {
      panTrack.style.width = view.scrollWidth + 'px'
      pan.scrollLeft = view.scrollLeft
    }
    updateControls()
    if (resume && resume > 1) return go(resume)
    if (anchor !== undefined) {
      const { top, height } = visibleArea()
      const box = boxes[page - 1]
      return scrollBy(box.top + anchor * box.height - height / 2 - top)
    }
    if (entering) view.scrollTop = 0
    sync()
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
          layout()
        }
      },
      { signal }
    )
  }
  input.addEventListener('change', () => go(input.valueAsNumber), { signal })
  input.addEventListener(
    'blur',
    () => {
      input.value = String(page)
    },
    { signal }
  )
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
        layout()
      },
      { signal }
    )
  }
  const observer = new ResizeObserver(() => layout())
  observer.observe(view)
  observer.observe(tools)
  if (header) observer.observe(header)
  async function open() {
    const { GlobalWorkerOptions, getDocument, TextLayer } = await import('pdfjs-dist')
    if (signal.aborted) return
    Layer = TextLayer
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
    // Reserve true page sizes (including rotated scans) before enabling jumps.
    // Only page metadata is needed here, no bitmaps or text layers.
    sheets = await Promise.all(
      Array.from({ length: doc.numPages }, async (_, i) => {
        const pdf = await doc.getPage(i + 1)
        const { width, height } = pdf.getViewport({ scale: 1 })
        const element = document.createElement('div')
        element.className = 'sheet'
        element.style.aspectRatio = width + ' / ' + height
        return { pdf, element }
      })
    )
    if (signal.aborted) return
    status.hidden = true
    pages.replaceChildren(...sheets.map(({ element }) => element))
    let saved = 1
    try {
      saved = Number(localStorage.getItem(key)) || 1
    } catch {
      /* Private browsing */
    }
    layout(saved)
    void loadOutline().catch(() => {
      outline.hidden = true
    })
  }
  open().catch(() => {
    if (!signal.aborted) failed()
  })
  return () => {
    observer.disconnect()
    cancelAnimationFrame(frame)
    for (const release of active.values()) release()
    controller.abort()
  }
}

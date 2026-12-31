export interface PageBox {
  top: number
  height: number
}

// The toolbar follows the middle of the reading area, even between two sheets.
// Keep one extra sheet on either side ready for the next wheel/touch movement.
export function readingWindow(pages: PageBox[], top: number, height: number) {
  const middle = top + height / 2
  const end = pages.length - 1
  let first = 0
  while (first < end && pages[first].top + pages[first].height <= top) first++
  let last = first
  while (last < end && pages[last + 1].top < top + height) last++

  let current = first
  while (current < last) {
    const bottom = pages[current].top + pages[current].height
    if (middle < (bottom + pages[current + 1].top) / 2) break
    current++
  }
  return { current, start: Math.max(0, first - 1), end: Math.min(end, last + 1) }
}

// On narrow screens a whole sheet may fit. Center it so "next" still advances
// one page. For tall sheets show the top margin and the first line instead.
export function jumpTop(page: PageBox, height: number, padding: number) {
  return page.top - Math.max(padding, (height - page.height) / 2)
}

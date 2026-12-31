import { describe, expect, test } from 'bun:test'

import { jumpTop, readingWindow } from './pdf-layout'

const pages = [
  { top: 0, height: 1000 },
  { top: 1016, height: 600 },
  { top: 1632, height: 1200 },
  { top: 2848, height: 900 },
  { top: 3764, height: 1100 }
]

describe('continuous PDF reading', () => {
  test('prefetches neighbors and switches at the middle of the page gap', () => {
    expect(readingWindow(pages, -200, 800)).toEqual({ current: 0, start: 0, end: 1 })
    expect(readingWindow(pages, 607, 800)).toEqual({ current: 0, start: 0, end: 2 })
    expect(readingWindow(pages, 609, 800)).toEqual({ current: 1, start: 0, end: 2 })
    expect(readingWindow(pages, 4100, 800)).toEqual({ current: 4, start: 3, end: 4 })
  })

  test('jumping to a mixed-height sheet makes it current at any zoom level', () => {
    for (const height of [400, 800, 1400]) {
      pages.forEach((page, index) => {
        const top = jumpTop(page, height, 16)
        expect(readingWindow(pages, top, height).current).toBe(index)
      })
    }
  })

  test('limits rendered sheets near the end of a long textbook', () => {
    const book = Array.from({ length: 126 }, (_, index) => ({ top: index * 1016, height: 1000 }))
    expect(readingWindow(book, 120 * 1016, 700)).toEqual({ current: 120, start: 119, end: 121 })
    expect(readingWindow([book[0]], 0, 1300)).toEqual({ current: 0, start: 0, end: 0 })
  })
})

import { describe, expect, test } from 'bun:test'

import { courses, pdfHref, readerHref, resources } from './study-resources'

describe('课程资料', () => {
  test('每个课程入口都有资料，文件和阅读页地址唯一', () => {
    const routes = resources.map(readerHref)
    const files = resources.map(pdfHref)
    expect(new Set(routes).size).toBe(resources.length)
    expect(new Set(files).size).toBe(resources.length)
    expect(new Set(resources.map((r) => r.course))).toEqual(new Set(Object.keys(courses)))
    for (const route of routes) expect(route).toMatch(/^\/notes\/resources\/[a-z-]+\/[a-z0-9-]+$/)
  })

  test('每份 PDF 都能从 public 目录读取', async () => {
    for (const entry of resources) {
      const file = Bun.file('public' + pdfHref(entry))
      expect(await file.slice(0, 5).text()).toBe('%PDF-')
      expect(Number.isInteger(entry.pages) && entry.pages > 0).toBe(true)
    }
  })

  test('独立答案能回到本课程的对应题面', () => {
    for (const entry of resources.filter((item) => item.pair)) {
      const pair = resources.find((r) => r.course === entry.course && r.id === entry.pair)
      expect(pair?.pair).toBe(entry.id)
      expect(pair?.id).not.toBe(entry.id)
    }
  })
})

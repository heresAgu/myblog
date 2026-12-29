import { describe, expect, test } from 'bun:test'

import { getNoteChapters, getNoteTopic } from './note-topics'

const csapp = getNoteTopic('csapp')!
const note = (id: string, tags: string[], order?: number) => ({ id, data: { tags, order } })

describe('笔记的科目目录', () => {
  test('仅显示当前科目有内容的章节，章内按阅读顺序排列', () => {
    const entries = [
      note('csapp/assembly', ['机器级程序'], 3),
      note('discrete/links', ['链接'], 1),
      note('csapp/integer', ['信息的表示'], 2),
      note('csapp/storage', ['信息的表示'], 1)
    ]
    const chapters = getNoteChapters(csapp, entries)
    expect(chapters.map(({ number }) => number)).toEqual(['02', '03'])
    expect(chapters[0].entries.map(({ id }) => id)).toEqual(['csapp/storage', 'csapp/integer'])
    expect(entries[0].id).toBe('csapp/assembly')
  })

  test('多标签笔记只出现一次，未匹配章节的笔记排在最后', () => {
    const mixed = note('csapp/mixed', ['复习补充', '链接'])
    const extra = note('csapp/extra', ['csapp'])
    const chapters = getNoteChapters(csapp, [extra, mixed])
    expect(chapters.map(({ id }) => id)).toEqual(['chapter-07', 'other'])
    expect(chapters.flatMap((chapter) => chapter.entries)).toEqual([mixed, extra])
  })
})

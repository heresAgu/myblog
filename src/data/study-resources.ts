export const courses = {
  csapp: 'CSAPP',
  discrete: '离散数学',
  'data-structures': '数据结构',
  marxism: '马原'
}

export type Course = keyof typeof courses

export interface Resource {
  course: Course
  section: string
  id: string
  title: string
  pages: number
  pair?: string
}

function section(
  course: Course,
  section: string,
  rows: [string, string, number, string?][]
): Resource[] {
  return rows.map(([id, title, pages, pair]) => ({ course, section, id, title, pages, pair }))
}

export const resources = [
  ...section('csapp', '期中卷 · 含答案', [
    ['midterm-2024', '2024–2025 期中卷 · 前三章选题', 6],
    ['midterm-2019', '2019–2020 期中卷 · 前三章选题', 6]
  ]),
  ...section('csapp', '期末卷 · 含答案', [
    ['final-2025-1', '2025–2026 第一学期 · 计算机系统基础补全卷', 10],
    ['final-2025-2', '2025–2026 第二学期 · 计算机系统导论补全卷', 9],
    ['final-selected', '2025–2026 期末卷 · 前三章选题合编', 6]
  ]),
  ...section('discrete', '自学教材', [
    ['textbook', '离散数学（下）自学教材 · 关系、序结构与代数系统', 126],
    ['textbook-2', '自学教材续编 · 高级计数、图论、树与纠错编码', 125]
  ]),
  ...section('discrete', '期中卷 · 关系、群与编码', [
    ['midterm-1', '期中模拟卷（一）', 2, 'midterm-1-answers'],
    ['midterm-1-answers', '模拟卷（一）中文答案与解析', 4, 'midterm-1'],
    ['midterm-2', '期中模拟卷（二）', 2, 'midterm-2-answers'],
    ['midterm-2-answers', '模拟卷（二）中文答案与解析', 3, 'midterm-2'],
    ['midterm-collection', '历年试题汇编 · 关系、群与编码', 16]
  ]),
  ...section('discrete', '期末卷 · 含解析', [
    ['final-1', '期末模拟卷（一）· 2019–2020 Paper B 重构', 7],
    ['final-2', '期末模拟卷（二）· 全学期综合', 7],
    ['final-3', '期末模拟卷（三）· 全学期综合', 8],
    ['final-4', '期末模拟卷（四）· 全学期综合', 7],
    ['final-5', '期末模拟卷（五）· 全学期综合', 7],
    ['final-6', '期末模拟卷（六）· 全学期综合', 7],
    ['final-remix', '2023–2025 计院、软工真题重组卷', 6]
  ]),
  ...section('data-structures', '期中卷 · 含答案', [
    ['midterm-2025', '2025–2026 第一学期 · 期中题面补全卷', 4],
    ['midterm-a', '期中模拟卷 A · 绪论至树与森林', 4],
    ['midterm-b', '期中模拟卷 B · 绪论至树与森林', 4],
    ['midterm-c', '期中模拟卷 C · 绪论至树与森林', 4],
    ['midterm-d', '期中模拟卷 D · 绪论至树与森林', 4],
    ['midterm-e', '期中模拟卷 E · 绪论至树与森林', 5]
  ]),
  ...section('data-structures', '期末整理卷 · 含答案', [
    ['final-01', '2015–2016 第二学期 · 数据结构与应用 B 卷', 5],
    ['final-02', '2019–2020 第一学期 · 数据结构', 6],
    ['final-03', '2020–2021 第一学期 · 数据结构', 7],
    ['final-04', '2021 数据结构与算法 A 卷', 7],
    ['final-05', '2021–2022 数据结构 A 卷', 6],
    ['final-06', '2022–2023 第一学期 · 数据结构 A 卷（中译）', 6],
    ['final-07', '2022–2023 第二学期 · 数据结构', 6],
    ['final-08', '2022–2023 国际院 A 卷（中译）', 7],
    ['final-09', '2022–2023 国际院 B 卷（中译）', 7],
    ['final-10', '2024–2025 第一学期 · 数据结构 A 卷', 7],
    ['final-11', '2025–2026 第二学期 · 数据结构与算法 A 卷（范围修订）', 6],
    ['final-12', '2025–2026 第一学期 · 计院题面补全卷', 5],
    ['final-13', '电子院 · 两份残卷合并改编', 7],
    ['final-14', '2026–2027 第一学期 · 计院期末全真模拟卷（按复习课口径）', 7]
  ]),
  ...section('marxism', '复习手册', [['revision-guide', '北邮马原期末精准范围冲刺背诵手册', 23]]),
  ...section('marxism', '历年期中卷', [
    ['midterm-2025', '2025–2026 第一学期', 3],
    ['midterm-2024', '2024–2025 第一学期', 3]
  ]),
  ...section('marxism', '历年期末卷', [
    ['final-2025', '2025–2026 第一学期 B 卷', 7],
    ['final-2024', '2024–2025 第一学期', 7],
    ['final-2019-a', '2019–2020 第一学期 A 卷', 9],
    ['final-2019-b', '2019–2020 第一学期 B 卷', 8],
    ['final-2013', '2013–2014 第二学期 A 卷', 6]
  ])
]

export function readerHref({ course, id }: Resource) {
  return '/notes/resources/' + course + '/' + id
}

export function pdfHref({ course, id }: Resource) {
  return '/pdf/' + course + '/' + id + '.pdf'
}

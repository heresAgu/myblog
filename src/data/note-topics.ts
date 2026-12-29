export interface NoteTopic {
  id: string
  title: string
  description: string
  descriptionEn: string
  href: string
  pageTitle: string
  chapters: {
    id: string
    number: string
    label: string
    title: string
    description: string
    tag: string
  }[]
}

// Register a topic here when its notes and reading route are ready.
const topics: NoteTopic[] = [
  {
    id: 'csapp',
    title: 'CSAPP',
    description: '深入理解计算机系统',
    descriptionEn: 'Computer systems and machine-level programming',
    href: '/notes/csapp',
    pageTitle: 'CSAPP 学习笔记',
    chapters: [
      {
        id: 'chapter-01',
        number: '01',
        label: '第 1 章',
        title: '计算机系统概述',
        description: '从计算模型和计算机组成，读到程序执行与系统性能。',
        tag: '系统概述'
      },
      {
        id: 'chapter-02',
        number: '02',
        label: '第 2 章',
        title: '信息的表示和处理',
        description: '位与字节、整数和浮点数，以及数据表示中的常见误区。',
        tag: '信息的表示'
      },
      {
        id: 'chapter-03',
        number: '03',
        label: '第 3 章',
        title: '程序的机器级表示',
        description: '从 C 到汇编，理解指令、控制流、调用约定、数据布局与内存安全。',
        tag: '机器级程序'
      },
      {
        id: 'chapter-07',
        number: '07',
        label: '第 7 章',
        title: '链接',
        description: '从静态链接读到程序加载与动态链接，最后按题型复习。',
        tag: '链接'
      },
      {
        id: 'chapter-08',
        number: '08',
        label: '第 8 章',
        title: '异常控制流',
        description: '先看异常和进程的基础概念，再通过问答、进程图和例题复习。',
        tag: '异常控制流'
      },
      {
        id: 'chapter-10',
        number: '10',
        label: '第 10 章',
        title: '系统级 I/O',
        description: '从文件描述符、共享与缓冲读到中断、DMA 和外设控制。',
        tag: '系统级读写'
      },
      {
        id: 'review',
        number: 'R',
        label: '补充',
        title: '复习与易错点',
        description: '计算基础、C 语言细节与期中试卷解析。',
        tag: '复习补充'
      }
    ]
  },
  {
    id: 'discrete',
    title: '离散数学',
    description: '关系、代数结构、计数、图与树',
    descriptionEn: 'Relations, algebra, counting, graphs, and trees',
    href: '/notes/discrete',
    pageTitle: '离散数学学习笔记',
    chapters: [
      {
        id: 'relations',
        number: '01',
        label: '基础',
        title: '关系与序结构',
        description: '关系的性质与表示、闭包、等价与偏序，以及格和子格。',
        tag: '关系与序结构'
      },
      {
        id: 'algebra',
        number: '02',
        label: '代数',
        title: '代数结构',
        description: '从二元运算读到半群、同态、商结构和群论。',
        tag: '代数结构'
      },
      {
        id: 'counting',
        number: '03',
        label: '方法',
        title: '计数与编码',
        description: '递推关系、生成函数、计数复习，以及差错检测与纠错。',
        tag: '计数与编码'
      },
      {
        id: 'graphs',
        number: '04',
        label: '图论',
        title: '图论',
        description: '按概念与表示、路径、平面图与着色、网络流四部分阅读。',
        tag: '图论'
      },
      {
        id: 'trees',
        number: '05',
        label: '第 11 章',
        title: '树与生成树',
        description: '树的基本性质、编码与遍历，以及生成树和最小生成树算法。',
        tag: '树'
      }
    ]
  },
  {
    id: 'deep-learning',
    title: '深度学习与 NLP',
    description: '神经网络、PyTorch 与经典模型',
    descriptionEn: 'Neural networks, PyTorch, and classic models',
    href: '/notes/deep-learning',
    pageTitle: '深度学习与 NLP 学习笔记',
    chapters: [
      {
        id: 'foundations',
        number: '01',
        label: '合辑',
        title: '基础与模型',
        description: '2026 年 5—7 月的学习记录，十一份原笔记合为一篇；可通过本文目录定位模型。',
        tag: '基础与模型'
      }
    ]
  }
]

export function getNoteTopic(id: string) {
  return topics.find((topic) => topic.id === id)
}

export function getNoteTopics(entries: readonly { id: string }[]) {
  return topics
    .map((topic) => ({
      ...topic,
      count: entries.filter((entry) => entry.id.startsWith(`${topic.id}/`)).length
    }))
    .filter((topic) => topic.count > 0)
}

interface NoteEntry {
  id: string
  data: { tags: string[]; order?: number }
}

// The compact directory and the full course page use the same reading order.
export function getNoteChapters<T extends NoteEntry>(topic: NoteTopic, entries: readonly T[]) {
  const notes = entries
    .filter((entry) => entry.id.startsWith(topic.id + '/'))
    .sort(
      (a, b) => (a.data.order ?? Infinity) - (b.data.order ?? Infinity) || a.id.localeCompare(b.id)
    )
  const groups = topic.chapters.map((chapter) => ({ ...chapter, entries: [] as T[] }))
  const other = {
    id: 'other',
    number: '·',
    label: '补充',
    title: '其他笔记',
    description: '',
    tag: '',
    entries: [] as T[]
  }
  for (const note of notes) {
    const group = groups.find(({ tag }) => note.data.tags.includes(tag)) ?? other
    group.entries.push(note)
  }
  return [...groups, other].filter((chapter) => chapter.entries.length > 0)
}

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
        description: '按编译流程、符号解析、静态库与重定位，阅读静态链接的完整主线。',
        tag: '链接'
      },
      {
        id: 'review',
        number: 'R',
        label: '补充',
        title: '复习与易错点',
        description: '计算基础与 C 语言细节，作为主线之外的复习补充。',
        tag: '复习补充'
      }
    ]
  },
  {
    id: 'discrete',
    title: '离散数学',
    description: '关系、代数结构、计数与图论',
    descriptionEn: 'Relations, algebra, counting, and graph theory',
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

import type { Lang } from '@/i18n/ui'

type LocalizedText = Record<Lang, string>

interface ProjectSummary {
  id: string
  name: LocalizedText
  description: LocalizedText
  href: string
  technologies: string[]
}

export const tablensProject = {
  id: 'tablens',
  name: 'TabLens',
  href: 'https://github.com/heresAgu/TabLens',
  websiteHref: 'https://tablens.vercel.app',
  guideHref: 'https://github.com/heresAgu/TabLens/blob/main/docs/USER_GUIDE.md',
  subtitle: {
    zh: '在线吉他六线谱编辑与跟练工具',
    en: 'An online guitar TAB editor and practice workspace'
  },
  description: {
    zh: 'V4 在线版可直接在浏览器新建乐谱或导入 Agent 生成的 JSON，对照原图编辑弦号、品位、节奏与演奏技巧，再用播放跟随、指板、慢速循环和调音台练习。本地版仍提供图片与 PDF 的识谱流程。',
    en: 'Use V4 in your browser to create a score or import agent-generated JSON. Review notes, rhythm, and techniques against the source image, then practice with playback tracking, a fretboard, slow loops, and a tone mixer. The local editions also provide image and PDF recognition.'
  },
  technologies: ['JavaScript', 'Web Audio', 'IndexedDB', 'Python'],
  summary: {
    zh: '打开网页即可写谱、校谱与跟练；支持原图对照、演奏技巧、播放跟随和电吉他调音台。',
    en: 'Write, review, and practice TAB in your browser, with source-image comparison, playing techniques, playback tracking, and an electric-guitar mixer.'
  },
  usage: {
    zh: '在线版将乐谱、原图与音色保存在当前浏览器，不上传服务器，也不会自动跨设备同步；请导出 JSON 备份。可将读谱模板和谱图交给 Agent，再导入结果。在线版暂不提供站内 API 识谱和 PDF 转图，需要这些功能时使用本地版；识别结果仍需人工校对。',
    en: 'The online edition stores scores, source images, and tones in the current browser, without server uploads or automatic device sync. Export JSON backups. Give an agent the reading template and score image, then import its result. In-app API recognition and PDF conversion are available in the local editions; recognized notes still need review.'
  },
  features: [
    {
      title: { zh: '导入与新建', en: 'Import or create' },
      description: {
        zh: '网页直接新建或导入乐谱 JSON，可手动关联原图；本地版另支持图片与 PDF 识谱。',
        en: 'Create a score online, import score JSON, and attach source images. Local editions also recognize images and PDFs.'
      }
    },
    {
      title: { zh: '对照校谱', en: 'Review and edit' },
      description: {
        zh: '多文件编辑与原图对照，补录节奏、扫弦、击勾弦、滑弦、推弦、揉弦与跨小节延音。',
        en: 'Review multiple scores against their source images and edit rhythm, strums, hammer-ons, pull-offs, slides, bends, vibrato, and ties.'
      }
    },
    {
      title: { zh: '播放跟练', en: 'Play and practice' },
      description: {
        zh: '播放光标与指板跟随，配合变速、循环和节拍器；电吉他调音台设置可随歌曲保存。',
        en: 'Follow the playback cursor and fretboard, adjust speed, loop measures, and use a metronome. Save electric-guitar mixer settings with each song.'
      }
    }
  ]
}

export const learningProjects: ProjectSummary[] = [
  {
    id: 'pytorch-project',
    name: { zh: '经典模型实现', en: 'Classic models in PyTorch' },
    description: {
      zh: 'BERT、ViT、LLaMA 与 Transformer 的实现，配合数据生成和交互实验学习模型结构。',
      en: 'Implementations of BERT, ViT, LLaMA, and Transformer, with data generation and interactive experiments.'
    },
    href: 'https://github.com/heresAgu/pytorch-project',
    technologies: ['PyTorch', 'Transformer']
  },
  {
    id: 'deep-learning',
    name: { zh: 'Deep Learning / CS224N', en: 'Deep Learning / CS224N' },
    description: {
      zh: 'CS224N 课程练习、神经网络课程资料与早期深度学习笔记。',
      en: 'CS224N coursework, neural-network course material, and early deep learning notes.'
    },
    href: 'https://github.com/heresAgu/deep-learning',
    technologies: ['Deep Learning', 'CS224N']
  },
  {
    id: 'fundamental-algorithm',
    name: { zh: '算法基础', en: 'Fundamental algorithms' },
    description: {
      zh: '数据结构与经典算法的学习、实现与练习。',
      en: 'Study, implementation, and practice of data structures and classic algorithms.'
    },
    href: 'https://github.com/heresAgu/Fundamental-Algorithm-Learning-FromAgu',
    technologies: ['C++', 'Algorithms']
  }
]

export const personalProjects: ProjectSummary[] = [
  {
    id: 'bupt-intelligence-calendar',
    name: { zh: '北邮日历', en: 'BUPT Calendar' },
    description: {
      zh: '用于记录学习任务的微信小程序，仓库保留早期体验版界面。',
      en: 'A WeChat mini app for tracking study tasks, with the early preview interface in the repository.'
    },
    href: 'https://github.com/heresAgu/BUPT-intelligence-calendar',
    technologies: ['Mini Program', 'BUPT']
  }
]

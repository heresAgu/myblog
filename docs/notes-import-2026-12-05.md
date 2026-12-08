# 学习笔记整理记录 · 2026-12-05

本次只整理本地博客，没有提交或推送 GitHub。三个原始资料目录均只读；先将选定原稿复制到博客的忽略目录 `.astro/note-import-20261205/`，再适配发布副本。

## 专题与篇数

| 专题           | 结果               | 阅读入口               |
| -------------- | ------------------ | ---------------------- |
| CSAPP          | 19 篇              | `/notes/csapp`         |
| 离散数学       | 14 篇              | `/notes/discrete`      |
| 深度学习与 NLP | 11 份原稿合为 1 篇 | `/notes/deep-learning` |

专题与分组配置在 `src/data/note-topics.ts`，共用 `NoteSeriesIndex.astro`。详情中的系列目录、上一篇和下一篇按 `order` 排列。

## CSAPP

- 沿用并完整更新 02-01、02-02 新版，不重复导入旧的四篇上、下篇。
- 第 2、3 章按知识点保留分篇，补入两份避坑指南、03-10 浮点代码与期中知识点补充。
- 根目录的 07-01 至 07-04 合为 `csapp/07-static-linking`，保留四部分全部正文及图片。
- 不导入 `第7章新版/`、`archive/`、08-01 至 08-04、`scratch_*` 文本及 Python 脚本。
- 既有笔记 URL 保持可用。原稿中的 Mermaid 框架继续使用博客已有的同内容图片，不增加前端渲染器。

## 离散数学

| 原稿                          | 发布笔记                                                                                                 |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| 9.1 至 9.6，共六篇            | `discrete/relations`                                                                                     |
| 偏序、上下界、格与子格        | `discrete/lattices`                                                                                      |
| 01 代数结构、02 二元运算性质  | `discrete/algebra-foundations`                                                                           |
| 03 半群与独异点               | `discrete/semigroups-monoids`                                                                            |
| 04 同态与同构                 | `discrete/homomorphisms`                                                                                 |
| 05 乘积半群、同余关系与商半群 | `discrete/quotient-semigroups`                                                                           |
| 06 至 09，共四篇群论          | `discrete/groups`                                                                                        |
| 第 8 章零基础精讲             | `discrete/advanced-counting`                                                                             |
| 第八章计数原理复习稿          | `discrete/counting-review`                                                                               |
| 编码与译码                    | `discrete/coding-decoding`                                                                               |
| 第 10 章新版四部分            | 图论四篇：`graph-foundations`、`euler-hamilton-shortest-paths`、`planar-graphs-coloring`、`network-flow` |

不导入 `群 二稿/`、`_tools/` 和图论第一部分的旧稿。两份高级计数资料分别用于详细学习和提纲速查，保留各自内容；图论篇幅较长，不再合成单篇。

## 深度学习与 NLP

合辑路径：`deep-learning/foundations-and-models`。按神经网络、PyTorch、RNN/LSTM、Transformer 入门与架构、Attention、ResNet、BERT、ViT、CLIP、LLaMA 排列，原有代码与插图保留。

- 合辑初稿日期为 **2026-05-30**，最后更新为 **2026-07-13**，各部分保留自己的原稿日期。
- PyTorch 摘录删去推广性导语，保留原有参考链接与操作示例。
- 修正 CLIP 图像/文本编码器标签颠倒，以及把点积误称为矩阵转置的表述；仅修改博客副本。
- 将三张 HTML 插图改为 Markdown 本地图片；LSTM 使用原素材目录已有插图。
- 原 Transformer 插图保存到本地，保留水印，避免外站防盗链影响阅读。原图地址保留如下：
  - [Transformer 架构](https://i-blog.csdnimg.cn/img_convert/8eaa61e136c492a201b0756c6a2c10ea.png)
  - [Encoder](https://img-blog.csdnimg.cn/19e9cfe77343480aba14eaa55209b005.png)
  - [Encoder 模块](https://img-blog.csdnimg.cn/img_convert/31146b13687262622c41d12b4554ccf4.png)
  - [残差与归一化](https://img-blog.csdnimg.cn/7228a501b0f643c0a41ae1f795a42875.png)

## 格式和日期规则

- `date` 采用文件创建时间与修改时间中较早者；一些文件复制后创建时间晚于实际写作时间，使用较早时间可避免把复制日当作写作日。合并笔记取最早原稿日期。
- `updatedDate` 采用原稿最后修改日期；合并笔记取最晚修改日期，且不以本次导入日期覆盖。
- 标题移入 frontmatter，正文层级统一。合并后的各部分提供 `part-1` 等锚点，原文件间的链接对应到新笔记或相应部分。
- 统一 `\(...\)`、`\[...\]` 和单行双美元公式为站点支持的数学格式。保留本地教材/PPT 的参考标签与页码，不发布教材、课件或失效的本机文件链接。
- 仅复制正文实际引用的图片，不清理既有共用素材。

## 项目页

TabLens 以 [V4 在线版](https://tablens.vercel.app) 为主要入口，GitHub 和使用手册继续提供。文案区分在线版的浏览器保存、Agent JSON 导入与本地版的 API 识谱/PDF 转图。项目截图来自真实 V4 页面中的自建演示谱。

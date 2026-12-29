---
title: '关系：性质、表示、闭包、等价与偏序'
description: '合并第 9 章六节，从二元与 n 元关系读到矩阵表示、闭包、等价类和偏序。'
date: 2026-09-23
updatedDate: 2026-12-27
tags:
  - discrete
  - 关系与序结构
type: note
status: ready
order: 1
---

本篇按阅读顺序合并 6 份原笔记。

<span id="part-1"></span>

## 9.1 关系及其性质

本节抓住两件事：**关系（Relation）是有序对（ordered pairs）的集合**；判断关系性质时，按定义检查。

### 1. 二元关系（Binary Relation）

从集合 $A$ 到集合 $B$ 的二元关系（binary relation），是笛卡尔积（Cartesian product）$A\times B$ 的一个子集：

$$
R\subseteq A\times B
$$

若 $(a,b)\in R$，记作 $aRb$，读作“$a$ 与 $b$ 有关系 $R$”。当 $A=B$ 时，称 $R$ 是集合 $A$ 上的关系（relation on a set $A$）。

- **逆关系（Inverse Relation）**：$R^{-1}=\{(b,a)\mid(a,b)\in R\}$，即把每对元素的次序交换。
- **补关系（Complementary Relation）**：$\overline{R}=(A\times B)-R$。
- **恒等关系（Identity / Diagonal Relation）**：$I_A=\{(a,a)\mid a\in A\}$。

**小例子**　若 $R=\{(1,a),(2,a),(2,b)\}$，则

$$
R^{-1}=\{(a,1),(a,2),(b,2)\}
$$

### 2. 关系的六种性质

设 $R$ 是集合 $A$ 上的关系。

| 性质                    | 按定义检查                    | 理解                                                                               |
| ----------------------- | ----------------------------- | ---------------------------------------------------------------------------------- |
| 自反（reflexive）       | 每个 $a\in A$ 都有 $aRa$      | 矩阵对角线全为1                                                                    |
| 反自反（irreflexive）   | 每个 $a\in A$ 都没有 $aRa$    | 矩阵对角线全为0                                                                    |
| 对称（symmetric）       | $aRb\Rightarrow bRa$          | 关于对角线全对称                                                                   |
| 反对称（antisymmetric） | $aRb$ 且 $bRa\Rightarrow a=b$ | 对应对称的位置只能是（1，0）或（0，1）或（0，0），不可能出现（1，1）对角线上无所谓 |
| 非对称（asymmetric）    | $aRb\Rightarrow \neg(bRa)$    | 对角线必为0，对应位置不能出现（1，1）                                              |
| 传递（transitive）      | $aRb$ 且 $bRc\Rightarrow aRc$ |

**易混点**

- **反对称不等于“不对称”**：反对称只要求两个方向同时成立时两端相同。
- **非对称一定反自反**：若有 $aRa$，就会违反非对称的定义。
- 对称与反对称可以同时成立，例如恒等关系 $I_A$。

### 3. 例题：判断整除关系的性质（Divisibility Relation）

在正整数集合 $\mathbb Z_{>0}$ 上定义 $aRb\iff a\mid b$（$a$ 整除 $b$，即 $a$ divides $b$）。判断它是否自反（reflexive）、对称（symmetric）、反对称（antisymmetric）、传递（transitive）。

**解**

- **自反：是。** $a\mid a$，因为 $a=1\cdot a$。
- **对称：否。** $2\mid4$，但 $4\nmid2$。
- **反对称：是。** 若正整数 $a\mid b$ 且 $b\mid a$，则 $a=b$。
- **传递：是。** 若 $a\mid b$、$b\mid c$，则 $b=ka$、$c=mb$，所以 $c=(mk)a$，即 $a\mid c$。

### 4. 关系个数（有限集合）

若 $|A|=n$，则 $A\times A$ 有 $n^2$ 个有序对；每个有序对可选“属于”或“不属于”$R$：

- $A$ 上的关系总数：$\boxed{2^{n^2}}$
- 自反关系数：对角线上的 $n$ 对必须属于 $R$，其余 $n^2-n$ 对任意选：$\boxed{2^{n^2-n}}$
  具体题目作业上有详解

**一句话记忆**：先看对角线（自反、反自反），再看成对箭头（对称、反对称、非对称），最后看两步能否接成一步（传递）。

---

<span id="part-2"></span>

## 9.2 n 元关系及其应用

本节重点：**一行数据是一个 n 元组（$n$-tuple）；筛选（selection）看行，投影（projection）看列。**

### 1. n 元关系（$n$-ary Relation）

设有集合 $A_1,A_2,\ldots,A_n$，n 元关系 $R$ 是它们笛卡尔积（Cartesian product）的子集：

$$
R\subseteq A_1\times A_2\times\cdots\times A_n
$$

- 每个元素是一个 n 元组（$n$-tuple）$(a_1,a_2,\ldots,a_n)$。
- $A_i$ 称为第 $i$ 个**域（domain）**；$n$ 称为关系的**度（degree）**。
- 可把关系看成数据库表（relational database table）：域是列，每个 n 元组是一行。

**函数性（Functional Dependence）**：若固定第 $i$ 个域中的一个值后，至多对应关系中的一个 n 元组，则称关系在域 $A_i$ 上是函数性的。直观上，该列的值能唯一确定整行。

### 2. 选择、投影与连接（Selection, Projection, and Join）

| 操作               | 做什么             | 记法                                                                                                                                               |
| ------------------ | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 选择（selection）  | 按条件保留符合的行 | $s_C(R)=\{\mathbf a\in R\mid C(\mathbf a)\}$                                                                                                       |
| 投影（projection） | 只保留指定的列     | 投影 $P_{i_1,i_2,\ldots,i_m}$，其中 $i_1 < i_2 < \cdots < i_m$，将 $n$ 元组$(a_1,a_2,\ldots,a_n)$映射到 $m$ 元组$(a_{i_1},a_{i_2},\ldots,a_{i_m})$ |
| 连接（join）       | 拼接两个元组       |

$$
J_p(R,S)
$$

$$
p\le m,\qquad p\le n
$$

包含所有的 $(m+n-p)$ 元组是一个 $m+n-p$ 元关系 |

其中 $m \le n$。

### 3. 主键与复合主键（Primary Key & Composite Key）

**主键** (primary keys) ：当n元组的某个域的值能够确定这个n元组的时候，称这个域是主键

> 比如，一个班的学生的学号，不会有重合，所以学号是一个主键。

**复合主键** (composite key) ：一组域确定一个关系时，这几个域的笛卡尔积就叫复合主键。

> 比如，假设一个专业里没有相同gpa的学生，那么对于一整个大院来说，gpa和专业的笛卡尔积就是复合主键。

---

<span id="part-3"></span>

## 9.3 关系的表示

本节重点：**同一关系可以写成矩阵（matrix），也可以画成有向图（digraph）。**

### 1. 0-1 矩阵（Zero–One Matrix）

设 $A=\{a_1,\ldots,a_m\}$、$B=\{b_1,\ldots,b_n\}$，关系 $R\subseteq A\times B$ 可表示为一个 $m\times n$ 的矩阵 $M_R=[m_{ij}]$：

$$
m_{ij}=\begin{cases}1,&(a_i,b_j)\in R\\0,&(a_i,b_j)\notin R\end{cases}
$$

**读矩阵**：行对应 $A$，列对应 $B$；某格为 1，表示对应的有序对属于 $R$。

$$
M_R=\begin{array}{c|ccc}&A&B&C\\\hline A&1&1&0\\B&0&1&0\\C&0&0&1\end{array}
$$

可知 左侧有关系到上侧的，即$(ARA)$,$(ARB)$,$(BRB)$,$(CRC)$。

### 2. 有向图(directed graphs, or digraphs)

当 $R$ 是集合 $A$ 上的关系时，可画成有向图（directed graph）：

- 每个元素是一个顶点；
- 若 $(a,b)\in R$，画一条从 $a$ 指向 $b$ 的有向边；
- 若 $(a,a)\in R$，顶点 $a$ 上画一个自环。

**例如**
![1](asset/1.png)

### 3. 关系合成矩阵（Matrix of a Composite Relation）

设 $R$、$S$ 为有限集合上的二元关系，其关系矩阵分别为

$$
\mathbf{M}_{R}=
\begin{bmatrix}
1 & 0 & 1\\
1 & 1 & 0\\
0 & 0 & 0
\end{bmatrix},
\qquad
\mathbf{M}_{S}=
\begin{bmatrix}
0 & 1 & 0\\
0 & 0 & 1\\
1 & 0 & 1
\end{bmatrix}.
$$

#### 注意

复合关系（composite relation）$S\circ R$ 的关系矩阵由 **布尔矩阵乘法（Boolean product）**（记作 $\odot$）给出：

$$
\mathbf{M}_{S\circ R}
=\mathbf{M}_{R}\odot \mathbf{M}_{S}
$$

即“**矩阵顺序与关系顺序相反**”：关系里先 $R$ 后 $S$，矩阵里先 $\mathbf{M}_R$ 后 $\mathbf{M}_S$。

> **理解：在复合函数 $f\circ g$，他的本质是$f(g(x))$，也就是说，是先算$g(x)$后算$f(x)$，因此和矩阵顺序相反。**

### 4. 矩阵与关系性质（Matrices & Properties of Relations）

对集合 $A$ 上的关系，矩阵是方阵，行列使用相同的元素顺序。矩阵与图都能帮助快速检查性质：

| 性质                    | 矩阵/图上的检查方法                                      |
| ----------------------- | -------------------------------------------------------- |
| 自反（reflexive）       | 主对角线（main diagonal）全为 1；每个顶点有自环（loop）  |
| 反自反（irreflexive）   | 主对角线全为 0；没有自环                                 |
| 对称（symmetric）       | $M_R=M_R^{\mathsf T}$；每条 $a\to b$ 都有反向边 $b\to a$ |
| 反对称（antisymmetric） | 对不同顶点 $a\ne b$，不能同时有 $a\to b$ 和 $b\to a$     |
| 传递（transitive）      | 若 $a\to b$、$b\to c$，必须有 $a\to c$                   |

> 判断传递性时，重点找“两步路径”：若能沿两条边从 $a$ 到 $c$，却没有直接边 $a\to c$，就不是传递关系。

---

<span id="part-4"></span>

## 9.4 关系的闭包

本节重点：**闭包（closure）是在保留原关系的前提下，补上满足某种性质所需的最少有序对。**

### 1. 闭包（Closure）

给定关系 $R$ 和性质 $X$，$R$ 的 **$X$ 闭包（closure with respect to property $X$）**是包含 $R$ 且具有性质 $X$ 的最小关系。

| 闭包     | 英文               | 补入的有序对                       |
| -------- | ------------------ | ---------------------------------- |
| 自反闭包 | reflexive closure  | $R\cup I_A$，补齐所有 $(a,a)$      |
| 对称闭包 | symmetric closure  | $R\cup R^{-1}$，为每条边补上反向边 |
| 传递闭包 | transitive closure | 补上所有由已有路径要求的边         |

### 2. 传递闭包与路径（Transitive Closure & Paths）

有向图中，从 $a$ 到 $b$ 的路径（path）对应关系中的一串有序对。若存在一条长度至少为 1 的路径从 $a$ 到 $b$，则 $(a,b)$ 属于 $R$ 的传递闭包（transitive closure），记作 $R^*$。

**例题**　$A=\{1,2,3\}$，$R=\{(1,2),(2,3)\}$。已有路径 $1\to2\to3$，所以传递闭包还必须补入 $(1,3)$：

$$
R^+=\{(1,2),(2,3),(1,3)\}
$$

若允许长度为 0 的路径，也会把 $(a,a)$ 全部加入；所得是**自反传递闭包（reflexive transitive closure）**。
**传递闭包与其余矩阵的关系**
![2](asset/2.png)
**定理：关系 $R$ 的传递闭包等于连通性关系（connectivity relation）$R^*$.**

#### 补充必考题型：求包含 $R$ 的最小等价关系（Smallest Equivalence Relation）

- **结论**：包含关系 $R$ 的最小等价关系，等于先做自反闭包、再做对称闭包、最后做传递闭包，即
  $$
  t\bigl(s(r(R))\bigr).
  $$
  （注意顺序不能随便换：如果先做传递闭包、最后才做对称闭包，新补的反向边可能会破坏传递性！例如 $R=\{(1,2),(1,3)\}$ 已经传递，但对称闭包里出现 $(2,1),(1,3)$ 后却缺少 $(2,3)$。）
- **直观秒算法**：把 $R$ 看成无向图（有向边去掉箭头），找出所有连通分量（Connected Components），每个连通分量内部任意两点两两相连（全连接），就是最小等价关系。
- **真题示范（22–23 期中 Q3）**：求集合 $A = \{1, 2, 3, 4, 5, 6\}$ 上包含 $R = \{(1,2), (2,3), (4,5)\}$ 的最小等价关系。
  - 无向连通分量为 $\{1, 2, 3\}$、$\{4, 5\}$、$\{6\}$；
  - 对应的划分是 $\{\{1,2,3\}, \{4,5\}, \{6\}\}$，最小等价关系为 $\{1,2,3\}^2 \cup \{4,5\}^2 \cup \{(6,6)\}$（共 $9 + 4 + 1 = 14$ 个有序对）。

### 3. Warshall 算法（Warshall's Algorithm）

用 0-1 矩阵求传递闭包。设 $W_0=M_R$，依次允许顶点 $a_1,\ldots,a_k$ 作为中间点：

$$
w_{ij}^{(k)}=w_{ij}^{(k-1)}\lor\bigl(w_{ik}^{(k-1)}\land w_{kj}^{(k-1)}\bigr)
$$

| 情况                                     | 更新含义                                   |
| ---------------------------------------- | ------------------------------------------ |
| $w_{ij}^{(k-1)}=1$                       | 原来已有 $a_i\to a_j$，保留                |
| $w_{ik}^{(k-1)}=1$ 且 $w_{kj}^{(k-1)}=1$ | 可经 $a_k$ 从 $a_i$ 到 $a_j$，将该格设为 1 |

对所有 $k=1,\ldots,n$ 更新后，$W_n$ 就是传递闭包的矩阵。算法时间复杂度为 $O(n^3)$。

**手算口诀（求 $W_k$ 时只盯第 $k$ 列和第 $k$ 行）**：

1. 在 $W_{k-1}$ 中，找出**第 $k$ 列为 `1`** 的所有行号 $i$；
2. 找出**第 $k$ 行为 `1`** 的所有列号 $j$；
3. 把所有交叉位置 $(i, j)$ 改成 `1`（等价于：把第 $k$ 行按位“或”加到每一个第 $k$ 列为 `1` 的行上）。

**考场满分写法示范（老师明确要求逐步写出 $W_0, W_1, \dots, W_n$，不能只写最终结果！）**：
设 $A = \{1, 2, 3, 4, 5\}$，$R = \{(1,2), (2,3), (3,5), (4,1), (4,3), (5,4)\}$。求 $R$ 的传递闭包：

- **初始矩阵 $W_0 = M_R$**：
  $$
  W_0 = \begin{bmatrix} 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 & 1 \\ 1 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \end{bmatrix}
  $$
- **$k = 1$**：第 1 列为 `1` 的行是 $\{4\}$，第 1 行为 `1` 的列是 $\{2\}$，新增 $(4,2)$：
  $$
  W_1 = \begin{bmatrix} 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 & 1 \\ 1 & \mathbf{1} & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \end{bmatrix}
  $$
- **$k = 2$**：第 2 列为 `1` 的行是 $\{1, 4\}$，第 2 行为 `1` 的列是 $\{3\}$，新增 $(1,3)$（$(4,3)$ 已有）：
  $$
  W_2 = \begin{bmatrix} 0 & 1 & \mathbf{1} & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 & 1 \\ 1 & 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \end{bmatrix}
  $$
- **$k = 3$**：第 3 列为 `1` 的行是 $\{1, 2, 4\}$，第 3 行为 `1` 的列是 $\{5\}$，新增 $(1,5),(2,5),(4,5)$：
  $$
  W_3 = \begin{bmatrix} 0 & 1 & 1 & 0 & \mathbf{1} \\ 0 & 0 & 1 & 0 & \mathbf{1} \\ 0 & 0 & 0 & 0 & 1 \\ 1 & 1 & 1 & 0 & \mathbf{1} \\ 0 & 0 & 0 & 1 & 0 \end{bmatrix}
  $$
- **$k = 4$**：第 4 列为 `1` 的行是 $\{5\}$，第 4 行为 `1` 的列是 $\{1, 2, 3, 5\}$，新增 $(5,1),(5,2),(5,3),(5,5)$：
  $$
  W_4 = \begin{bmatrix} 0 & 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 0 & 1 \\ 1 & 1 & 1 & 0 & 1 \\ \mathbf{1} & \mathbf{1} & \mathbf{1} & 1 & \mathbf{1} \end{bmatrix}
  $$
- **$k = 5$**：第 5 列全为 `1`（行 $\{1,2,3,4,5\}$），第 5 行全为 `1`（列 $\{1,2,3,4,5\}$），全部交叉位置置 `1`，得 $W_5$ 为全 `1` 矩阵（即传递闭包 $t(R) = A \times A$）。

（小提示：若某一步没有新增任何 `1`，写一句 `$W_k = W_{k-1}$` 也要写出来，不要跳过下标！）

---

<span id="part-5"></span>

## 9.5 等价关系

本节重点：**等价关系（equivalence relation）把元素分成互不重叠的类；同一类中的元素彼此等价。**

### 1. 等价关系与等价类（Equivalence Relation & Equivalence Class）

关系 $R$ 同时满足**自反（reflexive）、对称（symmetric）、传递（transitive）** 时，称为等价关系（equivalence relation）。

元素 $a$ 的等价类（equivalence class）记作 $[a]$（或 $[a]_R$）：

$$
[a]=\{x\in A\mid xRa\}
$$

直观上，$[a]$ 收集所有与 $a$ 等价的元素。

### 2. 例题：模 3 同余（Congruence Modulo 3）

在整数集 $\mathbb Z$ 上定义

$$
a\sim b\iff a\equiv b\pmod 3
$$

这表示 $a,b$ 除以 3 的余数相同。它是等价关系；例如 $1\sim4$，因为 $4-1=3$。

三个等价类为：

- $[0]=\{\ldots,-6,-3,0,3,6,\ldots\}$
- $[1]=\{\ldots,-5,-2,1,4,7,\ldots\}$
- $[2]=\{\ldots,-4,-1,2,5,8,\ldots\}$

整数按余数被分成三类，每个整数恰好属于其中一类。

### 3. 等价类与划分（Equivalence Classes & Partitions）

等价类（equivalence class）与**划分（partition）**：
**划分（partition）** 是把集合 $A$ 分成若干个非空、互不相交（pairwise disjoint）的子集，且这些子集的并集为 $A$。

- 每个等价关系都会产生一个划分：所有等价类组成**商集（quotient set）** $A/R$。
- 反过来，给定一个划分，也能定义等价关系：两个元素属于同一块，当且仅当它们等价。
- 两个等价类要么相同，要么不相交。

**应用理解**：等价关系用于分类；模 3 同余把无限多个整数归并为 3 种余数类别。

### 4. 补充一道例题

![3](asset/3.png)
![4](asset/4.png)

---

<span id="part-6"></span>

## 9.6 偏序关系 Partial Orderings

本节重点：**偏序描述“先后、包含、整除”等顺序；不要求每两个元素都能比较。**

### 1. 偏序集（Poset / Partially Ordered Set）

关系 $\preceq$ 同时满足**自反（reflexive）、反对称（antisymmetric）、传递（transitive）** 时，称为偏序（partial order）。集合连同其偏序记作偏序集（partially ordered set, or poset）：

$$
(A,\preceq)
$$

常见例子：实数上的 $\le$、集合上的包含关系（inclusion）$\subseteq$、正整数上的整除关系（divisibility）$\mid$。

**偏序与全序（Partial Order vs Total Order）**

- 偏序（partial order）：某些不同元素可能不可比较（incomparable）。
- 全序（total order / linear order）：任意两个元素都可比较（comparable），即 $a\preceq b$ 或 $b\preceq a$。
- 良序（well-order / well-ordered set）：全序，且每个非空子集都有最小元（least element）。

**字典序**(Lexicographic Order) ：比较两个序对时，先比较第一项；第一项相同才比较第二项。例如 $(1,5)<(2,1)$，因为 $1<2$。

### 2. 覆盖关系（Covering Relation）、哈斯图（Hasse Diagram）与极值

#### 2.1 覆盖关系（Covering Relation）——期中/期末高频考点

在偏序集 $(A, \preceq)$ 中，若 $a \prec b$（即 $a \preceq b$ 且 $a \neq b$），并且**不存在**任何中间元素 $c \in A$ 满足 $a \prec c \prec b$，则称 **$b$ 覆盖 $a$（$b$ covers $a$）**，有序对 $(a, b)$ 属于偏序的**覆盖关系（Covering Relation）**。

- **与哈斯图的精确对应**：覆盖关系里的每一个有序对 $(a, b)$，**恰好就是哈斯图里从下往上连的一条无箭头边**（既不含自环 $(a,a)$，也不含任何可以绕道中间元素走出来的传递边）。
- **真题示范（26–27 期中 Q4(1) 原题，5 分）**：求集合 $S = \{a, b, c\}$ 的幂集 $\mathcal{P}(S)$ 上包含关系 $\subseteq$ 的覆盖关系。
  - 规律：$A$ 被 $B$ 覆盖 $\iff A \subset B$ 且 $|B| = |A| + 1$（刚好只多 1 个元素），共 12 个有序对：
    - 第 0 层 $\to$ 第 1 层（3 对）：$(\varnothing, \{a\}),\ (\varnothing, \{b\}),\ (\varnothing, \{c\})$
    - 第 1 层 $\to$ 第 2 层（6 对）：$(\{a\}, \{a,b\}),\ (\{a\}, \{a,c\}),\ (\{b\}, \{a,b\}),\ (\{b\}, \{b,c\}),\ (\{c\}, \{a,c\}),\ (\{c\}, \{b,c\})$
    - 第 2 层 $\to$ 第 3 层（3 对）：$(\{a,b\}, S),\ (\{a,c\}, S),\ (\{b,c\}, S)$。

#### 2.2 哈斯图（Hasse Diagrams）与极值

哈斯图用来简化表示有限偏序：省略自反环和由传递性可推出的边（即只画覆盖关系对应的边），较小元素画在较低处。

| 概念                   | 判断方法             |
| ---------------------- | -------------------- |
| 极小元（**minimal**）  | 没有严格小于它的元素 |
| 极大元（**maximal**）  | 没有严格大于它的元素 |
| 最小元（**least**）    | 小于或等于所有元素   |
| 最大元（**greatest**） | 大于或等于所有元素   |

注意英文，maximal不是最大元，是极大元！

**区别**：最小元、最大元若存在，都是唯一的；极小元、极大元可以有多个。有限非空偏序集至少有一个极小元和一个极大元。

### 3. 例题：包含关系

令 $A=\{a,b\}$，在 $\mathcal P(A)=\{\varnothing,\{a\},\{b\},\{a,b\}\}$ 上按 $\subseteq$ 排序。

- $\varnothing$ 是最小元；$\{a,b\}$ 是最大元。
- $\{a\}$ 与 $\{b\}$ 不可比较：两者互不包含。
- 因此这是偏序，但不是全序。

### 4. 拓扑排序（Topological Sorting）

拓扑排序（topological sorting）是把有限偏序集排成线性顺序，同时保留原有的先后关系：

1. 选一个极小元（minimal element），追加到排序序列。
2. 从集合中删去它。
3. 重复，直到集合为空。

每一步都可从当前哈斯图中没有更低前驱的元素开始选。若有多个极小元，可能得到多个有效排序。

### 5. 格（Lattice）

偏序集 $L$ 中任意两个元素 $a,b$ 都有：

- **最小上界（least upper bound, LUB / join）**：记作 $a\vee b$；
- **最大下界（greatest lower bound, GLB / meet）**：记作 $a\wedge b$；

则称 $L$ 为格（lattice）。在幂集格 $(\mathcal P(S),\subseteq)$ 中：

$$
A\vee B=A\cup B,\qquad A\wedge B=A\cap B
$$

- **有界格（Bounded Lattice）**：有最大元（greatest element）$I$ 和最小元（least element）$0$。
- **分配格（Distributive Lattice）**：$a\wedge(b\vee c)=(a\wedge b)\vee(a\wedge c)$，且对偶分配律也成立。
- **补元（Complement）**：若 $a\vee a'=I$ 且 $a\wedge a'=0$，则 $a'$ 是 $a$ 的补元。补元不一定存在；在分配格中若存在则唯一。有界且每个元素都有补元的分配格称为**布尔代数（Boolean Algebra）**。
- **格同构（Lattice Isomorphism）**：两个偏序结构在保持顺序的对应下相同，则它们的格结构也相同。

课件还给出**模格（Modular Lattice）**条件：若 $a\preceq c$，则 $a\vee(b\wedge c)=(a\vee b)\wedge c$。分配格一定是模格。

**课件补充术语**：课件将“传递且反自反”的关系称为 quasiorder；不少教材称它为严格偏序。

**一句话记忆**：偏序允许不可比较；格进一步要求任意一对元素都有唯一的最小上界和最大下界。

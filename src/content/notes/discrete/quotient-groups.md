---
title: '直积群、陪集、正规子群、商群与同态核'
description: '从直积群到拉格朗日定理、商群和群同态基本定理，配合典型题目练习。'
date: 2026-12-27
tags:
  - discrete
  - 代数结构
type: note
status: ready
order: 8
---

> **对应范围**：本讲承接 [子群与循环群](/notes/discrete/groups#part-3) 与 [群的同态与同构](/notes/discrete/groups#part-4)，补齐课件 `DMA_G3` 及计院历年期中/期末真题中最常出 10 分大题的四块群论压轴内容：**直积群**、**左/右陪集与拉格朗日定理**、**正规子群与商群**、**同态核与群同态基本定理**。

---

## 1. 直积群（Product Group）

### 1.1 什么是直积群？

手里有两个已知的群 $(G_1, *_1)$ 和 $(G_2, *_2)$，想把它们拼成一个更大的群，最直接的做法就是**把元素配对、各自按各自的规则算**：

- **集合**：笛卡尔积 $G_1 \times G_2 = \{(a, b) \mid a \in G_1,\ b \in G_2\}$。
- **二元运算（Componentwise Operation）**：对任意 $(a_1, b_1), (a_2, b_2) \in G_1 \times G_2$，定义
  $$
  (a_1, b_1) * (a_2, b_2) = (a_1 *_1 a_2,\ b_1 *_2 b_2).
  $$

可以证明 $(G_1 \times G_2, *)$ 一定是一个群，称为 $G_1$ 与 $G_2$ 的**直积群（Product Group / Direct Product）**：

- **阶（Order）**：$|G_1 \times G_2| = |G_1| \cdot |G_2|$。
- **单位元（Identity）**：$(e_1, e_2)$，其中 $e_1, e_2$ 分别是 $G_1, G_2$ 的单位元。
- **逆元（Inverse）**：$(a, b)^{-1} = (a^{-1}, b^{-1})$。

### 1.2 考法一：证明两个阿贝尔群的直积仍是阿贝尔群（19–20 期末 Paper B Q3 原题）

**题意**：Prove that if $(G, *)$ and $(G', *')$ are Abelian groups, then $(G \times G', *'')$ is also an Abelian group, where $(a, a') *'' (b, b') = (a * b, a' *' b')$.

**标准满分写法（逐条验证 5 条公理，缺一不可）**：

1. **封闭性（Closure）**：对任意 $(a, a'), (b, b') \in G \times G'$，因为 $G, G'$ 对 $* , *'$ 封闭，所以 $a * b \in G$ 且 $a' *' b' \in G'$，故 $(a, a') *'' (b, b') = (a * b, a' *' b') \in G \times G'$。
2. **结合律（Associativity）**：对任意 $(a, a'), (b, b'), (c, c') \in G \times G'$，利用 $*$ 与 $*'$ 的结合律：
   $$
   \begin{aligned}
   \bigl((a, a') *'' (b, b')\bigr) *'' (c, c') &= \bigl((a * b) * c,\ (a' *' b') *' c'\bigr) \\
   &= \bigl(a * (b * c),\ a' *' (b' *' c')\bigr) = (a, a') *'' \bigl((b, b') *'' (c, c')\bigr).
   \end{aligned}
   $$
3. **单位元（Identity）**：设 $e_G, e_{G'}$ 分别为 $G, G'$ 的单位元，则 $(e_G, e_{G'}) \in G \times G'$，且对任意 $(a, a') \in G \times G'$：
   $$
   (a, a') *'' (e_G, e_{G'}) = (a * e_G, a' *' e_{G'}) = (a, a') = (e_G, e_{G'}) *'' (a, a').
   $$
4. **逆元（Inverse）**：对任意 $(a, a') \in G \times G'$，取 $(a^{-1}, (a')^{-1}) \in G \times G'$，则
   $$
   (a, a') *'' (a^{-1}, (a')^{-1}) = (e_G, e_{G'}) = (a^{-1}, (a')^{-1}) *'' (a, a').
   $$
5. **交换律（Commutativity）**：因为 $G, G'$ 是阿贝尔群，有 $a * b = b * a$ 且 $a' *' b' = b' *' a'$，故
   $$
   (a, a') *'' (b, b') = (a * b, a' *' b') = (b * a, b' *' a') = (b, b') *'' (a, a').
   $$

综上，$(G \times G', *'')$ 是阿贝尔群。

### 1.3 考法二：写出直积群的运算表（25–26 期中 Q10(1) / 22–23 期中 Q11）

以 $G = \mathbb{Z}_2 \times \mathbb{Z}_3$（元素共 $2 \times 3 = 6$ 个，加法按分量分别模 2、模 3）为例：

- 单位元是 $(0, 0)$；
- 例如 $(1, 2) + (1, 2) = ((1+1)\bmod 2,\ (2+2)\bmod 3) = (0, 1)$；
- 写表时把 6 个元素按固定顺序排好（如 $(0,0),(0,1),(0,2),(1,0),(1,1),(1,2)$），逐格按分量相加即可。
- **自检**：群运算表每一行、每一列都必须是全部 6 个元素的重排，绝不能出现重复元素。

---

## 2. 左陪集、右陪集与拉格朗日定理（Cosets & Lagrange's Theorem）

### 2.1 什么是陪集（Coset）？

设 $H$ 是群 $(G, *)$ 的一个子群（Subgroup），任取群中一个元素 $a \in G$：

- **左陪集（Left Coset of $H$ determined by $a$）**：把 $H$ 里的每个元素左边都乘上 $a$：
  $$
  aH = \{a * h \mid h \in H\}
  $$
  （当群运算写成加法 $+$ 时，左陪集记为 $a + H = \{a + h \mid h \in H\}$。）
- **右陪集（Right Coset）**：把 $H$ 里的每个元素右边都乘上 $a$：
  $$
  Ha = \{h * a \mid h \in H\}.
  $$

**直白理解**：子群 $H$ 本身包含单位元 $e$，是原群 $G$ 里的“基准小块”；用群里其他元素 $a$ 去整体平移 $H$，就得到一块块大小和 $H$ 完全一样的“复制品”，这些复制品把整个群 $G$ 刚好切成互不重叠的若干份。

**小例子（26–27 期中 Q8(4) 原题）**：在加法群 $(\mathbb{Z}_8, +_8)$ 中，取子群 $H = \{0, 4\}$。

- $0 + H = \{0, 4\}$（也是 $4 + H$）；
- $1 + H = \{1, 5\}$；
- $2 + H = \{2, 6\}$；
- $3 + H = \{3, 7\}$。
  可以看到这 4 个左陪集大小都是 $2$，互不相交，并起来恰好是整个 $\mathbb{Z}_8$。

### 2.2 必考证明：任意两个左陪集要么相等，要么不相交（19–20 期中 Q6 原题）

**定理**：设 $K$ 是群 $G$ 的子群。对任意 $a, b \in G$，必有 $aK = bK$ 或 $aK \cap bK = \varnothing$。

**标准证明（极简直接证法，考试最推荐）**：

- 若 $aK \cap bK = \varnothing$，结论已成立。
- 否则，假设 $aK \cap bK \neq \varnothing$，取一个公共元素 $x \in aK \cap bK$。
- 按左陪集定义，存在 $k_1, k_2 \in K$，使得 $x = a k_1 = b k_2$。两端右乘 $k_1^{-1}$ 得：
  $$
  a = b (k_2 k_1^{-1}).
  $$
- 任取 $y \in aK$，则存在 $k_3 \in K$ 使 $y = a k_3$。把 $a$ 代入：
  $$
  y = b (k_2 k_1^{-1} k_3).
  $$
  因为 $K$ 是子群（对运算和逆元封闭），$k_2 k_1^{-1} k_3 \in K$，所以 $y \in bK$。这证明了 $aK \subseteq bK$。
- 完全对称地（把 $a, b$ 角色互换），可得 $bK \subseteq aK$。因此 $aK = bK$。证毕。

### 2.3 拉格朗日定理（Lagrange's Theorem）

- 每个左陪集 $aH$ 的元素个数都等于 $|H|$（因为映射 $h \mapsto a * h$ 是双射）；
- 所有不同的左陪集互不相交且并集等于 $G$，构成 $G$ 的一个**划分（Partition）**。
- 因此，若 $G$ 是有限群、$H$ 是 $G$ 的子群，则：
  $$
  \boxed{|G| = [G : H] \cdot |H| \implies |H| \mid |G|}
  $$
  其中 $[G : H]$ 是 $H$ 在 $G$ 中不同左陪集的个数，称为 $H$ 在 $G$ 中的**指数（Index）**。

**推论（做题高频）**：

- 若 $|G| = p$（素数），则 $G$ 只有平凡子群 $\{e\}$ 和 $G$，且 $G$ 必为循环群（Cyclic Group）；
- 有限群中任意元素 $a$ 的阶 $\text{ord}(a)$ 必整除群的阶 $|G|$，且 $a^{|G|} = e$。

---

## 3. 正规子群与商群（Normal Subgroups & Quotient Groups）

### 3.1 为什么不是任意子群都能造“商群”？

想把每个左陪集 $aN$ 当成一个新元素，定义陪集之间的乘法：

$$
(aN)(bN) = (ab)N.
$$

就像第 5 讲里“商半群需要同余关系（相容性）”一样，这个乘法能不能良定义（不依赖代表元 $a, b$ 的选法），恰好等价于子群 $N$ 的左陪集和右陪集完全重合！

### 3.2 正规子群（Normal Subgroup）的定义与常用判定

设 $N$ 是群 $G$ 的子群。如果对**所有** $a \in G$ 都有

$$
\boxed{aN = Na}
$$

（等价写法：$\forall a \in G,\ \forall n \in N,\ a n a^{-1} \in N$），则称 $N$ 是 $G$ 的**正规子群（Normal Subgroup）**，记作 $N \trianglelefteq G$。

**考试里最省力的两条判定规则**：

1. **阿贝尔群里的任何子群都是正规子群！**（因为 $a n = n a$ 自动推出 $aN = Na$。例如 $\mathbb{Z}_n$、$\mathbb{Z}_2 \times \mathbb{Z}_3$、$B \times S$ 都是阿贝尔群，找它的任意子群直接就是正规子群！）
2. **指数为 2 的子群必为正规子群**（即 $|G| / |N| = 2$ 时，只有 2 个陪集：$N$ 自身和 $G - N$，左右陪集必然都是 $G - N$）。

### 3.3 商群（Quotient Group / Factor Group）$G/N$

当 $N$ 是 $G$ 的正规子群时，全体左陪集构成的集合

$$
G/N = \{aN \mid a \in G\}
$$

配上陪集乘法 $(aN)(bN) = (ab)N$ 构成一个群，称为**商群（Quotient Group）**：

- **阶**：$|G/N| = |G| / |N|$；
- **单位元**：$eN = N$（即正规子群 $N$ 本身！）；
- **逆元**：$(aN)^{-1} = a^{-1}N$。

### 3.4 考场完整例题：找正规子群并构造商群运算表（25–26 期中 Q10(2) 原题）

**题意**：已知阿贝尔直积群 $G = B \times S$（其中 $B = \{0, 1\}$ 为模 2 加法群，$S = \{f_1, f_2, f_3\}$ 为 3 阶循环群，单位元为 $(0, f_1)$）。问 $G$ 是否存在 2 阶正规子群 $N$？若存在，构造商群 $G/N$ 并写出其运算表。

**标准满分步骤**：

1. **说明正规性**：因为 $B$ 和 $S$ 都是阿贝尔群，所以 $G = B \times S$ 是阿贝尔群，其任意子群必为正规子群。
2. **找出 2 阶子群 $N$**：2 阶子群必须由单位元和一个 2 阶元组成。检查发现 $(1, f_1) \cdot (1, f_1) = (0, f_1)$，故存在唯一的 2 阶正规子群：
   $$
   N = \{(0, f_1),\ (1, f_1)\}.
   $$
3. **列出全部左陪集**：$|G/N| = 6 / 2 = 3$ 个陪集：
   - $N_1 = N = \{(0, f_1),\ (1, f_1)\}$
   - $N_2 = (0, f_2)N = \{(0, f_2),\ (1, f_2)\}$
   - $N_3 = (0, f_3)N = \{(0, f_3),\ (1, f_3)\}$
4. **写出 $G/N$ 运算表**（挑代表元相乘即可，如 $N_2 \cdot N_3 = (0, f_2)(0, f_3)N = (0, f_1)N = N_1$）：

| $\cdot$ | $N_1$ | $N_2$ | $N_3$ |
| :-----: | :---: | :---: | :---: |
|  $N_1$  | $N_1$ | $N_2$ | $N_3$ |
|  $N_2$  | $N_2$ | $N_3$ | $N_1$ |
|  $N_3$  | $N_3$ | $N_1$ | $N_2$ |

---

## 4. 同态核与群同态基本定理（Kernel & Fundamental Homomorphism Theorem）

### 4.1 同态核（Kernel of a Homomorphism）

设 $f : (G, *) \to (G', *')$ 是一个群同态（Group Homomorphism），$e'$ 是目标群 $G'$ 的单位元。把 $G$ 中所有**被 $f$ 映射到 $e'$ 的元素**收集起来，称为 $f$ 的**同态核（Kernel）**：

$$
\boxed{\ker(f) = \{x \in G \mid f(x) = e'\}}.
$$

**三条必背核心性质**：

1. **$\ker(f)$ 一定是 $G$ 的正规子群**（$\ker(f) \trianglelefteq G$）。
   - _简短验证_：
     - 非空：$f(e) = e' \Rightarrow e \in \ker(f)$；
     - 封闭与逆元：$x, y \in \ker(f) \Rightarrow f(x*y) = e'*'e' = e'$，$f(x^{-1}) = (f(x))^{-1} = e'$；
     - 正规性：$\forall a \in G, n \in \ker(f)$，$f(a n a^{-1}) = f(a) e' f(a)^{-1} = e' \Rightarrow a n a^{-1} \in \ker(f)$。
2. **$f$ 是单射（Injective）当且仅当 $\ker(f) = \{e\}$**（判定同构时极好用）。
3. **群同态基本定理（Fundamental Homomorphism Theorem）**：若 $f : G \to G'$ 是**满同态（Onto Homomorphism）**（或对像集 $\text{Im}(f)$ 而言），则商群与像同构：
   $$
   \boxed{G / \ker(f) \cong \text{Im}(f)}
   $$
   （若 $f$ 是满射，即 $G / \ker(f) \cong G'$）。

### 4.2 考场完整例题（19–20 期中 Q8 原题）

**题意**：设 $f : (\mathbb{Z}, +) \to (\mathbb{Z}_2, +_2)$ 定义为 $f(x) = x \bmod 2$（其中 $\mathbb{Z}_2 = \{0, 1\}$）。
(a) 证明 $f$ 是群同态；(b) 求 $\ker(f)$；(c) 写出商群 $\mathbb{Z} / \ker(f)$ 的运算表。

**标准满分写法**：

- **(a) 证明同态**：对任意 $x, y \in \mathbb{Z}$，
  $$
  f(x + y) = (x + y) \bmod 2 = \bigl((x \bmod 2) + (y \bmod 2)\bigr) \bmod 2 = f(x) +_2 f(y).
  $$
  故 $f$ 是 $(\mathbb{Z}, +)$ 到 $(\mathbb{Z}_2, +_2)$ 的群同态。
- **(b) 求同态核**：$\mathbb{Z}_2$ 的单位元是 $0$，因此
  $$
  \ker(f) = \{x \in \mathbb{Z} \mid x \bmod 2 = 0\} = 2\mathbb{Z} = \{2k \mid k \in \mathbb{Z}\}
  $$
  （全体偶数构成的集合）。
- **(c) 商群 $\mathbb{Z} / 2\mathbb{Z}$ 运算表**：陪集共 2 个：$[0] = 2\mathbb{Z}$（偶数类）和 $[1] = 1 + 2\mathbb{Z}$（奇数类），运算表为：

|  $+$  | $[0]$ | $[1]$ |
| :---: | :---: | :---: |
| $[0]$ | $[0]$ | $[1]$ |
| $[1]$ | $[1]$ | $[0]$ |

（由群同态基本定理，$\mathbb{Z} / 2\mathbb{Z} \cong \mathbb{Z}_2$。）

---

## 5. 本讲英文核心术语速查

| 英文术语            | 中文含义     | 常见英文题干问法                                                |
| :------------------ | :----------- | :-------------------------------------------------------------- |
| Product group       | 直积群       | `Construct the operation table of the product group G = B × S`  |
| Left / Right coset  | 左 / 右陪集  | `Find all left cosets of H in G`                                |
| Lagrange's theorem  | 拉格朗日定理 | `The order of any subgroup divides the order of the group`      |
| Normal subgroup     | 正规子群     | `Determine whether there exists a normal subgroup N of order 2` |
| Quotient group      | 商群         | `Write down the operation table of the quotient group G/N`      |
| Congruence relation | 同余关系     | `Prove that R is a congruence relation on G`                    |
| Kernel ($\ker(f)$)  | 同态核       | `Find ker(f) and the operation table of G/ker(f)`               |

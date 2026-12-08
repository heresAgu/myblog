---
title: '深度学习与 NLP：从神经网络到 Transformer 和多模态'
description: '汇集 2026 年 5—7 月的神经网络、PyTorch、RNN、Transformer、BERT、ViT、CLIP 与 LLaMA 学习笔记。'
date: 2026-05-30
updatedDate: 2026-07-13
tags:
  - deep-learning
  - 基础与模型
type: note
status: ready
order: 1
---

本篇按阅读顺序合并 11 份原笔记。正文保留当时的学习记录；日期采用原文件时间，模型与 API 的描述对应当时的版本。

<span id="part-1"></span>

## 1. 神经网络基础

> 原写作日期：2026-05-30 · 原稿更新：2026-06-01

> 本文档基于《人工智能引论-04-神经网络基础算法》整理，面向深度学习初学者。

---

### 1. 从机器学习到深度学习

#### AI 能力的演进路径

人工智能 (AI) → 机器学习 (ML) → 深度学习 (DL) → 基础模型 (FM) → 大语言模型 (LLM) → Agent

- **机器学习**：数据驱动，基于算法，需要手动特征工程
- **深度学习**：使用人工神经网络自动学习特征
- **基础模型**：基于 Transformer 的大规模预训练模型

#### 机器学习 vs 深度学习

总结看 深度学习是机器学习的一种类型
机器学习大致分为监督学习和无监督学习（当然还有更加细分的分法）
而前者是在已知分类标准和结果的情况下进行训练得到结果，后者是自行通过数据的特点（或再利用核函数）进行自主区分
这两者在文本上表现良好
而我们现在有音频，视频，图片等文件，机器学习的效率显然不满足这种复杂内容的分类（svm，决策树等分类方法）
因此 深度学习是一种模拟神经网络的类似的学习方法 与传统机器学习方法完全不同

---

### 2. 人工神经元

#### 2.1 从生物到人工

生物神经元有两个基本状态：**兴奋** 和 **抑制**。

人工神经元模拟这一机制：
`
输入 → [权重加权求和] → [激活函数] → 输出
                           ↑
                         偏置 b`

#### 2.2 数学表达

`
净输入：net = w1*x1 + w2*x2 + ... + wn*xn + b
输出：   o = f(net)     （f 为激活函数）
其中，w是每个参数的权重 x是上一层得到的权重 b是偏置 以防数值全部都过大或过小
而激活函数是为了将数据压缩到0-1之间`

**向量形式**：

- 输入向量 x = [x0, x1, ..., xn]（x0 = 1）
- 权重向量 w = [w0, w1, ..., wn]（w0 = b）
- 净输入 net = w · x（点积）
- 输出 o = f(net）

> 一个神经元本质上是一个**参数可学习的智能函数**

---

### 3. 激活函数

为什么需要激活函数：实际上，在上一轮得到的数据，范围并不在0-1之间，可以是负数也可以是正数
而激活函数将数据范围缩小到0-1之间 便于下一次计算权重

#### 常见激活函数

| 函数 | 公式 | 输出范围 | 特点 |
| Sign | f(x)=1或-1 | {-1,1} | 不可导，无法梯度下降 |
| **Sigmoid** | 1/(1+e^-x) | (0,1) | 平滑可导，两端梯度饱和 |
| Tanh | (e^x-e^-x)/(e^x+e^-x) | (-1,1) | 均值0，仍有梯度饱和 |
| **ReLU** | max(0,x) | [0,+∞) | 计算快，缓解梯度消失 |
| **Softmax** | e^xi/Sum e^xj | (0,1）和为1 | 多分类输出层 |

#### 选择建议

| 激活函数 | 位置   | 场景               |
| -------- | ------ | ------------------ |
| ReLU     | 隐藏层 | 大多数情况（默认） |
| Sigmoid  | 输出层 | 二分类             |
| Softmax  | 输出层 | 多分类             |
| Tanh     | 隐藏层 | RNN 等特殊场景     |

---

### 4. 神经网络的结构

#### 4.1 三要素

1. **激活规则**：输入到输出的映射，一般为非线性函数
2. **拓扑结构**：神经元之间的连接方式
3. **学习算法**：通过训练数据自动学习参数

#### 4.2 网络结构示意

`
输入层 → 隐藏层1 → 隐藏层2 → ... → 输出层`

#### 4.3 横向 vs 纵向扩展

- **横向**：增加每层神经元数 → 识别更多模式
- **纵向（更深）**：增加层数 → 组合低级特征为高级特征

---

### 5. 损失函数

#### 5.1 作用

衡量网络输出与真实标签的差距。训练的目标是最小化损失函数。

#### 5.2 误差平方和 (SSE)

单个样本：$E(w) = 1/2 × Σ(tk - ok)²$
所有样本：$E(w) = 1/N × ΣΣ(tk_d - ok_d)²$

- tk：希望输出（真实标签）
- ok：实际输出（网络预测）

---

### 6. 梯度下降法

#### 6.1 核心思想

求解损失函数最小值。权重沿**梯度反方向**迭代更新。

$$
w(t+1) = w(t) - η · ∇E(w)
$$

$$
∇E(w) = (∂E/∂w1, ∂E/∂w2, ..., ∂E/∂wn)  →  梯度（偏导数集合）
$$

$$
η：学习率（步长）
$$

#### 6.2 学习率的影响

| 学习率 | 后果                     |
| ------ | ------------------------ |
| 太大   | 在最优值附近震荡，不收敛 |
| 太小   | 收敛极慢                 |
| 合适   | 稳步下降至最优           |

#### 6.3 三种梯度下降算法

| 算法               | 每次更新用多少样本 | 特点       |
| ------------------ | ------------------ | ---------- |
| 批量梯度下降 (BGD) | 全部样本           | 准确但慢   |
| 随机梯度下降 (SGD) | 1个随机样本        | 快但有噪声 |
| **小批量梯度下降** | 一批样本（32/64）  | 最常用     |

---

### 7. 反向传播算法 (BP)

#### 7.1 是什么

**误差反向传播算法**，训练神经网络的核心算法。解决如何高效计算损失函数对每个权重的偏导数的问题。

#### 7.2 算法步骤

1. 输入一个样本，前向计算所有神经元输出
2. 计算输出层误差信号 δk
3. 用 δk 更新输出层权重
4. 将 δk 反向传播到隐藏层，计算 δh
5. 用 δh 更新隐藏层权重
6. 重复直到传播到输入层

首先需要明确 我们在反向传播算法中，不能直接对上一层的信号强度进行修改，我们能修改的是上一层的权重
当我们在第二步得到误差函数结果后 根据差距的大小 对上一层的权重（还有偏置）进行微调
然后 通过分析上一层信号与这一层的关系 判断上一层信号的误差
这个误差又像输出层的误差函数一样 开始调节更前一层的权重
一步一步往前 直到输入层的权重

#### 7.3 关键公式

$$
输出层：δk = (tk - ok) × ok × (1 - ok)
$$

$$
隐藏层：δh = oh × (1 - oh) × Σ(w_kh × δk)
$$

$$
权重更新：Δw_jk = η × oj × δk
$$

- $ok(1-ok)$：Sigmoid 的导数
- 隐藏层 $δ$ 把上游所有神经元的误差加权求和传回来

---

### 8. 为什么选深网络而不是胖网络？

#### 8.1 问题

相同参数量，选层数多（深）还是每层宽（胖）？

#### 8.2 直观理解：长发/短发分类

对四类分类：长发女、长发男、短发女、短发男

- **胖网络**：一层直接分四类 → 某些类别样本少，学不好
- **深网络**：第一层分性别和头发长度（子任务样本充足），第二层组合

优势：模块化、样本平衡、鲁棒性强

#### 8.3 历史数据

| 模型      | 年份 | 层数 | Top-5 错误率 |
| --------- | ---- | ---- | ------------ |
| AlexNet   | 2012 | 8    | 16.4%        |
| VGG       | 2014 | 19   | 7.3%         |
| GoogleNet | 2014 | 22   | 6.7%         |
| ResNet    | 2015 | 152  | 3.57%        |

> 结论：更深的网络 + 特殊结构（如残差连接）大幅提升性能。

---

### 9. 总结

#### 核心流程

`
收集标注数据 → 定义损失函数 → 梯度下降法 → 反向传播 (BP) → 更新权重 → 收敛`

#### 一句话

> **神经网络 = 大量神经元 + 非线性激活函数 + 分层连接** > **训练 = 前向传播 → 反向传播计算梯度 → 梯度下降更新权重**

#### 思考题

1. 胖网络和深网络，哪种更好？为什么？
2. ReLU 替代 Sigmoid 后，BP 公式怎么变？
3. 学习率太大或太小分别有什么后果？

---

> _本笔记基于课程讲义《人工智能引论-04-神经网络基础算法》整理_

---

<span id="part-2"></span>

## 2. PyTorch 核心操作

> 原写作日期：2026-06-05

> 本节为原文件中的 PyTorch 操作摘录，保留示例与原有参考链接。

原文档参考链接：

- [小白学 PyTorch 系列：这一次，我准备了 20节 PyTorch 中文课程](https://blog.csdn.net/qq_34160248/article/details/135232632)
- [小白学 PyTorch 系列：54个超强 pytorch 操作](https://blog.csdn.net/qq_34160248/article/details/135326197)
- [小白学 PyTorch 系列：9个技巧让你的 PyTorch 模型训练飞快！](https://blog.csdn.net/qq_34160248/article/details/135308094)
- [小白学 PyTorch 系列：PyTorch 进阶指南，10个必须知道的原则](https://blog.csdn.net/qq_34160248/article/details/135280084)
- [小白学 PyTorch 系列：Pytorch，16个超强转换函数全总结！！](https://blog.csdn.net/qq_34160248/article/details/135196960)
- [小白学 PyTorch 系列：手把手教你使用 PyTorch 搭建神经网络](https://blog.csdn.net/qq_34160248/article/details/135196309)
- [小白学 PyTorch 系列：Keras 3.0发布：全面拥抱 PyTorch](https://blog.csdn.net/qq_34160248/article/details/135307848)

#### 张量创建和基本操作

张量类似于 NumPy 的数组，但具有额外的功能，如自动求导（automatic differentiation）和 GPU 加速。

下面是在 PyTorch 中创建张量和进行基本操作的详细介绍。

##### 1. 张量的创建

**从 Python 列表或 NumPy 数组创建张量：**

```python
import torch
import numpy as np

# 从列表创建张量
tensor_from_list = torch.tensor([1, 2, 3])

# 从 NumPy 数组创建张量
numpy_array = np.array([4, 5, 6])
tensor_from_numpy = torch.tensor(numpy_array)
```

**使用特定值创建张量：**

```python
# 创建全零张量
zeros_tensor = torch.zeros((3, 4))

# 创建全一张量
ones_tensor = torch.ones((2, 2))

# 创建指定范围的张量
range_tensor = torch.arange(0, 10, 2)

# 创建均匀分布的张量
uniform_tensor = torch.rand((3, 3))

# 创建正态分布的张量
normal_tensor = torch.randn((2, 2))
```

**使用特定形状的张量：**

```python
# 创建未初始化的张量
uninitialized_tensor = torch.empty((2, 2))

# 创建与现有张量相同形状的张量
like_tensor = torch.ones_like(zeros_tensor)
```

##### 2. 张量的基本操作

**索引和切片：**

```python
# 获取张量中的特定元素
element = tensor_from_list[1]

# 切片操作
sliced_tensor = tensor_from_list[1:3]
```

**张量的形状操作：**

```python
# 获取张量的形状
shape = tensor_from_list.shape

# 改变张量的形状
reshaped_tensor = tensor_from_list.view(1, 3)

# 转置张量
transposed_tensor = tensor_from_list.t()
```

**数学运算：**

```python
# 加法
sum_tensor = tensor_from_list + tensor_from_numpy

# 乘法
product_tensor = torch.matmul(zeros_tensor, ones_tensor)

# 广播操作
broadcasted_tensor = tensor_from_list * 2
```

这些功能使得 PyTorch 成为深度学习领域的一流选择，因为它提供了方便、灵活且高效的工具来处理张量和构建神经网络模型。

#### 自动求导

PyTorch中的自动求导（Autograd）允许用户自动计算张量的梯度，而无需手动编写反向传播算法。

Autograd的核心是计算图（computational graph），它记录了计算张量的操作，并在需要时能够生成梯度。

##### 1. 张量的`requires_grad`属性

在创建张量时，可以通过设置`requires_grad`属性为True来指示PyTorch跟踪对该张量的操作，从而构建计算图。

```python
import torch

# 创建一个需要梯度的张量
x = torch.tensor([1.0, 2.0], requires_grad=True)
```

##### 2. 张量操作和计算图

一旦设置了`requires_grad=True`，PyTorch将自动追踪对该张量的所有操作，构建一个计算图。这个计算图记录了张量之间的关系和操作。

```python
y = x + 2
z = y * y * 3
out = z.mean()
```

上述例子中，`y`、`z` 和 `out` 都是通过对 `x` 进行操作得到的新张量，这些操作构成了计算图。

##### 3. 计算梯度

一旦有了计算图，可以调用 `backward()` 方法计算梯度。梯度计算完成后，可以通过张量的 `grad` 属性获取梯度值。

```python
out.backward()  # 计算梯度

# 获取梯度
print(x.grad)
```

##### 4. 阻止梯度追踪

在某些情况下，可能需要阻止PyTorch对某些操作的梯度追踪，可以使用 `torch.no_grad()` 上下文管理器或者在张量上使用 `.detach()` 方法。

```python
with torch.no_grad():
    # 不追踪梯度的操作
    y = x + 2

# 或者
z = y.detach()
```

##### 5. 使用`with torch.autograd.set_grad_enabled(False):`控制梯度计算

在某些情况下，可能需要在一段代码中关闭梯度计算，可以使用上下文管理器 `torch.autograd.set_grad_enabled`。

```python
with torch.autograd.set_grad_enabled(False):
    # 在此处的操作不会被追踪，也不会计算梯度
    y = x + 2
```

##### 6. 示例：使用自动求导进行优化

```python
import torch.optim as optim

# 定义一个变量并设置需要梯度
x = torch.tensor([1.0, 2.0], requires_grad=True)

# 定义一个优化器（例如梯度下降）
optimizer = optim.SGD([x], lr=0.01)

# 在循环中执行优化步骤
for _ in range(100):
    y = x + 2
    loss = y[0] * y[1]  # 这里定义了一个简单的损失函数

    optimizer.zero_grad()  # 清零梯度
    loss.backward()  # 计算梯度
    optimizer.step()  # 更新参数

# 查看优化后的结果
print(x)
```

这个例子演示了如何使用自动求导来执行优化步骤，通过反向传播计算梯度并使用优化器更新参数。

总体而言，PyTorch中的自动求导提供了一个方便的工具，使得深度学习的模型训练变得更加简单和高效。

#### 神经网络层

在 PyTorch 中，`nn.Module` 是构建神经网络模型的基础类。`nn.Module` 提供了一个模块化和灵活的方式来组织复杂的神经网络结构。通过继承 `nn.Module` 类，可以创建自定义的神经网络层、模型或整个神经网络。

##### 1. **创建一个简单的神经网络层**

```python
import torch
import torch.nn as nn

class SimpleLayer(nn.Module):
    def __init__(self, input_size, output_size):
        super(SimpleLayer, self).__init__()
        self.linear = nn.Linear(input_size, output_size)
        self.relu = nn.ReLU()

    def forward(self, x):
        x = self.linear(x)
        x = self.relu(x)
        return x
```

上面的例子中，`SimpleLayer` 继承自 `nn.Module`，并定义了一个包含线性层（`nn.Linear`）和激活函数 ReLU 的简单神经网络层。`forward` 方法定义了前向传播的计算过程。

##### 2. **构建更复杂的模型**

可以通过将多个神经网络层组合在一起构建更复杂的模型。下面是一个简单的多层感知机 (MLP) 的例子：

```python
class MLP(nn.Module):
    def __init__(self, input_size, hidden_size, output_size):
        super(MLP, self).__init__()
        self.layer1 = SimpleLayer(input_size, hidden_size)
        self.layer2 = SimpleLayer(hidden_size, output_size)

    def forward(self, x):
        x = self.layer1(x)
        x = self.layer2(x)
        return x
```

##### 3. **模块的嵌套和子模块**

`nn.Module` 支持嵌套和包含其他 `nn.Module` 实例，这有助于构建更复杂的神经网络。子模块会自动跟踪其参数和梯度。

```python
class ComplexModel(nn.Module):
    def __init__(self):
        super(ComplexModel, self).__init__()
        self.layer1 = SimpleLayer(10, 20)
        self.layer2 = MLP(20, 30, 5)

    def forward(self, x):
        x = self.layer1(x)
        x = self.layer2(x)
        return x
```

##### 4. **访问模块的参数**

通过 `named_parameters()` 或 `parameters()` 方法可以访问模块中的所有参数。

```python
model = ComplexModel()
for name, param in model.named_parameters():
    print(f"{name}: {param.size()}")
```

##### 5. **模型的保存和加载**

可以使用 `torch.save` 保存模型的状态字典，并使用 `torch.load` 加载模型。

```python
# 保存模型
torch.save(model.state_dict(), 'model.pth')

# 加载模型
loaded_model = ComplexModel()
loaded_model.load_state_dict(torch.load('model.pth'))
```

##### 6. **模型的设备移动**

可以使用 `to` 方法将模型移动到指定的设备，例如 GPU。

```python
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
model.to(device)
```

##### 7. **自定义层和操作**

可以通过继承 `nn.Module` 类创建自定义的神经网络层和操作，例如自定义的激活函数、损失函数等。

这些功能使得 `nn.Module` 成为 PyTorch 中构建和组织神经网络的核心工具之一。通过模块化的设计，可以更灵活地搭建、训练和调整复杂的神经网络结构。

#### 优化器

在 PyTorch 中，优化器（Optimizer）是用于更新神经网络模型参数的工具。优化器基于模型参数的梯度信息来调整参数，从而最小化或最大化某个损失函数。PyTorch 提供了多种优化器，包括随机梯度下降（SGD）、Adam、RMSprop 等。

##### 1. **SGD 优化器**

随机梯度下降是最基本的优化算法之一。在 PyTorch 中，可以使用 `torch.optim.SGD` 类来创建 SGD 优化器。

```python
import torch
import torch.optim as optim

# 定义模型和损失函数
model = ...
criterion = ...

# 定义 SGD 优化器
optimizer = optim.SGD(model.parameters(), lr=0.01)
```

##### 2. **Adam 优化器**

Adam 是一种自适应学习率的优化算法，它在训练深度学习模型时表现良好。在 PyTorch 中，可以使用 `torch.optim.Adam` 类来创建 Adam 优化器。

```python
# 定义 Adam 优化器
optimizer = optim.Adam(model.parameters(), lr=0.001)
```

##### 3. **RMSprop 优化器**

RMSprop（Root Mean Square Propagation）是另一种自适应学习率的优化算法。在 PyTorch 中，可以使用 `torch.optim.RMSprop` 类来创建 RMSprop 优化器。

```python
# 定义 RMSprop 优化器
optimizer = optim.RMSprop(model.parameters(), lr=0.001)
```

##### 4. **设置学习率**

可以通过 `lr` 参数来设置优化器的学习率。

```python
optimizer = optim.SGD(model.parameters(), lr=0.01)
```

##### 5. **梯度清零**

在每个训练步骤之前，通常需要清零梯度。可以使用 `zero_grad()` 方法来实现。

```python
optimizer.zero_grad()
```

##### 6. **梯度更新**

使用优化器的 `step()` 方法来更新模型参数。

```python
loss.backward()  # 计算梯度
optimizer.step()  # 更新参数
```

##### 7. **动态调整学习率**

PyTorch 提供了一些学习率调整策略，如学习率衰减、余弦退火等。可以使用 `torch.optim.lr_scheduler` 模块来实现。

```python
from torch.optim import lr_scheduler

# 创建学习率衰减策略
scheduler = lr_scheduler.StepLR(optimizer, step_size=5, gamma=0.1)

# 在训练循环中使用
for epoch in range(num_epochs):
    # 训练模型
    ...

    # 更新学习率
    scheduler.step()
```

##### 8. **自定义优化器**

可以通过继承 `torch.optim.Optimizer` 类来创建自定义的优化器。

```python
class CustomOptimizer(optim.Optimizer):
    def __init__(self, params, lr=0.01):
        defaults = dict(lr=lr)
        super(CustomOptimizer, self).__init__(params, defaults)

    def step(self, closure=None):
        # 自定义的优化步骤
        ...
```

优化器是深度学习训练过程中关键的组件之一，选择适当的优化器和学习率策略对于模型的性能至关重要。PyTorch 提供了丰富的优化器和学习率调整工具，使得用户能够根据具体问题选择合适的训练策略。

#### 损失函数（Loss Function）

损失函数（Loss Function）用于度量模型输出与真实标签之间的差异，是训练神经网络时优化的目标。

PyTorch 提供了多种损失函数，适用于不同类型的任务，如分类、回归等。

##### 1. **均方误差损失（Mean Squared Error, MSE）**

均方误差是回归任务中常用的损失函数，计算模型输出与真实标签之间的平方差的平均值。

```python
import torch.nn as nn

criterion = nn.MSELoss()
```

##### 2. **交叉熵损失（Cross-Entropy Loss）**

交叉熵损失是分类任务中常用的损失函数，适用于多类别分类问题。

```python
criterion = nn.CrossEntropyLoss()
```

##### 3. **二元交叉熵损失（Binary Cross-Entropy Loss）**

二元交叉熵损失通常用于二分类问题，其中每个样本属于两个类别之一。

```python
criterion = nn.BCELoss()
```

##### 4. **二元交叉熵损失（带权重）**

可以为每个类别设置不同的权重，以处理类别不平衡的问题。

```python
weights = torch.tensor([weight_class_0, weight_class_1])
criterion = nn.BCEWithLogitsLoss(pos_weight=weights)
```

##### 5. **K-L 散度损失（Kullback-Leibler Divergence Loss）**

适用于度量两个概率分布之间的差异，通常用于生成对抗网络（GANs）。

```python
criterion = nn.KLDivLoss()
```

##### 6. **三元组损失（Triplet Margin Loss）**

在训练人脸识别等任务时，可以使用三元组损失来确保相同类别样本之间的距离小于不同类别样本之间的距离。

```python
from torch.nn.functional import triplet_margin_loss

criterion = triplet_margin_loss
```

##### 7. **自定义损失函数**

可以通过继承 `nn.Module` 类创建自定义的损失函数，实现自定义的损失计算逻辑。

```python
import torch

class CustomLoss(nn.Module):
    def __init__(self, weight):
        super(CustomLoss, self).__init__()
        self.weight = weight

    def forward(self, output, target):
        loss = torch.mean((output - target) ** 2)
        return self.weight * loss
```

##### 8. **使用损失函数进行训练**

在训练循环中，通过计算模型输出与真实标签的损失，并调用反向传播和优化器更新参数来训练模型。

```python
output = model(inputs)
loss = criterion(output, labels)

optimizer.zero_grad()
loss.backward()
optimizer.step()
```

选择适当的损失函数取决于任务类型和数据特性。通常，可以根据任务的性质和输出的特点选择合适的损失函数。

#### 数据加载与预处理

在 PyTorch 中，数据加载与预处理是深度学习中非常重要的一部分，它涉及到将原始数据加载到模型中并进行适当的预处理，以便用于训练和测试。PyTorch 提供了 `torch.utils.data` 模块来实现数据加载和预处理，同时可以使用 `torchvision` 提供的一些工具进行常见的图像处理。

##### 1. **数据集的定义**

在 PyTorch 中，通常通过创建一个自定义的数据集类来加载数据。自定义数据集需要继承自 `torch.utils.data.Dataset`，并实现 `__len__` 和 `__getitem__` 方法。

```python
from torch.utils.data import Dataset

class CustomDataset(Dataset):
    def __init__(self, data, labels, transform=None):
        self.data = data
        self.labels = labels
        self.transform = transform

    def __len__(self):
        return len(self.data)

    def __getitem__(self, idx):
        sample = {'data': self.data[idx], 'label': self.labels[idx]}

        if self.transform:
            sample = self.transform(sample)

        return sample
```

##### 2. **数据加载器**

数据加载器是 PyTorch 中用于批量加载数据的工具。通过创建一个数据加载器，可以方便地在模型训练中迭代地获取批量数据。

```python
from torch.utils.data import DataLoader

# 创建数据集
dataset = CustomDataset(data, labels, transform=...)

# 创建数据加载器
dataloader = DataLoader(dataset, batch_size=64, shuffle=True)
```

##### 3. **预处理与转换**

可以使用 `torchvision.transforms` 中的预处理函数对数据进行常见的预处理，例如缩放、裁剪、旋转等。

```python
from torchvision import transforms

# 定义转换
transform = transforms.Compose([
    transforms.Resize((256, 256)),
    transforms.RandomCrop((224, 224)),
    transforms.RandomHorizontalFlip(),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.5, 0.5, 0.5], std=[0.5, 0.5, 0.5])
])

# 将转换应用于数据集
dataset = CustomDataset(data, labels, transform=transform)
```

##### 4. **使用预训练模型**

如果使用了预训练的模型，可能需要采用与训练时相同的预处理方式。`torchvision.transforms` 中也提供了用于预训练模型的一些标准预处理方法。

```python
from torchvision import transforms

# 使用 ImageNet 预训练模型的标准化参数
preprocess = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])
```

##### 5. **数据加载与迭代**

通过数据加载器，可以在训练循环中方便地迭代加载批量的数据。

```python
for batch in dataloader:
    inputs, labels = batch['data'], batch['label']
    # 进行模型训练
```

##### 6. **使用预训练模型**

当使用预训练模型时，通常需要使用与预训练时相同的数据预处理方式。`torchvision.transforms` 中提供了一些用于预训练模型的标准预处理方法。

```python
from torchvision import transforms

# 使用 ImageNet 预训练模型的标准化参数
preprocess = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])
```

这些步骤提供了一个基本的数据加载与预处理的框架。根据实际问题和数据特点，可能需要进行更复杂的数据处理。

#### 模型保存与加载

在 PyTorch 中，模型的保存与加载是训练深度学习模型中重要的一部分。模型的保存使得可以在训练过程中保存中间结果或在训练结束后保存最终模型，而模型的加载则允许在其他地方或其他时间使用已经训练好的模型。

##### 1. **模型的保存**

在 PyTorch 中，可以使用 `torch.save` 函数保存模型的状态字典（state_dict）或整个模型。状态字典包含了模型的参数和其他相关信息。

```python
import torch
import torch.nn as nn

# 定义模型
class SimpleModel(nn.Module):
    def __init__(self):
        super(SimpleModel, self).__init__()
        self.fc = nn.Linear(10, 1)

model = SimpleModel()

# 保存模型的状态字典
torch.save(model.state_dict(), 'model_state.pth')

# 保存整个模型（包括结构和参数）
torch.save(model, 'model.pth')
```

##### 2. **模型的加载**

使用 `torch.load` 函数加载模型的状态字典或整个模型。

```python
# 加载模型的状态字典
loaded_state_dict = torch.load('model_state.pth')
model.load_state_dict(loaded_state_dict)

# 加载整个模型
loaded_model = torch.load('model.pth')
```

##### 3. **跨设备加载模型**

如果在训练时使用了 GPU，而在加载时想切换到 CPU，可以使用 `map_location` 参数。

```python
# 在 CPU 上加载 GPU 上保存的模型
loaded_model = torch.load('model.pth', map_location=torch.device('cpu'))
```

##### 4. **保存与加载模型的结构和参数**

在保存整个模型时，模型的结构和参数都会被保存。

```python
# 保存整个模型（包括结构和参数）
torch.save(model, 'model.pth')

# 加载整个模型
loaded_model = torch.load('model.pth')
```

##### 5. **保存与加载模型的结构**

如果只想保存和加载模型的结构而不包含参数，可以使用 `torch.save` 时设置 `save_model_obj=False`。

```python
# 保存模型结构
torch.save(model, 'model_structure.pth', save_model_obj=False)

# 加载模型结构
loaded_model_structure = torch.load('model_structure.pth')
```

##### 6. **只保存和加载模型参数**

如果只想保存和加载模型参数而不包含模型结构，可以使用 `torch.save` 时设置 `save_model_obj=False`。

```python
# 保存模型参数
torch.save(model.state_dict(), 'model_parameters.pth')

# 加载模型参数
loaded_parameters = torch.load('model_parameters.pth')
model.load_state_dict(loaded_parameters)
```

以上是在 PyTorch 中保存与加载模型的基本方法。在实际应用中，还可以结合其他工具，如 `torch.optim` 优化器状态字典的保存与加载，以便在恢复训练时继续优化过程。

#### 学习率调整

在深度学习中，学习率调整是优化算法的关键部分之一。PyTorch 提供了 `torch.optim.lr_scheduler` 模块来实现各种学习率调整策略。

##### 1. **StepLR 学习率调整**

`StepLR` 是一种简单的学习率调整策略，每经过一定的步数，将学习率按照给定的因子进行衰减。

```python
import torch.optim as optim
from torch.optim import lr_scheduler

# 定义优化器
optimizer = optim.SGD(model.parameters(), lr=0.01)

# 定义学习率调整策略
scheduler = lr_scheduler.StepLR(optimizer, step_size=5, gamma=0.1)

# 在训练循环中使用
for epoch in range(num_epochs):
    # 训练模型
    ...

    # 更新学习率
    scheduler.step()
```

##### 2. **MultiStepLR 学习率调整**

`MultiStepLR` 是在预定义的多个时间点降低学习率的策略。

```python
scheduler = lr_scheduler.MultiStepLR(optimizer, milestones=[10, 20, 30], gamma=0.1)
```

##### 3. **ExponentialLR 学习率调整**

`ExponentialLR` 对学习率进行指数衰减。

```python
scheduler = lr_scheduler.ExponentialLR(optimizer, gamma=0.9)
```

##### 4. **CosineAnnealingLR 学习率调整**

`CosineAnnealingLR` 使用余弦退火函数来调整学习率。

```python
scheduler = lr_scheduler.CosineAnnealingLR(optimizer, T_max=10)
```

##### 5. **LambdaLR 学习率调整**

`LambdaLR` 允许使用任意的学习率调整函数。

```python
scheduler = lr_scheduler.LambdaLR(optimizer, lr_lambda=lambda epoch: 0.95 ** epoch)
```

##### 6. **ReduceLROnPlateau 学习率调整**

`ReduceLROnPlateau` 在验证集上监测指标，当指标不再提升时降低学习率。

```python
scheduler = lr_scheduler.ReduceLROnPlateau(optimizer, mode='min', factor=0.1, patience=5, verbose=True)
```

##### 7. **使用学习率调整器**

在训练循环中使用学习率调整器。

```python
for epoch in range(num_epochs):
    # 训练模型
    ...

    # 更新学习率
    scheduler.step(validation_loss)  # 如果使用 ReduceLROnPlateau
```

##### 8. **学习率调整的参数**

在学习率调整中，有一些参数是常用的：

- `optimizer`: 优化器，可以通过 `optim.SGD`、`optim.Adam` 等创建。
- `step_size`（对于 `StepLR` 和 `MultiStepLR`）: 学习率衰减的步数。
- `gamma`: 学习率衰减的因子。
- `milestones`（对于 `MultiStepLR`）: 多步学习率衰减的时间点。
- `T_max`（对于 `CosineAnnealingLR`）: 一个周期的迭代次数。
- `lr_lambda`（对于 `LambdaLR`）: 自定义学习率衰减函数。
- `mode`（对于 `ReduceLROnPlateau`）: 监测指标的模式，可以是 `'min'`、`'max'` 或 `'auto'`。

选择适当的学习率调整策略对于模型的性能非常关键。在实践中，通常需要进行一些实验以确定最佳的学习率调整策略和参数。

#### 模型评估

模型评估是在训练之后对模型性能进行定量评估的过程。评估模型涉及到使用验证集或测试集上的数据进行推理，并计算模型在这些数据上的性能指标，如准确率、精确度、召回率等。

##### 1. **设置模型为评估模式**

在进行模型评估之前，需要将模型切换到评估模式，即使用 `eval()` 方法。这会关闭 Dropout 等训练时使用的一些特定行为。

```python
model.eval()
```

##### 2. **使用验证集或测试集进行推理**

通过遍历验证集或测试集，使用模型进行推理。

```python
model.eval()

with torch.no_grad():
    for inputs, labels in dataloader:
        outputs = model(inputs)
        # 进行后续处理..
```

##### 3. **计算性能指标**

根据任务类型和需求，选择合适的性能指标进行计算。以下是一些常见的性能指标：

- **准确率（Accuracy）：**

  ```python
  correct = (predicted == labels).sum().item()
  total = labels.size(0)
  accuracy = correct / total
  ```

- **精确度（Precision）：**

  ```python
  from sklearn.metrics import precision_score
  precision = precision_score(labels, predicted, average='weighted')
  ```

- **召回率（Recall）：**

  ```python
  from sklearn.metrics import recall_score
  recall = recall_score(labels, predicted, average='weighted')
  ```

- **F1 分数（F1 Score）：**

  ```python
  from sklearn.metrics import f1_score
  f1 = f1_score(labels, predicted, average='weighted')
  ```

##### 4. **混淆矩阵（Confusion Matrix）**

混淆矩阵是一个很有用的工具，可以展示模型在每个类别上的性能。

```python
from sklearn.metrics import confusion_matrix
conf_matrix = confusion_matrix(labels, predicted)
```

##### 5. **模型性能可视化**

通过绘制 ROC 曲线、学习曲线等图表，可以更直观地了解模型的性能。

```python
import matplotlib.pyplot as plt

# 绘制 ROC 曲线等
```

##### 6. **完整的评估过程示例**

```python
model.eval()

total_correct = 0
total_samples = 0

with torch.no_grad():
    for inputs, labels in dataloader:
        outputs = model(inputs)
        _, predicted = torch.max(outputs, 1)

        total_correct += (predicted == labels).sum().item()
        total_samples += labels.size(0)

accuracy = total_correct / total_samples
print(f'Accuracy: {accuracy}')
```

##### 7. **注意事项**

- 在评估过程中，确保使用 `torch.no_grad()` 来关闭梯度计算，以减少内存使用和加速推理过程。
- 对于分类问题，使用 Softmax 函数获得类别概率，并选择概率最大的类别作为预测结果。
- 对于不同的任务（分类、回归、目标检测等），选择合适的性能指标进行评估。

以上是在 PyTorch 中进行模型评估的基本步骤。具体的评估过程会根据任务的性质和需求而有所不同。

#### GPU加速

在 PyTorch 中，利用 GPU 加速是训练深度学习模型的关键步骤之一。PyTorch 提供了简单而灵活的方式，使用户能够方便地将模型和数据移动到 GPU 上进行加速。

##### 1. **检查 GPU 是否可用**

在使用 GPU 加速之前，首先需要检查系统上是否有可用的 GPU 设备。

```python
import torch

# 检查 GPU 是否可用
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
print('Using device:', device)
```

##### 2. **将模型移动到 GPU**

使用 `.to()` 方法将模型移动到 GPU 上。

```python
model = MyModel()  # 自定义模型
model.to(device)
```

##### 3. **将张量移动到 GPU**

同样地，使用 `.to()` 方法将张量移动到 GPU 上。

```python
inputs, labels = data  # 假设 data 是从数据加载器中获取的一批数据
inputs, labels = inputs.to(device), labels.to(device)
```

##### 4. **在 GPU 上执行前向传播和反向传播**

使用 GPU 上的模型进行前向传播和反向传播。

```python
outputs = model(inputs)
loss = criterion(outputs, labels)

optimizer.zero_grad()
loss.backward()
optimizer.step()
```

##### 5. **多 GPU 加速**

PyTorch 支持多 GPU 加速，可以使用 `torch.nn.DataParallel` 封装模型，使其能够并行在多个 GPU 上执行。

```python
model = MyModel()
model = nn.DataParallel(model)
model.to(device)
```

##### 6. **在 GPU 上保存和加载模型**

保存和加载模型时，可以选择将模型参数保存到或加载自 GPU。

```python
# 保存模型到 GPU
torch.save(model.state_dict(), 'model.pth')

# 加载模型到 GPU
model.load_state_dict(torch.load('model.pth'))
model.to(device)
```

##### 7. **GPU 上的数据并行**

在使用多 GPU 进行数据并行训练时，可以使用 `torch.nn.parallel.DistributedDataParallel`。

```python
model = MyModel()
model = nn.parallel.DistributedDataParallel(model)
model.to(device)
```

##### 8. **注意事项**

- 确保你的 PyTorch 版本支持 CUDA，并安装了与你的 GPU 驱动版本相匹配的 CUDA 版本。
- 模型和数据移动到 GPU 时，确保 GPU 上有足够的显存可用。
- 使用 `torch.cuda.empty_cache()` 可以释放一部分被 PyTorch 占用的 GPU 内存。

GPU 加速能够显著提高深度学习模型的训练速度，特别是对于复杂的模型和大规模的数据集。在实践中，GPU 的使用通常是深度学习项目中的标配。

---

<span id="part-3"></span>

## 3. RNN 与 LSTM

> 原写作日期：2026-06-01 · 原稿更新：2026-06-04

### 二、为什么需要 RNN？

在传统的神经网络（如全连接网络或 CNN）中，输入和输出是“相互独立”的——每一组输入经过网络产生对应的输出，前后没有关联。

然而现实世界中很多数据是序列化的：

- 一句文本里的前后词语是相关的
- 一段语音信号前后帧是连续的
- 股票价格的历史走势会影响未来价格

**RNN 的核心思想**就是：让网络拥有“记忆”，能够利用之前时刻的信息来影响当前时刻的决策。

---

### 四、RNN 的计算方法

#### 4.1 核心公式

RNN 的计算过程用一个简洁的公式描述：

$$
h_t = tanh(W_hh · h_{t-1} + W_xh · x_t + b_h)
$$

其中：

- $h_t$：当前时刻的隐藏状态
- $h_{t-1}$：上一时刻的隐藏状态
- $x_t$：当前时刻的输入
- $W_hh$：隐藏层到隐藏层的权重矩阵 -$W_xh$：输入到隐藏层的权重矩阵
- $b_h$：偏置项
- $tanh$：双曲正切激活函数，将输出压缩到 [-1, 1]

如果还需要输出 y_t，再加一个线性变换：

$$
y_t = W_hy · h_t + b_y
$$

#### 4.2 计算过程详解

假设输入是一句话“我 爱 你”（每个字一个时间步）：

1. t = 0（“我”）：初始状态 $h_{-1}$ 为全零向量，将 $h_{-1}$ 和 $x_0$ 代入公式得到 $h_0$，此时 $h_0$ 包含“我”的信息。

2. t = 1（“爱”）：将 $h_0$（包含“我”）和 $x_1$（“爱”）传入，得到 $h_1$，融合了“我”和“爱”的信息。

3. t = 2（“你”）：将 $h_1$（包含“我爱”）和 $x_2$（“你”）传入，得到 $h_2$，包含完整序列“我爱你”的信息。

#### 4.3 权重共享

RNN 的关键特性是权重共享——无论哪个时间步，使用的 $W_hh$、$W_xh$、$b_h$ 都是同一套参数。参数数量不会随序列长度增加，降低了模型复杂度。

#### 4.4 BPTT（随时间反向传播）

训练时将 RNN 按时间展开成深层前馈网络，然后使用标准反向传播。因为权重共享，损失对权重的梯度需对所有时间步求和：

$$
∂L/∂W = ∑ ∂L_t/∂W
$$

---

### 五、RNN 的缺陷：长程依赖问题

RNN 理论上可处理任意长度序列，但序列较长时会出现严重的长程依赖问题：

- **梯度消失**：梯度随时间向后传播时不断乘以 $W_hh$ 的 Jacobian 矩阵。如果特征值小于 1，梯度指数级衰减，早期权重几乎得不到更新。

- **梯度爆炸**：如果特征值大于 1，梯度指数级增长，导致训练不稳定。

简单说：**RNN 记不住太久远的信息。**

---

### 六、LSTM 的诞生

**LSTM（Long Short-Term Memory，长短期记忆网络）** 由 Hochreiter 和 Schmidhuber 于 1997 年提出，专门解决 RNN 的长程依赖问题。
这正好解决了（本质上也不算解决）rnn记忆差的问题 但也只是一定程度上 它的效果远没有transformer好

#### 6.1 LSTM 的核心思想

LSTM 引入了**细胞状态（Cell State）**，作为一条信息高速公路，让信息几乎不受阻碍地流动。同时通过三个门控机制控制信息增删：

1. **遗忘门（Forget Gate）**：决定从细胞状态中丢弃什么信息。
2. **输入门（Input Gate）**：决定将什么新信息存入细胞状态。
3. **输出门（Output Gate）**：决定基于细胞状态输出什么信息。

---

### 七、LSTM 的详细结构

![lstm](image/lstm示意图.jpg 'lstm')

#### 7.1 遗忘门（Forget Gate）

遗忘门决定从过去的细胞状态中丢弃多少信息：

$$
f_t = \sigma(W_f \cdot [h_{t-1}, x_t] + b_f)
$$

- $f_t$：遗忘门输出，值在[0,1]之间，0表示"完全遗忘"，1表示"完全保留"
- $W_f, b_f$：遗忘门的权重矩阵和偏置项
- $h_{t-1}$：上一时刻的隐藏状态
- $x_t$：当前时刻的输入
- $[h_{t-1}, x_t]$：将两个向量拼接
- $\sigma$：Sigmoid激活函数
  **作用**：决定要从长期记忆中丢弃什么信息。

#### 7.2 输入门（Input Gate）

**作用**：决定要将哪些新信息存储到长期记忆中。

**输入门**：

$$
i_t = \sigma(W_i \cdot [h_{t-1}, x_t] + b_i)
$$

**候选记忆**：

$$
\tilde{C}_t = \tanh(W_C \cdot [h_{t-1}, x_t] + b_C)
$$

- $i_t$：输入门输出，决定更新哪些值
- $\tilde{C}_t$：候选记忆单元，包含可能的新信息
- $W_i, b_i, W_C, b_C$：对应的权重和偏置

#### 7.3 更新细胞状态（Cell State Update）

**作用**：更新长期记忆。

$$
C_t = f_t \odot C_{t-1} + i_t \odot \tilde{C}_t
$$

- $C_t$：当前时刻的细胞状态（长期记忆）
- $C_{t-1}$：上一时刻的细胞状态
- $\odot$：逐元素相乘（Hadamard积）

**解释**：这个公式结合了两部分：

1.  $f_t \odot C_{t-1}$：遗忘部分旧信息
2.  $i_t \odot \tilde{C}_t$：添加部分新信息

这是 LSTM 的精髓：**通过加法传递信息，有效避免梯度消失**。

#### 7.4 输出门（Output Gate）

**作用**：基于当前细胞状态，决定输出什么信息。

$$
o_t = \sigma(W_o \cdot [h_{t-1}, x_t] + b_o)
$$

- $o_t$：输出门输出，决定要输出细胞状态的哪些部分

---

#### 7.5. 隐藏状态

**作用**：当前时刻的最终输出。

$$
h_t = o_t \odot \tanh(C_t)
$$

- $h_t$：当前时刻的隐藏状态，将作为下一时刻的输入
- $\tanh(C_t)$：将细胞状态的值归一化到[-1, 1]范围

---

#### 7.6 全部公式汇总

| 符号          | 含义         | 维度说明       |
| ------------- | ------------ | -------------- |
| $x_t$         | 当前输入向量 | 输入维度       |
| $h_t$         | 当前隐藏状态 | 隐藏层维度     |
| $C_t$         | 当前细胞状态 | 隐藏层维度     |
| $f_t$         | 遗忘门输出   | 隐藏层维度     |
| $i_t$         | 输入门输出   | 隐藏层维度     |
| $o_t$         | 输出门输出   | 隐藏层维度     |
| $\tilde{C}_t$ | 候选细胞状态 | 隐藏层维度     |
| $W_*, b_*$    | 可训练参数   | 权重矩阵和偏置 |
| $\sigma$      | Sigmoid函数  | 输出[0,1]      |
| $\tanh$       | 双曲正切函数 | 输出[-1,1]     |
| $\odot$       | 逐元素相乘   | 同维度向量相乘 |

---

### 八、RNN vs LSTM：对比

记忆结构：RNN 只有隐藏状态 $h_t$，LSTM 有 $h_t$ + 细胞状态 $C_t$
信息传递：RNN 笔靠矩阵乘法（易衰减），LSTM 用加法操作（信息流动稳定）
长程记忆：RNN 差（梯度消失/爆炸），LSTM 好（门控机制保护信息）
参数量：LSTM 约为 RNN 的 4 倍
训练难度：LSTM 相对容易训练
计算效率：RNN 快，LSTM 稍慢但效果好太多

简单比类：

- RNN 像短期记忆的人，说话太长前半句就忘了
- LSTM 像拿着记事本的人——重要的随时记（输入门），没用的划掉（遗忘门），需要时翻出来看（输出门）

---

### 九、LSTM 为什么能解决梯度消失？

RNN 的梯度回传要通过 $
\frac{\partial h_t}{\partial h_{t-1}}
$ 一路传播回去，涉及 W_hh 多次连乘，容易消失或爆炸。

LSTM 的梯度可以通过细胞状态 $C_t$ 直接回传，因为 \(
C*t = f_t \odot C*{t-1} + i*t \odot \tilde{C}\_t
\) 中 $C_t$ 对 $C*{t-1}$ 的导数为 $f_t$。只要遗忘门 $f_t$ 接近 1（让过去信息通过），梯度就可以几乎无损耗地回传到较早的时间步。

---

### 十、小结

- RNN：带循环连接的网络，处理序列数据，每个时刻隐藏状态传递到下一时刻
- RNN 计算：$h_t = tanh(W · [h_{t-1}, x_t] + b)$，权重跨时间步共享
- RNN 的缺点：梯度消失/爆炸导致长程记忆困难
- LSTM：引入细胞状态和三门控机制解决梯度消失
- 遗忘门：控制保留多少旧记忆
- 输入门：控制加入多少新信息
- 输出门：控制输出什么隐藏状态
- LSTM 优势：通过加法传递细胞状态，梯度可稳定回传

---

_本文为博主原创的入门级教程，如有不严谨之处，欢迎指正。_

---

<span id="part-4"></span>

## 4. Transformer 入门

> 原写作日期：2026-05-30 · 原稿更新：2026-06-01

> 参考 3Blue1Brown 系列视频 _"Transformers (Attention is All You Need)"_ 与 _"GPT - Attention in Large Language Models"_，面向零基础初学者整理。

---

### 1. 为什么需要 Transformer？

在 Transformer 出现之前，主要有两种序列建模方法：

| 模型           | 优点             | 缺点                                       |
| -------------- | ---------------- | ------------------------------------------ |
| **RNN / LSTM** | 天然适合序列数据 | 无法并行，长距离依赖弱，容易梯度消失       |
| **CNN**        | 可并行           | 感受野有限，需要堆叠很多层才能看到远处信息 |

**Transformer 的革命性在于：**

- 可以**并行处理整个序列**，训练速度远超 RNN
- 通过**自注意力机制**，任意两个位置的 token 可以直接交互，不存在"距离"问题
- 可扩展性极强——更大的数据 + 更大的模型 = 更好的效果（Scaling Law）

> 3Blue1Brown 说：_"Transformer 的核心洞察是——用成对比较（pairwise comparison）代替一步一步传递信息。"_

---

### 2. 核心思想：注意力机制（Attention）

#### 直观理解

想象你在读一句话：

`"这只猫因为太饿了，所以__它__跳上了桌子。"`

要理解"它"指代什么，你需要回过头去看"猫"——这就是**注意力**。

Transformer 的注意力机制做的事情非常类似：

> **对每个词，让它"看"所有其他词，然后决定哪些词与它最相关，把这些信息融合进来。**

#### 数学表达

$$
Attention(Q, K, V) = softmax(Q @ K^T / sqrt(d_k)) @ V
$$

每个符号的含义我们接下来逐一拆解。

### 3. Query、Key、Value —— 注意力三剑客

3Blue1Brown 用一个非常形象的比喻来解释 Q/K/V：

#### 文件检索类比

| 概念          | 类比                       | 作用               |
| ------------- | -------------------------- | ------------------ |
| **Query (Q)** | 你在搜索时输入的**查询词** | "我想找什么信息？" |
| **Key (K)**   | 每个文件上的**标签**       | "我包含什么信息？" |
| **Value (V)** | 文件里的**实际内容**       | 最终要提取的信息   |

**流程：**

1. 每个词生成 Q、K、V 三个向量（通过学习得到的权重矩阵映射）
2. 对于某个位置 i，用它的 Q 与所有位置的 K 做点积，得到"相似度分数"
3. 用 softmax 将这些分数归一化成**注意力权重**
4. 用这些权重对 V 做加权求和，得到当前位置的**输出**

`"我" -> 生成 Q  -> 与"爱"的 K 点积 -> 得分高 -> 注意力权重大
"我" -> 生成 Q  -> 与"你"的 K 点积 -> 得分高 -> 注意力权重大
"我" -> 生成 Q  -> 与"猫"的 K 点积 -> 得分低 -> 忽略`

#### 为什么除以 sqrt(d_k)？

- $d_k$ 是 Key 向量的维度
- 点积的大小会随维度增大而增大
- 除以 $sqrt(d_k)$ 是为了把方差控制在合理范围，避免 softmax 进入梯度饱和区

> 3Blue1Brown 的直观解释：
> _"如果点积太大，softmax 会几乎退化为 argmax——只选一个，忽略其余，失去了注意力分布的平滑性。"_

---

### 4. Self-Attention（自注意力）

#### 含义

"自"的含义是：**Q、K、V 都来自同一个序列**。

- 每个词与句子中所有其他词计算注意力
- 输出是每个词融合了上下文信息后的新表示

#### 无参数 vs 有参数

3Blue1Brown 分两步讲解：

1. **无参数的注意力**（仅 dot product + softmax）—— 只做匹配与重组，没有可学习参数
2. **有参数的注意力** —— 通过线性变换矩阵 $W_Q$、$W_K$、$W_V$ 将原始词向量投影到 Q/K/V 空间，这样才能学到有意义的模式

#### 计算演示（简化版）

假设序列长度为 3，每个词的向量维度为 4：

`
输入: [x1, x2, x3]
每个 x 乘以 $W_Q$ 得到 Q: [q1, q2, q3]
每个 x 乘以 $W_K$ 得到 K: [k1, k2, k3]
每个 x 乘以 $W_V$ 得到 V: [v1, v2, v3]

对于位置 1:
得分: q1.k1, q1.k2, q1.k3
softmax -> [0.5, 0.3, 0.2]
输出: 0.5*v1 + 0.3*v2 + 0.2\*v3
`

输出 z1 已经包含了所有位置的信息，权重由"与位置 1 的相关性"决定。

### 5. 多头注意力（Multi-Head Attention）

#### 为什么需要多头？

一个注意力头只能学到一种"相关性"模式。但句子中的关系是多样的：

- 语法关系：主语-动词
- 语义关系：指代消解
- 位置关系：相邻词

**多头注意力**就是并行运行 h 个不同的注意力头，每个头学习不同的关系模式。

#### 流程

`输入 -> 拆成 h 个头
        头1: Q1 K1 V1 -> Attention ->
        头2: Q2 K2 V2 -> Attention ->  拼接 -> 线性投影 -> 输出
        头h: Qh Kh Vh -> Attention ->`

- 每个头的维度 $d_k = d_{model} / h$
- 最后拼接起来，通过一个线性层恢复原始维度

> 3Blue1Brown 形象地说：
> _"多头注意力就像派了多个不同的阅读员，每个人负责关注句子中不同种类的模式。"_

#### 可视化（示意）

`头1: "这[只]猫"     (关注修饰关系)
头2: "猫...它"      (关注指代关系)
头3: "太饿了"       (关注因果关系)`

---

### 6. 位置编码（Positional Encoding）

#### 问题

Self-Attention 是**置换不变**（Permutation Invariant）的：

$$
"我 爱 你" 和 "你 爱 我"
$$

如果不加位置信息，这两个序列在 self-attention 眼中是**完全一样的**！

#### 解决方案

给每个词的输入向量加上一个**位置向量**（Positional Encoding）：

$$
input_i = word_embedding_i + position_encoding_i
$$

#### 正弦波编码（原始论文方法）

$$
PE(pos, 2i)   = sin(pos / 10000^(2i/d_model))
PE(pos, 2i+1) = cos(pos / 10000^(2i/d_model))
$$

> 为什么用正弦波？
>
> - 值域在 [-1, 1]，与词嵌入尺度匹配
> - 不同频率的正弦波编码了不同粒度的位置信息
> - 模型可以**外推**到训练时未见过的序列长度

3Blue1Brown 对位置编码的可视化展示非常精彩：每个位置被映射到一个高维空间中的点，相邻位置的编码相近，远处位置的编码不同，形成了一个"位置指纹"。

> 3Blue1Brown 说：
> _"位置编码让每个词都知道自己在序列中的位置——就像摩天大楼里每一层都有编号。"_

### 7. Transformer 整体架构

#### Encoder-Decoder 架构（原始论文）

`                        输出序列
                           |
                      [Linear -> Softmax]
                           |
                      [Add & Norm]    <-- 残差连接 + 层归一化
                           |
                      [FFN]           <-- Feed-Forward Network
                           |
                      [Add & Norm]
                           |
                      [Multi-Head Attention]
                           |
                      [Add & Norm]
                           |
                      [Masked Multi-Head Attention]   (Decoder 专用)
                           |
                      [Positional Encoding]
                           |
                      输入序列 (Shifted Right)`

#### 每个子层的作用

| 层                        | 说明                                                             |
| ------------------------- | ---------------------------------------------------------------- |
| **Self-Attention**        | 让每个位置看到所有其他位置                                       |
| **Add & Norm**            | 残差连接（解决深度退化）+ 层归一化（稳定训练）                   |
| **FFN**                   | 两层全连接网络（升维 -> ReLU -> 降维），为每个位置独立引入非线性 |
| **Masked Self-Attention** | Decoder 中不能看到未来的词（通过 attention mask 实现）           |
| **Cross-Attention**       | Decoder 中的 Q 来自 Decoder，K、V 来自 Encoder 输出              |

> 3Blue1Brown 把 Transformer 比作一个**信息处理工厂**：
> _"Attention 层负责交流信息，FFN 层负责处理信息——交替进行，层层递进。"_

---

### 8. 为什么说 "Attention is All You Need"？

论文标题传达的核心信息：

1. **完全抛弃循环和卷积** —— 只用注意力机制就能达到 SOTA
2. **注意力机制足够强大** —— 它可以建模任意长度的依赖关系
3. **并行才是未来** —— 不依赖时间步的顺序计算，充分利用 GPU

#### Transformer vs RNN

| 对比维度   | RNN                  | Transformer            |
| ---------- | -------------------- | ---------------------- |
| 计算方式   | 串行，逐步处理       | 并行，一步到位         |
| 长距离依赖 | 差（随距离指数衰减） | 好（任意位置直接连接） |
| 训练速度   | 慢（无法并行）       | 快（充分利用 GPU）     |
| 推理 O(1)  | 是（单步）           | 否（需缓存所有 K/V）   |
| 位置建模   | 天然有序             | 需额外位置编码         |

### 9. 从 Transformer 到 GPT

#### GPT = Generative Pre-trained Transformer

GPT 是 Transformer **Decoder** 的变体，去掉了 Encoder，专注于**自回归语言建模**。

#### 关键创新

| 概念                        | 说明                                                   |
| --------------------------- | ------------------------------------------------------ |
| **预训练 + 微调**           | 先在海量文本上训练（预测下一个词），再针对特定任务微调 |
| **In-Context Learning**     | 大模型不需要微调，给几个例子就能完成任务（few-shot）   |
| **Scaling Law**             | 模型越大、数据越多，效果越好——涌现出推理能力           |
| **因果掩码（Causal Mask）** | Decoder 只能看到左边的内容，不能"偷看"右边的词         |

#### 3Blue1Brown 关于 GPT 的注意力可视化

3Blue1Brown 在 GPT 视频中展示了如何通过**注意力模式可视化**来理解模型的行为：

- 每个注意力头会在不同层关注不同类型的模式（句法、语义、指代）
- 低层注意力更关注相邻词和局部语法
- 高层注意力关注更抽象的语义关系和远距离依赖

---

### 10. 常见 Q&A

#### Q1: Attention 的计算复杂度是多少？

O(n^2 \* d)

其中 n 是序列长度，d 是向量维度。平方复杂度是 Transformer 处理长序列的主要瓶颈。

#### Q2: Transformer 如何处理变长输入？

通过 **Padding**（填充）和 **Mask**（掩码）：

- 短序列补零到统一长度
- Attention mask 让模型忽略填充的位置

#### Q3: 为什么 Transformer 需要 Layer Norm 而不是 Batch Norm？

- Layer Norm 对每个样本做归一化，不受 batch size 影响
- NLP 中序列长度变化大，Batch Norm 不稳定
- Layer Norm 对每个位置的输出做归一化

#### Q4: 什么是 Cross-Attention？

Decoder 中的一种注意力：

- Q 来自 Decoder（当前要生成的词）
- K、V 来自 Encoder（输入句子的表示）
- 让 Decoder 在生成每个词时"回看"输入句子

#### Q5: 有哪些知名的 Transformer 变体？

| 模型     | 特点                                   |
| -------- | -------------------------------------- |
| BERT     | Encoder-only，双向上下文               |
| GPT 系列 | Decoder-only，单向因果模型             |
| T5       | Encoder-Decoder，text-to-text 统一框架 |
| ViT      | 把 Transformer 用在图像上              |

---

### 总结

**三个关键洞察：**

1. **注意力机制**让每个词直接与所有词交互，打破序列的顺序束缚
2. **Query/Key/Value** 的抽象类比（搜索-标签-内容）提供了一种通用的信息检索范式
3. **并行+堆叠+缩放**使得模型可以随着数据规模的增长而持续提升能力

> 最后引用 3Blue1Brown 的一句话作为总结：
> _"Transformer 的美妙之处在于，一个简单的想法——让每个词与所有其他词交互——再加上足够的规模，就能产生出令人惊叹的智能行为。"_

---

### 参考来源

- Vaswani et al., _"Attention Is All You Need"_ (NeurIPS 2017)
- 3Blue1Brown YouTube: _"Transformers (Attention is All You Need)"_ series
- 3Blue1Brown YouTube: _"GPT - Attention in Large Language Models"_
- Jay Alammar: _"The Illustrated Transformer"_

---

_本文参考 3Blue1Brown 的讲解框架，面向零基础学习者入门 Transformer。_

---

<span id="part-5"></span>

## 5. Transformer 架构

> 原写作日期：2026-06-08 · 原稿更新：2026-07-13

### Transformer 整体架构

#### Encoder-Decoder 架构（原始论文）

transformerEncoder和Decoder两个结构组成
左侧是Encoder 而右侧是Decoder

![trans](image/transformer-architecture.png 'trans')

### _Encoder_

#### 图示

![enco](image/transformer-encoder.png 'enco')

> 实际上 在seq2seq中 Encoder要做的就是 给一排向量，输出另外一排向量
> 而对于transformer的Encoder 用的就是self-attention

#### 我们先看Encoder结构

![enco2](image/transformer-encoder-blocks.png 'enco2')

一个block可以看成一个单位 而实际上不能叫做layer
因为一个block中有多个layer在工作
一个block的大致过程是 self-attention + FC（fully connected）全连接得到一个block的输出结果

#### 当然 实际上self-attention -> FC过程十分复杂 结构如图

![enco3](image/transformer-residual-normalization.png 'enco3')

> 一个block中 self-attention得到的向量a，需要经过*residual*过程
> 而*residual*实际上就是原来的向量b加上向量a
> 这个过程有Resnet的感觉

接着是Norm 也就是*normalization*归一化/标准化

> 怎么理解：就是把神经网络中间层的激活值"拉到差不多的尺度范围" 让训练更稳定、更快、更容易收敛 ​
> 本质上是在某一维度上做 减均值 ÷ 标准差​ 的操作
> 一般最经典的是*Batch Normalization*
> 在transformer架构中 这里用的是*Layer Normalization*
> 当然 还有*Instance Norm，Group Norm，RMSNorm*等多种Norm

#### 此时Norm的输出 才是FC的输入

> 而FC中也有*residual*架构 也有一轮Norm 最终得到一个向量结果
> 这才是Encoder中一个block的输出 seq2seq结构

#### 现在我们回过头来看Encoder的结构图

![enco](image/transformer-encoder.png 'enco')

##### 整体流程

1. 我们在输入*Inputs*后，通过*Input Embedding*将tokens转为张量（向量）
2. _Positional Encoding_(位置编码) 用来输入位置信息

   > 为什么需要位置编码？
   > Transformer 光靠 self-attention 根本分不清 A 和 B 的区别。​ 它看到的只是"一堆词的集合"，不知道谁在第几位、谁在谁前面。
   > 而语言是强顺序依赖的——"我吃苹果"≠"苹果吃我"。
   > 所以必须把位置信息注入进去。
   > 后面谈及self-attention结构时会再谈及

3. _Multi-Head Attention_ （多头注意力机制）即以*Self-Attention*为结构基础单元 从多个特征产生多个向量

   > 因为语言是复杂的 单个*attention*远不能得到结果 多个*attention*可以注意动宾、主谓、句法等多个方面
   > 当然 _Attention_ 的具体计算后面会提及

4. Add+Norm 这就是上述的 Residual 过程和 Layer Norm 过程
5. _Feed Forward Network_ 前馈网络 即FC的具体过程

   > 关于FFN计算后续会谈及

6. Add+Norm 上述一致
7. \*N 即多个 block

###### 以后学习的BERT 就是transformer的Encoder架构

### _Decoder_

#### 分类：目前主流有两种Decoder

1.  Autoregressive（自回归）
2.  Not Autoregressive
    ![deco](image/decoder.jpg 'deco')
    > AT：基于前面生成的结果一个一个字生成 无法控制生成长度
    > 而 NAT 每个词同步生成 长度可控制
    > 也可以通过classifier 输出词的长度
    > 但 NAT 实际表现效果较差

##### 因此我们还是以AT为例 展开介绍Decoder

#### Self-Attention机制

![deco2](image/decoder2.jpg 'deco2')

> 具体内容在**attention详解部分** 不再展开

#### Decoder的大致流程

实际上 Decoder的过程和Encoder相似 如下图
![deco4](image/decoder4.jpg 'deco4')

> 假如将Cross-Attention模块去掉 ,Encoder和Decoder相似

![deco5](image/decoder5.jpg 'deco5')

> **自回归模型**
> 第一步：模型只给了一个起始信号 BEGIN.模型经过计算，预测出最有可能的第一个词是 機（对应上方的黄色柱子，即概率最大值）。
> 第二步：模型把 BEGIN和刚刚生成的 機拼在一起，作为输入，预测下一个词是 器。
> 第三步：模型把 BEGIN、機、器拼在一起，预测出 學。
> 以此类推……

**在了解完Decoder的大致流程后 我们展开Decoder的具体细节**

### Cross-Attention 结构图

![deco6](image/decoder6.jpg 'deco6')
对于下方的 **Masked Attention** 模块

> 1.  当前位置只能查看左侧的词
> 2.  Query (q′) 通常只与下方输入产生的 Key (k) 计算相似度 保证模型不会“偷看”未来的词

对于 **Cross Attention** 模块

> 1.  Encoder 把源语言（图中的语音波形）转换成了一组 Key (k1,k2,k3) 和 Value (v1,v2,v3)。
> 2.  使用 q′ (第一步中经过 Masked Self-Attention 更新后的向量) 得到记忆力权重
> 3.  拿到权重 α′后，与对应的 Value (v) 相乘并相加，得到最终的绿色向量 v′

对于 **FC**（全连接层）预测下一词的概率
**从整体来看 这是一个block模块 Decoder由多个block组成**
_这里就有一个问题：对于多层的block，q′都是和Encoder的最终输出做记忆力权重吗？_

> 在原始论文上是
> 不过如今也有对不同Encoder层的结果进行求权重的研究

---

<span id="part-6"></span>

## 6. Attention 计算详解

> 原写作日期：2026-06-08 · 原稿更新：2026-06-11

#### transformer基本结构

![trans](image/transformer-architecture.png 'trans')

> 不难发现 其中包含三个*Multi-Head Attention*
>
> 1.  对于Encoder（左侧）来说 实际上是Self-Attention（自注意力计算）
> 2.  对于Decoder（右侧）来说 有两个Multi-Head Attention
>     下方的是Masked Attention
>     上方是Cross Attention（即得到Encoder向量的Attention）

###### 我们不妨以Self-Attention为例 展开Attention的计算方式

### 自注意力的计算

![attn](image/attention1.jpg 'attn')
将输入向量 _X_ 通过$W_Q$， $W_K$ ，$W_V$ 三个权重矩阵 得到三个向量Q，K，V

> _怎么理解这三个向量？_
> 假设我们有一句话 : _"我今天吃了一碗面"_
> 那么当我用 _"吃"_ 这个词去和其他词比对时 实际上就是用 _Q_ 来和其他向量计算
> 此时, _K_ 就是 _Q_ 对其他词的标签
> 我们用*Q*乘上*K*的转置 得到一个数字 即为相似度: **相关性分数**
> 值向量 _V_ 就是当前这个词的内容

![attn2](image/attention2.jpg 'attn2')

> 接着求输出向量
> 查询向量 $Q_i$ 与每一个键向量 $K_j$ 求点积（向量点积可写成 $Q_i K_j^T$） 得到一组 相关系数
> 相关系数除去$\sqrt{d_k}$ 其中$d_k$ 是查询向量的维度
> 通过 _Softmax_ 函数 最后将每个值向量分别与结果加权求和
> 最后的输出向量就是值向量的权重加和

###### 公式如下图

![attn3](image/attention3.jpg 'atten3')

> 对于同一个*Self-Attention*模块 它们的 $W_Q$， $W_K$ ，$W_V$ 三个权重矩阵是相同的
> 所以我们可以把 $X_i$ 拼接起来 通过一次矩阵计算就得到输出矩阵
> 当然 对于Multi-Head Attention 权重矩阵自然不一致

### 从Self-Attn到Multi-Head Attn（多头注意力机制）

![attn4](image/attention4.jpg 'attn4')

###### 这里有两个细节

1. 多头注意力得到的$Z_i$是怎么得到最终$Z$的？
   > **多头输出的“合成”，本质就是这两步**：（1）同token的各头向量首尾拼接；（2）过一个可学习的融合矩阵 Wo。
   > **如果每个头都用完整的 d_model维张量**
   > 假设 d_model=512，有 8 个头。如果每个头都直接用原始的 512 维向量做注意力计算，那么：
   > 每个头都需要自己的 Q、K、V 线性层，每个线性层都是 512→512。
   > 8 个头就有 8 组独立的 Q/K/V 线性层，总共 24 个 512×512的矩阵。
   > 每个头输出也是 512 维，8 个 512 维的输出拼起来就是 8×512=4096维，远超原始维度，后续层根本无法处理。
   > 后果：参数量爆炸，计算量剧增，而且输出维度不匹配，无法堆叠多层。
   > **多头注意力的真正意图：分而治之**
   > 原始设计是：把 d_model维的空间切成 n_heads个低维子空间，每个子空间只负责捕捉一种特定的关系模式（比如位置关系、语义角色、语法依赖等）。
   > 每个头的输入维度是 d_k = d_model / n_heads，远小于 d_model。
   > 每个头在自己的低维子空间内计算注意力，学习局部的、专精的模式。
   > 最后把所有头的输出拼接起来，重新融合成完整的 d_model维表示。
2. 从transformer结构来看,为什么需要位置信息?
   > **从原理上看**：如果把输入序列 X = [x₁, x₂, x₃]换成打乱版 X' = [x₃, x₁, x₂]：
   > 新位置的 Q₁' = x₃·Wq（原 Q₃），K₂' = x₁·Wk（原 K₁）……
   > 整个 score矩阵只是跟着行列重排了一下
   > softmax 后的权重也一样只是重排
   > 输出向量序列 = 原输出序列的对应置换
   > 也就是说：**Attention 只关心"哪些 token 之间相似"，完全不记录"谁在第几位""谁在谁前面"。**
   > 因此 在transformer框架中我们在 _input embedding_ 后加入了位置信息
   > **那么把位置信息加在哪里？**
   > 方式 A：加到输入 embedding 上（原始 Transformer / BERT）
   > 方式 B：RoPE 旋转（现代 LLM：GPT / LLaMA）
   > 不在输入加，而是在算 Qi·Kjᵀ时，让 Q、K 按位置旋转

---

<span id="part-7"></span>

## 7. ResNet 与残差连接

> 原写作日期：2026-06-16

#### 一、一句话抓住本质

ResNet（Residual Network）的核心思想就一句话：与其让网络直接学 H(x)，不如让它学残差 F(x) = H(x) - x，然后通过跳跃连接把输入 x加回来。
**即：输出 = 输入 + 网络学到的变化（残差）**

> y = F(x) + x

#### 二、理解它解决了什么痛点

问题 1：更深的网络反而更差（退化问题）
直观上你觉得"网络越深，表达能力越强"。但实验发现：
|现象 | 原因|
|--|--|
|56层网络 error 比 20层更高​ |不是过拟合，是优化困难 |
|训练集上都更差|深层网络连恒等映射（identity，即输出=输入）都学不好|

> 也就是说，堆叠更多层后，网络连"什么都不做"（恒等映射）这种最简单功能都无法稳定实现，信息在传递中被"稀释"甚至扭曲了。

问题 2：梯度消失 / 梯度爆炸

> 链式法则反向传播时，连续乘很多个权重矩阵 → 梯度指数级趋近 0 或 ∞。虽然 BatchNorm 缓解了爆炸，但消失问题依然存在。

### 三、ResNet 的直觉——残差连接

关键洞察

> 假设最优函数就是恒等映射 H(x) = x。
> 普通网络：需要让多层非线性变换精确抵消，逼近恒等 → 极难优化
> ResNet：构造 y = F(x) + x，恒等映射只需让 F(x) = 0→ 一条捷径直通输出，零初始化就能实现

![res](image/resnet.jpg)

> 跳跃连接（skip connection / shortcut）就是给网络一条"高速公路"，让原始信号无损地穿过若干层直达后面

输入 x走两条路：

> 主路：经过残差函数 F(x)的卷积变换
> 短路：原样跳过（+ x）
> 然后两路相加，再接 ReLU。

### 四、简易代码实现

![res2](image/resnet2.jpg)
forward函数实际上就是上图的模式
![res3](image/resnet4.jpg)

---

<span id="part-8"></span>

## 8. BERT

> 原写作日期：2026-06-16

#### Bidirectional Encoder Representation from Transformers

---

### 一、背景与动机

#### 1.1 为什么需要 BERT？

- 传统 NLP 任务（分类、序列标注、QA 等）需要大量标注数据，成本高昂。
- 预训练模型（如 ELMo、GPT）已展示了无监督预训练 + 微调范式的巨大潜力，但仍存在局限：
  - **ELMo**：使用双向 LSTM，但只是浅层拼接，不是真正的双向。
  - **GPT**：使用 Transformer Decoder，单向（left-to-right）注意力，无法同时利用上下文信息。

#### 1.2 BERT 的核心贡献

- **深层双向预训练**：通过 **Masked Language Model (MLM)** 实现真正的双向上下文建模。
- **Next Sentence Prediction (NSP)**：学习句子级别的关系。
- 在 11 项 NLP 任务上刷新 SOTA，开启 "Pre-train + Fine-tune" 时代。

---

### 二、BERT 模型架构

#### 2.1 整体结构

- BERT 使用 **Transformer Encoder** 作为基础模块。
  ![bert1](image/bert1.jpg 'bert1')
- 两个版本：
  - **BERT-base**：L=12, H=768, A=12, 总参数量 ~110M
  - **BERT-large**：L=24, H=1024, A=16, 总参数量 ~340M
  - 其中 L = Transformer 层数，H = 隐藏层维度，A = 多头注意力头数

#### 2.2 输入表示（WordPiece + 特殊 Token）

![bert2](image/bert2.jpg)
| 组成部分 | 说明 |
|---------|------|
| **Token Embeddings** | 使用 30,000 词表的 WordPiece 分词 |
| **Segment Embeddings** | 区分两个句子（Sentence A vs Sentence B） |
| **Position Embeddings** | 学习得到的位置编码（最大长度 512） |
| **[CLS] Token** | 句子开头的特殊 Token，用于分类任务 |
| **[SEP] Token** | 句子分隔符，标记句子边界 |
| **[MASK] Token** | 预训练时遮挡的 Token |

- 最终输入 = Token Embedding + Segment Embedding + Position Embedding **三个张量相加**

#### 2.3 与 Transformer 原版差异

- BERT 只使用 **Encoder** 部分（不包含 Decoder）。
- 激活函数使用 **GELU** 而非 ReLU。
- 优化器使用 **AdamW**（带权重衰减的 Adam）。
- transformer中的Embedding由两部分组成：word Embeddings 和 Position Embeddings
  而BERT 中使用三个Embeddings

---

### 三、预训练任务

##### 首先区分从零训练和预训练

我们做的transformer是：从零训练（Training from Scratch）

> 随机初始化权重 → 用翻译数据直接训练 → 翻译模型
> 就是昨天那一套：模型一开始什么都不会（随机权重），然后在 23 万句翻译数据上学习，最终学会翻译。

预训练（Pre-training）是另一回事

> 第一步：在海量文本上学语言知识（无监督） → 得到一个"基础模型"
> 第二步：在这个基础上用少量翻译数据微调 → 翻译模型
> 像 ChatGPT、BERT、T5 都是先预训练的。比如：
> 预训练阶段：让模型读维基百科、新闻等海量文本，学会语法、语义、世界知识
> 微调阶段：再用少量翻译数据教它做翻译

为什么我们没用预训练？

> 因为你的 Transformer 是"小模型"，从零训练就够了。
> 预训练通常是百亿级参数、TB 级数据、几百张 GPU 才做的事。像 ChatGPT 的预训练成本是千万美元级别。

打个比方
| | 你的做法| 预训练做法|
|--------|--------|-----|
|类比| 直接学做川菜 |先学完烹饪学校全部课程，再专攻川菜
|数据需求| 23 万句翻译| 几十亿词通用文本 + 少量翻译
|训练成本 |1 小时，1 张卡 |几个月，上千张卡
|效果| 只会翻译| 翻译 + 写作 + 问答都会

所以没涉及预训练很正常——你那 23 万句的数据量，从零训练就是了。

#### 3.1 Masked Language Model (MLM)

- **思想**：随机遮挡 15% 的 Token，让模型根据上下文预测被遮挡的词。
- **具体策略**（对选中的 15% 的 Token）：
  - 80% 概率替换为 `[MASK]` :_my dog is hairy -> my dog is [MASK]_
  - 10% 概率替换为随机词 :_my dog is hairy -> my dog is apple_
  - 10% 概率保持不变 :_my dog is hairy -> my dog is hairy_
- **为什么要这样做？**
  - 如果全部替换为 `[MASK]`，则微调阶段看不到 `[MASK]`，产生 mismatch。
  - 加入随机词和不变词，迫使模型保持上下文表达能力。
  - 尽可能模拟学习原始语言说话的样子。
- **缺点**：15% 的遮挡率导致每个 batch 只学习少量 Token，收敛较慢。

#### 3.2 Next Sentence Prediction (NSP)

- **任务**：判断句子 B 是否是句子 A 的下一句。
- **数据构造**：
  - 正样本：真实连续句子对（50%）
  - 负样本：随机搭配的句子对（50%）
- **输出**：使用 `[CLS]` Token 的最终隐状态做二分类。
- **作用**：帮助模型理解句子间的关系，对 QA、NLI 等任务至关重要。

---

### 四、微调（Fine-tuning）

#### 4.1 通用流程

1. 加载预训练好的 BERT 权重。
2. 根据下游任务添加简单的输出层（线性分类器）。
3. 用少量标注数据对整个模型进行端到端微调。

#### 4.2 不同任务的适配方式

| 任务类型                   | 输入构造                      | 输出层                    |
| -------------------------- | ----------------------------- | ------------------------- |
| **文本分类**（情感分析等） | `[CLS] + 句子`                | 取 `[CLS]` 输出接全连接层 |
| **序列标注**（NER、POS）   | `[CLS] + 句子`                | 每个 Token 输出接分类层   |
| **QA / 阅读理解**          | `[CLS] + 问题 + [SEP] + 文章` | 预测答案起始和结束位置    |
| **文本蕴含 (NLI)**         | `[CLS] + 前提 + [SEP] + 假设` | `[CLS]` 输出做三分类      |

#### 4.3 微调特点

- 微调非常高效：通常在单 GPU 上几小时即可完成。
- 只需很少的特定层参数（通常 1 个线性层），大部分参数共享自预训练。
- 超参数敏感：学习率通常设为 2e-5 ~ 5e-5。

---

### 五、BERT 的影响与局限性

#### 5.1 深远影响

- **开创 Pre-train + Fine-tune 范式**：几乎统治了 2019-2021 年的 NLP 领域。
- **衍生模型井喷**：RoBERTa、ALBERT、DistilBERT、SpanBERT、ELECTRA 等。
- **启发了跨模态模型**：Visual BERT、VideoBERT 等。
- **推动了更大规模模型的发展**：GPT-3、T5 等。

#### 5.2 局限性

1. **预训练代价高昂**：需要大量 TPU/GPU 资源和时间。
2. **MLM 训练效率低**：每次只预测 15% 的 Token。
3. **最大输入长度限制**：512 个 Token，对长文档不友好。
4. **静态 Masking**：BERT 的 masking 在数据预处理阶段完成（而非动态 masking），每个 epoch 相同——RoBERTa 改进为动态 masking。
5. **NSP 的有效性争议**：后续工作（如 RoBERTa）发现取消 NSP 在某些任务上效果更好。

---

### 六、关键知识点总结

| 知识点         | 核心要点                                  |
| -------------- | ----------------------------------------- |
| **核心创新**   | MLM + NSP 实现双向预训练                  |
| **模型架构**   | Transformer Encoder 多层堆叠              |
| **分词方式**   | WordPiece（30k 词表）                     |
| **输入表示**   | Token + Segment + Position Embedding 求和 |
| **预训练数据** | BooksCorpus + Wikipedia（33亿词）         |
| **微调方式**   | 加载预训练权重 + 简单分类层 + 端到端训练  |
| **关键超参数** | LR 2e-5~5e-5，Batch Size 16/32            |
| **主要贡献**   | 通用语义表示 + 双向上下文理解             |

---

---

<span id="part-9"></span>

## 9. Vision Transformer

> 原写作日期：2026-06-17

---

### 1. 为什么需要 ViT？

在 ViT 之前，计算机视觉领域一直被 CNN 统治。CNN 虽然成功，但也有固有问题：

| 问题           | 说明                                               |
| -------------- | -------------------------------------------------- |
| **感受野有限** | CNN 通过堆叠卷积层逐步扩大感受野，底层只能看到局部 |
| **归纳偏置强** | 默认假设相邻像素关系更密切，不适合所有场景         |
| **全局建模弱** | 相距较远的像素需要深层堆叠才能建立关系             |

**Transformer 在 NLP 的成功**给了启发：Self-Attention 天然能建模长距离依赖，且没有 CNN 的归纳偏置约束。
**那可不可能**，将transformer运用在cv领域？

> ViT 的回答：**一张图像就是由 16x16 图像块（Patch）组成的序列**，直接用标准 Transformer Encoder 来处理。

---

### 2. 核心思想：把图像看成序列

图像是二维的 怎么将它变成像文本一样的东西呢？

NLP 中 Transformer 处理''词序列''。ViT 的创新：**把图像切分成固定大小的 Patch，每个 Patch 拉平后当作一个''词''，整张图就是一个''词序列''**。

> **一句话抓住本质：ViT 把''看图''变成了''读句子''——每个 Patch 相当于一个''词''，Transformer 负责理解这些''词''之间的关系。**

---

### 3. ViT 整体架构

ViT 的整体流程：
![vit](image/vit.jpg)

##### 下面通过动图来展示整体流程

![vit6](image/vit6.gif)
**不难发现，Encoder模块和transformer架构大体一致**
**在输入输出部分进行改进：**

> 1.  **图像分块（Patch）**：将 HxWxC 的图像切分为 N 个 PxPxC 的块
> 2.  **线性投影（Linear Projection）**：每个 Patch 展平后通过全连接层映射到 D 维
> 3.  **添加 Class Token**：在序列开头插入可学习的 [CLS] Token
> 4.  **位置编码（Position Embedding）**：为每个 Patch 添加位置信息
> 5.  **Transformer Encoder**：标准的多层 Encoder（MSA + MLP + LayerNorm + 残差连接）
>     **注意到 vit不是图片生成 所以不需要Decoder 类似BERT**
> 6.  **分类头**：取出 [CLS] Token 输出，通过 MLP Head 得到分类结果

#### 对于 Encoder Block 结构

![vit4](image/vit4.png)

#### 更详细的图稿如下

![vit9](image/vit9.jpg)

#### 和transformer类似 不再阐述

> 输入 ——> Layer Normalization ——> Multi-Head Self-Attention（MSA）——> 残差连接（+）——> Layer Normalization ——> MLP（两层全连接 + GELU） ——> 残差连接（+） ——> 输出

---

### 4.Embedding 模块

![vit12](image/vit12.png)

#### 整体结构如下图

![vit14](image/vit14.jpg)

#### 4.1 Patch Embedding（图像分词）

##### 分块参数

![vit3](image/vit3.jpg)
| 参数 | 典型值 | 含义 |
|------|--------|------|
| 输入尺寸 | 224x224 | 标准 ImageNet 尺寸 |
| Patch 尺寸 (P) | 16x16 | 每个 Patch 大小 |
| Patch 数量 (N) | (224/16)^2 = 196 | 序列长度 |
| 嵌入维度 (D) | 768 | 类似 BERT-base |
| 通道数 (C) | 3 | RGB |

#### 具体操作

**对于第一个方法**

> Step 1: 切分 Patch -> (196, 16, 16, 3)
> Step 2: 展平 -> (196, 768) 每个 Patch 的 16x16x3 像素拉成一维
> Step 3: 线性投影 -> (196, 768) 全连接层映射到 D 维
> Step 4: 加位置编码 -> (196, 768)

**实际实现用第二种方法，效果一致**：

> 用 Conv2d(in_ch=3, out_ch=D, kernel=16, stride=16) 即卷积核实现。其中，卷积核和步长都等于 Patch 尺寸，一次前向得到所有 Patch 的嵌入。

#### 4.2 Class Token 与 Position Embedding

##### Class Token

###### 怎么理解为什么需要class token？

> 我们打个比方：一个班级的“班长”
> 想象一下，你有一张图片，你把它切成了 16 个小方块（patch）。每个小方块就像一个学生，各自只知道自己的那一点点内容。
> 你想要得到一个 “全班的总印象”（整张图片的分类结果）。
> 你不能直接问某个学生，因为他只知道自己那一小块。
> 怎么办？你在班里放一个 班长（class token）。
> 班长一开始什么都不知道（就是一个随机初始化的向量），但他可以跟所有 16 个学生聊天（通过 self-attention），听完所有人的话之后，班长就知道了全班的情况。
> 最后，你只需要问班长：“咱们班属于哪个类别？” 班长就能告诉你答案。
> class token 就是这个班长——它是一个额外的、可学习的虚拟令牌，专门用来汇聚全局信息，然后拿去分类。

###### 具体在 ViT 里是怎么做的？

> 第一步：把图片切成 patch，得到 16 个 token
> 第二步：创建一个 class token（班长）
> 这个 class token 也是一个向量，长度和每个 patch token 一样（比如 768 维）。它一开始是随机初始化的，没有对应任何实际像素，纯粹是个占位符。
> 第三步：把 class token 拼到序列最前面，现在序列长度变成了 17。
> 第四步：加上位置编码，送入 Transformer。
> 第五步：经过 Transformer 的多层自注意力
> 在每一层注意力中，class token 的 query 会去关注所有 16 个 patch token（以及自己），从而吸收全局信息。
> 反过来，patch token 也会关注 class token，但没关系，最终我们只关心 class token 的输出。
> 第六步：取出 class token 的最终表示
> 我们把它单独拿出来：cls_repr = output[:, 0, :]。
> 这个向量现在已经包含了整张图片的全局信息。
> 第七步：用分类头（一个小 MLP）对这个向量做分类。

最终序列长度：**1（Class Token）+ 196（Patch Tokens）= 197**
_如下图_
![vit7](image/vit7.jpg)

##### Position Embedding

ViT 使用**可学习的一维位置编码**（Learnable 1D Position Embedding）
_如上图_
**注意，位置编码的形状为 (197, D) 与class token拼接完的向量相加**

原论文详细解释了Position Embedding的影响
![vit8](image/vit8.jpg)
**并且得到几个结论**

1. 有位置编码效果高于无位置编码
2. 一维位置编码(1-D)、二维位置编码(2-D)、相对位置编码(rel)效果基本一致 ，一维更简单、参数更少。**所以原论文默认使用1-D位置编码**

---

### 5. MLP Head 组件

#### 整体框架如下

![vitl0](image/vit10.jpg)

### 6. vit-b/16整体模型展示

[详细解释视频链接](https://www.bilibili.com/video/BV1Jh411Y7WQ/?spm_id_from=333.337.search-card.all.click&vd_source=68fea06af064d640fdbf7ca3bdd7ac03)

![ViT 输入与位置编码](image/vit13.png)

### 7. Transformer Encoder 的参数

#### ViT 各规模配置

**一般的vit种类**

![ViT 模型配置](image/vit2.jpg)

| 模型          | Patch Size | Layers | Hidden D | MLP Dim | Heads | Params |
| ------------- | ---------- | ------ | -------- | ------- | ----- | ------ |
| **ViT-Base**  | 16         | 12     | 768      | 3072    | 12    | 86M    |
| **ViT-Large** | 16         | 24     | 1024     | 4096    | 16    | 307M   |
| **ViT-Huge**  | 14         | 32     | 1280     | 5120    | 16    | 632M   |

---

### 8. 关于Hybrid model cnn+vit混合模型

视频：[详细解释视频链接]

![ViT 分类头](image/vit15.png)

### 9. 训练特点

#### 9.1 需要大规模数据

ViT 的关键发现：在中规模数据集上效果不如 CNN。

| 数据规模          | ViT vs CNN                          |
| ----------------- | ----------------------------------- |
| **小 (1M~10M)**   | ViT < CNN（归纳偏置不足）           |
| **中 (10M~100M)** | ViT ~ CNN                           |
| **大 (100M+)**    | ViT > CNN（数据充分时学习能力更强） |

**原因**：CNN 有强归纳偏置（局部性、平移不变性），ViT 几乎没有，所有模式需从数据学习。

**关于归纳偏置**： 在建模时引入人的先验经验，不是从数据中学到的。（也就是我们提前设置的规律）

> **对于卷积操作来说**：每一层都有归纳偏置
>
> 1.  局部性：图像特征是局部的 一个卷积核可以提取
> 2.  平移不变性：卷积核可以在图片上平移，因为物体不管在图片的什么位置，它的特征不变

> **而对于VIT来说** ：
>
> 1.  只有在第一步切分patch时使用了局部性
> 2.  在多个patch用一个线性映射层时使用平移不变性

#### 9.2 自监督学习的尝试

### 尝试采用和 BERT 一样的预训练方式：MLM 和 NSP

### 10. ViT 与 CNN 对比

| 维度           | CNN（如 ResNet）          | ViT                           |
| -------------- | ------------------------- | ----------------------------- |
| **感受野**     | 局部 -> 全局（逐层扩大）  | 全局（第一层即全局）          |
| **归纳偏置**   | 强（局部性 + 平移不变性） | 弱（几乎没有）                |
| **数据效率**   | 高（小数据集也能学）      | 低（需要大数据）              |
| **计算效率**   | 通常更省参数              | 需更多数据发挥优势            |
| **长距离依赖** | 弱（需深层堆叠）          | 强（Self-Attention 天然处理） |
| **可解释性**   | 特征图可视化              | Attention Map 可视化          |

> **一句话：CNN 通过逐步扩大视野来理解图像，ViT 通过一次性看到所有 Patch 的关系来理解图像。**

目前共识：**ViT 及变体已成主流**，CNN 在移动端仍高效，两者正融合（如 ConvNeXt）。

---

### 11. 常见 Q&A

**Q1：为什么用 [CLS] Token 而不是全局平均池化？**

两者效果相近，[CLS] Token 能自适应聚合有用信息，且与 BERT 保持一致更优雅。

**Q2：为什么用一维位置编码而不是二维？**

论文系统比较了多种方案，性能差异很小，一维更简单、参数更少。

**Q3：Patch Embedding 为什么用 Conv2d 实现？**

Conv2d 等价于对每个 Patch 做线性投影，GPU 高度优化，计算效率更高。

**Q4：ViT 能处理更大分辨率吗？**

可以，但需插值位置编码（因为 Patch 数量变了）。Swin Transformer 等改进了多分辨率方案。

**Q5：Attention Map 能告诉我们什么？**

ViT 第一层 Attention 已能捕捉全局结构，低层关注邻近，高层关注语义相关的远距离区域。

---

### 参考资料

- 视频1：[VIT（Vision Transformer）深度讲解 - RethinkFun](https://www.bilibili.com/video/BV15RDtYqE4r/)
- 视频2：[Vision Transformer(vit)网络详解](https://www.bilibili.com/video/BV1Jh411Y7WQ/?spm_id_from=333.337.search-card.all.click&vd_source=68fea06af064d640fdbf7ca3bdd7ac03)
- 论文：Dosovitskiy et al. _An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale._ ICLR 2021.
- 扩展阅读：DeiT（Training data-efficient image transformers & distillation through attention）
- 扩展阅读：Swin Transformer: Hierarchical Vision Transformer using Shifted Windows

---

<span id="part-10"></span>

## 10. CLIP

> 原写作日期：2026-06-17

CLIP（Contrastive Language-Image Pre-training，对比语言 - 图像预训练）是OpenAI 于2021年提出的革命性多模态模型。
核心创新在于通过**对比学习**把**图像和文本映射到同一个向量空间里**，让配对的图文靠得近，不配对的离得远,实现跨模态理解与零样本迁移能力。

CLIP的核心突破：

> 利用自然语言文本作为监督信号，非固定类别限制
> 具备零样本学习能力：无需微调，可直接用于下游任务
> 支持任意文本描述与图像的匹配

### 一、clip模型架构

#### 架构图

![clip](image/clip.jpg)

1. Image Encoder：将图像转为固定维度特征向量，可用 ViT 或 ResNet。
2. Text Encoder：将文本转为特征向量，使用 Transformer。
3. 投影层：将两种编码器的输出映射到共享嵌入空间。

参考：[CLIP 官方实现](https://github.com/openai/CLIP#usage)。

#### 工作流程：

图像→图像编码器→图像特征→投影层→图像嵌入
文本→文本编码器→文本特征→投影层→文本嵌入
计算图像嵌入与文本嵌入的余弦相似度，衡量语义匹配度

### 二、训练机制

训练核心是对比学习：让 “相似的样本” 特征靠得近，让 “不相似的样本” 特征离得远；核心要素：正样本、负样本、相似度度量
首先，从上面的Text Encoder 与 Image Encoder 中，我们可以得到image / text embedding。
**step1.** 接着，我们会做一次标准化（归一化），也就是让向量长度为1
**step2.** 我们将两个长度相同的向量进行点乘，如图

![clip2](image/clip2.png)

> 所以在 CLIP 代码/论文里你会反复看到两种等价的说法：
> 「我们算 cosine similarity」
> 「我们对 embedding 做 normalize → dot product」
> **这里点乘就是求余弦角**

我们原本是*T1对I1 ，T2对I2*
因此训练的目标就是 ：

> 最大化正样本对（对角线元素）的相似度，最小化负样本对（非对角线元素）的相似度

_那我们怎么调节参数，让对角线数值尽可能接近1，而让其余接近0呢？_
**step3.** 除以 τ

> _这步在干什么？_
> 我们以某一行为例子：0.12 , 0.35 , -0.08 ...
> 这些都是余弦值，范围在 [-1, 1]，而且初期往往挤在 0 附近（比如全在 -0.3~0.3 晃）
> 如果直接将数据拿去softmax : exp(x)/总和 的话，比例差不多是1.13:1.42:0.92≈0.31:0.39:0.26
> 结果是几乎均匀，模型会觉得"反正差不多，就这样吧"，梯度就消失了（学不动）
> 因此**τ（温度）的作用：把差距放大**
> 将上面每个值 除以 τ 后，再进行softmax放大，结果差距会十分明显，便于模型判断是否调节参数

**Step4**.对角线当作 ground truth
采用双向交叉熵损失（图像→文本和文本→图像两个方向）
等价于InfoNCE损失
**Step5**.反向传播 → 更新两个 encoder 的权重

> imgᵢ的向量被拉向​ txtᵢ的方向
> imgᵢ的向量被推离​ txtⱼ (j≠i)的方向

### InfoNCE 补充

1. 前置：嵌入向量的 L2 归一化
2. 构造 N×N 相似度矩阵
3. InfoNCE 单方向展开（核心）

- 从[N选1]分类的角度理解
  ![clip3](image/clip3.jpg)
- 2.等价写法
  ![clip4](image/clip6.jpg)

4. 对称双向
   ![clip5](image/clip5.jpg)
   _为什么对称？_
   > 如果不对称（只做 I→T），模型可能学到一个"作弊解"——比如把图像嵌入全堆在一个区域、文本嵌入也全堆在另一个区域，只要每行对角线最大就行，但两种模态不在同一语义流形上。双向对称强制：
   > 从图像侧看，文本 i最近；
   > 从文本侧看，图像 i最近；
   > 两者同时成立 → 真正共享的嵌入空间。

---

<span id="part-11"></span>

## 11. LLaMA 架构

> 原写作日期：2026-06-18

LLaMA（Large Language Model Meta AI ）是由Meta（前身为Facebook）开发的一种大规模语言模型，旨在提高自然语言处理（NLP）任务的性能。LLaMA基于Transformer架构，并经过大规模数据训练，以便在多种语言任务中表现出色。

**本文将由五部分构成：**

1.  [LLaMA模型结构](#1-llama模型结构)
2.  [预归一化](#2-提前归一化)
3.  [注意力机制](#2-提前归一化)
4.  [激活函数](#4-激活函数)
5.  [位置编码](#5-位置编码)

### 1. LLaMA模型结构

与GPT模型类似，LLaMA使用的是transformer的Decoder结构，但是基于Decoder做了多个改进。

#### 结构图对比

![ll](image/llama2.jpg)
左侧是transformer结构图，右侧是LLaMA结构图
从大体流程上，LLaMA的结构与前者相似。
但LLaMA做出了如下改进：

- **LLaMA将归一化提前**：从右图对比，**RMS Norm** （对应Transformer架构的Layer Norm）提前到注意力机制模块前。
- **注意力机制模块不同**：前者是多头注意力，后者采用GMA（Grouped Multi-Query Attention）配上KV Cache。
- **激活函数不同**：前者使用ReLU函数，LLaMA用**SwiGLU函数**替换。
- **位置编码不同**：删除绝对位置编码（与GPTneo类似），添加**旋转位置嵌入（RoPE）**。

我们将从LLaMA的改进的这四个方面展开，而对于transformer的结构不再阐述。

### 2. 提前归一化

介于LLaMA的归一化函数不同 ，我们先从 RMS Norm 展开 。

#### RMS Norm

归一化用于提高模型稳定性，加快收敛速度并改善模型泛化性能。
Transformer主要采用 _Batch Norm_ 和 _Layer Norm_
![ll3](image/llama3.jpg)
以层归一化（Layer Norm）为例子，它是将一个输入序列的所有特征进行归一化，使得每个样本的激活值在特征维度上有均值为0，方差为1的分布，公式如下：

$$
\hat{x}_i = \frac{x_i - \mu}{\sigma + \epsilon}
$$

其中，$\mu$是均值，$\sigma$是标准差， $\epsilon$是一个很小的数避免除以零。
**而从 RMS Norm 来看**：
RMS Norm 是简化版的层归一化，它通过均方根（Root Mean Square）计算得到归一化尺度，不需要计算均值和标准差。公式如下：

$$
\hat{x}_i = \frac{x_i}{\sqrt{\frac{1}{n} \sum_{j=1}^{n} x_j^2 + \epsilon}}
$$

与层归一化相比，RMS Norm 减少了计算复杂度，同时保持了良好的归一化效果。
**我们将视角转回LLaMA**
**为什么选择RMSNorm？**
在LLaMA中，选择RMSNorm有几个原因：

1. 提高训练效率：RMSNorm计算更高效。
2. 提高训练稳定性和泛化性能：研究得到，RMSNorm有更加稳定的训练过程。
3. 预归一化的优势：LLaMA采用提前归一化，便于将归一化模块放在注意力模块前。而**通过实验得到RMSNorm预归一化的效果更好**。

### 3. 注意力机制模块

#### 分组查询注意力（GQA）

分组查询注意力（Group Query Attention ，简称GQA）作为一种改进的多头自注意力机制，在LLaMA 3中得到应用。
![ll4](image/llama4.jpg)

##### Multi-Head Attention

传统transformer的多头注意力机制
![ll5](image/llama5.jpg)

1. **查询 (Query)、键 (Key) 和值 (Value) 向量：**

$$
Q = XW_Q, \quad K = XW_K, \quad V = XW_V
$$

其中，$W_Q$、$W_K$ 和 $W_V$ 分别是查询、键和值的投影矩阵。

2. **自注意力计算：**

$$
A = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right) V
$$

其中，$d_k$ 为查询和键向量的维度。

3. **多头组合：**

$$
\text{Multi-Head}(Q, K, V) = \text{Concat}(\text{head}_1, \dots, \text{head}_h) W_O
$$

其中，$\text{head}_i = \text{Attention}(QW_{Q_i}, KW_{K_i}, VW_{V_i})$，$W_O$ 是输出矩阵。

推理时的痛点：生成第 t 个 token，要把每一层、每一个头的 K 和 V 都缓存起来，序列越长缓存越大。因此引出下者。

##### Multi-Query Attention 更加激进

所有 Query 头共用「同一套」K 和 V
![ll7](image/llama7.jpg)

1. **查询向量相互独立：**

$$
Q = XW_Q
$$

2. **只有一对键向量和值向量：**

$$
K = XW_K, \quad V = XW_V
$$

3. **自注意力计算：**

$$
A_i = \text{softmax}\left(\frac{QW_Q K^T}{\sqrt{d_k}}\right) V
$$

4. **组合：**

$$
\text{Multi-Query}(Q, K, V) = \text{Concat}(A_1, \dots, A_h) W_O
$$

它仍然有多头，但K/V合成单份，导致部分需要attention精细分布的任务质量下降。
因此，LLaMA选了个折中方案。

##### Grouped-Query Attention (GQA) / Grouped Multi-Query Attention — 折中

GQA结合两者的有点，通过分组的形式共享键和值投影。结构如下：
![ll6](image/llama6.jpg)

1. **查询向量：**

$$
Q = XW_Q
$$

2. **分组的键和值向量：**
   将总计 $N$ 个注意力头划分为 $G$ 组，每组共享相同的键和值投影：

$$
K_g = XW_{K_g}, \quad V_g = XW_{V_g}, \quad g = 1, \dots, G
$$

3. **组内自注意力计算：**

$$
A_{g,i} = \text{softmax}\left(\frac{QW_{Q_{g,i}} K_g^T}{\sqrt{d_k}}\right) V_g
$$

4. **组合：**

$$
\text{Grouped-Query}(Q, K, V) = \text{Concat}(A_{1,1}, \dots, A_{G, h/G}) W_O
$$

**一方面减少键和值的内存和计算开销，另一方面在性能上保持和多头自注意力相当。**

#### KVCache

什么是KVCache？

> Key-Value Cache 是一种缓存自注意力机制中的键和值的策略，显著加速推理过程。**说白了就是一个缓存器。**

为什么要它？

> 首先需要知道，LLM多进行**推理工作**。而推理工作中存在大量重复计算。
> 对于每个新的输入，模型可能会**重复计算键和值**，这在长文本生成和对话中尤其明显。
> 因此，我们需要Cache来缓存先前计算的键和值，从而提高推理效率。

那么KVCache是怎么工作的？
如图：
![ll8](image/llama8.jpg)

1. **初始化缓存**：初始化一个空的键和值缓存。

2. **计算当前输入的键和值**：

$$
K_t = X_t W_K, \quad V_t = X_t W_V
$$

3. **更新缓存**：将我们计算的新的键和值追加到KVCache中去。

4. **自注意力计算**：在新的键和值上进行自注意力计算：

$$
A = \text{softmax}\left(\frac{Q K^T_{\text{cache}}}{\sqrt{d_k}}\right) V_{\text{cache}}
$$

5. **清理缓存**：
   在某些情况下（如达到上下文长度上限），需要清理缓存或进行部分替换。

KVCache分为 **Prefill阶段**和**Decode阶段**两种KVCache，不过这里不做展开。

### 4. 激活函数

LLaMA在其前馈层采用了特殊的激活函数————**SwiGLU**。负责引入非线性，使模型能够学习复杂的数据模式。
_那么，为什么要用这个函数呢？_

#### 常见激活函数

我们从几个常见的激活函数展开：

##### ReLU(Rectified Linear Unit)

![ll9](image/llama9.jpg)
ReLU使目前使用最广泛的激活函数之一，公式如下：

$$
\text{ReLU}(x) = \max(0,x)
$$

不难发现其两个特点：

- 计算简单，梯度为0或1
- 反向传播时，可能导致“神经元死亡”的问题

因此为了解决这个问题，引入GeLU。

##### GELU(Gaussian Error Linear Unit)

GELU 是一种基于高斯分布的激活函数，在GPT-3等模型中使用。公式如下：

$$
GELU(x) = x \cdot 0.5 \cdot (1 + \text{erf}(\frac{x}{\sqrt{2}}))
$$

其中，erf是误差函数。
特点：与ReLU相比，GELU具有更平滑的激活曲线，能提供更高性能。
![ll10](image/llama10.png)

##### Swish

Swish也是一种平滑且连续的激活函数，公式如下：

$$
\text{Swish}(x) = x \cdot \sigma(x)
$$

其中，$\sigma(x) = \frac{1}{1+e^{-x}}$ 为标准Sigmoid函数。
![ll11](image/llama11.jpg)
Swish通常比ReLU表现更好。

##### GLU(Gated Linear Unit)

GLU设计灵感来自门控机制，通过引入门控操作来控制信息的流动。
该操作可以看作是引入了一种动态的选择机制，把输入分成“值”和“门”两部分，用门的 sigmoid 输出来控制哪些值通过、哪些被抑制。
计算公式如下：

$$
GLU(X) = (X \cdot W_1 + b_1) \odot \sigma(X \cdot W_2 + b_2)
$$

其中：

- $X$ 是输入特征。
- $W_1, W_2$ 是两个不同的权重矩阵。
- $b_1, b_2$ 是偏置。
- $\sigma$ 是 Sigmoid 函数，作为门控信号的激活函数。
- $\odot$ 表示元素级别的乘法（Hadamard 积）。
  ![ll12](image/llama12.jpg)
  在 GLU 中，输入特征 $X$ 被分成两个部分：

1. **线性部分**：$X \cdot W_1 + b_1$
2. **门控部分**：$\sigma(X \cdot W_2 + b_2)$

门控部分使用 Sigmoid 函数输出一个介于 0 和 1 之间的权重矩阵，从而选择性地让部分信息通过。

因此，GLU 实际上是在<u>学习一种信息过滤机制，以根据输入数据的特征动态调整信息的流动。</u>
对比其他激活函数特点：

- 能够动态进行信息的选择
- 提升性能

#### SwiGLU函数

SwiGLU（Swish-Gated Linear Unit） 是一种结合<u>Swish激活函数和GLU机制</u>的激活函数。公式如下：

$$
\text{SwiGLU}(x) = (\text{Swish}(W_1x)) \cdot (W_2x)
$$

其中：

- $W_1$ 和 $W_2$ 分别是输入 $x$ 的两个线性变换矩阵。
- $\text{Swish}(z) = z \cdot \sigma(z)$，其中 $\sigma(z)$ 是标准的 Sigmoid 函数。

我们将SwiGLU 与 GLU 函数对比：

$$
GLU(X) = (X \cdot W_1 + b_1) \odot \sigma(X \cdot W_2 + b_2)
$$

实际上，就是将开始输入的x的线性变化稍微修改，以及将GLU中的非线性函数Sigmoid换成Swish。
因此，该公式可以理解为：

1. 对输入 $x$ 进行两次线性变换。
2. 将其中一个结果通过 Swish 激活函数。
3. 将两个结果逐元素相乘，形成最终输出。

SwiGLU激活函数需要进行三次矩阵乘法运算（类似GLU），相对与传统激活函数计算复杂度更高。
然而，研究发现，尽管计算量增加，SwiGLU带来的性能提升显著：

- **更好的泛化性能**：SwiGLU在处理复杂的文本数据时表现出更好的泛化能力。
- **稳定的梯度流**：Swish激活函数平滑的曲线特性有助于稳定梯度，减少梯度消失和爆炸的可能性。

### 5. 位置编码

传统的绝对位置编码和相对位置编码方案各有优缺点，然而RoPE（Rotary Position Embedding）作为一种新型的位置编码方案，平衡了绝对和相对位置编码的优点。

#### 传统的位置编码

常见的两种位置编码：

- **绝对位置编码 (Absolute Positional Encoding)**：为序列中的每个位置提供一个固定的嵌入。
- **相对位置编码 (Relative Positional Encoding)**：表示序列中每两个 token 之间的相对位置信息。

绝对位置编码的特性

绝对位置编码是指在序列中的每个位置直接关联一个固定的嵌入。
例如，Transformer中常用的正弦-余弦绝对位置编码如下：

$$
PE_{(pos, 2i)} = \sin\left(\frac{pos}{10000^{2i/d}}\right) \\
PE_{(pos, 2i+1)} = \cos\left(\frac{pos}{10000^{2i/d}}\right)
$$

其中，$pos$ 表示序列中的位置，$d$ 表示嵌入维度。
这种方法通过给定的位置索引为每个位置提供唯一的编码，确保模型能够理解token之间的顺序。

相对位置编码的特性

相对位置编码关注的是序列中两个token之间的相对距离，而非绝对位置。
相对位置编码可以帮助模型在不同长度的输入序列之间共享信息，具体实现方式多种多样。例如，在 Transformer-XL模型中：

$$
A_{ij} = Q_i \cdot K_j + Q_i \cdot r_{i-j}
$$

其中，$r_{i-j}$ 表示相对距离的嵌入，确保模型对不同长度的输入都能够表现良好。

#### RoPE

RoPE结合了绝对和相对位置编码的优点。
它使用旋转矩阵对每个位置编码，并直接将相对位置引入自注意力操作中。

##### 旋转矩阵（Rotation Matrix

![ll13](image/llama13.jpg)
通过

$$
R_{\theta} = \begin{bmatrix}
\cos \theta & -\sin \theta \\
\sin \theta & \cos \theta
\end{bmatrix}
$$

我们得到 $v' = R_{\theta} v_0$，也就是将整个二维向量旋转$\theta$度。

_为什么是用旋转呢？_
答案是：**旋转不改变向量长度，保留了绝对位置信息（长度）**。

_但是我们的Q，K张量远超二维，怎么处理？_
答案是，我们将**一个向量拆分成多个长度为2的子向量**。

##### RoPE的数学公式

假设输入向量为 $x \in \mathbb{R}^d$，其第 $i$ 个位置的编码向量可以表示为：

$$
x'_i = \text{RoPE}(x_i, i)
$$

$$
\text{RoPE}(x_i, i) = R(i)x_i
$$

这里的旋转矩阵 $R(i)$ 用二维旋转矩阵的张量乘积进行定义。

**将向量 $x_i$ 拆分为一系列长度为2的子向量 $(x_{i,2k}, x_{i,2k+1})$，**

其旋转形式为：

$$
R(i) \begin{bmatrix} x_{i,2k} \\ x_{i,2k+1} \end{bmatrix} = \begin{bmatrix} \cos(\theta_k i) & -\sin(\theta_k i) \\ \sin(\theta_k i) & \cos(\theta_k i) \end{bmatrix} \begin{bmatrix} x_{i,2k} \\ x_{i,2k+1} \end{bmatrix}
$$

其中：

$$
\theta_k = \frac{10000^{-2k/d}}{\pi}
$$

经过RoPE编码后的输入向量与旋转矩阵结合，使得位置信息被直接嵌入到输入向量中。

> 观察这个式子，不难看出：
>
> - 随着k（当前维度）的不断增大，变化的角度$\theta_k$会不断减小，导致越高维度的向量较先前的相对位置变化会越小。
> - 同时,它的旋转矩阵对于任何一个张量的计算方式是一样的。

旋转矩阵如下：

$$
\mathbf{R}_{\Theta,m}^{d} = \begin{pmatrix}
\cos m\theta_1 & -\sin m\theta_1 & 0 & 0 & \cdots & 0 & 0 \\
\sin m\theta_1 & \cos m\theta_1 & 0 & 0 & \cdots & 0 & 0 \\
0 & 0 & \cos m\theta_2 & -\sin m\theta_2 & \cdots & 0 & 0 \\
0 & 0 & \sin m\theta_2 & \cos m\theta_2 & \cdots & 0 & 0 \\
\vdots & \vdots & \vdots & \vdots & \ddots & \vdots & \vdots \\
0 & 0 & 0 & 0 & \cdots & \cos m\theta_{d/2} & -\sin m\theta_{d/2} \\
0 & 0 & 0 & 0 & \cdots & \sin m\theta_{d/2} & \cos m\theta_{d/2}
\end{pmatrix}
$$

其中，$m$代表词的排序（比如第一个词，第二个词……），$d$表示该层的维度。

_那怎么理解它能够将位置编码特性保存下来？换句话说，Attention模块怎么识别他们的先后顺序的？_

##### RoPE的相对位置编码特性

结论肯定是：**在自注意力计算中，RoPE能够引入相对位置信息。**

令 $q_i$ 和 $k_j$ 分别表示位置 $i$ 和 $j$ 处的查询和键向量，经过 RoPE 编码后，其点积为：

$$
\langle q'_i, k'_j \rangle = \langle R(i)\,q_i,\; R(j)\,k_j \rangle = \langle q_i,\; R(j-i)\,k_j \rangle
$$

这说明，**通过矩阵$R(j-i)$，我们可以直接判断 $q_i$ 和 $k_j$ 的相对位置**，因为一个维度（比如说$i$）的$m$（词的排序）是不同的，导致旋转矩阵$R(j-i)$是唯一的。

因此，通过 RoPE 编码，查询和键向量之间的相对位置信息直接被融入自注意力操作中。

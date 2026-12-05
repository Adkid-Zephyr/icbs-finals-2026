# FE · Financial Econometrics

[两页公式卡](FE-公式速查.pdf) · [三科交接说明](README.md)

## 考前先看

- **主讲给出了分值。** 第一题 40 分，覆盖前 3–4 周的 OLS、推断及相关方法。第二、三题共 60 分，从 ARMA、单位根、协整、ARCH/GARCH 等时间序列主题轮换；主讲说通常有专题当年放不进去，也会换一个没见过的角度。[1:14:52](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=7aa2f6e4-1dad-425d-b38f-b500010fbe12&start=4492)
- **哪些要记，主讲答得很具体。** 标准 t、F、基本 χ² 检验要知道怎样构造；Chow 按普通受限/非受限 F 来做。复杂的专用诊断统计量，需要时会给式子。临界值表会给，自由度夹在两行时可以报告上下界并说明结论。每一种检验都要能写 H₀/H₁、参数含义，以及结论对模型意味着什么。[1:04:36](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=7aa2f6e4-1dad-425d-b38f-b500010fbe12&start=3876) [1:09:49](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=7aa2f6e4-1dad-425d-b38f-b500010fbe12&start=4189)
- **样卷与上一年真卷可以对读。** 两卷都考回归推断与 GARCH。样卷另考 ACF/PACF；上一年另考协整、ECM、交易含义和结构突变。同样是 GARCH，两卷都要做一步及两步预测。样卷 Q1 给了 F 式，主讲仍希望学生能自己写出。[本届样卷](https://canvas.imperial.ac.uk/courses/9001/modules/items/2361023) · [解答](https://canvas.imperial.ac.uk/courses/9001/modules/items/2361022) · [上一年真卷](https://canvas.imperial.ac.uk/courses/9001/modules/items/2423382)
- **拿到输出表怎么答。** 先说明系数的单位与符号，再报统计量、自由度、临界值或 p 值，最后说明是否拒绝 H₀及经济含义。多系数 F 检验的备择是“至少一个限制不成立”。助教建议用 notebook 理解方法，纸上要讲得清 ridge、lasso 如何随惩罚改变。[1:14:29](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=84849670-bcc9-4020-9805-b4e5009fcfaf&start=4469) [52:53](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a86f5f1b-712c-4e85-b7b5-b4e90090b7af&start=3173)

**两卷交集与轮换。** 标准回归推断、诊断和 GARCH 预测是这两卷的交集。ACF/PACF 画图与辨阶见本届 mock；协整、低功效、ECM 调整速度和制度断点见上年卷。客座课的交易故事优先级低；把复杂诊断统计量的长公式放在假设与经济解释之后。

## 逐节速读

| 录像 | 带走什么 |
|---|---|
| 10/05 L1 · 回归问题 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f58ba76b-5a96-4204-974e-b4da00ce023a) | 从资产收益和共同因子写出因变量、解释变量、误差项。先说回归斜率表示什么，再区分相关关系和因果解释。 |
| 10/07 L2 · 单回归与推断 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d6e749a9-c05c-4c95-9918-b4dc00af1f7e) | 从标准误走到 t 值；截距和斜率分开解释。Gauss–Markov 的条件与“误差正态”承担不同作用，说明你要的是无偏、有效还是小样本推断。 |
| 10/09 T1 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d45d414a-6ebd-4f3d-8b97-b4e300f23bc7) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0a45bd5c-5040-4f21-9312-b4e300f23b9e) | 读回归表，逐个检验 beta 是否显著。双侧检验用绝对 t 值；“未拒绝零”仅说明当前证据不足。 |
| 10/12 L3 · 多元回归 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d93666e5-2e20-4d79-a165-b4e100c8e1c3) | 其他解释变量保持不变时解释系数。加变量一般提高普通 R²，比较嵌套模型要看调整 R² 和联合 F，各自回答不同问题。 |
| 10/15 L4 · 诊断 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=ca74349a-94ba-4401-a2d3-b4e4010c7028) | 先识别哪条误差假设被破坏。异方差会损害常规标准误，在外生性仍成立时不自动使 OLS 有偏；写出合适的稳健推断。 |
| 10/16 T2 · 两小时录音 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=84849670-bcc9-4020-9805-b4e5009fcfaf) | t 检验单个限制，F 检验一组限制。明确列出受限/非受限模型、限制数和残差自由度；两者的残差平方和必须使用同一批样本。 |
| 10/19 L5 · 共线性与设定错误 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d3e54910-dda2-4501-ae8f-b4e800cb7e82) | 高共线性常使单个系数不精确，即使整体 F 显著。RESET、残差自相关和方差不齐分别指向不同问题，不能见到小 p 值就写同一种补救。 |
| 10/22 L6 · 样本外误差 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e09f98c2-9935-4ba3-a1a2-b4eb00ffc1e6) | 训练误差随模型复杂度下降，测试误差可能回升。比较验证、交叉验证与 bootstrap；时间序列预测要保留时间顺序。 |
| 10/23 T3 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f3644d5b-e24f-4b58-84f8-b4e900904469) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=2735958d-9800-4763-9947-b4e90090b70d) | 用滚动窗口看 beta 是否稳定。回归诊断题按“检验针对什么→结果→下一步”回答，不能只写软件命令。 |
| 10/26 L7 · 选变量 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1139f128-7f46-4e07-9aeb-b4ef00dbdd72) | 对比逐步选择、ridge 与 lasso。调大惩罚使系数收缩，lasso 可恰好取零；同一留出集既选 λ 又报告最终表现会高估泛化能力。 |
| 10/29 L8 · 商品交易客座课 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d3c858d4-aad8-46ca-826b-b4f2011793bd) | 模型要落到可交易的预测目标、持仓方向与成本。属于应用案例，课堂未据此承诺会考具体商品细节。 |
| 10/30 T4 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0f1a746e-40af-4091-a671-b4e900904501) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=c74e1d27-b31f-406e-93dc-b4e90090b763) | 能用文字说明交叉验证怎样选 λ、bootstrap 如何重抽样。解释特征选择时可以用 notebook 例子，不必重写整段 Python。 |
| 11/02 L9 · 平稳性与相关图 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=7802b337-81f8-4f8f-9be5-b4f600d6bfa5) | 弱平稳看均值、方差和只依赖滞后的协方差。先看 ACF 的显著滞后，再用联合检验评价白噪声；单根显著柱可能是抽样波动。 |
| 11/05 L10 · AR、MA 与 ARMA [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=c4cd8556-0465-495a-b3fa-b4f90116dc76) | 区分滞后观测与滞后冲击；能画 ACF/PACF 并解释截尾与拖尾。讲解中亦强调二资产方差，务必带上协方差交叉项。 |
| 11/06 T5 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=91a868fb-7647-4a78-a728-b4e900904520) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=76dde259-8cce-4ed4-b3b9-b4e90090b780) | 给图认阶、给信息准则选模型。助教提醒所用例题里参数数目包括常数项；换题先看 likelihood 和参数计数约定。 |
| 11/09 L11 · 单位根 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=2d43c144-c15e-489d-9081-b4fd00dc16d5) | 随机游走的冲击有永久影响；差分可消除随机趋势。区分差分平稳和趋势平稳，先决定是否放截距、趋势和滞后差分。 |
| 11/12 L12 · 单位根及考试问答 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=7aa2f6e4-1dad-425d-b38f-b500010fbe12) | DF/ADF 在 H₀ 下有单位根，用相应临界值。主讲还要求会从 AR(1) 方程取期望、推均值并作预测；本节后段给了全卷结构。 |
| 11/13 T6 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=7d428373-0124-4a2a-bfba-b4e90090453b) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=9dda7aa1-d204-4bc6-9d6d-b4e90090b79c) | 写清 I(0)、I(1) 和差分阶数。不要把 KPSS 与 ADF 的原假设写反；未拒绝单位根也要考虑检验功效。 |
| 11/16 L13 · 协整和 ECM [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=99d619f5-1e42-4b3f-b9d6-b50400e1a819) | 两个水平序列即使都非平稳，某个线性组合也可能平稳。先估长期关系，再检验残差，最后把滞后偏离放进短期差分方程。 |
| 11/19 L14 · 配对交易与波动 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=55b721a9-6fd6-40de-a042-b5070108cfe0) | 价差高于均衡时，交易方向由残差定义和对冲比率共同决定；结构突变会破坏回归均值的依据。波动聚集看平方残差。 |
| 11/20 T7 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=83b5421b-8ea4-4fda-ad46-b4e900904557) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a86f5f1b-712c-4e85-b7b5-b4e90090b7af) | 两组都强调协整与高相关不同。A 组还提醒看输出表的显著性；B 组强调能从 Python 练习转成纸笔解释，助教明说自己不出卷。 |
| 11/23 L15 · GARCH 与不对称性 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=509c858e-4e7e-498f-ae20-b50b00da6595) | 一步预测用刚观察到的平方冲击，两步起用条件期望递推。题面给的是方差还是波动率要分清；EGARCH 杠杆效应须同时解释符号和显著性。 |
| 11/26 L16 · 项目展示 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=2817ee3c-8b8e-4102-800a-b50e010d83da) | 展示用油价差预测形成交易策略，主要服务 coursework。与备考直接相关的通知是老师已上传上一年试卷，链接见上。 |

截至 12 月 2 日查阅时，录像目录最后一条是 11/26。Week 9 页面说明会讨论旧卷，并列出 mock 和解答；未见单独的复习课录像入口。[Week 9](https://canvas.imperial.ac.uk/courses/9001/modules/items/1664317)

## 公式速查 · 按记忆等级

标准 t、F、χ² 要掌握；主讲说复杂诊断式按需给。各检验的假设与解释仍须记住。 ★ 为样卷重复出现或课堂强调的题型。L 为讲次；等级内按授课顺序排列。

### 🟥 需要背 · 能独立写出

| Lecture | 公式或判据 | 什么时候用 |
|---|---|---|
| L2 | ★ $t=(\hat\beta_j-b_0)/SE(\hat\beta_j)$；区间 $\hat\beta_j\pm t_{\rm crit}SE(\hat\beta_j)$ | 双侧检验比较 $\lvert t\rvert$；自由度 $T-k$。答显著性后再解释符号与单位。 |
| L2 | ★ Gauss–Markov：线性于参数、满列秩、外生性、误差同方差且不相关；$E[u\mid X]=0$ | 解释 BLUE。异方差或序列相关损害常规标准误；外生性破坏会影响系数一致性。 |
| L3 | ★ $y=X\beta+u$，$\hat\beta=(X^\top X)^{-1}X^\top y$；$RSS=\sum\hat u_t^2$，$s^2=RSS/(T-k)$ | $k$ 含截距。常规方差估计 $s^2(X^\top X)^{-1}$，标准误取对角元的平方根。 |
| L3 | ★ $F=[(RSS_R-RSS_U)/m]/[RSS_U/(T-k_U)]$，自由度 $(m,T-k_U)$ | $m$ 项限制；同样本。整体 F 通常不限制截距。备择为至少一项不成立。 |
| L3 | ★ $R^2=1-RSS/TSS$；$\bar R^2=1-[RSS/(T-k)]/[TSS/(T-1)]$ | 带截距，$TSS=\sum(y-\bar y)^2$。多加变量，普通 $R^2$ 不降。 |
| L4 | ★ BP / White：$H_0$ 同方差；BG：$H_0$ 至指定阶无残差自相关。 | 备择为相应假设失效。异方差可用 HC，兼有序列相关可用 HAC；检查设定。 |
| L4 | 标准正态独立时 $\sum_{j=1}^m Z_j^2\sim\chi_m^2$；许多 LM 检验的大样本参照分布为 $\chi_m^2$ | 自由度与限制数相配，拒绝域通常在右尾。临界值表不等于通用公式表。 |
| L5 | RESET：新增拟合值幂次的系数联合为零；JB：$H_0$ 为正态。 | 正态对应偏度 0、峰度 3；拒绝 RESET 提示设定问题，拒绝 JB 提示偏离正态。 |
| L7 | ★ Ridge 最小化 $RSS+\lambda\sum\beta_j^2$；lasso 用 $\lambda\sum\lvert\beta_j\rvert$ | 一般不惩罚截距。先标准化；lasso 可产生精确零。上年 Q1 问自动选择变量。 |
| L9 | ★ 弱平稳：均值、方差恒定，$\gamma_h=\mathrm{Cov}(y_t,y_{t-h})$ 只依赖 $h$；$\rho_h=\gamma_h/\gamma_0$ | 白噪声还要求均值零且各非零滞后不相关；可用约 $\pm1.96/\sqrt T$ 辅助读样本 ACF。 |
| L9 | Ljung–Box：$H_0:\rho_1=\cdots=\rho_h=0$；备择为至少一项非零。 | 检验前 $h$ 阶的联合相关性；拟合模型后的残差检验要调整自由度。 |
| L10 | $AIC=-2\ell+2k$，$BIC=-2\ell+k\ln T$；$MSE=T_o^{-1}\sum e_t^2$ | 同数据、同似然口径，信息准则取小；$k$ 按题意数自由参数。选模型和评估预测分开。 |
| L10 | ★ $y_t=\mu+\epsilon_t+\theta\epsilon_{t-1}$，$\rho_1=\theta/(1+\theta^2)$；ARMA$(p,q)$ 含 $p$ 阶滞后观测与 $q$ 阶滞后创新 | AR 的 PACF 截尾，MA 的 ACF 截尾，混合模型两者通常拖尾。符号按题面。 |
| L10 | $\mathrm{Var}(aX+bY)=a^2\sigma_X^2+b^2\sigma_Y^2+2ab\,\mathrm{Cov}(X,Y)$ | 主讲借两资产组合提醒方差展开；也能用它推 ARMA 各项的方差。 |
| L10 | ★ AR(1)：$y_t=c+\phi y_{t-1}+\epsilon_t$；因果平稳解要求 $\lvert\phi\rvert<1$。 | 主讲要求能写模型。长期均值、多步预测可从模型推出，见橙区。 |
| L12 | ★ ADF：$H_0:\delta=0$（单位根），$H_1:\delta<0$；KPSS 的原假设为平稳。 | ADF 用对应规格的 DF 临界值，比临界值更负才拒绝。 |
| L13 | ★ $z_t=y_t-a-bx_t$；若两个 $I(1)$ 序列的 $z_t$ 为 $I(0)$，则协整 | 先做水平回归，再对估计残差做单位根检验；用协整残差检验的临界值，不能套普通 t 临界值。 |
| L13 | ★ $\Delta y_t=c+\gamma\Delta x_t+\lambda z_{t-1}+\cdots+u_t$ | $b$ 是长期斜率。按上述残差定义，负 $\lambda$ 表示向均衡修正，$-0.2$ 即每期纠回约 20%。 |
| L15 | ★ $u_t=\sqrt{h_t}z_t$，$E[z_t]=0$，$E[z_t^2]=1$；$h_{t+1}=\omega+\alpha u_t^2+\beta h_t$ | ARCH 仅用滞后平方冲击；GARCH 加滞后条件方差。ARCH-LM 检查平方残差的相关。 |

### 🟧 需要会推 · 不必硬背结果

| Lecture | 公式或判据 | 什么时候用 |
|---|---|---|
| L5 | ★ Chow：把合并样本视为受限，令 $RSS_U=RSS_1+RSS_2$，套标准 F；若两段各有 $k$ 项，分母自由度 $T-2k$ | 原假设为分段系数相同。套受限/非受限 F，可用断点虚拟变量和交互项或分期估计。 |
| L10 | ★ $y_t=c+\phi y_{t-1}+\epsilon_t$，$\lvert\phi\rvert<1$；$\mu=c/(1-\phi)$，$\gamma_0=\sigma_\epsilon^2/(1-\phi^2)$，$\hat y_{t+h\mid t}=\mu+\phi^h(y_t-\mu)$ | 取期望推均值，取方差推无条件方差。AR(1) 的 ACF 是 $\phi^h$。 |
| L12 | ★ $\Delta y_t=a+bt+\delta y_{t-1}+\sum_j c_j\Delta y_{t-j}+u_t$ | 从 AR 的水平式两边减去滞后水平，按题意加常数、趋势、滞后差分。 |
| L14 | $z_t>0$ 时做空价差，即卖 $y$、买 $b$ 单位 $x$（$b>0$） | 低功效指真实存在协整时仍可能未拒绝无协整。断点可用虚拟变量及交互项建模。 |
| L15 | ★ $a=\alpha+\beta<1$，$\bar h=\omega/(1-a)$；$\hat h_{t+2\mid t}=\omega+a\hat h_{t+1\mid t}$；$\hat h_{t+j\mid t}=\bar h+a^{j-1}(\hat h_{t+1\mid t}-\bar h)$ | $\omega>0,\alpha,\beta\ge0$。一步用已知 $u_t^2$；问 volatility 取平方根。 |

### 🟩 不需要背原式 · 查表、读题或解释

| Lecture | 公式或判据 | 什么时候用 |
|---|---|---|
| L4–5 | 共线性 $VIF_j=1/(1-R_j^2)$；$DW=\sum(\hat u_t-\hat u_{t-1})^2/\sum\hat u_t^2$ | VIF 的回归用第 $j$ 个解释变量对其余变量。DW 近 2 表示缺乏一阶相关证据，有适用条件。 |
| L4 | ★ 辅助回归常用 $LM=TR^2$，原假设下渐近服从 $\chi^2_m$。 | 按题设取辅助回归的有效样本数和限制数 $m$。主讲说复杂专用式按需给。 |
| L5 | $JB=T[S^2/6+(K-3)^2/24]$ | 公式中 $S$ 是偏度，$K$ 是峰度；检验 GARCH 输出时通常看标准化残差。 |
| L6 | 时间序列验证按时间向前；bootstrap 用重复重抽样估不确定性 | 能解释方法和数据泄漏；复杂专用检验公式主讲说需要时给，标准 t/F 不宜依赖题给。 |
| L9 | Ljung–Box：$Q=T(T+2)\sum_{j=1}^h \hat\rho_j^2/(T-j)$；原假设为前 $h$ 阶自相关全为零 | 用多根柱子联合判断。拟合 ARMA 后检验残差时需调整自由度。 |
| L15 | ★ EGARCH：$\ln h_t=\omega+b\ln h_{t-1}+g z_{t-1}+a(\lvert z_{t-1}\rvert-E\lvert z\rvert)$ | 在此写法中 $g<0$ 表示同幅负冲击影响更大；检查该系数显著性。GJR 则看负冲击指示项。 |

依据：11/12 主讲考试问答、2026 mock、2025 试卷。

<details>
<summary>逐日录像索引 · 47 个目录条目（含重复机位）</summary>

- 10/05　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=cb9bf165-6448-4ecd-8afc-b4b4016472b6) · [L1](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f58ba76b-5a96-4204-974e-b4da00ce023a)
- 10/07　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=20f53033-7ec2-46c7-b2eb-b4b20000d82c) · [L2](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d6e749a9-c05c-4c95-9918-b4dc00af1f7e)
- 10/09　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d45d414a-6ebd-4f3d-8b97-b4e300f23bc7) · [组A（另一条目）](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=5cb23e3c-b9a0-42ba-92f5-b4de00cb500a) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0a45bd5c-5040-4f21-9312-b4e300f23b9e) · [组B（另一条目）](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a9d4d3dd-c434-4e53-85f2-b4de00bc0c65)
- 10/12　[L3](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d93666e5-2e20-4d79-a165-b4e100c8e1c3) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=737e1636-00e1-444b-b2c0-b4b401647364)
- 10/15　[L4](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=ca74349a-94ba-4401-a2d3-b4e4010c7028) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=5207f898-6127-4cf4-8079-b4b4010577d0)
- 10/16　[课堂](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=84849670-bcc9-4020-9805-b4e5009fcfaf)
- 10/19　[L5](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d3e54910-dda2-4501-ae8f-b4e800cb7e82) · [L5（另一条目）](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=52392115-e234-4641-a4e0-b4e900da4644) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a9698e89-9c2b-4479-bd6a-b4b40164745d)
- 10/22　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f2bec14d-a019-44f0-bd93-b4b4010578a0) · [L6](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e09f98c2-9935-4ba3-a1a2-b4eb00ffc1e6)
- 10/23　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f3644d5b-e24f-4b58-84f8-b4e900904469) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=2735958d-9800-4763-9947-b4e90090b70d)
- 10/26　[L7](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1139f128-7f46-4e07-9aeb-b4ef00dbdd72) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=699b406f-ac71-452f-9c5d-b4b40164751e)
- 10/29　[L8](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d3c858d4-aad8-46ca-826b-b4f2011793bd) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=70c69502-acb1-44a7-957b-b4b4010579ba)
- 10/30　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0f1a746e-40af-4091-a671-b4e900904501) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=c74e1d27-b31f-406e-93dc-b4e90090b763)
- 11/02　[L9](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=7802b337-81f8-4f8f-9be5-b4f600d6bfa5) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=2cb46986-ab95-4410-995d-b4b4016475d9)
- 11/05　[L10](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=c4cd8556-0465-495a-b3fa-b4f90116dc76) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=b0aef037-c272-4c22-9708-b4b401057a7f)
- 11/06　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=91a868fb-7647-4a78-a728-b4e900904520) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=76dde259-8cce-4ed4-b3b9-b4e90090b780)
- 11/09　[L11](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=2d43c144-c15e-489d-9081-b4fd00dc16d5) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=6155abea-44db-45d3-aea8-b4b4016476b6)
- 11/12　[L12](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=7aa2f6e4-1dad-425d-b38f-b500010fbe12) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=8907d00a-49c7-43dd-9693-b4b401057b46)
- 11/13　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=7d428373-0124-4a2a-bfba-b4e90090453b) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=9dda7aa1-d204-4bc6-9d6d-b4e90090b79c)
- 11/16　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=2a278a9c-ec84-48a0-98fa-b4b40164779d) · [L13](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=99d619f5-1e42-4b3f-b9d6-b50400e1a819)
- 11/19　[L14](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=55b721a9-6fd6-40de-a042-b5070108cfe0) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0e353443-2bf4-447a-8d1a-b50400f761be)
- 11/20　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=83b5421b-8ea4-4fda-ad46-b4e900904557) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a86f5f1b-712c-4e85-b7b5-b4e90090b7af)
- 11/23　[L15](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=509c858e-4e7e-498f-ae20-b50b00da6595) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=3969c211-1a68-4f9c-9ebb-b4b40164789d)
- 11/26　[L16](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=2817ee3c-8b8e-4102-800a-b50e010d83da)

</details>

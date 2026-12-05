# MFF · Mathematics for Finance

[两页公式卡](MFF-公式速查.pdf) · [三科交接说明](README.md)

## 考前先看

- **闭卷，有官方公式表。** 主讲要求熟悉表上每一式的用途，也要会补上表外的推导。正式定价前先写当前时刻、到期时刻、已知信息与使用的概率测度。两套期末 mock 和 problem sets 是老师推荐的练习。[30:54](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1526c8dd-b351-4d30-9e95-b4da00a9bc9b&start=1854) [1:18:45](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=6e581069-b1a2-4a21-a183-b50c00f55a00&start=4725) [官方公式表](https://canvas.imperial.ac.uk/courses/9034/modules/items/2354196)
- **树只准备到一至两期，但要会逐节点做。** 主讲在总复习说不会出很大的树。欧式先填终点再倒推；美式每个可行权节点都比较立即行权与继续持有。需要复制时，算该节点的股票份数和银行持仓。[52:50](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e1fd2d90-9c2c-47fd-8a17-b51200b4ffea&start=3170) [9:44](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a89840fb-008c-4f89-b715-b4fd00b8a588&start=584)
- **连续时间题的边界很清楚。** 主讲说不会要求从零解 Black–Scholes PDE。会用风险中性期望求价格，能把已求出的价格代回 PDE 并验证终值。明确区分到期支付函数 g、随机支付 g(S_T) 和今天的价格 F(t,s)。[1:02:45](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=6e581069-b1a2-4a21-a183-b50c00f55a00&start=3765) [52:45](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1622e519-9c79-43fd-bc37-b50b00b5f3e7&start=3165) [1:22:36](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e1fd2d90-9c2c-47fd-8a17-b51200b4ffea&start=4956)
- **推导要写到阅卷人能跟上。** 主讲说只背出 GBM 的最终结果可能拿到部分分；应从对数收益的正态分布说明过程。组合最优题可用一阶条件，再说明目标函数凹，因此是最大值。12/1 答疑也提到，符号和中间步骤有助于判断错在哪里。[48:08](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e0ebd7a2-c2d5-46b1-adf0-b4b20013007c&start=2888) [35:47](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e1fd2d90-9c2c-47fd-8a17-b51200b4ffea&start=2147) [38:54](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=4d7f4708-57dd-4bd2-b182-b4b200130f1d&start=2334)
- **两卷题位相同，题目有变化。** Q4 单期市场 35 分，Q5 连续时间定价 25 分，Q3 布朗运动或 GBM 15 分，Q2 二叉树 10 分，Q1 组合或债券 15 分。Q4 同时可能串入效用。这里的题位、分值描述两套样卷。[Mock 1](https://canvas.imperial.ac.uk/courses/9034/modules/items/2410900) · [Mock 2](https://canvas.imperial.ac.uk/courses/9034/modules/items/2410901)

**复习优先级。** 单期市场和连续时间定价在两卷合计均为 60 分；先练完一个题的整条计算链。债券、最优组合、数字期权、平方支付各有只在一卷出现的变式，仍属于范围。主讲明确标成 Beyond the Course 的材料优先级最低。[29:30](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1526c8dd-b351-4d30-9e95-b4da00a9bc9b&start=1770)

## 逐节速读

| 录像 | 带走什么 |
|---|---|
| 10/05 L1 · 收益 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1526c8dd-b351-4d30-9e95-b4da00a9bc9b) | gross return、simple net return、log return 三者互换；跨期总收益相乘、对数收益相加。主讲把明确标注 Beyond the Course 的材料排除在考试外。 |
| 10/06 L2 · 债券与效用 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=edb02027-fa0e-4f30-8113-b4db00fa55c3) | 给收益率曲线和现金流，按各自期限折现，末期加本金。效用题先按真实概率求期望效用，再反解确定性等价财富。 |
| 10/09 T1 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=977a02b1-338b-45dc-b304-b4de00be4007) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=726a0a4c-228d-40f9-b475-b4de00ccf495) | 实际收益要扣通胀，外币投资检查汇率方向；债券最后一笔常漏本金。矩阵题先辨行、列、秩，再算。 |
| 10/12 L3 · 单期市场 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e429b84e-302f-4c1a-9842-b4e100ae7f86) | 行是状态、列是证券。把日期 0 价格和日期 1 支付分开；能否复制一份新支付，等价于它是否在支付矩阵的列空间。 |
| 10/13 L4 · 复制与套利 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=925bb5a3-0272-47bf-9ae8-b4e200ed0efd) | 给市场价格与支付矩阵，解出复制头寸，比较两个初始成本。套利答案至少交代多空数量、今天的净成本和每个状态的支付。 |
| 10/19 L5 · 状态价格 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=20902334-773f-46de-9660-b4b401671486) | 解线性方程后检查价格向量严格为正；零分量不能据此证明无套利。把状态价格变成风险中性概率时要乘银行总收益。 |
| 10/20 L6 · SDF 与不完备市场 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=7d1047c0-7412-460b-8aa5-b4b20012f47f) | 物理概率、状态价格、风险中性概率和 SDF 可以互换。状态价格有自由参数时，以严格正性限制范围，再给不可复制支付定价区间。另一个同名长条目混录了其他课程，以正常时长这节为准。 |
| 10/23 T3 [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=17dd40d7-adb3-4ed5-aa86-b4e9009789d8) [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0fe9c018-4651-4a25-87ab-b4e90096ec7b) | B 组用一道连贯题串起秩、冗余、复制、状态价格和 SDF。算完把状态价格代回所有已交易证券价格，能及时发现矩阵方向或数字错误。 |
| 10/26 L7 · 均值–方差 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f6b27031-b24e-4225-8870-b4ef00b5c1b1) | 写风险资产超额回报向量和协方差矩阵，一阶条件解风险权重，余下给银行。风险资产权重本身无需加总为 1。 |
| 10/27 L8 · 有效前沿 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=3ed3a7a8-59f7-4471-97c0-b4f000f67312) | 把最优风险头寸归一化才得到切点组合。风险厌恶改变风险资产总配置。若题目限制借款或卖空，先检查无约束解是否可行。 |
| 10/30 T4 · 证据缺口 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=173a49a0-a5f9-4638-b9a9-b4e90096ecba) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f4639ede-c864-47b0-96e9-b4e900978a3b) | A 组字幕只有 3 条零散语句，B 组无字幕，本次没有取得可用的实质讲解。此节未归纳教师的考试提示。 |
| 11/02 L9 · 多期市场 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1ed57916-4aa0-432f-ae58-b4f600b5bbaf) | 先区分日期和节点信息。定价使用条件风险中性概率；put–call parity 可以由股票、银行、期权在到期日的支付配对推出。开场的时长说明针对期中。 |
| 11/03 L10 · 二叉树动态复制 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f825fece-4ba1-4333-8782-b4f700f49be5) | 从终点倒推，每个节点的两份下一期支付都能由股票与银行复制。自融资要求调仓的现金来自组合内部。 |
| 11/06 T5 · 两小时教室录音 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=3bef6238-a586-426e-b20e-b4f201101cf2) | 组合权重、风险中性倒推和美式提前行权。助教提醒：预测可用真实概率，给索赔定价用定价概率。A/B 两条单独录音无字幕；同日连录覆盖 13–15 时段。 |
| 11/09 L11 · 美式与连续时间 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a89840fb-008c-4f89-b715-b4fd00b8a588) | 每一节点先求 continuation value，再比较 intrinsic value；随后从多步随机游走过渡到正态近似。 |
| 11/10 L12 · Brownian motion [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=44458a52-4ebf-4d8d-964a-b4fe00f8b5dc) | 时间增量为 h 时方差为 h、标准差为其平方根。条件于今天的信息，当前 W 已知，未来增量独立。GBM 使价格保持正值。 |
| 11/13 T6 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=c38ac2e1-0fc0-48f1-8f52-b4e90096ecfe) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=270b9372-6080-4574-b092-b4e900978a73) | A 组用不同时间步长核对方差缩放；B 组拆分布朗增量与当前值。算条件矩时把哪些量已知写清楚，避免把 W_T 本身当成独立增量。 |
| 11/16 L13 · Itô 与 GBM [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=9f5ea1ef-0612-44fb-8dcc-b50400ba2513) | 写出函数的一阶、二阶导数，再代入 Itô。对 log S 的二阶项产生负半方差修正，跨区间积分后才得到终值。 |
| 11/17 L14 · 预测与定价 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e0ebd7a2-c2d5-46b1-adf0-b4b20013007c) | 真实概率下求未来分布和收益阈值，标准化后查正态表；风险中性定价时换漂移。正常 CDF 表给正半轴，负 z 用对称性。 |
| 11/20 T7 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=ea3c8e7e-4621-4d46-89be-b4e90096ed1c) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d538cdca-edf0-439d-b729-b4e900978a8e) | 概率要写条件时点，正态分布第二参数是方差；查表前除标准差。数字期权还要乘支付金额并折现。保留中间精度。 |
| 11/23 L15 · 风险中性估值 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1622e519-9c79-43fd-bc37-b50b00b5f3e7) | 先写 payoff，再把股票在 Q 下的终值代入并取条件期望。幂支付用正态指数矩，事件支付用概率；预测问题保留 P 下漂移。 |
| 11/24 L16 · 对冲和 PDE [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=6e581069-b1a2-4a21-a183-b50c00f55a00) | 用 F 的股票偏导做 delta，用价格减去持股市值得银行头寸。验证价格要查 PDE 和终值两件事。 |
| 11/27 T8 [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e8173298-e87f-4787-a40d-b4e900978aa7) [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a2b4aaa9-ac8b-4d63-9db8-b4e90096ed3b) | B 组练复制、验证自融资与 PDE。A 组字幕集中在短片段。助教答应询问能否把某个式子补进公式表；备考以已发布的官方表为准。 |
| 11/30 L17 · 总复习 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e1fd2d90-9c2c-47fd-8a17-b51200b4ffea) | 从债券、效用复盘到单期市场、树和连续时间；老师专门示范查正态表，并用“给你任意到期支付，怎样找今天价格”串起后半学期。 |
| 12/01 复习答疑 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=4d7f4708-57dd-4bd2-b182-b4b200130f1d) | 实做 Itô、风险中性定价和 PDE 检查，再回到不完备市场与布朗条件矩。老师回忆上一年考过 tutorial 3 的题和平方支付；这是往届例子。 |

## 公式速查 · 按记忆等级

闭卷，发官方公式表及正态表。绿色列出可查的原式，红色单列仍须记住的判据。 ★ 为样卷重复出现或课堂强调的题型。L 为讲次；等级内按授课顺序排列。

### 🟥 需要背 · 能独立写出

| Lecture | 公式或判据 | 什么时候用 |
|---|---|---|
| L1 | $R=(P_1+D)/P_0$，$r_{\rm net}=R-1$，$r_{\rm log}=\ln R$；$R_{\rm real}=R_{\rm nom}/(1+\pi)$ | 以本币/外币报价时，$R_{\rm home}=R_{\rm foreign}e_1/e_0$。 |
| L1 | $(1+j/m)^{mT}=e^{r_c T}$，$r_{\rm eff}=(1+j/m)^m-1$ | $j$ 为按年报价的名义利率，$m$ 为年内计息次数。 |
| L2 | $CE=U^{-1}(E_P[U(Y)])$，风险溢价 $=E_P[Y]-CE$ | 指数效用与正态财富下，$CE=E[Y]-\gamma\mathrm{Var}(Y)/2$；今天的估值再折现。 |
| L2 | $P=\sum C_i Z(0,T_i)$，$y_T=-\ln Z(0,T)/T$；$P=\sum C_i/(1+Y)^{T_i}$ | 按即期曲线逐笔折现；年有效 YTM 是使该式成立的同一个 $Y$。 |
| L3 | ★ 成本 $S^\top\theta$，逐状态支付 $A\theta$；复制解 $A\theta=X$ | 行是状态、列是证券。复制价格为 $S^\top\theta$。 |
| L3 | ★ 完备 $\iff\operatorname{rank}(A)=K$（$K$ 个状态） | 列落在其他列的张成空间则该证券冗余。矩形矩阵用秩。 |
| L4 | ★ I 型：成本 $\le0$，支付逐态 $\ge0$ 且某态 $>0$；II 型：成本 $<0$，逐态支付为零 | 按本课分类列出套利交易；必须说明每个状态。 |
| L5 | ★ $\sum\psi_k=1/R_f$，$q_k=R_f\psi_k$，$m_k=\psi_k/p_k$ | 有银行资产，$R_f=1+r$。$p$ 是真实概率；$q$ 是定价概率。 |
| L5 | ★ 无套利 $\iff$ 存在严格正的状态价格解；无套利下，完备 $\iff$ 正解唯一。 | 先解兼容方程，再查各分量严格为正；能解出向量本身还不够。 |
| L6 | ★ $P_X=\psi^\top X=E_P[mX]$；不可复制时遍历所有 $\psi>0$ | 先求自由参数的严格正域，再映射到价格；可复制时各解同价。 |
| L7 | $E[R_p]=R_f+w^\top a$ | 风险资产权重可不加总为 1，剩余权重给银行。 |
| L7 | 二阶矩阵按行记作 $(a,b;c,d)$，逆矩阵按行是 $(d,-b;-c,a)/(ad-bc)$ | 手算两资产最优持仓用。先检查 $ad-bc\ne0$。 |
| L8 | $x_T=w^*/(\mathbf{1}^\top w^*)$，$x_G=V^{-1}\mathbf{1}/(\mathbf{1}^\top V^{-1}\mathbf{1})$ | 切点与全局最小方差组合。切点要把风险仓位归一化。 |
| L9 | $C_T=(S_T-K)^+$，$P_T=(K-S_T)^+$；$R_f>0$ | 看清写的是支付还是价格。两状态数字支付 $D$ 或零，与普通 call 的支付不同。 |
| L9 | ★ $c+KZ(t,T)=p+S_t$ | 欧式同执行价、同到期、无股息。到期日两边同支付。 |
| L10 | ★ $\Delta=(V_u-V_d)/(S_u-S_d)$，$\theta_B=(V_d-\Delta S_d)/B_{t+1}$ | 每节点重新复制；自融资 $B_t\Delta\theta_B+S_t\Delta\theta_S=0$。 |
| L11 | ★ $V^{Am}=\max(g(S_t),V_{\rm cont})$ | 美式期权在每个可行权节点都做比较，包括起点。 |
| L12 | ★ 鞅判据 $E[M_T\mid\mathcal F_t]=M_t$（过程可积且适应）。 | 把未来值拆成当前已知量和独立增量，再取条件期望。 |
| L14 | ★ 在 GBM 下，给定当前信息，对数收益是正态；价格是对数正态。 | 主讲要求记住分布类型。从对数价格的 Itô 式推出均值与方差，见橙区。 |
| L16 | ★ $\theta_S=F_s$，$\theta_B=(F-sF_s)/B_t$ | 复制；股票单位数和投在股票上的金额要分清。 |

### 🟧 需要会推 · 不必硬背结果

| Lecture | 公式或判据 | 什么时候用 |
|---|---|---|
| L12 | ★ $E_t[W_T]=W_t$，$E_t[W_T^2]=W_t^2+\tau$。 | 展开 $(W_t+\Delta W)^2$；增量均值为零，二阶矩等于 $\tau$。 |
| L13 | ★ $L=\ln(S_T/S_t)=(\mu-\sigma^2/2)\tau+\sigma\Delta W$；$S_T=S_te^L$ | 在 P 下对数收益的均值、方差为 $(\mu-\sigma^2/2)\tau,\ \sigma^2\tau$。 |
| L15 | ★ $E_t^Q[S_T^n]=s^n e^{nr\tau+n(n-1)\sigma^2\tau/2}$；数字支付 $D\mathbf{1}_A$ 值 $De^{-r\tau}Q_t(A)$ | 多项式按项取矩；区间支付用两端 CDF 之差。 |
| L15 | $dW^Q=dW^P+(\mu-r)dt/\sigma$；贴现价格 $S_t/B_t$ 在 Q 下是鞅 | 市场风险价格为 $(\mu-r)/\sigma$；换测度后保持同一波动率。 |

### 🟩 不需要背原式 · 查表、读题或解释

| Lecture | 公式或判据 | 什么时候用 |
|---|---|---|
| L5 | ★ $A^\top\psi=S$ | 表给兼容方程。代回每只证券的初始价格；正性和唯一性判据见红区。 |
| L6 | $P_X=E_Q[X]/R_f=E_P[X]/R_f+\mathrm{Cov}_P(m,X)$；$E_P[R_X]-R_f=-R_f\mathrm{Cov}_P(m,R_X)$ | 写期望前标测度。$R_X$ 为总收益倍数。 |
| L7 | $V_{ij}=\rho_{ij}\sigma_i\sigma_j$，$\mathrm{Cov}(X,Y)=E[XY]-E[X]E[Y]$ | 由波动率和相关系数填协方差矩阵；对角元是方差。 |
| L7 | ★ $a=\mu-R_f\mathbf{1}$，$J=E[R_p]-\gamma w^\top Vw/2$，$w^*=V^{-1}a/\gamma$，$w_0=1-\mathbf{1}^\top w^*$ | $\mu$ 用总收益。无约束、$V$ 正定；凹性说明是最大值。 |
| L10 | ★ $d<R_f<u$，$q=(R_f-d)/(u-d)$，$V=(qV_u+(1-q)V_d)/R_f$ | 一期一期倒推，$R_f$ 是每步总收益。 |
| L12 | ★ $\Delta W=W_T-W_t\sim N(0,\tau)$，$\Delta W$ 独立于 $\mathcal F_t$，$\tau=T-t$ | 表给布朗增量分布及独立性。给定当前信息后，未来方差等于剩余时间。 |
| L13 | ★ $dX=a\,dt+b\,dW$；$df=(f_t+af_x+b^2 f_{xx}/2)dt+bf_x\,dW$ | 先写各偏导；从价格切到对数要保留二阶项。 |
| L14 | ★ $Z=(X-m)/\sqrt v$，$E[e^{cX}]=e^{cm+c^2v/2}$，$X\sim N(m,v)$ | 查 $\Phi$，负尾用 $\Phi(-z)=1-\Phi(z)$。简单净收益阈值先转 $\ln(1+a)$。 |
| L15 | ★ $dS=\mu S\,dt+\sigma S\,dW^P$；Q 下漂移换成 $r$，$B_t=e^{rt}$；$F=e^{-r\tau}E_t^Q[g(S_T)]$ | 预测用 P，定价用 Q；本模型无股息、常系数。 |
| L16 | ★ $F_t+rsF_s+\sigma^2s^2 F_{ss}/2-rF=0$，$F(T,s)=g(s)$ | 代入候选价格，既查方程也查终值。 |

### ⬜ 不需要背 · 本届排除或课堂延伸

| Lecture | 公式或判据 | 什么时候用 |
|---|---|---|
| L1 | 课件标注 Beyond the Course 的延伸内容 | 主讲在第一讲明确排除。 |

依据：官方公式表、两套期末 mock、11/30 与 12/01 主讲复习。

<details>
<summary>逐日录像索引 · 50 个目录条目（含重复机位）</summary>

- 10/05　[L1](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1526c8dd-b351-4d30-9e95-b4da00a9bc9b) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=32910cc9-e68c-4d87-a422-b4b40167130f)
- 10/06　[L2](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=edb02027-fa0e-4f30-8113-b4db00fa55c3) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=2ec9e157-d8ba-43a2-a7b8-b4b20012513e)
- 10/09　[组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=726a0a4c-228d-40f9-b475-b4de00ccf495) · [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=977a02b1-338b-45dc-b304-b4de00be4007)
- 10/12　[L3](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e429b84e-302f-4c1a-9842-b4e100ae7f86) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=39233147-50d5-45e5-813c-b4b4016713ce)
- 10/13　[L4](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=925bb5a3-0272-47bf-9ae8-b4e200ed0efd) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=6f1550ab-4745-496e-b902-b4b20012f211)
- 10/19　[L5](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=20902334-773f-46de-9660-b4b401671486) · [L5（另一条目）](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=da6f5230-412c-4bee-bf96-b4e800a7c53f)
- 10/20　[L6](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=7d1047c0-7412-460b-8aa5-b4b20012f47f) · [L6（另一条目）·混录](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=84393bf3-1e6a-46d8-9343-b4e900f8227b)
- 10/23　[组A·字幕稀疏](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0fe9c018-4651-4a25-87ab-b4e90096ec7b) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=17dd40d7-adb3-4ed5-aa86-b4e9009789d8)
- 10/26　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=c39ac9de-99be-4371-94be-b4b40167154b) · [L7](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f6b27031-b24e-4225-8870-b4ef00b5c1b1)
- 10/27　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=73e219a5-b906-4c63-82eb-b4b20012f6e7) · [L8](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=3ed3a7a8-59f7-4471-97c0-b4f000f67312)
- 10/30　[组A·字幕稀疏](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=173a49a0-a5f9-4638-b9a9-b4e90096ecba) · [组B·无字幕](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f4639ede-c864-47b0-96e9-b4e900978a3b)
- 11/02　[L9](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1ed57916-4aa0-432f-ae58-b4f600b5bbaf) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=3e279f75-eaad-4775-9e4e-b4b401671601)
- 11/03　[L10](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f825fece-4ba1-4333-8782-b4f700f49be5) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=938d6ee1-5e55-455c-8192-b4b20012f7c6)
- 11/06　[组A·无字幕](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=82d6fd77-c415-4481-a7ab-b4e90096ecd3) · [组B·无字幕](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=97f9d3d2-290d-4678-89fc-b4e900978a56) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=3bef6238-a586-426e-b20e-b4f201101cf2)
- 11/09　[L11](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a89840fb-008c-4f89-b715-b4fd00b8a588) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=90c73c11-8801-45b6-a6c9-b4b4016716b3)
- 11/10　[L12](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=44458a52-4ebf-4d8d-964a-b4fe00f8b5dc) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=be354c88-5f77-4e4d-88ba-b4b20012fe26)
- 11/13　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=c38ac2e1-0fc0-48f1-8f52-b4e90096ecfe) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=270b9372-6080-4574-b092-b4e900978a73)
- 11/16　[L13](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=9f5ea1ef-0612-44fb-8dcc-b50400ba2513) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e0f62aba-1779-44a3-abc4-b4b401671754)
- 11/17　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e0ebd7a2-c2d5-46b1-adf0-b4b20013007c) · [L14](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=78d00000-e4ed-4b94-abda-b50500f7ea41)
- 11/20　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=ea3c8e7e-4621-4d46-89be-b4e90096ed1c) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d538cdca-edf0-439d-b729-b4e900978a8e)
- 11/23　[L15](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1622e519-9c79-43fd-bc37-b50b00b5f3e7) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=718fa677-5785-42a3-be90-b4b401671835)
- 11/24　[L16](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=6e581069-b1a2-4a21-a183-b50c00f55a00) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=b30fb441-c0d6-4aba-ab38-b4b200130782)
- 11/27　[组A·字幕稀疏](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a2b4aaa9-ac8b-4d63-9db8-b4e90096ed3b) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e8173298-e87f-4787-a40d-b4e900978aa7)
- 11/30　[L17](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e1fd2d90-9c2c-47fd-8a17-b51200b4ffea) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=c157d367-5b4c-4c39-876f-b4b401671928)
- 12/01　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=4d7f4708-57dd-4bd2-b182-b4b200130f1d)

</details>

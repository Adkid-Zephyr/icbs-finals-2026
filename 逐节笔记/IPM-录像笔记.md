# IPM · Investments and Portfolio Management

[两页公式卡](IPM-公式速查.pdf) · [三科交接说明](README.md)

## 考前先看

- **题型已由主讲确认。** A 部分 12 道选择，每题 5 分，答错 0 分。B 部分 4 道长题选 3 道，每题 20 分。若答了 4 道，明确写出希望批改的 3 道，否则按前 3 道。两部分各 60 分，总分 120 再折算。老师说难度以样卷为参照，出题会更贴合本届讲过的内容。[3:48](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f4d22ecd-4b5d-4752-bf8d-b4b4016cb75f&start=228)
- **没有考场公式表。** 主讲在 11/17 直接回答了这个问题。凸性一般给数值，要求用它改善价格变动的近似；YTM 仍可考，计算会设计成不用专门的 YTM 键也做得出。[33:52](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0e0b20d5-9e23-4ccf-a4c4-b505013a924c&start=2032) [48:49](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0e0b20d5-9e23-4ccf-a4c4-b505013a924c&start=2929) [5:13](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f4d22ecd-4b5d-4752-bf8d-b4b4016cb75f&start=313)
- **套利要能写出交易。** 助教根据自己见过的卷子，反复点出“给价格或因子暴露，判断套利并构造组合”。答题时画今天、到期两列，标多空和数量，验证初始净投入及每个状态的净支付。2024 样卷还直接考了指数期货高估时的交易方向。[21:51](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1be68b11-4b8d-4042-b9f1-b4e9009236c3&start=1311) [37:04](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=cc459c25-fadc-4185-af37-b4e900930464&start=2224)
- **范围边界。** 主讲点名 beta 估计误差及其缓解方法值得复习，排除了 tracking error / benchmark risk；期权要会单期复制，课堂最后延伸的多层树不用展开。期现基差交易的机构与回购案例属于背景。[45:47](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f4d22ecd-4b5d-4752-bf8d-b4b4016cb75f&start=2747) [1:00:14](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f4d22ecd-4b5d-4752-bf8d-b4b4016cb75f&start=3614) [1:36:45](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=51ff3c9b-516e-4370-a5da-b50d00edbb10&start=5805) [25:45](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=142877d1-129a-4b29-84ad-b50c013ab500&start=1545)
- **两套卷都可用。** 12/1 课堂宣布第二套已上传。2024 卷文末有答案，长题覆盖零息债与附息债、组合风险、单期复制和久期。两套卷来自往届，某一道往届难题不能单独定义本届范围。[2022 题目](https://canvas.imperial.ac.uk/courses/9021/modules/items/903258) · [2022 解答](https://canvas.imperial.ac.uk/courses/9021/modules/items/903257) · [2024 题目与解答](https://canvas.imperial.ac.uk/courses/9021/modules/items/903259)

**两卷交集。** 2022 和 2024 都值得练 CAPM/组合、债券和久期、期现或外汇套利、期权。2022 的期权 beta 对冲是较难变式；主讲在复习课说，本届在这一变式上的课堂练习较少。[1:21:49](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f4d22ecd-4b5d-4752-bf8d-b4b4016cb75f&start=4909)

## 逐节速读

同一日期两节讲座分别列出；A/B 为同一套习题的不同教学班。下列做题提示是根据课堂归纳的复习笔记。

| 录像 | 带走什么 |
|---|---|
| 10/06 L1 · 风险偏好 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=b2327a65-a360-4338-9898-b4db013681ce) | 从状态概率算均值、方差，再比较期望效用。主讲提醒会有需要迁移的新题，光记 tutorial 的数值答案不够。 |
| 10/07 L2 · 资本配置 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=9577d0d8-7afd-45b2-84ea-b4dc00d9483f) | 先选风险资产内部权重，再决定风险组合占总财富多少。无风险资产与风险组合混合时，波动按风险仓位绝对值缩放；两只风险资产则须加协方差项。 |
| 10/09 T1 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=833876b2-d15f-4531-b484-b4de00ac60dc) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=3c4fc8df-4b42-4cb4-8cb8-b4de0096f240) | 图上区分可行集、有效前沿、CAL、切点和 CML。切点决定风险组合，效用切点决定个人在配置线上的位置。 |
| 10/13 L3 · 最优组合 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=bbce62e8-9bfd-4909-b38e-b4e20124068b) | 沿两资产机会集改变权重；加入无风险资产后，比较 CAL 的斜率，再用个人风险厌恶决定借钱还是持有现金。 |
| 10/14 L4 · CAPM [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=056b3b64-7549-4b6b-8589-b4e300d422bc) | 市场出清把切点风险组合与市场组合联系起来。很容易少写一个平方：Sharpe 的分母是标准差，市场风险价格的分母是方差。 |
| 10/15 T2 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a53aa2e7-a9e4-4336-ab0f-b4e400aa74ab) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=ee0f19bd-f8bc-4b00-937a-b4e4009dd317) | 永续现金流估值、SML 错价、系统风险。判断 CAPM 横截面回归时，模型预言 beta 的平方项无额外解释力；先写理论对系数的预测再读表。 |
| 10/20 L5 · 单因子与 APT [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=524b56b6-beac-4527-bddc-b4e90127208a) | 单指数模型把收益拆成可分散的残差与共同冲击。对充分分散的组合，匹配 beta 后比较预期收益；单只股票仍有残差风险。 |
| 10/21 L6 · 多因子及实证 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=6856f776-ab22-4230-9a67-b4ea00ce30c0) | 构造跟踪组合要同时匹配各因子暴露。检验 CAPM 时，市场代理的选择、第一阶段估计 beta 的噪声都会改变第二阶段斜率。 |
| 10/23 T3 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1be68b11-4b8d-4042-b9f1-b4e9009236c3) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0a3bd48c-067b-4e57-ae31-b4e900930354) | 先算多因子要求回报，再判断错价方向；套利两边的暴露须逐项抵消。助教要求会解释回归输出，现场写代码跑回归可放低优先级。 |
| 10/27 L7 · 因子证据 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=6a7f318d-fced-4e3d-b27d-b4f00130fdcb) | 价值溢价可有风险补偿和错误定价两种解释。要说出能区分解释的数据模式；大量试因子会带来偶然显著。 |
| 10/28 L8 · 效率与随机游走 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=ca5291ed-0607-40c9-a4bc-b4f100d37ab6) | 区分价格是否反映信息、收益能否预测、交易扣费后是否有异常收益；针对弱式、半强式、强式分别指出用的是什么信息。 |
| 10/30 T4 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=c2f68e42-25de-45e2-9a7a-b4e900923733) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=8c94b566-14fe-426a-a908-b4e9009303ed) | 从市值权重组市场组合，再读 CML；用公告后收益漂移讨论半强式效率。写异常收益前先说正常回报由哪个模型给出。 |
| 11/03 L9 · 异象与基金表现 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=95d33df7-3e98-4406-af4a-b4f70138c971) | 异常回报的检验也在检验风险模型。基金过去表现突出还可能来自运气；比较后续持续性、成本和风险调整后的结果。 |
| 11/04 L10 · 债券 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=58584178-af85-49ab-8f40-b4f800eb3390) | 票息和折现率均换成每付息期口径，最后一期加本金。本课举例给半年度票息、未给面值时主讲采用 1,000；题目明示面值优先。 |
| 11/06 T5 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a4cc13d9-19b1-4bf3-8cec-b4e90092374b) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=de65e34a-9dda-4ef8-bc38-b4e900930405) | 区分 YTM、持有期收益和票息再投资后的实现收益。中途卖债要按剩余期限和当时收益率重新定价。 |
| 11/10 L11 · 利率期限结构 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=4c6a4ab0-7401-4068-bc84-b4fe0139926b) | 用各期零息债价格复制附息债；由即期利率推隐含远期利率。远期利率与预期未来短率的关系取决于期限溢价。 |
| 11/11 L12 · 远期贷款和利率风险 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d4aea51c-b99b-43c7-87a5-b4ff00d4f4ad) | 用不同期限零息债的多空组合复制一笔未来才发放的贷款；画出今天、贷款开始、贷款到期三列现金流。 |
| 11/13 T6 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=3ba36010-510c-47b9-8c08-b4e900923762) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=9b5c7f91-6e94-4ef9-a83f-b4e90093044d) | 用现金流现值权重算久期，再让资产组合与负债的现值、久期匹配。零息债期限等于 Macaulay 久期。 |
| 11/17 L13 · 久期、免疫与凸性 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0e0b20d5-9e23-4ccf-a4c4-b505013a924c) | 利率上升时一阶价格变动为负；凸性是二阶修正。代入 26 bp 时写 0.0026。组合久期用市值权重。 |
| 11/18 L14 · 远期与期货 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=36e3d500-31ed-4605-afad-b50600de2813) | 远期到期结算，期货逐日盯市。每日盈亏取结算价差乘合约数量、乘数，并按多空定符号；保证金影响投入和追缴，不改变名义敞口。 |
| 11/20 T7 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d05fae77-9f6f-4377-a8b9-b4e90092377d) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=cc459c25-fadc-4185-af37-b4e900930464) | 外汇远期先写“每单位外币值多少本币”；本币利率入分子。被要求 derive 时，用两条现金流路径推式；构造套利时核对两种货币的单位。 |
| 11/24 L15 · 持有成本与期权 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=142877d1-129a-4b29-84ad-b50c013ab500) | 期货高于复制成本时，买现货、卖期货；有股息或储存成本要先调整。期权买方有权选择，卖方承担履约义务。 |
| 11/25 L16 · 期权组合与复制 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=51ff3c9b-516e-4370-a5da-b50d00edbb10) | straddle、保护性 put、单期 call 复制。收益图先画 payoff 再扣权利金；两种等价复制写法均可，能说明两状态支付一致即可。 |
| 11/27 T8 [组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=ae8afe10-6434-49d0-8694-b4e900923795) [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=2fbe8fc2-fbd2-4c01-8cb1-b4e90093047a) | A 组提醒可能要求推 put–call parity，写出两组资产在到期日的相同支付。B 组练保护性 put，逐情景核算下行保护和净利润。 |
| 12/01 复习 [录像](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f4d22ecd-4b5d-4752-bf8d-b4b4016cb75f) | 真正讲到的样卷要点包括单指数协方差、APT、beta 的测量误差，以及 beta 与期权 delta 的关系。把套题的假设和今年的排除项一起看。 |

## 公式速查 · 按记忆等级

主讲确认不发通用公式表。凸性数值一般会给，但价格变动近似式仍要背。 ★ 为样卷重复出现或课堂强调的题型。L 为讲次；等级内按授课顺序排列。

### 🟥 需要背 · 能独立写出

| Lecture | 公式或判据 | 什么时候用 |
|---|---|---|
| L1 | ★ $E[R]=\sum p_sR_s$，$\sigma^2=\sum p_s(R_s-E[R])^2$，$\sigma_{AB}=\rho_{AB}\sigma_A\sigma_B$ | 先确认题给概率还是历史样本。波动率是方差开根号。 |
| L2 | ★ $E[r_p]=\sum w_iE[r_i]$；$\sigma_p^2=w_A^2\sigma_A^2+w_B^2\sigma_B^2+2w_Aw_B\sigma_{AB}$ | 组合方差、分散化。多资产用 $w^\top\Sigma w$。 |
| L2 | ★ $E[r_C]=r_f+y(E[r_P]-r_f)$，$\sigma_C=\lvert y\rvert\sigma_P$，$S_P=(E[r_P]-r_f)/\sigma_P$ | 给目标收益反求 $y$，$y>1$ 要借款；市场组合的 CAL 是 CML。 |
| L2 | ★ $U=E[r_C]-A\sigma_C^2/2$，$y^*=(E[r_P]-r_f)/(A\sigma_P^2)$ | 先选最高 Sharpe 的风险组合，再按风险厌恶决定总风险头寸。 |
| L4 | ★ $\beta_i=\mathrm{Cov}(r_i,r_M)/\sigma_M^2=\rho_{iM}\sigma_i/\sigma_M$；$\beta_p=\sum w_i\beta_i$ | beta 衡量系统风险。市场风险价格 $(E[r_M]-r_f)/\sigma_M^2$。 |
| L4 | ★ $E[r_i]=r_f+\beta_i(E[r_M]-r_f)$；实现异常收益 $AR_i=r_i-[r_f+\beta_i(r_M-r_f)]$ | 事前 alpha 用预期收益减要求回报。预期回报在 SML 上方对应相对低估。 |
| L4 / T2 | $P_0=D_1/(k-g)$，$k>g$；无增长时 $P_0=D/k$ | 永续现金流；股息取下一期。异常收益可用实现回报减模型基准。 |
| L4 | $NPV=-I_0+\sum CF_t/(1+k)^t$ | 先用 CAPM 求项目要求回报 $k$，再逐期折现。见 2022 MCQ11。 |
| L5 | ★ $r_i-r_f=\alpha_i+\beta_i(r_M-r_f)+e_i$，$\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_{e_i}^2$ | 若两残差不相关且与市场正交，$\mathrm{Cov}(r_i,r_j)=\beta_i\beta_j\sigma_M^2$。 |
| L6 | 超额收益对因子回归：市场、SMB（小减大）、HML（价值减成长）；CAPM 横截面预言超额回报截距为零、斜率为市场溢价 | 区分时间序列估 beta 和第二阶段估风险价格。beta 测量误差会影响斜率。 |
| L10 | ★ $P=\sum_t CF_t Z_t$；等期 YTM 下 $P=\sum_{j=1}^n CF_j/(1+y/m)^j$；$Z_n=(1+s_n)^{-n}$（年有效） | 最后一期加面值；半年付息时票息、收益率和期数同时换算。 |
| L11 | ★ $1+f_{n-1,n}=Z_{n-1}/Z_n$；$HPR=(P_1+C-P_0)/P_0$ | 期初至期末一期远期利率；中途卖债按剩余期限和新利率定价。 |
| L13 | ★ $D_{\rm Mac}=\sum t\,PV(CF_t)/P$，$D_{\rm mod}=D_{\rm Mac}/(1+y/m)$ | $t$ 以年计，$y$ 为年化名义收益率。零息债久期等于剩余期限。 |
| L13 | ★ $\Delta P/P\approx-D_{\rm mod}\Delta y+\tfrac12 C(\Delta y)^2$ | 记住负号、二分之一和 bp 换算。例：26 bp = 0.0026。 |
| L13 | 等额年付永续债 $D_{\rm Mac}=(1+y)/y$ | 2022 MCQ8：与零息债配权重，达到目标组合久期。 |
| L14 | ★ $F_0=S_0(1+r_d)^T/(1+r_f)^T$；远期多头终值 $S_T-K$ | $S_0$ 是本币/外币。先按一单位外币列可复制现金流。 |
| L14 | 期货多头日盈亏 $=N M(F_t-F_{t-1})$；空头反号 | $N$ 张合约，$M$ 为乘数；题问保证金回报时再除以投入保证金。 |
| L15 | ★ $F_0=(S_0-PV(I)+PV(U))(1+r)^T$；连续收益率 $q$ 时 $F_0=S_0e^{(r-q)T}$ | $I$ 为已知收入，$U$ 为储存成本。报价过高卖远期、融资买现货。 |
| L15 | ★ $C_T=(S_T-K)^+$，$P_T=(K-S_T)^+$；$c+PV(K)=p+S_0$ | 无股息欧式同到期同执行价。会用两状态支付证明平价。 |
| L16 | 跨式支付 $=\lvert S_T-K\rvert$；保护性 put 支付 $=\max(S_T,K)$ | 利润按题目口径减成本。价差策略逐腿加总，合约乘数最后乘。 |

### 🟧 需要会推 · 不必硬背结果

| Lecture | 公式或判据 | 什么时候用 |
|---|---|---|
| L3 | $w_{A,\min}=(\sigma_B^2-\sigma_{AB})/(\sigma_A^2+\sigma_B^2-2\sigma_{AB})$；$w_B=1-w_A$ | 两资产 GMV。切点权重按 $\Sigma^{-1}(\mu-r_f\mathbf{1})$ 的分量归一化。 |
| L5 | ★ $E[r_i]=r_f+\sum_k\beta_{ik}\lambda_k$；组合暴露 $b_{pk}=\sum w_ib_{ik}$ | APT：匹配各因子的暴露与初始成本，对充分分散的错价组合做多高回报一边。 |
| L10 | 年金现值 $C[1-(1+i)^{-n}]/i$；实现年化复利收益 $=(FV/P_0)^{1/T}-1$ | $FV$ 含再投资票息。持有期、票息率、YTM 各有自己的分母或期限。 |
| L13 | ★ $PV_A=PV_L$ 且 $D_A=D_L$；$D_p=\sum w_iD_i$ | 免疫配平现值和久期，权重按市值。给绝对负债时不能只配久期。 |
| L14 | 旧多头远期价值 $V_t=Z(t,T)(F_{t,T}-K)$；期货套保张数近似 $N=\beta_P V_P/(MF)$ | 对冲股票市场风险时卖出指数期货；题目若只要调整 beta，用当前与目标之差。 |
| L15 | 一期末已知现金股息 $D$ 时，$F_0=S_0(1+r)-D$；若 $D=qS_0$，则 $F_0=S_0(1+r-q)$ | 别把一期现金股息收益率与连续股息率混用。锁定的到期差价再乘数量。 |
| L16 | ★ $\Delta=(V_u-V_d)/(S_u-S_d)$，$B_0=(V_d-\Delta S_d)/(1+r)$，$V_0=\Delta S_0+B_0$ | 单期复制；卖出 $N$ 份 call 的对冲要持有 $N\Delta$ 股。 |
| L16 | $n$ 份多头期权的市场金额暴露约为 $n\Delta S\beta_S$ | 2022 Q16：卖出等额市场指数敞口。先把张数换成标的份数，避免再乘一次 100。 |

### 🟩 不需要背原式 · 查表、读题或解释

| Lecture | 公式或判据 | 什么时候用 |
|---|---|---|
| L13 | ★ 凸性输入 $C=P^{\prime\prime}(y)/P$，题面通常给数值。 | 主讲一般要求用给定的凸性修正价格变化；无需优先背逐期求和的长式。 |

### ⬜ 不需要背 · 本届排除或课堂延伸

| Lecture | 公式或判据 | 什么时候用 |
|---|---|---|
| L15 | 机构基差交易的回购与杠杆案例细节 | 主讲列为拓展示例；持有成本及无套利交易方向要会。 |
| L16 | 期权复制的多层树扩展示例 | 主讲说明这一扩展不必掌握；单期复制见橙区。 |
| 复习课 | Tracking error / benchmark risk：12/01 主讲明确排除 | 相近的因子复制、残差能否分散仍要会。效率题留意模型选择与交易成本。 |

依据：12/01 主讲复习、11/17 久期答疑、2022 与 2024 样卷。

<details>
<summary>逐日录像索引 · 53 个目录条目（含重复机位）</summary>

- 10/06　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=7a55aa06-6f81-4b6f-917d-b4b4016cb0be) · [L1](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=b2327a65-a360-4338-9898-b4db013681ce)
- 10/07　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0ca86c93-2be2-437d-b535-b4b4016ca999) · [L2](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=9577d0d8-7afd-45b2-84ea-b4dc00d9483f)
- 10/09　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=833876b2-d15f-4531-b484-b4de00ac60dc) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=3c4fc8df-4b42-4cb4-8cb8-b4de0096f240) · [组B（另一条目）](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=7a439011-2699-48d1-a32c-b4de00884146)
- 10/13　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=2e413594-e0d6-4816-a1b2-b4b4016cb197) · [L3](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=bbce62e8-9bfd-4909-b38e-b4e20124068b)
- 10/14　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=c0e2603f-23ea-42b5-9bac-b4b4016caa79) · [L4](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=056b3b64-7549-4b6b-8589-b4e300d422bc)
- 10/15　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a53aa2e7-a9e4-4336-ab0f-b4e400aa74ab) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=8e3d7b50-21bb-4296-94a0-b4b400b49b2f) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=ee0f19bd-f8bc-4b00-937a-b4e4009dd317) · [教室（另一条目）](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=cad51559-ff34-47fb-851f-b4b40104bfae)
- 10/20　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=cade1daa-7666-4553-9fbe-b4b4016cb2ab) · [L5](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=524b56b6-beac-4527-bddc-b4e90127208a) · [L5（另一条目）](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=4d75c218-2f40-4467-be9f-b4ea009641aa)
- 10/21　[L6](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=6856f776-ab22-4230-9a67-b4ea00ce30c0) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a42d81ae-5d99-46a0-8d7c-b4b4016cab81)
- 10/23　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=1be68b11-4b8d-4042-b9f1-b4e9009236c3) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0a3bd48c-067b-4e57-ae31-b4e900930354)
- 10/27　[L7](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=6a7f318d-fced-4e3d-b27d-b4f00130fdcb) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=483906a3-0848-404b-95bc-b4b4016cb34a)
- 10/28　[L8](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=ca5291ed-0607-40c9-a4bc-b4f100d37ab6) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=4ff35335-4aea-47cd-bf2a-b4b4016cac6c)
- 10/30　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=c2f68e42-25de-45e2-9a7a-b4e900923733) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=8c94b566-14fe-426a-a908-b4e9009303ed)
- 11/03　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=420feeef-e46f-4b3d-9f40-b4b4016cb41c) · [L9](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=95d33df7-3e98-4406-af4a-b4f70138c971)
- 11/04　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e0d9047b-1f25-4dd6-81bc-b4b4016cad18) · [L10](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=58584178-af85-49ab-8f40-b4f800eb3390)
- 11/06　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a4cc13d9-19b1-4bf3-8cec-b4e90092374b) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=de65e34a-9dda-4ef8-bc38-b4e900930405)
- 11/10　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=81206476-8f1b-47e5-8409-b4b4016cb4d6) · [L11](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=4c6a4ab0-7401-4068-bc84-b4fe0139926b)
- 11/11　[L12](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d4aea51c-b99b-43c7-87a5-b4ff00d4f4ad) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=c37d3a27-f88f-4f7f-9432-b4b4016cadc8)
- 11/13　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=3ba36010-510c-47b9-8c08-b4e900923762) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=9b5c7f91-6e94-4ef9-a83f-b4e90093044d)
- 11/17　[L13](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=0e0b20d5-9e23-4ccf-a4c4-b505013a924c) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=9a43db40-3349-453b-823e-b4b4016cb5d1)
- 11/18　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=e4f1e724-049f-4367-a810-b4fd00d65f43) · [L14](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=36e3d500-31ed-4605-afad-b50600de2813)
- 11/20　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=d05fae77-9f6f-4377-a8b9-b4e90092377d) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=cc459c25-fadc-4185-af37-b4e900930464)
- 11/24　[L15](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=142877d1-129a-4b29-84ad-b50c013ab500) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=53d54923-a7c8-41cf-b161-b4b4016cb69e)
- 11/25　[L16](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=51ff3c9b-516e-4370-a5da-b50d00edbb10) · [教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=3cab8b35-556e-4757-82d8-b4b4016caf4e)
- 11/27　[组A](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=ae8afe10-6434-49d0-8694-b4e900923795) · [组B](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=2fbe8fc2-fbd2-4c01-8cb1-b4e90093047a)
- 12/01　[教室](https://imperial.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f4d22ecd-4b5d-4752-bf8d-b4b4016cb75f)

</details>

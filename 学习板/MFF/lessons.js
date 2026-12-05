/* MFF 学习板 · 第 3–6 章 lessons.
   Part = [kind, content, narration]. kinds: goal f sym sub res exam warn why chk curve txt
   In math, \V{key} = coloured value of a known quantity, \Y{key} = its coloured symbol. Use \lt for "<" inside math. */
window.LESSONS = [
/* ======================================================= 1 */
{id:'bm', ch:'第 3 章 · 基础', t:'布朗运动 W(t)', src:'讲义 p.17–18 · W6 slides 10、20',
 goal:'认识所有随机性的来源 W(t)：会写增量和“站在 t 看 T”的条件分布，会算二阶矩。',
 known:[
  {k:'h', y:'h', zh:'例子里一段时间的长度（年）', v:'0.36'},
  {k:'t', y:'t', zh:'现在的时刻（年）', v:'0.25'},
  {k:'Wt', y:'W(t)', zh:'现在观察到的 W 的值', v:'0.4'},
  {k:'T', y:'T', zh:'想预测的将来时刻', v:'1'}],
 keyf:[String.raw`$W(t+h)-W(t)\sim\N(0,\,h)$`, String.raw`$W(T)\mid\F_t\sim\N\big(W(t),\,T-t\big)$`, String.raw`$\EE[X^2]=\Var(X)+(\EE X)^2$`],
 steps:[
 {t:'布朗运动是什么', p:[
  ['goal','先认识课程里所有“随机冲击”的来源：标准布朗运动 $W(t)$。后面的股价模型、Itô 公式、定价，全部建在它上面。','这一课认识布朗运动 W。后面所有的随机性都来自它。'],
  ['f',String.raw`$$\begin{aligned}&(1)\quad W(0)=0,\ \text{路径连续}\\&(2)\quad W(t+h)-W(t)\ \text{独立于}\ \F_t\\&(3)\quad W(t+h)-W(t)\sim\N(0,\,h)\end{aligned}$$`,'定义就三条：从 0 出发、路径连续；将来的增量和过去无关；增量服从均值 0、方差 h 的正态分布。'],
  ['sym',[
    [String.raw`W(t)`,'标准布朗运动在时刻 t 的值，是一个随机数','standard Brownian motion'],
    [String.raw`\F_t`,'到时刻 t 为止已经看到的全部信息（历史）','history / information'],
    [String.raw`h`,'一段时间的长度（年），h > 0','—'],
    [String.raw`W(t+h)-W(t)`,'这段时间里新来的冲击，叫“增量”','increment'],
    [String.raw`\N(m,v)`,'正态分布：m 是均值，v 是方差（不是标准差）','normal distribution']],
   '看一下每个符号。W(t) 是布朗运动在 t 时刻的值；F t 是到 t 为止的历史信息；h 是时间长度；W(t+h) 减 W(t) 是这段时间的增量；N(m, v) 里第二个数是方差。'],
  ['why','直觉：把无数个独立的小冲击加起来。时间越长，累积的冲击越多，所以<b>方差和时间成正比</b>（方差 = h）。路径连续，但每一小段都在剧烈抖动，处处不能求导——所以后面要用 Itô 的规则，而不是普通微积分。','直觉上，时间越长，冲击越多，方差就等于时间长度。路径连续但不能求导，所以后面要用 Itô 的规则。'],
  ['warn','课程里 $\\N(m,v)$ 的第二个参数是<b>方差</b>。题目问标准差（sd）时要开根号：$\\text{sd}=\\sqrt h$。','注意，N 里面第二个数是方差，标准差要开根号。']]},
 {t:'增量的分布：均值 0，方差 = 时间长度', p:[
  ['goal','会写任意一段时间增量的分布，并用它算一个概率。','这一步练习增量的分布。'],
  ['f',String.raw`$$\Delta W=W(t+h)-W(t)\sim\N(0,\,h),\qquad \text{sd}(\Delta W)=\sqrt h$$`,'增量 Delta W 服从均值 0、方差 h 的正态分布，标准差是根号 h。'],
  ['sym',[
    [String.raw`\Delta W`,'这一段时间的增量（新冲击）','本题 h = 0.36'],
    [String.raw`\Y{h}`,'时间长度，也就是增量的方差',String.raw`$\V{h}$`],
    [String.raw`\sqrt{h}`,'增量的标准差',String.raw`$\sqrt{0.36}=0.6$`],
    [String.raw`Z`,'标准正态 N(0,1)，查表用','—']],'这里 h 等于 0.36，所以方差 0.36，标准差 0.6。'],
  ['sub',String.raw`$$\Delta W\sim\N(0,\ \V{h}),\qquad \text{sd}=\sqrt{\V{h}}=0.6$$
   $$P(\Delta W>0.6)=P\Big(Z>\frac{0.6-0}{0.6}\Big)=P(Z>1)=1-\Phi(1)=1-0.8413$$`,'代进去：增量服从 N(0, 0.36)，标准差 0.6。增量超过 0.6 的概率，标准化后就是 Z 大于 1，等于 1 减 Phi(1)。'],
  ['res',String.raw`$$P(\Delta W>0.6)=0.1587$$`,'结果是 0.1587。'],
  ['chk',{q:'如果 h = 4，增量 ΔW 的方差和标准差各是多少？',a:'方差 = 4，标准差 = √4 = 2。'},'自测一下：h 等于 4 的时候，方差和标准差分别是多少？']]},
 {t:'站在 t 看 T：已知部分 + 未来增量', p:[
  ['goal','已知现在的值 $W(t)$，写出将来 $W(T)$ 的条件分布。这是 Q3 的第一步，也是后面每一题的写法。','这一步：已经看到现在的 W，怎么写将来 W(T) 的分布。'],
  ['f',String.raw`$$W(T)=\underbrace{W(t)}_{\text{已知}}+\underbrace{\big(W(T)-W(t)\big)}_{\sim\,\N(0,\ T-t)}\quad\Longrightarrow\quad W(T)\mid\F_t\sim\N\big(W(t),\ T-t\big)$$`,'把将来拆成两块：已知的现在值，加上一个未来增量。增量均值 0、方差 T 减 t。所以条件分布是：均值等于现在值，方差等于剩余时间。'],
  ['sym',[
    [String.raw`\Y{Wt}`,'现在已经看到的值（条件下是常数）',String.raw`$\V{Wt}$`],
    [String.raw`\Y{t}`,'现在的时刻',String.raw`$\V{t}$`],
    [String.raw`\Y{T}`,'想看的将来时刻',String.raw`$\V{T}$`],
    [String.raw`T-t`,'剩余时间 = 未来增量的方差',String.raw`$1-0.25=0.75$`],
    [String.raw`\cdot\mid\F_t`,'“在已经知道到 t 为止信息的条件下”','conditional on']],'本例：t 等于 0.25，看到 W 等于 0.4，要看 T 等于 1。剩余时间 0.75。'],
  ['sub',String.raw`$$W(\V{T})\mid\F_{\V{t}}\ \sim\ \N\big(\V{Wt},\ \V{T}-\V{t}\big)=\N(0.4,\ 0.75)$$`,'代入：W(1) 在已知 t 等于 0.25 信息下，服从均值 0.4、方差 0.75 的正态分布。'],
  ['res','条件均值 $0.4$；条件方差 $0.75$；条件标准差 $\\sqrt{0.75}\\approx0.8660$。','条件均值 0.4，方差 0.75，标准差约 0.866。'],
  ['why','条件均值等于<b>现在的值</b>，不是 0：布朗运动不会“回到 0”（no mean reversion）。不确定性只来自<b>剩下</b>的时间。','注意均值是现在的值 0.4，不是 0；方差只看剩下的时间。']]},
 {t:'二阶矩 = 方差 + 均值²', p:[
  ['goal','题目常问 conditional second moment，也就是 $\\EE[W(T)^2\\mid\\F_t]$。','题目常问二阶矩，这一步学怎么算。'],
  ['f',String.raw`$$\EE[X^2]=\Var(X)+\big(\EE[X]\big)^2$$`,'公式：二阶矩等于方差加上均值的平方。'],
  ['sym',[
    [String.raw`\EE[X]`,'均值（期望）','mean'],
    [String.raw`\Var(X)`,'方差','variance'],
    [String.raw`\EE[X^2]`,'二阶矩：X 平方的期望','second moment']],'E X 是均值，Var 是方差，E X 平方叫二阶矩。'],
  ['sub',String.raw`$$\EE\big[W(1)^2\mid\F_{0.25}\big]=\underbrace{0.75}_{\text{方差}}+\underbrace{(\V{Wt})^2}_{\text{均值}^2}=0.75+0.16$$`,'代入：方差 0.75，加上均值 0.4 的平方 0.16。'],
  ['res',String.raw`$$\EE\big[W(1)^2\mid\F_{0.25}\big]=0.91$$`,'结果 0.91。'],
  ['exam',String.raw`$W(1)\mid\F_{1/4}\sim\N(0.4,\,0.75)$; its conditional second moment is $0.75+0.4^2=0.91$.`,'考卷上这样写。'],
  ['warn','二阶矩 ≠ 方差：一定要加均值的平方。均值为负时平方后是正的，例如 $(-0.5)^2=0.25$。','易错：二阶矩不是方差，要加均值的平方。']]}
 ]},
/* ======================================================= 2 */
{id:'mart', ch:'第 3 章 · 基础', t:'鞅：用“未来增量”算条件期望', src:'讲义 p.18 · W5 s.24、W6 s.20',
 goal:'会用固定四步判断一个过程是不是鞅（martingale）。Mock 1 Q3(c) 就考这个。',
 known:[
  {k:'t', y:'t', zh:'现在的时刻', v:'0.25'},
  {k:'Wt', y:'W(t)', zh:'现在观察到的值', v:'0.4'},
  {k:'T', y:'T', zh:'将来时刻', v:'1'}],
 keyf:[String.raw`$\EE[M(T)\mid\F_t]=M(t)$`, String.raw`$\EE_t[\Delta W]=0,\ \ \EE_t[(\Delta W)^2]=T-t$`],
 steps:[
 {t:'鞅是什么', p:[
  ['goal','判断一个过程是不是“公平游戏”：对将来的最好预测是不是正好等于现在的值。','这一课学鞅：对将来的最好预测，正好等于现在的值。'],
  ['f',String.raw`$$\EE\big[M(T)\mid\F_t\big]=M(t)\qquad\text{对所有 }t\le T$$`,'鞅的定义：站在 t 看将来 T 的条件期望，等于现在的值。'],
  ['sym',[
    [String.raw`M(t)`,'要检查的过程（题目给，例如 W、W²、(W+t)²）','—'],
    [String.raw`\EE[\,\cdot\mid\F_t]`,'站在 t、用已知信息对将来做的最好预测（条件期望）','conditional expectation'],
    [String.raw`t\le T`,'t 是现在，T 是将来','—']],'M 是要检查的过程；条件期望就是站在现在对将来的最好预测。'],
  ['why','$W$ 本身就是鞅：$\\EE_t[W(T)]=W(t)+\\EE_t[\\Delta W]=W(t)$。鞅不是“不动”，而是“将来变化的<b>期望</b>为 0”。','W 本身是鞅，因为未来增量的期望是 0。']]},
 {t:'检验四步（未来增量法）', p:[
  ['goal','题目说 directly using the future increment 时，必须按这四步写，不能只说“漂移不为 0”。','题目要求用未来增量直接算的时候，就按这四步写。'],
  ['txt',String.raw`<ol class="steps4"><li>把 $M(T)$ 写成“已知 + $\Delta W$”，其中 $\Delta W=W(T)-W(t)$</li><li>展开；已知的量提到期望外面</li><li>用 $\EE_t[\Delta W]=0$、$\EE_t[(\Delta W)^2]=T-t$，交叉项为 0</li><li>把结果和 $M(t)$ 做<b>符号上</b>的比较</li></ol>`,'第一，写成已知加增量；第二，展开，已知量提出来；第三，用增量期望为 0、平方的期望为 T 减 t；第四，和 M(t) 比较。'],
  ['sym',[
    [String.raw`\Delta W=W(T)-W(t)`,'未来增量：和过去独立','—'],
    [String.raw`\EE_t[\Delta W]=0`,'增量的均值是 0','—'],
    [String.raw`\EE_t[(\Delta W)^2]=T-t`,'增量的方差（也是二阶矩）= 剩余时间','—']],'记住两条：增量期望为 0，增量平方的期望等于剩余时间。']]},
 {t:'例子：W² 是不是鞅？', p:[
  ['goal','按四步检查 $M(t)=W(t)^2$。','我们用四步检查 W 的平方。'],
  ['sub',String.raw`$$\begin{aligned}\EE_t\big[W(T)^2\big]&=\EE_t\big[(W(t)+\Delta W)^2\big]\\&=W(t)^2+2W(t)\,\underbrace{\EE_t[\Delta W]}_{=0}+\underbrace{\EE_t[(\Delta W)^2]}_{=T-t}\\&=W(t)^2+(T-t)\end{aligned}$$`,'写成已知加增量，展开成三项：第一项已知，第二项期望为 0，第三项等于 T 减 t。'],
  ['res','比 $W(t)^2$ 多了 $T-t>0$，所以 $W^2$ <b>不是</b>鞅；但 $W(t)^2-t$ 是鞅（多出来的正好被减掉）。','结果比 W(t) 的平方多了 T 减 t，所以 W 平方不是鞅。'],
  ['sub',String.raw`$$\begin{aligned}\EE_{0.25}\big[W(1)^2\big]&=(\V{Wt})^2+(\V{T}-\V{t})=0.16+0.75=0.91\\ W(0.25)^2&=0.16\ \ne\ 0.91\end{aligned}$$`,'代上数字：0.16 加 0.75 等于 0.91，不等于现在的 0.16。'],
  ['exam',String.raw`$\EE[W(T)^2\mid\F_t]=W(t)^2+(T-t)\neq W(t)^2$, so $W^2$ is not a martingale.`,'考卷上这样写。'],
  ['chk',{q:'W(t) + t 是不是鞅？按四步说。',a:'E_t[W(T)+T] = W(t) + T，比 W(t)+t 多了 T−t，所以不是。'},'自测：W 加 t 是不是鞅？']]}
 ]},
/* ======================================================= 3 */
{id:'m1q3', ch:'第 3 章 · Mock', t:'Mock 1 Q3（15 分）', src:'讲义 p.18–19 · Mock 1 解答',
 q:{title:'Mock 1 Q3', marks:'15 分', parts:{
  '':String.raw`Let $W$ be standard Brownian motion, with $W(0)=0$, and let $\F_t$ be its history. Define $Y(t)=\big(W(t)+t\big)^2$. Time is measured in years. The second parameter of $\N(m,v)$ denotes variance.`,
  a:String.raw`At $t=0.5$, observe $W(0.5)=-0.5$. State the conditional distribution of $W(1)$, and calculate its conditional mean, variance and second moment. <b>[6 marks]</b>`,
  b:String.raw`For $T>0$, calculate the unconditional expectation $\EE^{\PP}[Y(T)]$. <b>[2 marks]</b>`,
  c:String.raw`For $0\le t\lt T$, calculate $\EE^{\PP}[Y(T)\mid\F_t]$ directly using the future increment. Is $Y$ a martingale? Evaluate the conditional expectation at the observation in part (a), with $T=1$. <b>[7 marks]</b>`}},
 known:[
  {k:'t', y:'t', zh:'观察的时刻', v:'0.5'},
  {k:'Wt', y:'W(0.5)', zh:'观察到的值', v:'-0.5'},
  {k:'T', y:'T', zh:'(a)(c) 看的将来时刻', v:'1'},
  {k:'Y', y:'Y(t)', zh:'题目定义的过程', v:'(W(t)+t)^2'}],
 steps:[
 {t:'(a) W(1) 的条件分布', qp:'a', p:[
  ['goal','站在 $t=0.5$、已经看到 $W(0.5)=-0.5$，写出 $W(1)$ 的条件分布。','第 a 问：站在 0.5 年，已经看到 W 等于负 0.5，求 W(1) 的条件分布。'],
  ['f',String.raw`$$W(T)=W(t)+\Delta W,\quad \Delta W\sim\N(0,\,T-t)\ \Rightarrow\ W(T)\mid\F_t\sim\N\big(W(t),\,T-t\big)$$`,'套“已知加增量”的公式。'],
  ['sym',[
    [String.raw`\Y{t}`,'现在',String.raw`$\V{t}$`],
    [String.raw`\Y{Wt}`,'现在看到的值 = 条件均值',String.raw`$\V{Wt}$`],
    [String.raw`\Y{T}`,'将来时刻',String.raw`$\V{T}$`],
    [String.raw`T-t`,'剩余时间 = 条件方差',String.raw`$1-0.5=0.5$`]],'t 是 0.5，看到的值负 0.5，T 是 1，剩余时间 0.5。'],
  ['sub',String.raw`$$\begin{aligned}&W(1)=W(0.5)+\Delta W,\qquad \Delta W\sim\N(0,\ \V{T}-\V{t})=\N(0,\,0.5)\\&\Rightarrow\ W(1)\mid\F_{0.5}\sim\N(\V{Wt},\ 0.5)\end{aligned}$$`,'代入：增量方差 0.5，所以 W(1) 服从均值负 0.5、方差 0.5 的正态分布。'],
  ['res','条件均值 $-0.5$；条件方差 $0.5$。','条件均值负 0.5，条件方差 0.5。'],
  ['warn','方差是<b>剩余</b>的 $0.5$，不是 $1$。','易错：方差是剩下的 0.5，不是 1。']]},
 {t:'(a) 条件二阶矩', qp:'a', p:[
  ['f',String.raw`$$\EE[X^2]=\Var(X)+\big(\EE[X]\big)^2$$`,'二阶矩等于方差加均值平方。'],
  ['sub',String.raw`$$\EE\big[W(1)^2\mid\F_{0.5}\big]=0.5+(\V{Wt})^2=0.5+0.25$$`,'方差 0.5，加上负 0.5 的平方 0.25。'],
  ['res',String.raw`$$\EE\big[W(1)^2\mid\F_{0.5}\big]=0.75$$`,'结果 0.75。'],
  ['exam',String.raw`Write $W(1)=W(0.5)+\Delta W$, where $\Delta W\sim\N(0,0.5)$ is independent of $\F_{0.5}$. Hence $W(1)\mid\F_{0.5}\sim\N(-0.5,\,0.5)$: conditional mean $-0.5$, conditional variance $0.5$, and second moment $0.5+(-0.5)^2=0.75$.`,'考卷上这样写，这一问 6 分。'],
  ['txt','<b>官方分值 6 分</b>：写出增量 1 + 分布 1 + 均值 1 + 方差 1 + 二阶矩 2。','官方分值：增量 1 分，分布 1 分，均值 1 分，方差 1 分，二阶矩 2 分。']]},
 {t:'(b) 无条件期望 E[Y(T)]', qp:'b', p:[
  ['goal','“unconditional” = 站在 0 时刻看（$W(0)=0$），<b>不用</b> (a) 的观察值。','第 b 问是无条件期望：站在 0 时刻看，不用 a 问的观察值。'],
  ['f',String.raw`$$W(T)\sim\N(0,\,T)\ \Rightarrow\ \EE[W(T)]=0,\quad \EE[W(T)^2]=T$$`,'从 0 出发，W(T) 均值 0、方差 T，所以平方的期望是 T。'],
  ['sym',[
    [String.raw`Y(T)`,'题目定义：把 W(T)+T 平方',String.raw`$\big(W(T)+T\big)^2$`],
    [String.raw`T`,'任意正数，答案保留字母 T','符号']],'Y(T) 是 W(T) 加 T 再平方，T 保留字母。'],
  ['sub',String.raw`$$\EE[Y(T)]=\EE\big[W(T)^2\big]+2T\,\EE\big[W(T)\big]+T^2=T+2T\cdot0+T^2$$`,'展开平方：第一项 T，第二项 0，第三项 T 平方。'],
  ['res',String.raw`$$\EE^{\PP}[Y(T)]=T+T^2$$`,'结果是 T 加 T 平方。'],
  ['exam',String.raw`$W(T)\sim\N(0,T)$, so $\EE^{\PP}[Y(T)]=\EE^{\PP}[W(T)^2]+2T\,\EE^{\PP}[W(T)]+T^2=T+T^2$.`,'考卷写法，2 分。']]},
 {t:'(c) 用未来增量展开 Y(T)', qp:'c', p:[
  ['goal','题目要求 directly using the future increment：先把 $Y(T)$ 写成“已知 + 增量”再展开。','第 c 问要用未来增量直接展开。'],
  ['f',String.raw`$$Y(T)=\big(W(T)+T\big)^2,\qquad W(T)=W(t)+\Delta W$$`,'把 W(T) 换成 W(t) 加增量。'],
  ['sym',[
    [String.raw`W(t)+T`,'已知部分（注意是 + T：到期日的 T）','—'],
    [String.raw`\Delta W`,'未来增量',String.raw`$\N(0,\,T-t)$`]],'已知部分是 W(t) 加大写 T，增量服从 N(0, T 减 t)。'],
  ['sub',String.raw`$$Y(T)=\big(W(t)+T+\Delta W\big)^2=\big(W(t)+T\big)^2+2\big(W(t)+T\big)\Delta W+(\Delta W)^2$$`,'展开成三项：已知部分的平方，交叉项，增量的平方。'],
  ['warn','已知部分是 $W(t)+T$（到期日 $T$），不是 $W(t)+t$。这里最容易抄错。','易错：已知部分里是大写 T，不是小写 t。']]},
 {t:'(c) 取条件期望，判断是不是鞅', qp:'c', p:[
  ['sub',String.raw`$$\EE\big[Y(T)\mid\F_t\big]=\big(W(t)+T\big)^2+2\big(W(t)+T\big)\cdot\underbrace{0}_{\EE_t[\Delta W]}+\underbrace{(T-t)}_{\EE_t[(\Delta W)^2]}$$`,'逐项求期望：交叉项是 0，增量平方的期望是 T 减 t。'],
  ['res',String.raw`$$\EE^{\PP}\big[Y(T)\mid\F_t\big]=\big(W(t)+T\big)^2+(T-t)\ \ne\ \big(W(t)+t\big)^2=Y(t)$$ 所以 $Y$ <b>不是</b>鞅。`,'结果不等于 Y(t)，所以 Y 不是鞅。'],
  ['exam',String.raw`The increment is independent of $\F_t$ with mean 0 and second moment $T-t$, so $\EE^{\PP}[Y(T)\mid\F_t]=\big(W(t)+T\big)^2+(T-t)$, which is not in general equal to $Y(t)=\big(W(t)+t\big)^2$; so $Y$ is not a martingale.`,'考卷上这样写。']]},
 {t:'(c) 代入 (a) 的观察值', qp:'c', p:[
  ['sym',[
    [String.raw`\Y{t}`,'现在',String.raw`$\V{t}$`],
    [String.raw`\Y{Wt}`,'观察值',String.raw`$\V{Wt}$`],
    [String.raw`\Y{T}`,'题目指定',String.raw`$\V{T}$`]],'代 t 等于 0.5，W 等于负 0.5，T 等于 1。'],
  ['sub',String.raw`$$\big(\V{Wt}+\V{T}\big)^2+\big(\V{T}-\V{t}\big)=0.25+0.5=0.75,\qquad Y(0.5)=\big(\V{Wt}+\V{t}\big)^2=0$$`,'负 0.5 加 1 的平方是 0.25，再加 0.5，等于 0.75；而现在的 Y 等于 0。'],
  ['res','条件期望 $=0.75$，而 $Y(0.5)=0$。','条件期望 0.75，现在的值是 0。'],
  ['warn','结论（不是鞅）要靠<b>符号</b>比较得出；0.75 和 0 只是一个例子。','注意：结论靠符号比较，数字只是例子。'],
  ['txt','<b>官方分值 (c) 7 分</b>：分解 2 + 两个矩 2 + 结果 1 + 结论 1 + 代值 1。','c 问 7 分：分解 2 分，矩 2 分，结果、结论、代值各 1 分。']]}
 ]},
/* ======================================================= 4 */
{id:'ito', ch:'第 3 章 · 基础', t:'Itô 公式：随机版的链式法则', src:'讲义 p.19–20 · W7 s.10–11',
 goal:'会用 Itô 公式求 dY：认出 dt 和 dW 系数 → 求导 → 代入 → 合并。Mock 1 Q5(a) 和 Mock 2 Q5(a) 都靠它。',
 known:[
  {k:'mu', y:'\\mu', zh:'漂移：股价的期望收益率（字母）', v:'\\text{符号}'},
  {k:'sig', y:'\\sigma', zh:'波动率（字母，>0）', v:'\\text{符号}'}],
 keyf:[String.raw`$(\dd W)^2=\dd t,\ \ \dd t\,\dd W=0,\ \ (\dd t)^2=0$`, String.raw`$\dd Y=\big(f_t+a f_x+\tfrac12 b^2 f_{xx}\big)\dd t+b f_x\,\dd W$`],
 steps:[
 {t:'为什么普通链式法则不够', p:[
  ['goal','先弄懂 Itô 公式为什么比普通链式法则多一项。','这一课学 Itô 公式。先看为什么普通链式法则不够。'],
  ['f',String.raw`$$(\dd W)^2=\dd t,\qquad \dd t\cdot\dd W=0,\qquad (\dd t)^2=0$$`,'Itô 乘法表：dW 的平方等于 dt；dt 乘 dW、dt 的平方都当成 0。'],
  ['sym',[
    [String.raw`\dd t`,'很短的一小段时间','—'],
    [String.raw`\dd W`,'这一小段时间的布朗增量，大小约 √dt','—'],
    [String.raw`(\dd W)^2`,'平方后和 dt 一样大，不能丢','—']],'dt 是一小段时间，dW 是这段时间的增量，大约是根号 dt 那么大。'],
  ['why','增量 $\\Delta W$ 的方差等于 $\\Delta t$，所以 $(\\Delta W)^2$ 平均就是 $\\Delta t$——和时间同阶，必须保留。$\\dd t\\,\\dd W$ 约为 $(\\dd t)^{1.5}$，$(\\dd t)^2$ 更小，都丢掉。','因为增量平方的平均值就等于时间长度，所以 dW 平方必须保留，更小的项丢掉。']]},
 {t:'Itô 公式（要背）', p:[
  ['f',String.raw`$$\begin{aligned}&\text{输入：}\ \dd X=a\,\dd t+b\,\dd W,\qquad Y=f(t,X)\\&\Longrightarrow\ \dd Y=\Big(f_t+a\,f_x+\tfrac12\,b^2 f_{xx}\Big)\dd t+b\,f_x\,\dd W\end{aligned}$$`,'如果输入 X 的变化是 a dt 加 b dW，Y 等于 f(t, X)，那么 dY 等于：括号里 f t 加 a 乘 f x 加二分之一 b 方乘 f xx，乘 dt；再加 b 乘 f x 乘 dW。'],
  ['sym',[
    [String.raw`X`,'输入过程（例如 W，或者股价 S）','—'],
    [String.raw`a`,'输入的 dt 系数（漂移）','股价时 = μS'],
    [String.raw`b`,'输入的 dW 系数（扩散）','股价时 = σS'],
    [String.raw`f(t,x)`,'你要变换的函数','题目给'],
    [String.raw`f_t`,'对 t 求偏导（x 当常数）','—'],
    [String.raw`f_x,\ f_{xx}`,'对 x 求一阶、二阶导','—'],
    [String.raw`\tfrac12 b^2 f_{xx}`,'Itô 多出来的修正项（来自 (dW)² = dt）','—']],'a 是输入的 dt 系数，b 是 dW 系数；f t、f x、f xx 是偏导；二分之一 b 方 f xx 就是 Itô 多出来的那一项。'],
  ['txt',String.raw`<ol class="steps4"><li>认出输入的 $a$、$b$</li><li>求 $f_t$、$f_x$、$f_{xx}$</li><li>代入公式</li><li>合并 $\dd t$ 项和 $\dd W$ 项</li></ol>`,'操作四步：认出 a 和 b，求三个导数，代入，合并。'],
  ['warn','比普通链式法则多一项 $\\tfrac12 b^2 f_{xx}\\,\\dd t$。$b$ 要<b>平方</b>：股价时 $b^2=\\sigma^2S^2$，里面的 $S$ 也平方。','易错：别漏二分之一 b 方 f xx；b 要平方，里面的 S 也平方。']]},
 {t:'例 1：d(W²)', p:[
  ['goal','用四步求 $\\dd(W^2)$，并解释上一课 $W^2$ 为什么不是鞅。','例一：求 W 平方的变化。'],
  ['sym',[
    [String.raw`X=W`,'输入就是布朗运动本身',String.raw`$a=0,\ b=1$`],
    [String.raw`f(x)=x^2`,'变换函数',String.raw`$f_t=0,\ f_x=2x,\ f_{xx}=2$`]],'输入是 W，所以 a 等于 0，b 等于 1；f 是 x 平方，导数 2x 和 2。'],
  ['sub',String.raw`$$\dd(W^2)=\Big(0+0\cdot 2W+\tfrac12\cdot1^2\cdot2\Big)\dd t+1\cdot2W\,\dd W$$`,'代入：dt 项只剩二分之一乘 1 乘 2，等于 1；dW 项是 2W。'],
  ['res',String.raw`$$\dd(W^2)=\dd t+2W\,\dd W$$`,'结果：dt 加 2W dW。'],
  ['why','$\\dd t$ 项系数是 1，不为 0 → $W^2$ 有漂移 → 不是鞅。这和上一课用增量算出来的“多了 $T-t$”是同一件事。','dt 项不为 0，说明有漂移，所以 W 平方不是鞅，和上一课结论一致。']]},
 {t:'例 2：股价的平方 d(S²)', p:[
  ['goal','输入换成股价 $\\dd S=\\mu S\\,\\dd t+\\sigma S\\,\\dd W$，求 $\\dd(S^2)$。Mock 1 Q5(a) 就是这个套路。','例二：输入换成股价，求 S 平方的变化。'],
  ['sym',[
    [String.raw`a=\Y{mu}S`,'股价的 dt 系数','—'],
    [String.raw`b=\Y{sig}S`,'股价的 dW 系数',String.raw`$b^2=\sigma^2S^2$`],
    [String.raw`f(s)=s^2`,'变换函数',String.raw`$f_s=2s,\ f_{ss}=2$`]],'a 是 mu S，b 是 sigma S；f 是 s 平方，导数 2s 和 2。'],
  ['sub',String.raw`$$\dd(S^2)=\Big(0+\Y{mu}S\cdot2S+\tfrac12\,\Y{sig}^2S^2\cdot2\Big)\dd t+\Y{sig}S\cdot2S\,\dd W$$`,'代入：mu S 乘 2S，加上二分之一 sigma 方 S 方乘 2；dW 项 sigma S 乘 2S。'],
  ['res',String.raw`$$\dd(S^2)=(2\mu+\sigma^2)\,S^2\,\dd t+2\sigma S^2\,\dd W$$`,'合并：dt 系数是 2 mu 加 sigma 方，再乘 S 方；dW 系数是 2 sigma S 方。'],
  ['chk',{q:'用同样方法求 d(S³) 的 dt 系数。',a:'f_s = 3s²，f_ss = 6s：μS·3S² + ½σ²S²·6S = (3μ + 3σ²)S³。'},'自测：S 的三次方，dt 系数是多少？']]}
 ]},
/* ======================================================= 5 */
{id:'gbm', ch:'第 3 章 · 基础', t:'几何布朗运动 GBM：解出 S(T)', src:'讲义 p.20 · W7 s.18–21',
 goal:'从 dS 出发，用 Itô 求 d ln S，积分解出 S(T)，写出对数收益 L 的分布，算期望股价。',
 known:[
  {k:'mu', y:'\\mu', zh:'期望收益率（每年）', v:'0.08'},
  {k:'sig', y:'\\sigma', zh:'波动率（每年）', v:'0.20'},
  {k:'t', y:'t', zh:'现在的时刻', v:'0.5'},
  {k:'St', y:'S(t)', zh:'现在的股价（£）', v:'90'},
  {k:'T', y:'T', zh:'将来时刻', v:'1'},
  {k:'tau', y:'\\tau', zh:'剩余期限 T − t', v:'0.5'}],
 keyf:[String.raw`$\dd\ln S=(\mu-\tfrac12\sigma^2)\dd t+\sigma\,\dd W$`, String.raw`$S(T)=S(t)\,e^{(\mu-\frac12\sigma^2)\tau+\sigma\Delta W}$`, String.raw`$L\sim\N\big((\mu-\tfrac12\sigma^2)\tau,\ \sigma^2\tau\big)$`, String.raw`$\EE_t[S(T)]=S(t)e^{\mu\tau}$`],
 steps:[
 {t:'股价模型：几何布朗运动', p:[
  ['goal','认识课程用的股价模型，看懂每个字母。','这一课学股价模型：几何布朗运动。'],
  ['f',String.raw`$$\dd S=\mu S\,\dd t+\sigma S\,\dd W\qquad\Longleftrightarrow\qquad \frac{\dd S}{S}=\mu\,\dd t+\sigma\,\dd W$$`,'dS 等于 mu S dt 加 sigma S dW。两边除以 S，就是收益率等于 mu dt 加 sigma dW。'],
  ['sym',[
    [String.raw`S(t)`,'t 时刻的股价','—'],
    [String.raw`\dd S/S`,'一小段时间的收益率','return'],
    [String.raw`\Y{mu}`,'期望收益率 / 漂移（每年）',String.raw`$\V{mu}$`],
    [String.raw`\Y{sig}`,'波动率（每年）',String.raw`$\V{sig}$`],
    [String.raw`W`,'物理测度 P 下的布朗运动','—']],'mu 是期望收益率，这里 0.08；sigma 是波动率，这里 0.20。'],
  ['sub',String.raw`$$\frac{\dd S}{S}=\V{mu}\,\dd t+\V{sig}\,\dd W$$`,'代入本例：收益率等于 0.08 dt 加 0.20 dW。'],
  ['why','收益率 = 确定部分 $\\mu\\,\\dd t$ + 随机部分 $\\sigma\\,\\dd W$。股价永远为正（算术布朗运动可能为负，所以不用来做股价）。','收益率由确定部分加随机部分组成，股价永远为正。']]},
 {t:'取对数：用 Itô 求 d ln S', p:[
  ['goal','为什么取对数？因为对数以后股价 $S$ 会全部约掉，右边变成常数，就能直接积分。','这一步用 Itô 求 ln S 的变化。'],
  ['sym',[
    [String.raw`f(s)=\ln s`,'变换函数',String.raw`$f_t=0$`],
    [String.raw`f_s`,'一阶导',String.raw`$1/s$`],
    [String.raw`f_{ss}`,'二阶导',String.raw`$-1/s^2$`],
    [String.raw`a,\ b`,'股价的 dt、dW 系数',String.raw`$a=\mu S,\ b=\sigma S$`]],'f 是 ln s，一阶导 1 除以 s，二阶导负 1 除以 s 方；a 是 mu S，b 是 sigma S。'],
  ['sub',String.raw`$$\dd\ln S=\Big(0+\mu S\cdot\frac1S+\tfrac12\sigma^2S^2\cdot\Big(-\frac1{S^2}\Big)\Big)\dd t+\sigma S\cdot\frac1S\,\dd W$$`,'代入 Itô 公式：S 全部约掉。'],
  ['res',String.raw`$$\dd\ln S=\big(\mu-\tfrac12\sigma^2\big)\dd t+\sigma\,\dd W$$`,'结果：d ln S 等于 mu 减二分之一 sigma 方，乘 dt，加 sigma dW。'],
  ['sub',String.raw`$$\text{本例：}\ \mu-\tfrac12\sigma^2=\V{mu}-\tfrac12(\V{sig})^2=0.08-0.02=0.06$$`,'本例：0.08 减 0.02，等于 0.06。'],
  ['why','$-\\tfrac12\\sigma^2$ 来自 $\\ln$ 是凹函数（二阶导为负）。这是 Itô 修正项，考试最容易漏。','减二分之一 sigma 方来自对数函数的弯曲，最容易漏。']]},
 {t:'积分：解出 S(T)', p:[
  ['f',String.raw`$$\ln S(T)-\ln S(t)=\big(\mu-\tfrac12\sigma^2\big)\tau+\sigma\,\Delta W\quad\Longrightarrow\quad S(T)=S(t)\,e^{(\mu-\frac12\sigma^2)\tau+\sigma\Delta W}$$`,'从 t 积到 T：右边系数是常数，乘上时间长度 tau；再取指数，就得到 S(T)。'],
  ['sym',[
    [String.raw`\Y{tau}=T-t`,'剩余期限',String.raw`$\V{T}-\V{t}=\V{tau}$`],
    [String.raw`\Delta W=W(T)-W(t)`,'未来增量',String.raw`$\N(0,\,\tau)$`],
    [String.raw`\Y{St}`,'现在的股价（已知）',String.raw`$\V{St}$`]],'tau 是剩余期限 0.5；Delta W 是未来增量，服从 N(0, tau)；现在股价 90。'],
  ['sub',String.raw`$$S(\V{T})=\V{St}\cdot\exp\big\{0.06\times\V{tau}+\V{sig}\,\Delta W\big\}=90\,e^{\,0.03+0.20\,\Delta W}$$`,'代入：S(1) 等于 90 乘 e 的 0.03 加 0.20 Delta W 次方。'],
  ['exam',String.raw`$S(T)=S(t)\exp\big\{(\mu-\tfrac12\sigma^2)(T-t)+\sigma\big(W(T)-W(t)\big)\big\}$.`,'考卷上这样写。']]},
 {t:'对数收益 L 的分布', p:[
  ['f',String.raw`$$L=\ln\frac{S(T)}{S(t)}\ \Big|\ \F_t\ \sim\ \N\Big(\underbrace{(\mu-\tfrac12\sigma^2)\tau}_{m},\ \underbrace{\sigma^2\tau}_{v}\Big)$$`,'对数收益 L 是正态的：均值 m 等于 mu 减二分之一 sigma 方乘 tau，方差 v 等于 sigma 方乘 tau。'],
  ['sym',[
    [String.raw`L`,'对数收益 log return','—'],
    [String.raw`m`,'L 的均值',String.raw`$(\mu-\tfrac12\sigma^2)\tau$`],
    [String.raw`v`,'L 的方差',String.raw`$\sigma^2\tau$`],
    [String.raw`\sqrt v`,'L 的标准差',String.raw`$\sigma\sqrt\tau$`]],'m 是均值，v 是方差，根号 v 是标准差。'],
  ['sub',String.raw`$$\begin{aligned}m&=\big(\V{mu}-\tfrac12(\V{sig})^2\big)\times\V{tau}=0.06\times0.5=0.03\\ v&=(\V{sig})^2\times\V{tau}=0.04\times0.5=0.02\end{aligned}$$`,'均值：0.06 乘 0.5 等于 0.03；方差：0.04 乘 0.5 等于 0.02。'],
  ['res',String.raw`$$L\sim\N(0.03,\ 0.02),\qquad \text{sd}=\sqrt{0.02}\approx0.1414$$`,'所以 L 服从 N(0.03, 0.02)，标准差约 0.1414。'],
  ['curve',{m:0.03,sd:0.141421,cap:'L 的分布：均值 0.03，标准差 0.1414'},'这就是 L 的分布曲线。']]},
 {t:'期望股价：正态指数矩', p:[
  ['f',String.raw`$$X\sim\N(m,v)\ \Rightarrow\ \EE\big[e^{X}\big]=e^{\,m+\frac12v}\qquad\Longrightarrow\qquad \EE_t[S(T)]=S(t)\,e^{\mu\tau}$$`,'正态指数矩：X 正态，e 的 X 次方的期望等于 e 的 m 加二分之一 v。用到股价上，期望股价等于 S(t) 乘 e 的 mu tau。'],
  ['sym',[
    [String.raw`m+\tfrac12v`,'指数里的均值加半个方差',String.raw`$(\mu-\tfrac12\sigma^2)\tau+\tfrac12\sigma^2\tau=\mu\tau$`]],'m 加半个 v，正好等于 mu tau，sigma 抵消了。'],
  ['sub',String.raw`$$\EE[S(1)]=\V{St}\,e^{\,0.03+\frac12(0.02)}=90\,e^{\,0.04}=90\,e^{\V{mu}\times\V{tau}}$$`,'代入：90 乘 e 的 0.04 次方。'],
  ['res',String.raw`$$\EE[S(1)]\approx\text{£}93.67$$`,'约 93.67 镑。'],
  ['warn','$S(t)e^{m}=90e^{0.03}\\approx92.74$ 是<b>中位数</b>，不是期望。期望要加半个方差。','易错：90 乘 e 的 0.03 只是中位数，不是期望。']]}
 ]},
/* ======================================================= 6 */
{id:'prob', ch:'第 3 章 · 基础', t:'到期事件的概率：翻译 → 标准化 → 查表', src:'讲义 p.20–21 · W7 s.25',
 goal:'会求 “S(T) 大于某个价”“收益低于 −10%” 这类到期事件的概率。Mock 2 Q3、Q5 都考。',
 known:[
  {k:'St', y:'S(t)', zh:'现在的股价（£）', v:'90'},
  {k:'K', y:'K', zh:'价格门槛（£）', v:'100'},
  {k:'m', y:'m', zh:'L 的均值（上一课算的）', v:'0.03'},
  {k:'sd', y:'\\sqrt v', zh:'L 的标准差', v:'0.1414'}],
 keyf:[String.raw`$S(T)>K\iff L>\ln\frac{K}{S(t)}$`, String.raw`$z=\dfrac{\text{阈值}-m}{\sqrt v}$`, String.raw`$P(Z>z)=1-\Phi(z),\ \Phi(-z)=1-\Phi(z)$`],
 steps:[
 {t:'第一步：把事件翻译成 L 的不等式', p:[
  ['goal','题目问的是股价，但我们只知道 $L$ 的分布，所以先把事件改写成 $L$ 的不等式。','第一步：把关于股价的事件，翻译成关于 L 的不等式。'],
  ['f',String.raw`$$S(T)>K\iff L>\ln\frac{K}{S(t)};\qquad \text{简单净收益}\lt a\iff L\lt\ln(1+a)$$`,'股价大于 K，等价于 L 大于 ln K 除以 S(t)；简单收益低于 a，等价于 L 小于 ln(1 加 a)。'],
  ['sym',[
    [String.raw`\Y{K}`,'价格门槛',String.raw`$\V{K}$`],
    [String.raw`\Y{St}`,'现在股价',String.raw`$\V{St}$`],
    [String.raw`a`,'简单收益的门槛，例如 −10% 就是 −0.10','—']],'门槛 100，现在股价 90。'],
  ['sub',String.raw`$$S(1)>\V{K}\iff L>\ln\frac{\V{K}}{\V{St}}=\ln1.1111=0.10536$$`,'代入：L 大于 ln(100 除以 90)，等于 0.10536。'],
  ['warn','简单净收益 $-10\\%$ 的阈值是 $\\ln0.90=-0.10536$，<b>不是</b> $-0.10$。','易错：收益负百分之十，要取 ln 0.9，不是负 0.1。']]},
 {t:'第二步：标准化', p:[
  ['f',String.raw`$$z=\frac{\text{阈值}-m}{\sqrt v}$$`,'标准化：阈值减均值，除以标准差。'],
  ['sym',[
    [String.raw`\Y{m}`,'L 的均值',String.raw`$\V{m}$`],
    [String.raw`\Y{sd}`,'L 的标准差',String.raw`$\V{sd}$`]],'均值 0.03，标准差 0.1414。'],
  ['sub',String.raw`$$z=\frac{0.10536-\V{m}}{\V{sd}}=\frac{0.07536}{0.1414}=0.5329$$`,'0.10536 减 0.03，除以 0.1414，约 0.5329。'],
  ['warn','按题目要求舍入 $z$：Mock 要两位小数（$0.53$），W7 PS 要四位。','注意按题目要求保留小数位。']]},
 {t:'第三步：查表 Φ', p:[
  ['f',String.raw`$$\begin{aligned}&P(Z\le z)=\Phi(z), && P(Z>z)=1-\Phi(z),\\ &\Phi(-z)=1-\Phi(z), && P(z_1\lt Z\le z_2)=\Phi(z_2)-\Phi(z_1)\end{aligned}$$`,'查表规则：Phi(z) 是左边的概率；右尾是 1 减 Phi；负数用对称；区间是两个 Phi 相减。'],
  ['sub',String.raw`$$P\big(S(1)>\V{K}\big)=P(Z>0.5329)=1-\Phi(0.5329)=1-0.70295$$`,'股价大于 100，就是 Z 大于 0.5329，等于 1 减 0.70295。'],
  ['res',String.raw`$$P\big(S(1)>100\big)\approx0.2971\qquad(\text{若像 Mock 取 }z=0.53\text{：}1-0.7019=0.2981)$$`,'结果约 0.2971；如果 z 取两位小数 0.53，就是 0.2981。'],
  ['curve',{m:0.03,sd:0.141421,a:0.10536,cap:'阴影 = P(L > 0.10536) ≈ 0.297'},'阴影部分就是这个概率。'],
  ['chk',{q:'同一个例子，求 P(S(1) < 81)（一年跌超过 10%）。z 取两位小数。',a:'L < ln0.90 = −0.10536；z = (−0.10536 − 0.03)/0.1414 = −0.96；Φ(−0.96) = 1 − 0.8315 = 0.1685。'},'自测：跌超过百分之十的概率是多少？']]}
 ]},
/* ======================================================= 7 */
{id:'m2q3', ch:'第 3 章 · Mock', t:'Mock 2 Q3（15 分）', src:'讲义 p.21 · Mock 2 解答',
 q:{title:'Mock 2 Q3', marks:'15 分', parts:{
  '':String.raw`A non-dividend-paying stock follows $\frac{\dd S(t)}{S(t)}=0.12\,\dd t+0.20\,\dd W(t)$, $S(0)=50$, where $W$ is standard Brownian motion under $\PP$. The bank is $B(t)=e^{0.04t}$. You may use the GBM solution without proof. All events below concern the price at $T=1$, not an earlier crossing. Round each standardised argument to two decimal places and report probabilities to four decimal places.`,
  a:String.raw`State the distribution of $L=\ln(S(1)/50)$ under $\PP$, giving its mean and variance. Calculate $\EE^{\PP}[S(1)]$. <b>[5 marks]</b>`,
  b:String.raw`Calculate the physical probability that the stock finishes above £50. Also calculate the physical probability that its one-year simple net return is below $-10\%$. Show both standardisations. <b>[5 marks]</b>`,
  c:String.raw`State the distribution of $L$ under $\QQ$ and calculate $\QQ(S(1)>50)$. <b>[5 marks]</b>`}},
 known:[
  {k:'mu', y:'\\mu', zh:'期望收益率', v:'0.12'},
  {k:'sig', y:'\\sigma', zh:'波动率', v:'0.20'},
  {k:'S0', y:'S(0)', zh:'今天的股价（£）', v:'50'},
  {k:'r', y:'r', zh:'无风险利率（银行 e^{0.04t}）', v:'0.04'},
  {k:'tau', y:'\\tau', zh:'期限 T − 0', v:'1'}],
 steps:[
 {t:'(a) L 在 P 下的分布', qp:'a', p:[
  ['f',String.raw`$$L=\ln\frac{S(T)}{S(0)}\sim\N\Big((\mu-\tfrac12\sigma^2)\tau,\ \sigma^2\tau\Big)$$`,'套 GBM 的结论：L 的均值是 mu 减二分之一 sigma 方乘 tau，方差 sigma 方乘 tau。'],
  ['sym',[
    [String.raw`\Y{mu}`,'期望收益率',String.raw`$\V{mu}$`],
    [String.raw`\Y{sig}`,'波动率',String.raw`$\V{sig}$`],
    [String.raw`\Y{tau}`,'从 0 到 1，期限 1 年',String.raw`$\V{tau}$`]],'mu 0.12，sigma 0.20，期限 1 年。'],
  ['sub',String.raw`$$m=\big(\V{mu}-\tfrac12(\V{sig})^2\big)(\V{tau})=0.12-0.02=0.10,\qquad v=(\V{sig})^2(\V{tau})=0.04$$`,'均值 0.12 减 0.02 等于 0.10；方差 0.04。'],
  ['res',String.raw`$$L\sim\N(0.10,\ 0.04)\ \text{under}\ \PP:\ \text{mean }0.10,\ \text{variance }0.04\ (\text{sd }0.20)$$`,'L 服从 N(0.10, 0.04)。'],
  ['exam',String.raw`By the GBM solution, $L=\big(0.12-\tfrac12(0.20)^2\big)(1)+0.20\,W(1)=0.10+0.20\,W(1)$ <b>[1]</b>, so $L\sim\N(0.10,\ 0.04)$ under $\PP$: mean 0.10, variance 0.04 <b>[2]</b>.`,'考卷写法，3 分。']]},
 {t:'(a) 期望股价 E[S(1)]', qp:'a', p:[
  ['f',String.raw`$$\EE[S(T)]=S(0)\,e^{\,m+\frac12v}=S(0)\,e^{\mu\tau}$$`,'期望股价等于 S(0) 乘 e 的 m 加半个 v。'],
  ['sub',String.raw`$$\EE^{\PP}[S(1)]=\V{S0}\,e^{\,0.10+0.04/2}=50\,e^{\,0.12}$$`,'50 乘 e 的 0.10 加 0.02 次方，就是 e 的 0.12。'],
  ['res',String.raw`$$\EE^{\PP}[S(1)]\approx\text{£}56.37$$`,'约 56.37 镑。'],
  ['exam',String.raw`By the normal exponential moment, $\EE^{\PP}[S(1)]=50e^{0.10+0.04/2}=50e^{0.12}\approx\text{£}56.37$ <b>[2]</b>.`,'考卷写法，2 分。'],
  ['warn','$50e^{0.10}\\approx55.26$ 是中位数，不是期望。0.04 是方差（标准差 0.20）。','易错：50 乘 e 的 0.1 是中位数。']]},
 {t:'(b) P(S(1) > 50)', qp:'b', p:[
  ['sub',String.raw`$$\text{翻译：}\ S(1)>\V{S0}\iff L>\ln\frac{50}{50}=0$$
   $$\text{标准化：}\ z=\frac{0-0.10}{0.20}=-0.50$$
   $$\text{查表：}\ P=1-\Phi(-0.50)=\Phi(0.50)=0.6915$$`,'三步：股价大于 50 就是 L 大于 0；z 等于 0 减 0.10 除以 0.20，等于负 0.5；概率等于 Phi(0.5)，0.6915。'],
  ['res',String.raw`$$\PP\big(S(1)>50\big)=0.6915$$`,'结果 0.6915。'],
  ['curve',{m:0.10,sd:0.20,a:0,cap:'P 下 L ~ N(0.10, 0.04)，阴影 = P(L > 0)'},'阴影就是 L 大于 0 的概率。'],
  ['exam',String.raw`$S(1)>50\iff L>0$: $z=\frac{0-0.10}{0.20}=-0.50$ <b>[1]</b>, so $\PP(S(1)>50)=1-\Phi(-0.50)=\Phi(0.50)=0.6915$ <b>[1]</b>.`,'考卷写法。']]},
 {t:'(b) 简单净收益低于 −10%', qp:'b', p:[
  ['sub',String.raw`$$\text{翻译：}\ \frac{S(1)}{50}-1\lt-0.10\iff S(1)\lt45\iff L\lt\ln0.90=-0.10536$$
   $$\text{标准化：}\ z=\frac{-0.10536-0.10}{0.20}=-1.0268\approx-1.03$$
   $$\text{查表：}\ \Phi(-1.03)=1-\Phi(1.03)=1-0.8485=0.1515$$`,'收益低于负 10%，就是股价低于 45，就是 L 小于 ln 0.9；z 约负 1.03；概率 1 减 0.8485，等于 0.1515。'],
  ['res',String.raw`$$\PP(\text{net return}\lt-10\%)=0.1515$$`,'结果 0.1515。'],
  ['exam',String.raw`A simple net return below $-10\%$ means $S(1)\lt45\iff L\lt\ln0.90$ <b>[1]</b>; $z=\frac{\ln0.90-0.10}{0.20}=-1.0268\approx-1.03$ <b>[1]</b>; probability $\Phi(-1.03)=1-0.8485=0.1515$ <b>[1]</b>.`,'考卷写法。'],
  ['warn','阈值是 $\\ln0.90$，不是 $-0.10$。全精度约 0.1523，官方也接受。','易错：阈值是 ln 0.9。']]},
 {t:'(c) 换到 Q：只把 μ 换成 r', qp:'c', p:[
  ['f',String.raw`$$\QQ:\ L\sim\N\Big((r-\tfrac12\sigma^2)\tau,\ \sigma^2\tau\Big)$$`,'Q 下只把 mu 换成 r，波动率不变。'],
  ['sym',[
    [String.raw`\Y{r}`,'无风险利率（银行 e^{0.04t}）',String.raw`$\V{r}$`],
    [String.raw`\Y{sig}`,'波动率，不变',String.raw`$\V{sig}$`]],'r 是 0.04，sigma 不变。'],
  ['sub',String.raw`$$L\sim\N\big(\V{r}-0.02,\ 0.04\big)=\N(0.02,\ 0.04)$$
   $$\QQ\big(S(1)>50\big)=1-\Phi\Big(\frac{0-0.02}{0.20}\Big)=1-\Phi(-0.10)=\Phi(0.10)$$`,'均值 0.04 减 0.02 等于 0.02；z 等于负 0.1；概率等于 Phi(0.1)。'],
  ['res',String.raw`$$\QQ\big(S(1)>50\big)=0.5398$$`,'结果 0.5398。'],
  ['curve',{m:0.02,sd:0.20,m2:0.10,a:0,cap:'实线 Q：N(0.02, 0.04)；虚线 P：N(0.10, 0.04)'},'实线是 Q 下的分布，虚线是 P 下的。'],
  ['exam',String.raw`Under $\QQ$ the drift becomes $r=0.04$ and the volatility stays 0.20 <b>[1]</b>: $L\sim\N(0.02,\ 0.04)$ <b>[2]</b>. $\QQ(S(1)>50)=1-\Phi\big(\frac{0-0.02}{0.20}\big)=\Phi(0.10)=0.5398$ <b>[2]</b>.`,'考卷写法，5 分。']]}
 ]},
/* ======================================================= 8 */
{id:'rn', ch:'第 4 章 · 基础', t:'风险中性定价：价格 = 折现的 Q 期望', src:'讲义 p.22–23 · W7 s.29–33',
 goal:'会把 P 换成 Q（μ → r），用“折现的 Q 期望”给合约定价；先练最简单的数字期权。',
 known:[
  {k:'mu', y:'\\mu', zh:'期望收益率（只用于预测）', v:'0.08'},
  {k:'sig', y:'\\sigma', zh:'波动率', v:'0.20'},
  {k:'r', y:'r', zh:'无风险利率（连续复利）', v:'0.05'},
  {k:'St', y:'S(t)', zh:'现在股价（t = 0.5）', v:'90'},
  {k:'tau', y:'\\tau', zh:'剩余期限 1 − 0.5', v:'0.5'},
  {k:'K', y:'K', zh:'门槛：S(1) > 100 才付钱', v:'100'},
  {k:'D', y:'D', zh:'付多少钱（£）', v:'1'}],
 keyf:[String.raw`$\PP:\ \mu\ \to\ \QQ:\ r$（$\sigma$ 不变）`, String.raw`$\text{price}=e^{-r\tau}\EE^{\QQ}_t[X(T)]$`, String.raw`$\text{数字期权}=D\,e^{-r\tau}\QQ(A)$`],
 steps:[
 {t:'P → Q：只把 μ 换成 r', p:[
  ['goal','第 3 章在 P 下<b>预测</b>；第 4 章在 Q 下<b>定价</b>。换测度只改一处。','第四章开始定价。从 P 换到 Q，只改一个地方。'],
  ['f',String.raw`$$\PP:\ \dd S=\mu S\,\dd t+\sigma S\,\dd W^{\PP}\quad\longrightarrow\quad \QQ:\ \dd S=r S\,\dd t+\sigma S\,\dd W^{\QQ}$$`,'P 下漂移是 mu，Q 下漂移换成 r，sigma 不变。'],
  ['sym',[
    [String.raw`\PP`,'物理测度：真实世界，用来预测概率','physical'],
    [String.raw`\QQ`,'风险中性测度：用来定价','risk-neutral'],
    [String.raw`\Y{r}`,'无风险利率（连续复利）',String.raw`$\V{r}$`],
    [String.raw`\Y{sig}`,'波动率：P、Q 下都一样',String.raw`$\V{sig}$`]],'P 用来预测，Q 用来定价；r 是 0.05，sigma 不变。'],
  ['sub',String.raw`$$\QQ:\ L\sim\N\big((\V{r}-\tfrac12(\V{sig})^2)\V{tau},\ (\V{sig})^2\V{tau}\big)=\N(0.015,\ 0.02)$$`,'Q 下：均值 0.05 减 0.02，乘 0.5，等于 0.015；方差 0.02。'],
  ['why','和二叉树一样：Q 下股票平均只涨到和银行一样多。所以 $\\mu$ 在定价里不出现。','和二叉树一样，Q 下股票平均只赚无风险利率。']]},
 {t:'价格 = 折现的 Q 期望', p:[
  ['f',String.raw`$$\text{price}_t=e^{-r\tau}\,\EE^{\QQ}_t\big[X(T)\big],\qquad \tau=T-t$$`,'价格等于 e 的负 r tau，乘上 Q 下到期支付的期望。'],
  ['sym',[
    [String.raw`X(T)`,'合约在到期日 T 付的钱','payoff'],
    [String.raw`e^{-r\tau}`,'折现因子：只折现一次',String.raw`$e^{-0.05\times0.5}=0.97531$`],
    [String.raw`\EE^{\QQ}_t`,'Q 下、站在 t 的条件期望','—']],'X(T) 是到期支付，e 的负 r tau 是折现因子，只乘一次。'],
  ['warn','用 P（含 $\\mu$）求期望再折现得到的<b>不是</b>价格。只改 $\\mu$ 不会改变价格。','易错：用 P 算出来的不是价格；只改 mu 价格不变。']]},
 {t:'例：数字期权（S(1) > 100 付 £1）', p:[
  ['f',String.raw`$$X(T)=D\cdot\mathbf 1_A\ \Rightarrow\ \text{price}=D\,e^{-r\tau}\,\QQ(A\mid\F_t)$$`,'数字期权：事件发生付 D，否则 0。价格等于 D 乘折现因子乘 Q 概率。'],
  ['sym',[
    [String.raw`A`,'事件：S(1) > 100','—'],
    [String.raw`\Y{D}`,'事件发生时付的钱',String.raw`$\V{D}$`],
    [String.raw`\QQ(A)`,'Q 下事件的概率（用第 3 章的三步算，均值用 r）','—']],'事件 A 是 S(1) 大于 100，付 1 镑。'],
  ['sub',String.raw`$$z_{\QQ}=\frac{\ln(\V{K}/\V{St})-0.015}{\sqrt{0.02}}=\frac{0.10536-0.015}{0.1414}=0.6389$$
   $$\QQ(A)=1-\Phi(0.6389)=1-0.73857=0.26143\approx0.2614$$
   $$\text{price}=\V{D}\times e^{-\V{r}\times\V{tau}}\times\QQ(A)=0.97531\times0.26143$$`,'z 等于 0.6389；Q 概率约 0.2614；价格等于 e 的负 0.025 乘这个概率。'],
  ['res',String.raw`$$\text{price}\approx\text{£}0.2550$$`,'价格约 0.2550 镑。'],
  ['why','P 概率是 0.2971（上一课），比 Q 概率大，但它<b>不是</b>价格。端点（≥ 还是 >）不影响：连续分布单点概率为 0。','P 概率更大，但不是价格。']]}
 ]},
/* ======================================================= 9 */
{id:'pde', ch:'第 4 章 · 基础', t:'幂次支付、BS PDE 验证与复制', src:'讲义 p.23 · W8 s.18–23',
 goal:'会求 S(T)^n 的 Q 期望、写出价格 F(t,s)，并按套路验证 Black–Scholes PDE。Mock 1 Q5(c) 的全部动作。',
 known:[
  {k:'r', y:'r', zh:'无风险利率', v:'0.05'},
  {k:'sig', y:'\\sigma', zh:'波动率', v:'0.20'},
  {k:'s', y:'s', zh:'现在股价 S(0)', v:'100'},
  {k:'tau', y:'\\tau', zh:'剩余期限 T − t', v:'1'},
  {k:'g', y:'g(s)', zh:'到期支付（例子）', v:'s^2/100'}],
 keyf:[String.raw`$\EE^{\QQ}_t[S(T)^n]=s^n e^{\,nr\tau+\frac12n(n-1)\sigma^2\tau}$`, String.raw`$F_t+rsF_s+\tfrac12\sigma^2s^2F_{ss}-rF=0$`, String.raw`$\vartheta_1=F_s,\ \ \vartheta_0=\dfrac{F-sF_s}{B(t)}$`],
 steps:[
 {t:'幂次的 Q 期望', p:[
  ['goal','支付是股价的幂（例如 $S(T)^2$），要先会算它的 Q 期望。','这一课：支付是股价的平方时，怎么定价、怎么验证 PDE。'],
  ['f',String.raw`$$\EE^{\QQ}_t\big[S(T)^n\big]=s^n\exp\Big\{n r\tau+\tfrac12 n(n-1)\sigma^2\tau\Big\}$$`,'S(T) 的 n 次方的 Q 期望，等于 s 的 n 次方，乘 e 的 n r tau 加二分之一 n 乘 n 减 1 乘 sigma 方 tau。'],
  ['sym',[
    [String.raw`\Y{s}`,'现在的股价',String.raw`$\V{s}$`],
    [String.raw`n`,'幂次','—'],
    [String.raw`n=1`,'',String.raw`$s\,e^{r\tau}$`],
    [String.raw`n=2`,'',String.raw`$s^2e^{(2r+\sigma^2)\tau}$`]],'n 等于 1 时是 s e 的 r tau；n 等于 2 时是 s 方 e 的 2r 加 sigma 方，乘 tau。'],
  ['why','来源：Q 下 $S(T)^2=s^2e^{2(r-\\frac12\\sigma^2)\\tau+2\\sigma\\Delta W}$，指数部分 $2\\sigma\\Delta W$ 的方差是 $4\\sigma^2\\tau$，用指数矩加上一半 $2\\sigma^2\\tau$：$2r\\tau-\\sigma^2\\tau+2\\sigma^2\\tau=(2r+\\sigma^2)\\tau$。','推导：平方以后用正态指数矩，就得到 2r 加 sigma 方。']]},
 {t:'定价 F(t,s)：支付 S(T)²/100', p:[
  ['f',String.raw`$$F(t,s)=e^{-r\tau}\,\EE^{\QQ}_t\Big[\frac{S(T)^2}{100}\Big]$$`,'价格等于折现的 Q 期望。'],
  ['sub',String.raw`$$F=e^{-r\tau}\cdot\frac{s^2e^{(2r+\sigma^2)\tau}}{100}=\frac{s^2}{100}\,e^{(r+\sigma^2)\tau}$$`,'代入平方的期望，再乘 e 的负 r tau，指数里剩 r 加 sigma 方。'],
  ['sub',String.raw`$$\text{代数字：}\ F=\frac{\V{s}^2}{100}\,e^{(\V{r}+0.04)\times\V{tau}}=100\,e^{0.09}$$`,'代数字：100 乘 e 的 0.09。'],
  ['res',String.raw`$$F(0,100)\approx\text{£}109.42$$`,'约 109.42 镑。']]},
 {t:'Black–Scholes PDE（要背）', p:[
  ['f',String.raw`$$F_t+r s F_s+\tfrac12\sigma^2s^2F_{ss}-rF=0\quad(t\lt T,\ s>0),\qquad F(T,s)=g(s)$$`,'BS 偏微分方程：F t 加 r s F s 加二分之一 sigma 方 s 方 F ss，减 r F，等于 0。外加终值条件：到期时 F 等于支付 g(s)。'],
  ['sym',[
    [String.raw`F(t,s)`,'股价为 s 时合约在 t 的价格','—'],
    [String.raw`F_t`,'对 t 求导：τ = T − t，所以会出负号','theta'],
    [String.raw`F_s`,'对 s 求一阶导（对冲股数）','delta'],
    [String.raw`F_{ss}`,'对 s 求二阶导','gamma'],
    [String.raw`\Y{g}`,'到期支付函数',String.raw`$\V{g}$`]],'F t 对时间求导，注意负号；F s 是 delta；F ss 是 gamma；g 是到期支付。'],
  ['why','为什么成立：持有 $F_s$ 股抵消 $\\dd W$ 风险，剩下放银行；让组合的 $\\dd t$ 项等于价格的 $\\dd t$ 项，$\\mu$ 正好消掉，就得到这个方程。','直觉：用股票和银行复制合约，dt 项相等就得到这个方程，mu 被消掉了。'],
  ['txt','老师说<b>不要求从零解 PDE</b>。要会的是：① 用 Q 期望求出 $F$ → ② 写出 $F_t,F_s,F_{ss}$ → ③ 代入左边，相消为 0 → ④ 单独检查终值 $F(T,s)=g(s)$。','老师说不用从零解 PDE，只要会四步验证。']]},
 {t:'验证：S²/100 满足 PDE', p:[
  ['sub',String.raw`$$F=\frac{s^2}{100}e^{(r+\sigma^2)\tau}:\qquad F_t=-(r+\sigma^2)F,\qquad F_s=\frac{2F}{s},\qquad F_{ss}=\frac{2F}{s^2}$$`,'三个偏导：F t 等于负的 r 加 sigma 方乘 F；F s 等于 2F 除以 s；F ss 等于 2F 除以 s 方。'],
  ['warn','$F_t$ 的负号：$\\tau=T-t$，对 $t$ 求导 $\\frac{\\dd\\tau}{\\dd t}=-1$。','注意 F t 有负号，因为 tau 等于 T 减 t。'],
  ['sub',String.raw`$$\begin{aligned}&F_t+rsF_s+\tfrac12\sigma^2s^2F_{ss}-rF\\&=-(r+\sigma^2)F+rs\cdot\frac{2F}{s}+\tfrac12\sigma^2s^2\cdot\frac{2F}{s^2}-rF\\&=\big[-r-\sigma^2+2r+\sigma^2-r\big]F=0\ \checkmark\end{aligned}$$`,'代进去：方括号里负 r 负 sigma 方，加 2r，加 sigma 方，减 r，全部抵消，等于 0。'],
  ['res','残差恒为 0 ✓；终值：$\\tau=0$ 时 $F(T,s)=s^2/100=g(s)$ ✓','残差为 0，终值也对。']]},
 {t:'复制组合：股票 + 银行', p:[
  ['f',String.raw`$$\vartheta_1=F_s,\qquad \text{银行现金}=F-sF_s,\qquad \vartheta_0=\frac{F-sF_s}{B(t)}$$`,'复制：持有 F s 股股票，银行现金 F 减 s F s，银行单位数等于现金除以 B(t)。'],
  ['sym',[
    [String.raw`\vartheta_1`,'持有的股数','shares'],
    [String.raw`\vartheta_0`,'银行单位数（≠ 银行现金）','bank units'],
    [String.raw`B(t)=e^{rt}`,'银行账户价值',String.raw`$B(0)=1$`]],'theta 1 是股数，theta 0 是银行单位数，不是现金。'],
  ['sub',String.raw`$$\begin{aligned}\vartheta_1&=\frac{2F}{s}=\frac{2\times109.42}{\V{s}}=2.1883\ \text{股}\\ F-sF_s&=109.42-218.83=-109.42\end{aligned}$$`,'股数 2.1883；银行现金负 109.42，也就是借钱。'],
  ['res','$t=0$ 时：买 2.1883 股，借 £109.42（$B(0)=1$，所以 $\\vartheta_0=-109.42$ 单位）。','结论：买 2.1883 股，借 109.42 镑。']]}
 ]},
/* ======================================================= 10 */
{id:'m1q5', ch:'第 4 章 · Mock', star:true, t:'★ Mock 1 Q5（25 分，老师讲过，整题必会）', src:'讲义 p.24–25 · Mock 1 解答',
 q:{title:'Mock 1 Q5', marks:'25 分', parts:{
  '':String.raw`A non-dividend-paying stock and bank satisfy $\frac{\dd S(t)}{S(t)}=\mu\,\dd t+\sigma\,\dd W(t)$, $S(0)=100$, $B(t)=e^{rt}$, where $W$ is standard Brownian motion under $\PP$, $\mu,r$ and $\sigma>0$ are constants. A European contract pays $X(T)=\frac{(S(T)-100)^2}{100}$ at a fixed maturity $T>0$. Define $Y(t)=(S(t)-100)^2/100$. The contract's price at time $t$ is $S_X(t)=F(t,S(t))$.`,
  a:String.raw`Use Itô's lemma to show that $$\dd Y(t)=\big(aS(t)^2+bS(t)\big)\dd t+\tfrac{\sigma}{50}S(t)\big(S(t)-100\big)\dd W(t),$$ and determine the constants $a$ and $b$. <b>[7 marks]</b>`,
  b:String.raw`For $0\le t\lt T$, derive an expression for $S(T)$ using the stock's logarithm. Hence express $X(T)$ using $S(t)$, $T-t$ and $W(T)-W(t)$. <b>[8 marks]</b>`,
  c:String.raw`Use your result in part (b) and risk-neutral valuation to determine $F(t,s)$. Verify that it solves the Black–Scholes PDE for all $0\le t\lt T$, $s>0$, and satisfies the terminal condition. <b>[10 marks]</b>`}},
 known:[
  {k:'S0', y:'S(0)', zh:'今天的股价', v:'100'},
  {k:'mu', y:'\\mu', zh:'P 下漂移（字母）', v:'\\text{符号}'},
  {k:'sig', y:'\\sigma', zh:'波动率（字母，>0）', v:'\\text{符号}'},
  {k:'r', y:'r', zh:'利率（字母）', v:'\\text{符号}'},
  {k:'g', y:'g(s)', zh:'到期支付函数', v:'(s-100)^2/100'},
  {k:'tau', y:'\\tau', zh:'剩余期限', v:'T-t'}],
 steps:[
 {t:'(a) 认清输入和函数，求导', qp:'a', p:[
  ['goal','(a) 要你<b>证明</b> $\\dd Y$ 的形式（结论已给，过程是分），并求出常数 $a,b$。','第 a 问：用 Itô 证明 dY 的形式，求出常数 a 和 b。'],
  ['warn','名字撞车：题目里的 $a,b$ 是<b>答案里的常数</b>，不是 Itô 公式里的系数。这里把 Itô 的系数直接写成 $\\mu S$ 和 $\\sigma S$。','注意，题目的 a、b 是要求的常数，不是 Itô 公式里的系数。'],
  ['sym',[
    [String.raw`\text{输入 }S`,'dt 系数、dW 系数',String.raw`$\mu S,\ \ \sigma S$`],
    [String.raw`\Y{g}`,'Y = g(S)，只依赖股价',String.raw`$\V{g}$`],
    [String.raw`g_t`,'不显含 t','0'],
    [String.raw`g'(s)`,'一阶导',String.raw`$\frac{2(s-100)}{100}=\frac{s-100}{50}$`],
    [String.raw`g''(s)`,'二阶导',String.raw`$\frac{2}{100}=\frac1{50}$`]],'输入是股价，系数 mu S 和 sigma S；g 的一阶导是 s 减 100 除以 50，二阶导是五十分之一。'],
  ['txt','<b>分值</b>：导数 2 分。','这两个导数值 2 分。']]},
 {t:'(a) 代入 Itô 公式', qp:'a', p:[
  ['f',String.raw`$$\dd Y=\Big(g_t+\mu S\,g'(S)+\tfrac12\,\sigma^2S^2\,g''(S)\Big)\dd t+\sigma S\,g'(S)\,\dd W$$`,'Itô 公式：dt 项是 g t 加 mu S 乘 g 一撇，加二分之一 sigma 方 S 方乘 g 两撇；dW 项是 sigma S 乘 g 一撇。'],
  ['sub',String.raw`$$\dd Y=\Big(0+\mu S\cdot\frac{S-100}{50}+\tfrac12\sigma^2S^2\cdot\frac1{50}\Big)\dd t+\sigma S\cdot\frac{S-100}{50}\,\dd W$$`,'代入导数。'],
  ['res',String.raw`$$\dd Y=\Big(\frac{\mu S(S-100)}{50}+\frac{\sigma^2S^2}{100}\Big)\dd t+\frac{\sigma}{50}S(S-100)\,\dd W$$`,'整理：dW 项已经和题目给的一样。'],
  ['txt','<b>分值</b>：Itô 3 分。','这一步 3 分。']]},
 {t:'(a) 合并成 aS² + bS，读出 a、b', qp:'a', p:[
  ['sub',String.raw`$$\frac{\mu S(S-100)}{50}=\frac{\mu}{50}S^2-2\mu S,\qquad \frac{\sigma^2S^2}{100}$$
   $$S^2\text{ 的系数：}\ \frac{\mu}{50}+\frac{\sigma^2}{100}=\frac{2\mu+\sigma^2}{100},\qquad S\text{ 的系数：}\ -2\mu$$`,'把第一项拆开：mu 除以 50 乘 S 方，减 2 mu S。S 方的系数合起来是 2 mu 加 sigma 方除以 100；S 的系数是负 2 mu。'],
  ['res',String.raw`$$a=\frac{2\mu+\sigma^2}{100},\qquad b=-2\mu$$`,'所以 a 等于 2 mu 加 sigma 方除以 100，b 等于负 2 mu。'],
  ['exam',String.raw`For $g(s)=(s-100)^2/100$: $g'(s)=(s-100)/50$, $g''(s)=1/50$. With $\dd S=\mu S\,\dd t+\sigma S\,\dd W$, Itô's lemma gives $\dd Y=\Big(\frac{\mu S(S-100)}{50}+\frac{\sigma^2S^2}{100}\Big)\dd t+\frac{\sigma S(S-100)}{50}\,\dd W$. Collecting the $S^2$ and $S$ terms: $a=\frac{2\mu+\sigma^2}{100}$, $b=-2\mu$.`,'考卷完整写法。'],
  ['warn','别漏 $\\tfrac12\\sigma^2S^2g\'\'$ 这一项；$b^2=\\sigma^2S^2$ 里带着 $S^2$。','易错：别漏二分之一 sigma 方 S 方乘 g 两撇。'],
  ['chk',{q:'若 μ = 0.08、σ = 0.2，a 和 b 各是多少？',a:'a = (0.16 + 0.04)/100 = 0.002；b = −0.16。'},'自测：代入 mu 0.08、sigma 0.2。'],
  ['txt','<b>分值</b>：a、b 2 分。(a) 合计 7 分。','a、b 两分，a 问一共 7 分。']]},
 {t:'(b) 用 ln S 求 d ln S', qp:'b', p:[
  ['goal','(b) 要从对数出发推出 $S(T)$，再写 $X(T)$。','第 b 问：用对数推出 S(T)，再写 X(T)。'],
  ['sym',[
    [String.raw`f(s)=\ln s`,'对股价取对数',String.raw`$f'=\frac1s,\ \ f''=-\frac1{s^2}$`]],'f 是 ln s，导数是 1 除以 s 和负 1 除以 s 方。'],
  ['sub',String.raw`$$\dd\ln S=\Big(\mu S\cdot\frac1S+\tfrac12\sigma^2S^2\cdot\Big(-\frac1{S^2}\Big)\Big)\dd t+\sigma S\cdot\frac1S\,\dd W=\big(\mu-\tfrac12\sigma^2\big)\dd t+\sigma\,\dd W$$`,'代入 Itô：d ln S 等于 mu 减二分之一 sigma 方，乘 dt，加 sigma dW。'],
  ['txt','<b>分值</b>：导数 1 + $\\dd\\ln S$ 2 分。','导数 1 分，d ln S 2 分。'],
  ['warn','对<b>股价</b>取对数，不要对 $Y$ 取对数（$Y$ 可能为 0）。','注意对股价取对数，不是对 Y。']]},
 {t:'(b) 积分、取指数，写出 X(T)', qp:'b', p:[
  ['sub',String.raw`$$\ln S(T)-\ln S(t)=\big(\mu-\tfrac12\sigma^2\big)\tau+\sigma\,\Delta W,\qquad \tau=T-t,\ \ \Delta W=W(T)-W(t)$$
   $$S(T)=S(t)\,e^{(\mu-\frac12\sigma^2)\tau+\sigma\Delta W}$$`,'从 t 积到 T，再取指数。'],
  ['sub',String.raw`$$X(T)=\frac{\big(S(T)-100\big)^2}{100}=\frac{1}{100}\Big[S(t)\,e^{(\mu-\frac12\sigma^2)\tau+\sigma\Delta W}-100\Big]^2$$`,'把 S(T) 代进支付公式。'],
  ['exam',String.raw`For $f(s)=\ln s$, $f'=1/s$, $f''=-1/s^2$, so $\dd\ln S=(\mu-\tfrac12\sigma^2)\dd t+\sigma\,\dd W$. With $\tau=T-t$ and $\Delta W=W(T)-W(t)$, integrating and exponentiating, $S(T)=S(t)e^{(\mu-\sigma^2/2)\tau+\sigma\Delta W}$ and $X(T)=\frac1{100}\big[S(t)e^{(\mu-\sigma^2/2)\tau+\sigma\Delta W}-100\big]^2$.`,'考卷完整写法。'],
  ['warn','一般时刻要用 $S(t)$，不要把 $S(t)$ 代成 100（100 只是 $S(0)$）。','易错：这里写 S(t)，不要代 100。'],
  ['txt','<b>分值</b>：积分 3 + $X(T)$ 2 分。(b) 合计 8 分。','积分 3 分，X(T) 2 分，b 问一共 8 分。']]},
 {t:'(c) 换到 Q，算两个矩', qp:'c', p:[
  ['goal','(c) 用 (b) 的表达式和风险中性定价求 $F(t,s)$，再验证 PDE 和终值。','第 c 问：用风险中性定价求 F，再验证 PDE。'],
  ['f',String.raw`$$\QQ:\ S(T)=s\,e^{(r-\frac12\sigma^2)\tau+\sigma\Delta W^{\QQ}},\quad \Delta W^{\QQ}\sim\N(0,\tau)$$
   $$\EE^{\QQ}_t[S(T)]=s\,e^{r\tau},\qquad \EE^{\QQ}_t[S(T)^2]=s^2e^{(2r+\sigma^2)\tau}$$`,'Q 下把 mu 换成 r。两个矩：一次方的期望是 s e 的 r tau；平方的期望是 s 方 e 的 2r 加 sigma 方乘 tau。'],
  ['sym',[
    [String.raw`s`,'现在的股价 S(t)（一般符号）','—'],
    [String.raw`\Y{tau}`,'剩余期限',String.raw`$\V{tau}$`]],'s 表示现在的股价，tau 是剩余期限。'],
  ['txt','<b>分值</b>：两个矩 2 分。','两个矩 2 分。']]},
 {t:'(c) 展开支付、逐项求期望、折现一次', qp:'c', p:[
  ['sub',String.raw`$$X=\frac{(S-100)^2}{100}=\frac{S^2}{100}-2S+100$$`,'先把支付展开成三项：S 方除以 100，减 2S，加 100。'],
  ['sub',String.raw`$$\EE^{\QQ}_t[X(T)]=\frac{s^2e^{(2r+\sigma^2)\tau}}{100}-2s\,e^{r\tau}+100$$`,'逐项求期望。'],
  ['sub',String.raw`$$F(t,s)=e^{-r\tau}\,\EE^{\QQ}_t[X(T)]$$`,'再乘折现因子，只乘一次。'],
  ['res',String.raw`$$F(t,s)=\frac{s^2}{100}\,e^{(r+\sigma^2)\tau}-2s+100\,e^{-r\tau}$$`,'F 等于 s 方除以 100 乘 e 的 r 加 sigma 方乘 tau，减 2s，加 100 乘 e 的负 r tau。'],
  ['why','三项各有含义：第一项是 $S^2$ 合约；$-2s$ = 卖空 2 股；$100e^{-r\\tau}$ = 到期付 100 的零息债。','三项分别是：平方合约、卖空两股、零息债券。'],
  ['txt','<b>分值</b>：展开与折现 2 分。官方：只猜 $F$ 再验 PDE <b>不能</b>代替期望推导。','展开与折现 2 分。必须用期望推导，不能只猜答案。']]},
 {t:'(c) 求三个偏导', qp:'c', p:[
  ['sym',[
    [String.raw`U`,'第一项',String.raw`$\frac{s^2}{100}e^{(r+\sigma^2)\tau}$`],
    [String.raw`V`,'第三项',String.raw`$100e^{-r\tau}$`],
    [String.raw`F`,'价格',String.raw`$U-2s+V$`]],'为了好写，把第一项叫 U，第三项叫 V，F 等于 U 减 2s 加 V。'],
  ['sub',String.raw`$$F_t=-(r+\sigma^2)\,U+r\,V\qquad(\text{因为 }\tfrac{\dd\tau}{\dd t}=-1)$$
   $$F_s=\frac{2U}{s}-2,\qquad F_{ss}=\frac{2U}{s^2}$$`,'F t 等于负的 r 加 sigma 方乘 U，加 r V；F s 等于 2U 除以 s 减 2；F ss 等于 2U 除以 s 方。'],
  ['warn','$F_t$ 两个符号都要对：$U$ 前面是负号，$V$ 前面是正号（$e^{-r\\tau}$ 对 $t$ 求导得 $+r$）。','注意 F t 的符号：U 前是负，V 前是正。'],
  ['txt','<b>分值</b>：三个偏导 3 分。','三个偏导 3 分。']]},
 {t:'(c) 代入 PDE 相消 + 终值', qp:'c', p:[
  ['sub',String.raw`$$\begin{aligned}&F_t+rsF_s+\tfrac12\sigma^2s^2F_{ss}-rF\\&=\big[-(r+\sigma^2)U+rV\big]+rs\Big(\frac{2U}{s}-2\Big)+\tfrac12\sigma^2s^2\cdot\frac{2U}{s^2}-r\big(U-2s+V\big)\\&=U\big[-(r+\sigma^2)+2r+\sigma^2-r\big]+\big(-2rs+2rs\big)+\big(rV-rV\big)=0\end{aligned}$$`,'代进去按 U、s、V 三组合并：U 的系数全部抵消；负 2rs 和正 2rs 抵消；rV 和负 rV 抵消。结果为 0。'],
  ['sub',String.raw`$$\tau=0:\quad F(T,s)=\frac{s^2}{100}-2s+100=\frac{(s-100)^2}{100}=g(s)\ \checkmark$$`,'终值：tau 等于 0 时，F 等于 s 方除以 100 减 2s 加 100，正好是 g(s)。'],
  ['exam',String.raw`Then $$F_t+rsF_s+\tfrac12\sigma^2s^2F_{ss}-rF=[-(r+\sigma^2)+2r+\sigma^2-r]U+(-2rs+2rs)+(rV-rV)=0$$ for all $t\lt T$, $s>0$. Finally $F(T,s)=\frac{s^2}{100}-2s+100=\frac{(s-100)^2}{100}$.`,'考卷写法。'],
  ['txt','<b>分值</b>：代入与相消 2 + 终值 1。(c) 合计 10 分。全题 25 分。','代入相消 2 分，终值 1 分，c 问一共 10 分。']]}
 ]},
/* ======================================================= 11 */
{id:'m2q5', ch:'第 4 章 · Mock', t:'Mock 2 Q5（25 分，区间数字期权）', src:'讲义 p.26 · Mock 2 解答',
 q:{title:'Mock 2 Q5', marks:'25 分', parts:{
  '':String.raw`At time $t=0.5$, a non-dividend-paying stock is observed at $S(t)=\text{£}120$. Under $\PP$, $\frac{\dd S(u)}{S(u)}=0.10\,\dd u+0.20\,\dd W(u)$. The bank is $B(u)=e^{0.04u}$. A European contract pays £18 at $T=1.5$ if $-0.08\le\ln\frac{S(T)}{120}\le0.12$, and zero otherwise. This is a terminal event only. Report probabilities to four decimal places.`,
  a:String.raw`Use Itô's lemma and integration to derive the conditional law of $L=\ln(S(T)/S(t))$ under $\PP$. State its mean, variance and standard deviation at the given observation. <b>[7 marks]</b>`,
  b:String.raw`Calculate the conditional probability of payment under $\PP$ and under $\QQ$. State the log-return law under $\QQ$ and show both standardisations. <b>[8 marks]</b>`,
  c:String.raw`Find the current no-arbitrage price. Would changing only the physical drift change the price? Explain whether excluding the interval's endpoints affects the value. <b>[10 marks]</b>`}},
 known:[
  {k:'St', y:'S(t)', zh:'t = 0.5 时观察到的股价', v:'120'},
  {k:'mu', y:'\\mu', zh:'P 下漂移', v:'0.10'},
  {k:'sig', y:'\\sigma', zh:'波动率', v:'0.20'},
  {k:'r', y:'r', zh:'无风险利率（e^{0.04u}）', v:'0.04'},
  {k:'tau', y:'\\tau', zh:'剩余期限 1.5 − 0.5', v:'1'},
  {k:'D', y:'D', zh:'付款金额（£）', v:'18'},
  {k:'lo', y:'\\ell', zh:'区间下限（对数收益）', v:'-0.08'},
  {k:'hi', y:'u', zh:'区间上限（对数收益）', v:'0.12'}],
 steps:[
 {t:'(a) 用 Itô 求 d ln S', qp:'a', p:[
  ['sym',[
    [String.raw`f(s)=\ln s`,'对股价取对数',String.raw`$f'=\frac1s,\ f''=-\frac1{s^2}$`],
    [String.raw`\Y{mu}`,'漂移',String.raw`$\V{mu}$`],
    [String.raw`\Y{sig}`,'波动率',String.raw`$\V{sig}$`]],'f 是 ln s；mu 0.10，sigma 0.20。'],
  ['sub',String.raw`$$\dd\ln S(u)=\Big(\V{mu}-\tfrac12(\V{sig})^2\Big)\dd u+\V{sig}\,\dd W(u)=0.08\,\dd u+0.20\,\dd W(u)$$`,'d ln S 等于 0.10 减 0.02，也就是 0.08，乘 du，加 0.20 dW。'],
  ['txt','<b>分值</b>：导数 2 + Itô 2。','导数 2 分，Itô 2 分。']]},
 {t:'(a) 积分，写出 L 的条件分布', qp:'a', p:[
  ['sub',String.raw`$$L=\ln\frac{S(T)}{S(t)}=0.08\,(T-t)+0.20\,\big(W(T)-W(t)\big),\qquad T-t=\V{tau}$$`,'从 t 积到 T：L 等于 0.08 乘 T 减 t，加 0.20 乘增量。T 减 t 等于 1。'],
  ['res',String.raw`$$L\mid\F_t\sim\N(0.08,\ 0.04):\quad\text{mean }0.08,\ \text{variance }0.04,\ \text{sd }0.20$$`,'L 服从 N(0.08, 0.04)：均值 0.08，方差 0.04，标准差 0.20。'],
  ['exam',String.raw`For $f(s)=\ln s$: $f'=1/s$, $f''=-1/s^2$ <b>[2]</b>. Itô's lemma gives $\dd\ln S(u)=\big(0.10-\tfrac12(0.20)^2\big)\dd u+0.20\,\dd W(u)=0.08\,\dd u+0.20\,\dd W(u)$ <b>[2]</b>. Integrating from $t$ to $T$: $L=0.08(T-t)+0.20\big(W(T)-W(t)\big)$ <b>[2]</b>. With $T-t=1$, $L\mid\F_t\sim\N(0.08,\ 0.04)$: mean 0.08, variance 0.04, standard deviation 0.20 <b>[1]</b>.`,'考卷完整写法，7 分。']]},
 {t:'(b) P 下的付款概率', qp:'b', p:[
  ['f',String.raw`$$P(\ell\le L\le u)=\Phi\Big(\frac{u-m}{\text{sd}}\Big)-\Phi\Big(\frac{\ell-m}{\text{sd}}\Big)$$`,'区间概率：上限标准化后的 Phi，减去下限标准化后的 Phi。'],
  ['sym',[
    [String.raw`\Y{lo}`,'区间下限',String.raw`$\V{lo}$`],
    [String.raw`\Y{hi}`,'区间上限',String.raw`$\V{hi}$`],
    [String.raw`m`,'P 下均值','0.08']],'下限负 0.08，上限 0.12，P 下均值 0.08。'],
  ['sub',String.raw`$$z_1=\frac{\V{lo}-0.08}{0.20}=-0.80,\qquad z_2=\frac{\V{hi}-0.08}{0.20}=0.20$$
   $$P_A=\Phi(0.20)-\Phi(-0.80)=0.5793-(1-0.7881)=0.5793+0.7881-1$$`,'z1 等于负 0.8，z2 等于 0.2；概率等于 Phi(0.2) 减 Phi(负 0.8)。'],
  ['res',String.raw`$$P_A=0.3674$$`,'P 下概率 0.3674。'],
  ['curve',{m:0.08,sd:0.20,a:-0.08,b:0.12,cap:'P：N(0.08, 0.04)，阴影 = 付款概率 0.3674'},'阴影就是付款的概率。']]},
 {t:'(b) Q 下的付款概率', qp:'b', p:[
  ['sub',String.raw`$$\QQ:\ L\mid\F_t\sim\N\Big(\big(\V{r}-0.02\big)(\V{tau}),\ 0.04\Big)=\N(0.02,\ 0.04)$$`,'Q 下均值换成 0.04 减 0.02，等于 0.02。'],
  ['sub',String.raw`$$z_1=\frac{\V{lo}-0.02}{0.20}=-0.50,\qquad z_2=\frac{\V{hi}-0.02}{0.20}=0.50$$
   $$Q_A=\Phi(0.50)-\Phi(-0.50)=2(0.6915)-1$$`,'z 等于负 0.5 和 0.5；概率等于 2 倍 Phi(0.5) 减 1。'],
  ['res',String.raw`$$Q_A=0.3830$$`,'Q 下概率 0.3830。'],
  ['curve',{m:0.02,sd:0.20,m2:0.08,a:-0.08,b:0.12,cap:'实线 Q：N(0.02, 0.04)；阴影 = Q(A) ≈ 0.3830'},'Q 下的阴影面积。'],
  ['exam',String.raw`Under $\PP$ the standardised bounds are $\frac{-0.08-0.08}{0.20}=-0.80$ and $\frac{0.12-0.08}{0.20}=0.20$ <b>[2]</b>, so $P_A=\Phi(0.20)-\Phi(-0.80)=0.3674$ <b>[2]</b>. Under $\QQ$ the drift is $r=0.04$: $L\mid\F_t\sim\N(0.02,\ 0.04)$; the bounds are $-0.50$ and $0.50$ <b>[2]</b>, so $Q_A=2(0.6915)-1=0.3830$ <b>[2]</b>.`,'考卷写法，8 分。']]},
 {t:'(c) 价格', qp:'c', p:[
  ['f',String.raw`$$S_X(t)=D\,e^{-r(T-t)}\,\QQ(A\mid\F_t)$$`,'数字期权价格：D 乘折现因子乘 Q 概率。'],
  ['sub',String.raw`$$S_X(0.5)=\V{D}\times e^{-\V{r}\times\V{tau}}\times0.3830=18\times0.96079\times0.3830$$`,'18 乘 e 的负 0.04，再乘 0.3830。'],
  ['res',String.raw`$$S_X(0.5)\approx\text{£}6.62$$`,'约 6.62 镑。'],
  ['txt','<b>分值</b>：公式 3 + 数字 3。','公式 3 分，数字 3 分。']]},
 {t:'(c) 两个解释题', qp:'c', p:[
  ['why','<b>只改 μ 会不会改价格？</b>不会。只改物理漂移会改变 P 下的概率，但 Q 下的分布只用 $r$ 和 $\\sigma$，所以价格不变。','只改 mu，价格不变：Q 下分布只用 r 和 sigma。'],
  ['why','<b>去掉区间端点有没有影响？</b>没有。剩余期限为正时 $L$ 是连续分布，单个点的概率为 0；而且事件只看到期价格，不看路径。','去掉端点没有影响：连续分布单点概率为 0。'],
  ['exam',String.raw`$S_X(t)=18e^{-0.04}(0.3830)\approx\text{£}6.62$. Changing only $\mu$ changes physical probabilities but not the $\QQ$ law, so the price is unchanged <b>[2]</b>. With positive remaining time the log-return law is continuous, so each endpoint has probability zero and excluding them does not change the value; the event concerns $S(T)$ only, not the path <b>[2]</b>.`,'考卷写法，各 2 分。']]}
 ]},
/* ======================================================= 12 */
{id:'m1q5g', ch:'第 4 章 · Mock', star:true, t:'★ Mock 1 Q5 改数字怎么考', src:'讲义 p.25 提示框',
 goal:'老师很可能只改支付里的数字。把支付写成 (S(T) − K)²/c，三问都有通式，直接套。',
 known:[
  {k:'K', y:'K', zh:'支付里减去的数（原题 100）', v:'100'},
  {k:'c', y:'c', zh:'支付里除以的数（原题 100）', v:'100'},
  {k:'s', y:'s', zh:'现在股价', v:'100'},
  {k:'r', y:'r', zh:'利率（例子）', v:'0.05'},
  {k:'sig', y:'\\sigma', zh:'波动率（例子）', v:'0.20'},
  {k:'tau', y:'\\tau', zh:'剩余期限（例子）', v:'1'}],
 keyf:[String.raw`$a=\frac{2\mu+\sigma^2}{c},\ \ b=-\frac{2\mu K}{c}$`, String.raw`$F=\frac{s^2}{c}e^{(r+\sigma^2)\tau}-\frac{2K}{c}s+\frac{K^2}{c}e^{-r\tau}$`],
 steps:[
 {t:'(a) 通式', p:[
  ['sym',[
    [String.raw`g(s)`,'一般的支付函数',String.raw`$\frac{(s-K)^2}{c}$`],
    [String.raw`g'(s)`,'一阶导',String.raw`$\frac{2(s-K)}{c}$`],
    [String.raw`g''(s)`,'二阶导',String.raw`$\frac{2}{c}$`]],'一般支付 s 减 K 的平方除以 c；一阶导 2 乘 s 减 K 除以 c；二阶导 2 除以 c。'],
  ['sub',String.raw`$$\dd Y=\frac{(2\mu+\sigma^2)S^2-2\mu KS}{c}\,\dd t+\frac{2\sigma}{c}S(S-K)\,\dd W$$`,'代入 Itô 合并后，dt 项是 2 mu 加 sigma 方乘 S 方，减 2 mu K S，再除以 c。'],
  ['res',String.raw`$$a=\frac{2\mu+\sigma^2}{c},\qquad b=-\frac{2\mu K}{c}$$`,'所以 a 等于 2 mu 加 sigma 方除以 c，b 等于负 2 mu K 除以 c。'],
  ['sub',String.raw`$$\begin{aligned}&\text{核对原题：}\ K=c=100\ \Rightarrow\ a=\frac{2\mu+\sigma^2}{100},\ \ b=-2\mu\\&\text{例：}\ K=80,\ c=40\ \Rightarrow\ a=\frac{2\mu+\sigma^2}{40},\ \ b=-4\mu\end{aligned}$$`,'原题 K 和 c 都是 100，正好回到原答案。如果改成 K 等于 80、c 等于 40，b 就是负 4 mu。']]},
 {t:'(b) 通式', p:[
  ['res',String.raw`$$\begin{aligned}S(T)&=S(t)\,e^{(\mu-\frac12\sigma^2)\tau+\sigma\Delta W}\quad(\text{不随 }K,c\text{ 变})\\ X(T)&=\frac1c\Big[S(t)\,e^{(\mu-\frac12\sigma^2)\tau+\sigma\Delta W}-K\Big]^2\end{aligned}$$`,'S(T) 的表达式不变；X(T) 只是把 100 换成 K 和 c。'],
  ['why','(b) 问的核心是 $\\dd\\ln S$ 和积分，和支付里的数字无关，所以每次都一样写。','b 问和支付数字无关，每次都一样。']]},
 {t:'(c) 通式', p:[
  ['sub',String.raw`$$\begin{aligned}&\frac{(S-K)^2}{c}=\frac{S^2}{c}-\frac{2K}{c}S+\frac{K^2}{c}\\&\Rightarrow\ F(t,s)=\frac{s^2}{c}e^{(r+\sigma^2)\tau}-\frac{2K}{c}s+\frac{K^2}{c}e^{-r\tau}\end{aligned}$$`,'展开支付，逐项求期望、折现：F 等于 s 方除以 c 乘 e 的 r 加 sigma 方乘 tau，减 2K 除以 c 乘 s，加 K 方除以 c 乘 e 的负 r tau。'],
  ['why','验证 PDE：三组照样各自相消（第一组系数 $-(r+\\sigma^2)+2r+\\sigma^2-r=0$；中间 $-\\frac{2K}{c}$ 那组 $rs$ 抵消；常数组 $rV-rV$），$\\mu$ 不出现。终值：$\\tau=0$ 时等于 $\\frac{(s-K)^2}{c}$。','PDE 一样三组相消，终值等于 s 减 K 的平方除以 c。']]},
 {t:'代数字：F ≈ 4.54', p:[
  ['sub',String.raw`$$\begin{aligned}F&=\frac{\V{s}^2}{\V{c}}e^{(\V{r}+0.04)\times\V{tau}}-\frac{2\times\V{K}}{\V{c}}\times\V{s}+\frac{\V{K}^2}{\V{c}}e^{-\V{r}\times\V{tau}}\\&=100e^{0.09}-200+100e^{-0.05}\end{aligned}$$`,'代数字：100 乘 e 的 0.09，减 200，加 100 乘 e 的负 0.05。'],
  ['sub',String.raw`$$=109.4174-200+95.1229$$`,'109.4174 减 200 加 95.1229。'],
  ['res',String.raw`$$F\approx\text{£}4.54$$`,'约 4.54 镑。'],
  ['sub',String.raw`$$\begin{aligned}\text{复制：}\ \vartheta_1&=F_s=\frac{2s}{c}e^{(r+\sigma^2)\tau}-\frac{2K}{c}=2e^{0.09}-2=0.1883\ \text{股}\\ F-sF_s&=4.54-18.83=-14.29\end{aligned}$$`,'如果再问复制：股数 0.1883，银行现金约负 14.29。']]},
 {t:'自测：换一组数字', p:[
  ['chk',{q:'支付改成 (S(T) − 80)²/40。s = 100，r = 0.05，σ = 0.2，τ = 0.5。求 F（保留两位小数）。',a:'F = (10000/40)e^{0.125} − (160/40)×100 + (6400/40)e^{−0.025} = 283.29 − 400 + 156.05 ≈ £39.34。'},'自测：支付改成 S 减 80 的平方除以 40，求价格。'],
  ['chk',{q:'同一支付，(a) 问的 a 和 b 是什么？',a:'a = (2μ + σ²)/40，b = −2μ×80/40 = −4μ。'},'再自测：a 和 b 是什么？'],
  ['txt','做完可以在右边让 Claude “再换一组数字考我”。','做完可以让右边的 Claude 再出一组数字考你。']]}
 ]},
/* ======================================================= 13  第 5 章 */
{id:'port', ch:'第 5 章 · 基础', t:'权重、组合收益与组合方差', src:'讲义 p.27 · W4 s.5–7',
 goal:'先把“权重”弄清楚，再会算组合的期望收益和方差。第 5 章所有题都从这两条式子出发。',
 known:[
  {k:'Rf', y:'R_f', zh:'银行一期总收益（gross）', v:'1.02'},
  {k:'m1', y:'\\mu_1', zh:'资产 1 期望总收益', v:'1.06'},
  {k:'m2', y:'\\mu_2', zh:'资产 2 期望总收益', v:'1.08'},
  {k:'V11', y:'V_{11}', zh:'资产 1 收益的方差', v:'0.04'},
  {k:'V12', y:'V_{12}', zh:'两资产收益的协方差', v:'0.01'},
  {k:'V22', y:'V_{22}', zh:'资产 2 收益的方差', v:'0.09'},
  {k:'w1', y:'w_1', zh:'例子：投资产 1 的比例', v:'0.5'},
  {k:'w2', y:'w_2', zh:'例子：投资产 2 的比例', v:'0.5'}],
 keyf:[String.raw`$w_0=1-w_1-w_2$`, String.raw`$\mu_p=R_f+w^\top a,\ \ a=\mu-R_f\mathbf 1$`, String.raw`$\sigma_p^2=w_1^2V_{11}+2w_1w_2V_{12}+w_2^2V_{22}$`],
 steps:[
 {t:'权重是什么', p:[
  ['goal','第 5 章换了个角度：价格已经给定，<b>一个投资者该怎么分配财富</b>。第一步先分清“权重”：投到每样东西上的财富<b>比例</b>，不是股数。','第五章讲投资者怎么分配财富。先弄清楚权重：是财富的比例，不是股数。'],
  ['f',String.raw`$$w_j=\frac{\text{投到资产 }j\text{ 的钱}}{\text{总财富 }v},\qquad w_0=1-w_1-w_2$$`,'w j 等于投到资产 j 的钱除以总财富；银行拿剩下的，w0 等于 1 减 w1 减 w2。'],
  ['sym',[
    [String.raw`\Y{w1},\ \Y{w2}`,'投到两只风险资产的财富比例',String.raw`$\V{w1},\ \V{w2}$`],
    [String.raw`w_0`,'放银行的比例 = 剩下的',String.raw`$1-0.5-0.5=0$`],
    [String.raw`w_j\lt 0`,'卖空资产 j','short'],
    [String.raw`w_0\lt 0`,'向银行借钱','borrow'],
    [String.raw`\vartheta_j=\dfrac{v\,w_j}{S_j(0)}`,'持有的股数（不是权重）','—']],'w1、w2 是风险资产的比例，w0 是银行的比例；负数表示卖空或借钱；股数要用金额除以股价。'],
  ['sub',String.raw`$$v=\text{£}7000:\quad \text{资产 1：}7000\times\V{w1}=3500,\quad \text{资产 2：}3500,\quad \text{银行：}7000\times0=0$$`,'例如财富 7000 镑，各投一半，就是各 3500 镑，银行 0。'],
  ['warn','风险权重之和<b>不必</b>等于 1（剩下的在银行）；权重不是股数。','易错：风险权重加起来不一定是 1；权重也不是股数。']]},
 {t:'组合的期望收益', p:[
  ['f',String.raw`$$\begin{aligned}R_p&=w_0R_f+w_1R_1+w_2R_2=R_f+w_1(R_1-R_f)+w_2(R_2-R_f)\\ \mu_p&=R_f+w_1a_1+w_2a_2,\qquad a_j=\mu_j-R_f\end{aligned}$$`,'组合收益等于银行收益，加上每只资产的权重乘它的超额收益。取期望：mu p 等于 R f 加 w1 a1 加 w2 a2，a 是超额期望收益。'],
  ['sym',[
    [String.raw`\Y{Rf}`,'银行一期总收益（无风险）',String.raw`$\V{Rf}$`],
    [String.raw`\Y{m1},\ \Y{m2}`,'风险资产的期望总收益',String.raw`$\V{m1},\ \V{m2}$`],
    [String.raw`a_j=\mu_j-R_f`,'超额期望收益（比银行多赚多少）','excess return'],
    [String.raw`\mu_p`,'组合的期望总收益','—']],'R f 是银行收益 1.02；mu 是两只资产的期望收益；a 是比银行多的部分。'],
  ['sub',String.raw`$$\begin{aligned}a&=(\V{m1}-\V{Rf},\ \V{m2}-\V{Rf})=(0.04,\ 0.06)\\ \mu_p&=\V{Rf}+\V{w1}(0.04)+\V{w2}(0.06)=1.02+0.02+0.03\end{aligned}$$`,'超额收益是 0.04 和 0.06；组合期望收益等于 1.02 加 0.02 加 0.03。'],
  ['res',String.raw`$$\mu_p=1.07\quad(\text{总收益；净收益 }7\%)$$`,'结果 1.07，也就是净收益百分之七。'],
  ['warn','题目里的 $\\mu$、$R_f$ 都是<b>总收益</b>（gross）。1.07 是总收益，净收益才是 7%，别混用。','易错：1.07 是总收益，净收益是 7%。']]},
 {t:'组合的方差', p:[
  ['f',String.raw`$$\sigma_p^2=w^\top Vw=w_1^2V_{11}+2\,w_1w_2V_{12}+w_2^2V_{22}$$`,'组合方差：w1 平方乘 V11，加 2 倍 w1 w2 乘 V12，加 w2 平方乘 V22。'],
  ['sym',[
    [String.raw`V`,'协方差矩阵：行、列都是资产',String.raw`$\begin{pmatrix}V_{11}&V_{12}\\V_{12}&V_{22}\end{pmatrix}$`],
    [String.raw`\Y{V11},\ \Y{V22}`,'各自收益的方差',String.raw`$\V{V11},\ \V{V22}$`],
    [String.raw`\Y{V12}`,'两只资产收益的协方差',String.raw`$\V{V12}$`]],'V 是协方差矩阵；对角线是方差，非对角线是协方差。银行没有风险，不进方差。'],
  ['sub',String.raw`$$\sigma_p^2=(\V{w1})^2(\V{V11})+2(\V{w1})(\V{w2})(\V{V12})+(\V{w2})^2(\V{V22})=0.01+0.005+0.0225$$`,'代入：0.01 加 0.005 加 0.0225。'],
  ['res',String.raw`$$\sigma_p^2=0.0375,\qquad \sigma_p=\sqrt{0.0375}\approx0.1936$$`,'方差 0.0375，标准差约 0.194。'],
  ['warn','交叉项要<b>乘 2</b>；银行没有风险，不进方差。','易错：交叉项乘 2。'],
  ['chk',{q:'同一市场，若 w = (0.6, 0.2)，μp 和 σp² 各是多少？',a:'μp = 1.02 + 0.6×0.04 + 0.2×0.06 = 1.056；σp² = 0.36×0.04 + 2×0.6×0.2×0.01 + 0.04×0.09 = 0.0204。'},'自测：换一组权重算一下。']]}
 ]},
/* ======================================================= 14 */
{id:'mv', ch:'第 5 章 · 基础', t:'均值–方差最优：一阶条件与唯一最大值', src:'讲义 p.27–28 · W4 s.12–19',
 goal:'会写目标函数 J(w)、求一阶条件、一句话说明为什么是唯一最大值，再解出三个权重。Mock 1 Q1 的全部动作。',
 known:[
  {k:'Rf', y:'R_f', zh:'银行总收益', v:'1.02'},
  {k:'a1', y:'a_1', zh:'资产 1 超额期望收益 μ₁ − R_f', v:'0.04'},
  {k:'a2', y:'a_2', zh:'资产 2 超额期望收益 μ₂ − R_f', v:'0.06'},
  {k:'V11', y:'V_{11}', zh:'资产 1 方差', v:'0.04'},
  {k:'V12', y:'V_{12}', zh:'协方差', v:'0.01'},
  {k:'V22', y:'V_{22}', zh:'资产 2 方差', v:'0.09'},
  {k:'g', y:'\\gamma', zh:'风险厌恶系数', v:'2'},
  {k:'v', y:'v', zh:'总财富（£）', v:'7000'}],
 keyf:[String.raw`$J(w)=R_f+w^\top a-\tfrac{\gamma}{2}w^\top Vw$`, String.raw`$\text{FOC: }a=\gamma Vw\ \Rightarrow\ w^*=\tfrac1\gamma V^{-1}a$`, String.raw`$V_{11}>0,\ \det V>0\Rightarrow$ 严格凹，唯一最大`],
 steps:[
 {t:'目标函数 J(w)', p:[
  ['goal','用一个“分数”权衡收益和风险：期望收益越高越好，方差越大扣分越多。','第一步写出目标函数 J。'],
  ['f',String.raw`$$J(w)=\mu_p-\frac{\gamma}{2}\sigma_p^2=R_f+a_1w_1+a_2w_2-\frac{\gamma}{2}\big(V_{11}w_1^2+2V_{12}w_1w_2+V_{22}w_2^2\big)$$`,'J 等于期望收益减去 gamma 除以 2 乘方差。'],
  ['sym',[
    [String.raw`\Y{g}`,'风险厌恶：越大越怕风险',String.raw`$\V{g}$，所以 $\gamma/2=1$`],
    [String.raw`J(w)`,'这个组合的“分数”（也是一种确定性等价）','—'],
    [String.raw`\Y{a1},\ \Y{a2}`,'超额期望收益',String.raw`$\V{a1},\ \V{a2}$`]],'gamma 是 2，所以 gamma 除以 2 等于 1。'],
  ['sub',String.raw`$$J(w)=\V{Rf}+\V{a1}w_1+\V{a2}w_2-\big(\V{V11}w_1^2+0.02\,w_1w_2+\V{V22}w_2^2\big)$$`,'代入：交叉项 2 乘 0.01 等于 0.02。'],
  ['warn','交叉项系数是 $2V_{12}=0.02$，别漏 2；$\\gamma/2$ 要乘到整个方差上。','易错：交叉项的 2 别漏。']]},
 {t:'一阶条件（FOC）', p:[
  ['f',String.raw`$$\frac{\partial J}{\partial w_1}=a_1-\gamma\big(V_{11}w_1+V_{12}w_2\big)=0,\qquad \frac{\partial J}{\partial w_2}=a_2-\gamma\big(V_{12}w_1+V_{22}w_2\big)=0$$`,'对 w1、w2 分别求偏导，令它们等于 0。'],
  ['sub',String.raw`$$\begin{aligned}&0.04-0.08w_1-0.02w_2=0\ \Longleftrightarrow\ 4w_1+w_2=2\\&0.06-0.02w_1-0.18w_2=0\ \Longleftrightarrow\ w_1+9w_2=3\end{aligned}$$`,'代数字后两条方程：4 w1 加 w2 等于 2；w1 加 9 w2 等于 3。两边都除以 0.02 得到整数系数。'],
  ['why','这就是公式表上 $a=\\gamma Vw$ 的两行；写成方程组再解，过程分才拿得到。','这就是公式表上 a 等于 gamma V w 的两行。']]},
 {t:'为什么是唯一最大值', p:[
  ['f',String.raw`$$\nabla^2J=-\gamma V,\qquad V_{11}>0\ \text{且}\ \det V>0\ \Rightarrow\ V\ \text{正定}\ \Rightarrow\ J\ \text{严格凹}$$`,'Hessian 等于负 gamma V；V11 大于 0 且行列式大于 0，V 正定，J 严格凹。'],
  ['sub',String.raw`$$V_{11}=\V{V11}>0,\qquad \det V=\V{V11}\times\V{V22}-(\V{V12})^2=0.0036-0.0001=0.0035>0$$`,'行列式 0.0035 大于 0。'],
  ['exam',String.raw`The objective is a strictly concave quadratic ($V_{11}>0$, $\det V>0$, so the Hessian $-\gamma V$ is negative definite); hence the stationary point is the unique global maximum.`,'考卷写法。'],
  ['txt','官方评分：用直觉解释“负的方差项让 J 在每个方向都向下弯（严格凹）”就能拿这 1 分，不要求严格的 Hessian 证明。','官方说直观解释凹性就能拿满分。']]},
 {t:'解出三个权重', p:[
  ['sub',String.raw`$$\begin{aligned}4w_1+w_2=2\ &\Rightarrow\ w_2=2-4w_1\\ w_1+9(2-4w_1)=3\ &\Rightarrow\ -35w_1=-15\ \Rightarrow\ w_1=\tfrac37,\quad w_2=\tfrac27\\ w_0&=1-\tfrac37-\tfrac27=\tfrac27\end{aligned}$$`,'用第一式解出 w2，代进第二式，得到 w1 等于七分之三，w2 等于七分之二，银行七分之二。'],
  ['res',String.raw`$$w^*=\big(\tfrac37,\ \tfrac27\big),\qquad w_0=\tfrac27$$`,'最优权重七分之三、七分之二，银行七分之二。'],
  ['sub',String.raw`$$\V{v}\times\tfrac27=\text{£}2000\ \text{(银行)},\quad \V{v}\times\tfrac37=\text{£}3000\ \text{(资产 1)},\quad \V{v}\times\tfrac27=\text{£}2000\ \text{(资产 2)}$$`,'换成金额：银行 2000，资产一 3000，资产二 2000。'],
  ['why','验算可用公式表：$w^*=\\tfrac1\\gamma V^{-1}a$。右边 Claude 的计算器能算 inv 和 solve。','可以用公式表的 w 星等于 V 逆乘 a 除以 gamma 来验算。']]},
 {t:'最优组合的期望收益和方差', p:[
  ['sub',String.raw`$$\begin{aligned}\mu_p&=\V{Rf}+\tfrac37(\V{a1})+\tfrac27(\V{a2})=1.02+\tfrac{0.24}{7}\\ \sigma_p^2&=\tfrac{9(\V{V11})+12(\V{V12})+4(\V{V22})}{49}=\tfrac{0.84}{49}\end{aligned}$$`,'期望收益 1.02 加 0.24 除以 7；方差 0.84 除以 49。'],
  ['res',String.raw`$$\mu_p\approx1.0543,\qquad \sigma_p^2\approx0.01714,\qquad J(w^*)=\mu_p-\sigma_p^2\approx1.0371$$`,'期望收益约 1.0543，方差约 0.0171，J 约 1.0371。'],
  ['why','$J\\approx1.0371$ 可以理解成：这个组合相当于确定拿到 1.0371 倍，£7000 相当于确定的 £7260。','J 可以理解成一个确定性等价：7000 镑相当于确定的 7260 镑。']]}
 ]},
/* ======================================================= 15 */
{id:'tang', ch:'第 5 章 · 基础', t:'γ 改变什么：切点组合 T 与最小方差组合 G', src:'讲义 p.28 · W4 s.25–38',
 goal:'知道风险厌恶只改变“买多少”、不改变“买什么”；会算切点组合 T 和全局最小方差组合 G（W9 PS Q2 考过）。',
 known:[
  {k:'Rf', y:'R_f', zh:'银行总收益', v:'1.02'},
  {k:'a1', y:'a_1', zh:'资产 1 超额期望收益', v:'0.04'},
  {k:'a2', y:'a_2', zh:'资产 2 超额期望收益', v:'0.06'},
  {k:'V11', y:'V_{11}', zh:'资产 1 方差', v:'0.04'},
  {k:'V12', y:'V_{12}', zh:'协方差', v:'0.01'},
  {k:'V22', y:'V_{22}', zh:'资产 2 方差', v:'0.09'},
  {k:'g', y:'\\gamma', zh:'新的风险厌恶系数', v:'4'}],
 keyf:[String.raw`$w^*(\gamma')=\tfrac{\gamma}{\gamma'}w^*(\gamma)$`, String.raw`$x_T=\dfrac{w^*}{w_1^*+w_2^*}$`, String.raw`$x_G=\dfrac{V_{22}-V_{12}}{V_{11}+V_{22}-2V_{12}}$`],
 steps:[
 {t:'γ 翻倍：风险权重减半', p:[
  ['f',String.raw`$$w^*=\frac1\gamma V^{-1}a\quad\Rightarrow\quad w^*(4)=\tfrac12\,w^*(2),\qquad \sigma_p^2(4)=\tfrac14\,\sigma_p^2(2)$$`,'w 星和 gamma 成反比：gamma 从 2 变 4，风险权重减半，方差变成四分之一。'],
  ['sub',String.raw`$$w^*(\V{g})=\tfrac12\big(\tfrac37,\ \tfrac27\big)=\big(\tfrac3{14},\ \tfrac17\big),\qquad w_0=1-\tfrac5{14}=\tfrac9{14},\qquad \sigma_p^2=\tfrac14(0.01714)\approx0.00429$$`,'gamma 等于 4：权重十四分之三、七分之一，银行十四分之九，方差约 0.0043。'],
  ['why','$\\gamma$ 只改变风险部分的<b>总量</b>（买多少），不改变风险部分的<b>构成</b>（买什么）。','gamma 只改变买多少，不改变买什么。']]},
 {t:'风险部分的构成 = 切点组合 T', p:[
  ['f',String.raw`$$x_T=\frac{w^*}{w_1^*+w_2^*},\qquad \text{Sharpe}=\frac{\mu_T-R_f}{\sigma_T}$$`,'把风险权重归一化，就是切点组合 T；它的夏普比率最高。'],
  ['sub',String.raw`$$\begin{aligned}x_T&=\frac{(3/7,\ 2/7)}{5/7}=(0.6,\ 0.4)\quad(\gamma=2\text{ 和 }4\text{ 都一样})\\ \mu_T&=\V{Rf}+0.6(\V{a1})+0.4(\V{a2})=1.068,\qquad \sigma_T^2=0.0336,\ \ \sigma_T\approx0.1833\\ \text{Sharpe}_T&=\frac{0.048}{0.1833}\approx0.262\end{aligned}$$`,'两种 gamma 的风险部分都是 0.6、0.4。T 的期望收益 1.068，标准差约 0.183，夏普比率约 0.262。'],
  ['why','<b>两基金分离</b>：信念相同的投资者都持有同一个 T，只是 T 和银行的比例不同（由各自的 γ 决定）。','两基金分离：大家都持有同一个 T，只是和银行的比例不同。']]},
 {t:'全局最小方差组合 G（只投风险资产）', p:[
  ['f',String.raw`$$\min_x\ \sigma^2(x)=x^2V_{11}+2x(1-x)V_{12}+(1-x)^2V_{22}\ \Rightarrow\ x_G=\frac{V_{22}-V_{12}}{V_{11}+V_{22}-2V_{12}}$$`,'只投风险资产，权重 x 和 1 减 x，让方差最小：对 x 求导等于 0。'],
  ['sub',String.raw`$$\begin{aligned}x_G&=\frac{\V{V22}-\V{V12}}{\V{V11}+\V{V22}-2(\V{V12})}=\frac{0.08}{0.11}=\frac8{11}\approx0.727\\ \sigma_G^2&=\frac{64(0.04)+48(0.01)+9(0.09)}{121}=\frac{3.85}{121}\approx0.0318\end{aligned}$$`,'x G 等于十一分之八，约 0.727；方差约 0.0318。'],
  ['res','$G=(\\tfrac8{11},\\ \\tfrac3{11})$：方差 0.0318 比 T 的 0.0336 小，但夏普比率约 0.255 比 T 低。','G 的方差更小，但夏普比率比 T 低。'],
  ['txt','三个组合三个角色：<b>G</b> 只看风险最小；<b>T</b> 夏普比率最高、决定最好的资本配置线；每个投资者的最优点在这条线上，位置由 γ 决定。二阶导 $2(V_{11}+V_{22}-2V_{12})>0$，所以 G 是最小值。','G 方差最小，T 夏普最高，每个人的最优组合由 gamma 决定在线上的位置。']]}
 ]},
/* ======================================================= 16 */
{id:'util', ch:'第 5 章 · 基础', t:'效用与确定性等价（CE）', src:'讲义 p.28–29 · W1 s.41–44',
 goal:'会算期望效用和确定性等价，知道 CE 是到期日的钱、和今天的价格比之前要先折现。Mock 2 Q4(f) 就考这个。',
 known:[
  {k:'y1', y:'y_1', zh:'结果 1（£）', v:'8'},
  {k:'p1', y:'p_1', zh:'结果 1 的真实概率', v:'0.75'},
  {k:'y2', y:'y_2', zh:'结果 2（£）', v:'24'},
  {k:'p2', y:'p_2', zh:'结果 2 的真实概率', v:'0.25'},
  {k:'U', y:'U(y)', zh:'效用函数', v:'\\sqrt y'}],
 keyf:[String.raw`$\EE[U(Y)]=\sum_k p_kU(y_k)$`, String.raw`$U(c)=\EE[U(Y)]\Rightarrow c=U^{-1}\big(\EE[U(Y)]\big)$`, String.raw`今天的个人估值 $=Z(0,1)\times c$`],
 steps:[
 {t:'期望效用', p:[
  ['goal','效用 $U$ 描述偏好：越多越好；凹函数 = 怕风险。','这一课讲效用和确定性等价。'],
  ['f',String.raw`$$\EE^{\PP}[U(Y)]=\sum_k p_k\,U(y_k)$$`,'期望效用：先对每个结果取效用，再按真实概率平均。'],
  ['sym',[
    [String.raw`Y`,'不确定的未来金额','—'],
    [String.raw`\Y{p1},\ \Y{p2}`,'真实（物理）概率',String.raw`$\V{p1},\ \V{p2}$`],
    [String.raw`\Y{U}`,'效用函数（凹 ⇒ 风险厌恶）',String.raw`$\V{U}$`]],'p 是真实概率，U 是效用函数。'],
  ['sub',String.raw`$$\EE[\sqrt Y]=\V{p1}\sqrt{\V{y1}}+\V{p2}\sqrt{\V{y2}}=0.75(2.8284)+0.25(4.8990)=2.1213+1.2247$$`,'代入：0.75 乘根号 8，加 0.25 乘根号 24。'],
  ['res',String.raw`$$\EE[\sqrt Y]\approx3.3461$$`,'期望效用约 3.346。'],
  ['warn','顺序是<b>先取效用，再平均</b>；$\\EE[U(Y)]\\ne U(\\EE[Y])$。','易错：先取效用再平均，不能先平均再取效用。']]},
 {t:'确定性等价 c', p:[
  ['f',String.raw`$$U(c)=\EE[U(Y)]\quad\Longrightarrow\quad c=U^{-1}\big(\EE[U(Y)]\big)$$`,'确定性等价 c：确定拿到 c 和这个赌局一样好。反解效用函数。'],
  ['sub',String.raw`$$\sqrt c=3.3461\ \Rightarrow\ c=3.3461^2\approx11.196,\qquad \EE[Y]=0.75(8)+0.25(24)=12$$`,'根号 c 等于 3.346，c 约 11.20；期望值是 12。'],
  ['res',String.raw`$$c\approx\text{£}11.20\ \lt\ \EE[Y]=\text{£}12$$`,'c 约 11.20，小于期望 12。'],
  ['why','凹效用 ⇒ 风险厌恶 ⇒ $c\\lt\\EE[Y]$。差额 $12-11.20=0.80$ 是这个人愿意为“去掉风险”付出的钱。','凹函数表示怕风险，所以 c 比期望值小。']]},
 {t:'c 是到期日的钱：先折现，再和今天比', p:[
  ['f',String.raw`$$\text{今天的个人估值}=Z(0,1)\times c$$`,'c 是到期日的金额。要和今天的报价比，先乘折现因子。'],
  ['sym',[
    [String.raw`Z(0,1)`,'今天买“1 年后付 1 镑”的价格（折现因子）','—'],
    [String.raw`c`,'到期日（1 时刻）的确定金额','—']],'Z(0,1) 是折现因子。'],
  ['why','先调整风险（取 CE），再调整时间（折现）：<i>adjust for risk, then discount for time</i>。个人 CE 也不是市场价格——市场价格由可交易证券定（第 1 章的 ψ、Q、m）。','先调风险再折现；个人估值也不是市场价格。'],
  ['chk',{q:'若 Z(0,1) = 0.95，上例这个人今天愿意为这个赌局最多付多少？',a:'0.95 × 11.196 ≈ £10.64。'},'自测：折现后今天值多少？']]}
 ]},
/* ======================================================= 17 */
{id:'m1q1', ch:'第 5 章 · Mock', t:'Mock 1 Q1（15 分，均值–方差）', src:'讲义 p.29–30 · Mock 1 解答 p.2–3',
 q:{title:'Mock 1 Q1', marks:'15 分', parts:{
  '':String.raw`An investor allocates wealth between a bank with one-period gross return $R_f=1.02$ and two risky assets. Under $\PP$, the risky gross-return vector has mean and covariance $\mu=\begin{pmatrix}1.07\\1.12\end{pmatrix}$, $V=\begin{pmatrix}0.04&0.02\\0.02&0.16\end{pmatrix}$. The risky weights are $w=(w_1,w_2)^\top$; the bank weight is $w_0=1-w_1-w_2$. Borrowing and short selling are allowed at the same bank rate. The investor maximises $J(w)=\EE^{\PP}[R_p]-\frac\gamma2\Var^{\PP}(R_p)$, with $\gamma=2$.`,
  a:String.raw`Express $J(w)$ in terms of $w$, derive its first-order conditions, and justify why their solution is the unique maximum. <b>[5 marks]</b>`,
  b:String.raw`Find all three optimal weights. Calculate the resulting expected gross return and return variance. <b>[6 marks]</b>`,
  c:String.raw`A second investor has the same beliefs and opportunities but $\gamma=4$. Find the new weights and variance. Does the composition of the risky part change? <b>[4 marks]</b>`}},
 known:[
  {k:'Rf', y:'R_f', zh:'银行总收益', v:'1.02'},
  {k:'m1', y:'\\mu_1', zh:'资产 1 期望总收益', v:'1.07'},
  {k:'m2', y:'\\mu_2', zh:'资产 2 期望总收益', v:'1.12'},
  {k:'V11', y:'V_{11}', zh:'资产 1 方差', v:'0.04'},
  {k:'V12', y:'V_{12}', zh:'协方差', v:'0.02'},
  {k:'V22', y:'V_{22}', zh:'资产 2 方差', v:'0.16'},
  {k:'g', y:'\\gamma', zh:'风险厌恶系数', v:'2'}],
 steps:[
 {t:'(a) 写出 J(w)', qp:'a', p:[
  ['f',String.raw`$$J(w)=R_f+w^\top a-\tfrac{\gamma}{2}\,w^\top Vw,\qquad a=\mu-R_f\mathbf 1$$`,'套目标函数：R f 加 w 乘超额收益，减 gamma 除以 2 乘方差。'],
  ['sub',String.raw`$$a=(\V{m1}-\V{Rf},\ \V{m2}-\V{Rf})=(0.05,\ 0.10),\qquad \tfrac{\gamma}{2}=\tfrac{\V{g}}{2}=1,\qquad 2V_{12}=2(\V{V12})=0.04$$`,'超额收益 0.05 和 0.10；gamma 除以 2 等于 1；交叉项系数 0.04。'],
  ['res',String.raw`$$J(w)=1.02+0.05w_1+0.10w_2-\big(0.04w_1^2+0.04w_1w_2+0.16w_2^2\big)$$`,'写出 J。'],
  ['txt','<b>分值</b>：J 2 分（均值项、方差项各 1）。','J 两分。']]},
 {t:'(a) 一阶条件', qp:'a', p:[
  ['sub',String.raw`$$\begin{aligned}\frac{\partial J}{\partial w_1}&=0.05-0.08w_1-0.04w_2=0\ \Longleftrightarrow\ 4w_1+2w_2=2.5\\ \frac{\partial J}{\partial w_2}&=0.10-0.04w_1-0.32w_2=0\ \Longleftrightarrow\ 2w_1+16w_2=5\end{aligned}$$`,'对 w1 求导：0.05 减 0.08 w1 减 0.04 w2；对 w2 求导：0.10 减 0.04 w1 减 0.32 w2。乘 50 得整数系数。'],
  ['warn','对 $w_1$ 求导时交叉项 $0.04w_1w_2$ 给出 $0.04w_2$；对 $w_2$ 求导时 $0.16w_2^2$ 给出 $0.32w_2$。','注意求导后的系数。'],
  ['txt','<b>分值</b>：一阶条件 2 分（每条 1 分）。','一阶条件两分。']]},
 {t:'(a) 唯一最大值', qp:'a', p:[
  ['sub',String.raw`$$V_{11}=\V{V11}>0,\qquad \det V=\V{V11}\times\V{V22}-(\V{V12})^2=0.0064-0.0004=0.006>0$$`,'V11 大于 0，行列式 0.006 大于 0。'],
  ['exam',String.raw`$R_p=R_f+w^\top(R-R_f\mathbf 1)$, so $J(w)=1.02+0.05w_1+0.10w_2-(0.04w_1^2+0.04w_1w_2+0.16w_2^2)$. The first-order conditions are $4w_1+2w_2=2.5$ and $2w_1+16w_2=5$. The objective is a strictly concave quadratic ($V_{11}>0$, $\det V=0.006>0$, so the Hessian $-2V$ is negative definite), hence the stationary point is the unique global maximum.`,'(a) 的完整考卷写法。'],
  ['txt','<b>分值</b>：凹性 1 分。官方：直觉解释凹性就给满分。(a) 合计 5 分。','凹性一分，a 问共五分。']]},
 {t:'(b) 解出三个权重', qp:'b', p:[
  ['sub',String.raw`$$\begin{aligned}4w_1+2w_2=2.5\ &\Rightarrow\ w_2=1.25-2w_1\\ 2w_1+16(1.25-2w_1)=5\ &\Rightarrow\ -30w_1=-15\ \Rightarrow\ w_1=0.50,\ \ w_2=0.25\\ w_0&=1-0.50-0.25=0.25\end{aligned}$$`,'用第一式解出 w2，代进第二式：w1 等于 0.5，w2 等于 0.25，银行 0.25。'],
  ['res',String.raw`$$w_1=0.50,\qquad w_2=0.25,\qquad w_0=0.25$$`,'三个权重。'],
  ['why','验算：$V^{-1}a=(1,\\ 0.5)$，再除以 $\\gamma=2$，正好是 $(0.5,\\ 0.25)$。','用 V 逆乘 a 除以 gamma 验算。'],
  ['txt','<b>分值</b>：两个风险权重 2 + 银行 1。','风险权重两分，银行一分。']]},
 {t:'(b) 期望收益与方差', qp:'b', p:[
  ['sub',String.raw`$$\begin{aligned}\EE[R_p]&=\V{Rf}+0.50(0.05)+0.25(0.10)=1.07\\ \Var(R_p)&=0.50^2(\V{V11})+2(0.50)(0.25)(\V{V12})+0.25^2(\V{V22})=0.01+0.005+0.01\end{aligned}$$`,'期望收益 1.07；方差 0.01 加 0.005 加 0.01。'],
  ['res',String.raw`$$\EE^{\PP}[R_p]=1.07,\qquad \Var^{\PP}(R_p)=0.025$$`,'期望收益 1.07，方差 0.025。'],
  ['exam',String.raw`Solving: $w_1=0.50$, $w_2=0.25$, $w_0=0.25$. $\EE^{\PP}[R_p]=1.02+0.50(0.05)+0.25(0.10)=1.07$; $\Var^{\PP}(R_p)=0.50^2(0.04)+2(0.50)(0.25)(0.02)+0.25^2(0.16)=0.025$.`,'(b) 考卷写法。'],
  ['warn','1.07 是期望<b>总</b>收益（净 7%），官方特别提醒别把净收益写成总收益。','易错：1.07 是总收益。'],
  ['txt','<b>分值</b>：期望 1 + 方差 2。(b) 合计 6 分。','b 问共六分。']]},
 {t:'(c) γ = 4：新权重、方差、构成', qp:'c', p:[
  ['sub',String.raw`$$w^*(4)=\tfrac12w^*(2):\quad w_1=\tfrac14,\ \ w_2=\tfrac18,\ \ w_0=\tfrac58,\qquad \Var=\tfrac14(0.025)=0.00625$$`,'gamma 翻倍，风险权重减半：四分之一、八分之一，银行八分之五，方差变成四分之一。'],
  ['sub',String.raw`$$\text{构成：}\ \frac{(0.50,\ 0.25)}{0.75}=\Big(\tfrac23,\ \tfrac13\Big)=\frac{(1/4,\ 1/8)}{3/8}$$`,'风险部分归一化后，两种 gamma 都是三分之二、三分之一。'],
  ['exam',String.raw`$w^*(4)=\tfrac12w^*(2)$: $w_1=1/4$, $w_2=1/8$, $w_0=5/8$; variance $\tfrac14(0.025)=0.00625$. The risky part keeps the normalised weights $(2/3,\,1/3)$: risk aversion changes the overall risky exposure, not its composition.`,'(c) 考卷写法，四个点各 1 分。'],
  ['chk',{q:'若 γ = 5，三个权重和方差是多少？',a:'w = (2/5)(0.5, 0.25) = (0.2, 0.1)，w0 = 0.7；方差 = (2/5)² × 0.025 = 0.004。'},'自测：gamma 等于 5 呢？']]}
 ]},
/* ======================================================= 18 */
{id:'m2q4f', ch:'第 5 章 · Mock', t:'Mock 2 Q4(f)（3 分，效用与 CE）', src:'讲义 p.30 · Mock 2 解答 p.10',
 q:{title:'Mock 2 Q4(f)', marks:'3 分', parts:{
  '':String.raw`(Market of Mock 2 Q4: states $(\omega_1,\omega_2,\omega_3)$ with physical probabilities $p=(1/2,1/4,1/4)^\top$; the zero-coupon bond costs $Z(0)=24/25$; the European call on $S_1$ with strike 9 pays $X=(0,0,6)^\top$.)`,
  f:String.raw`An investor evaluates the call's date-1 payoff using $U(x)=\sqrt x$ and the stated physical probabilities, with no additional background wealth. Find her personal certainty equivalent at date 1. If the call is quoted at £2.50 today, would she be willing to buy it? Would she prefer to sell it if she already owned one? Explain briefly. <b>[3 marks]</b>`}},
 known:[
  {k:'X', y:'X', zh:'call 在三个状态的支付', v:'(0,\\ 0,\\ 6)'},
  {k:'p', y:'p', zh:'真实概率', v:'(\\tfrac12,\\ \\tfrac14,\\ \\tfrac14)'},
  {k:'Z', y:'Z(0)', zh:'零息债价格（折现因子）', v:'\\tfrac{24}{25}'},
  {k:'P', y:'\\text{报价}', zh:'今天的报价（£）', v:'2.50'},
  {k:'U', y:'U(x)', zh:'效用函数', v:'\\sqrt x'}],
 steps:[
 {t:'期望效用', qp:'f', p:[
  ['f',String.raw`$$\EE^{\PP}[U(X)]=\sum_k p_k\sqrt{X_k}$$`,'先对每个状态的支付取根号，再按真实概率平均。'],
  ['sub',String.raw`$$\EE[\sqrt X]=\tfrac12\sqrt0+\tfrac14\sqrt0+\tfrac14\sqrt6=\frac{\sqrt6}{4}\approx0.6124$$`,'前两个状态支付 0，只剩四分之一乘根号 6。'],
  ['txt','<b>分值</b>：期望效用 1 分。','一分。']]},
 {t:'确定性等价（1 时刻）', qp:'f', p:[
  ['sub',String.raw`$$\sqrt c=\frac{\sqrt6}{4}\ \Rightarrow\ c=\Big(\frac{\sqrt6}{4}\Big)^2=\frac{6}{16}=\frac38$$`,'反解：c 等于四分之根号六的平方，等于八分之三。'],
  ['res',String.raw`$$c=\text{£}0.375\quad(\text{是 1 时刻的金额})$$`,'c 等于 0.375 镑，是 1 时刻的钱。'],
  ['txt','<b>分值</b>：CE 1 分。','一分。']]},
 {t:'折现，再和今天的报价比', qp:'f', p:[
  ['sub',String.raw`$$Z(0)\times c=\V{Z}\times\tfrac38=\tfrac{9}{25}=\text{£}0.36\ \lt\ \text{£}\V{P}$$`,'乘折现因子二十五分之二十四：0.36 镑，比报价 2.50 低得多。'],
  ['res','她<b>不会买</b>；如果已经持有一份，她<b>更愿意卖掉</b>。','不会买；已经持有的话更愿意卖。'],
  ['exam',String.raw`$\EE^{\PP}[\sqrt X]=\tfrac14\sqrt6$, so $c=(\tfrac14\sqrt6)^2=\tfrac38=\text{£}0.375$ at date 1. Discounting, $Z(0)c=\tfrac{24}{25}\cdot\tfrac38=\text{£}0.36\lt\text{£}2.50$, so she would not buy the call and would prefer to sell one she already owns.`,'考卷写法。'],
  ['warn','CE 是 1 时刻的钱，<b>先折现</b>再和今天比；“愿意卖掉手上的”不等于“愿意裸卖空”。','易错：先折现；愿意卖已有的不等于愿意裸卖空。']]}
 ]},
/* ======================================================= 19 */
{id:'m1q1g', ch:'第 5 章 · Mock', star:true, t:'★ Q1 组合题改数字怎么考', src:'讲义 p.29 套路框',
 goal:'把均值–方差题写成通式：换了 μ、V、γ 也能直接套。最后两道自测题带答案。',
 known:[
  {k:'a1', y:'a_1', zh:'μ₁ − R_f（例子取 Mock 1）', v:'0.05'},
  {k:'a2', y:'a_2', zh:'μ₂ − R_f（例子取 Mock 1）', v:'0.10'},
  {k:'V11', y:'V_{11}', zh:'资产 1 方差', v:'0.04'},
  {k:'V12', y:'V_{12}', zh:'协方差', v:'0.02'},
  {k:'V22', y:'V_{22}', zh:'资产 2 方差', v:'0.16'},
  {k:'g', y:'\\gamma', zh:'风险厌恶', v:'2'}],
 keyf:[String.raw`$w_1=\dfrac{a_1V_{22}-a_2V_{12}}{\gamma\det V},\ \ w_2=\dfrac{a_2V_{11}-a_1V_{12}}{\gamma\det V}$`],
 steps:[
 {t:'一阶条件的通解（克莱姆法则）', p:[
  ['f',String.raw`$$\gamma\begin{pmatrix}V_{11}&V_{12}\\V_{12}&V_{22}\end{pmatrix}\begin{pmatrix}w_1\\w_2\end{pmatrix}=\begin{pmatrix}a_1\\a_2\end{pmatrix}\ \Rightarrow\ w_1=\frac{a_1V_{22}-a_2V_{12}}{\gamma\det V},\ \ w_2=\frac{a_2V_{11}-a_1V_{12}}{\gamma\det V}$$`,'一阶条件就是 gamma V w 等于 a。两元方程组用克莱姆法则直接写出解。'],
  ['sub',String.raw`$$\text{核对 Mock 1：}\ w_1=\frac{\V{a1}(\V{V22})-\V{a2}(\V{V12})}{\V{g}(0.006)}=\frac{0.006}{0.012}=0.5,\quad w_2=\frac{\V{a2}(\V{V11})-\V{a1}(\V{V12})}{0.012}=0.25$$`,'代 Mock 1 的数字核对：正好是 0.5 和 0.25。'],
  ['warn','考卷上仍要写出 $J(w)$ 和两条一阶条件（过程分）；通式用来快速得到和核对答案。','考卷上还是要写 J 和一阶条件，通式用来核对。']]},
 {t:'换 γ、算收益方差的通式', p:[
  ['f',String.raw`$$w^*(\gamma')=\frac{\gamma}{\gamma'}\,w^*(\gamma),\qquad \sigma_p^2(\gamma')=\Big(\frac{\gamma}{\gamma'}\Big)^2\sigma_p^2(\gamma),\qquad \mu_p=R_f+a_1w_1+a_2w_2$$`,'换 gamma：权重按 gamma 之比缩放，方差按比的平方缩放；构成不变。'],
  ['why','所以 (c) 问永远可以一句话：“权重乘 $\\gamma/\\gamma\'$、方差乘它的平方、风险部分构成不变”。','c 问永远是一句话：缩放权重，方差乘平方，构成不变。']]},
 {t:'自测 1：一道新的组合题', p:[
  ['chk',{q:'R_f = 1.01，μ = (1.05, 1.09)，V = [[0.04, 0.02], [0.02, 0.08]]，γ = 2。求三个权重、μp、σp²，并说明唯一最大。',a:'a = (0.04, 0.08)；det V = 0.0028 > 0 且 V11 > 0 ⇒ 严格凹、唯一最大。FOC：0.04 = 2(0.04w1 + 0.02w2)，0.08 = 2(0.02w1 + 0.08w2) ⇒ w1 = 2/7 ≈ 0.2857，w2 = 3/7 ≈ 0.4286，w0 = 2/7。μp ≈ 1.0557，σp² = 1.12/49 ≈ 0.02286。'},'自测一：一道新的组合题。']]},
 {t:'自测 2：一道新的效用题', p:[
  ['chk',{q:'三个状态支付 X = (0, 4, 9)，真实概率 (1/2, 1/4, 1/4)，U(x) = √x，Z(0) = 0.95，今天报价 £1.80。求 1 时刻的 CE、今天的个人估值，要不要买？',a:'E[√X] = ¼·2 + ¼·3 = 1.25；c = 1.25² = £1.5625（1 时刻）；今天值 0.95 × 1.5625 ≈ £1.484 < 1.80 ⇒ 不买（已持有则更愿意卖）。'},'自测二：一道新的效用题。'],
  ['txt','做完可以在右边让 Claude “再换一组数字考我”，或者把做错的点“做错了 → 记入错题本”。','做完可以让 Claude 再出题。']]}
 ]},
/* ======================================================= 20  第 6 章 */
{id:'ret', ch:'第 6 章 · 基础', t:'收益：总收益、净收益、对数收益、实际收益、换汇', src:'讲义 p.31 · W1 s.4–16 · W1 PS Q1',
 goal:'第 6 章的公式都<b>不在公式表上</b>，要背，但都很短。先从“收益”的几种写法开始。',
 known:[
  {k:'P0', y:'P_0', zh:'买入价（£）', v:'80'},
  {k:'D', y:'D', zh:'一年后收到的股息（£）', v:'6'},
  {k:'P1', y:'P_1', zh:'一年后卖出价（£）', v:'78'},
  {k:'pi', y:'\\pi', zh:'通胀率', v:'0.03'},
  {k:'e0', y:'e_{0}', zh:'期初汇率 USD/GBP', v:'1.25'},
  {k:'e1', y:'e_{1}', zh:'期末汇率 USD/GBP', v:'1.20'}],
 keyf:[String.raw`$R=\dfrac{\text{期末总收入}}{\text{期初成本}},\ r=R-1,\ r^{cc}=\ln R$`, String.raw`$R_{real}=\dfrac{R_{nom}}{1+\pi}$`, String.raw`$R_{home}=R_{foreign}\dfrac{e_{end}}{e_{start}}$`],
 steps:[
 {t:'总收益与净收益', p:[
  ['f',String.raw`$$R=\frac{\text{期末总收入（含股息）}}{\text{期初成本}},\qquad r=R-1$$`,'总收益 R 等于期末所有收入除以期初成本；净收益 r 等于 R 减 1。'],
  ['sym',[
    [String.raw`R`,'总收益（gross return），是一个比率','—'],
    [String.raw`r`,'净收益（net return）','—'],
    [String.raw`\Y{D}`,'股息也算期末收入',String.raw`$\V{D}$`]],'R 是总收益，r 是净收益；股息也要算进去。'],
  ['sub',String.raw`$$R=\frac{\V{P1}+\V{D}}{\V{P0}}=\frac{84}{80}=1.05,\qquad r=5\%$$`,'78 加 6 等于 84，除以 80，等于 1.05。'],
  ['warn','收益是<b>比率</b>，利润是<b>金额</b>（这里利润 £4）。','易错：收益是比率，利润是金额。']]},
 {t:'对数收益（连续复利收益）', p:[
  ['f',String.raw`$$r^{cc}=\ln R,\qquad R_{0,2}=R_{0,1}R_{1,2}\ \Rightarrow\ r^{cc}_{0,2}=r^{cc}_{0,1}+r^{cc}_{1,2}$$`,'对数收益等于 ln R。总收益相乘，对数收益相加。'],
  ['sub',String.raw`$$r^{cc}=\ln1.05\approx0.0488=4.88\%$$`,'ln 1.05 约 0.0488。'],
  ['why','对数收益可以直接相加，所以第 3 章 GBM 里用的都是对数收益 $L=\\ln(S_T/S_t)$。','对数收益可以相加，这也是第三章用对数收益的原因。']]},
 {t:'实际收益（扣掉通胀）', p:[
  ['f',String.raw`$$R_{real}=\frac{R_{nom}}{1+\pi}$$`,'实际总收益等于名义总收益除以 1 加通胀率。'],
  ['sub',String.raw`$$R_{real}=\frac{1.05}{1+\V{pi}}=\frac{1.05}{1.03}\approx1.01942\ \Rightarrow\ r_{real}\approx1.94\%$$`,'1.05 除以 1.03，实际净收益约 1.94%。'],
  ['warn','$r_{nom}-\\pi=2\\%$ 只是<b>近似</b>，会偏高；考试按除法算。','易错：直接相减只是近似。']]},
 {t:'换汇后的收益', p:[
  ['f',String.raw`$$R_{home}=R_{foreign}\times\frac{e_{end}}{e_{start}}$$`,'本币收益等于外币收益乘以期末汇率除以期初汇率。'],
  ['sym',[
    [String.raw`\Y{e0},\ \Y{e1}`,'每 1 英镑值多少美元（USD/GBP）',String.raw`$\V{e0}\to\V{e1}$`]],'汇率从 1.25 变成 1.20，英镑贬值。'],
  ['sub',String.raw`$$R_{USD}=1.05\times\frac{\V{e1}}{\V{e0}}=1.05\times0.96=1.008$$`,'美元投资者：1.05 乘 0.96，等于 1.008。'],
  ['res','美元投资者的净收益只有 0.8%：英镑贬值吃掉了大部分收益。','美元投资者只赚 0.8%。']]}
 ]},
/* ======================================================= 21 */
{id:'comp', ch:'第 6 章 · 基础', t:'复利换算：名义、有效、连续复利', src:'讲义 p.31–32 · W1 s.14 · W1 PS Q4',
 goal:'同一个“8%”在不同复利频率下代表不同的增长。会在名义年利率、有效年利率、连续复利之间换算。',
 known:[
  {k:'A', y:'A', zh:'本金（£）', v:'100'},
  {k:'j', y:'j', zh:'名义年利率', v:'0.08'},
  {k:'n', y:'n', zh:'每年复利次数（按月）', v:'12'},
  {k:'T', y:'T', zh:'年数', v:'2'}],
 keyf:[String.raw`$R_{0,T}=\big(1+\tfrac jn\big)^{nT}$`, String.raw`$r_{eff}=\big(1+\tfrac jn\big)^n-1$`, String.raw`连续复利年利率 $=\dfrac{\ln R_{0,T}}{T}$`],
 steps:[
 {t:'名义年利率按 n 次复利', p:[
  ['f',String.raw`$$\text{每期利率}=\frac jn,\qquad R_{0,T}=\Big(1+\frac jn\Big)^{nT}$$`,'名义年利率 j 每年复利 n 次：每期利率 j 除以 n，T 年共 n 乘 T 期。'],
  ['sym',[
    [String.raw`\Y{j}`,'报出来的名义年利率',String.raw`$\V{j}$`],
    [String.raw`\Y{n}`,'每年复利几次',String.raw`$\V{n}$`],
    [String.raw`\Y{T}`,'年数',String.raw`$\V{T}$`]],'j 是 8%，按月复利 n 是 12，两年。'],
  ['sub',String.raw`$$\V{A}\times\Big(1+\frac{\V{j}}{\V{n}}\Big)^{\V{n}\times\V{T}}=100\times(1.006667)^{24}$$`,'100 乘 1.006667 的 24 次方。'],
  ['res',String.raw`$$\text{两年后余额}\approx\text{£}117.29$$`,'约 117.29 镑。']]},
 {t:'有效年利率', p:[
  ['f',String.raw`$$r_{eff}=\Big(1+\frac jn\Big)^n-1$$`,'有效年利率：一年真正涨了多少。'],
  ['sub',String.raw`$$r_{eff}=\Big(1+\frac{0.08}{12}\Big)^{12}-1\approx0.0830$$`,'1.006667 的 12 次方减 1，约 8.30%。'],
  ['res','有效年利率 ≈ 8.30%，比报出来的 8% 高。','有效年利率约 8.30%。']]},
 {t:'连续复利年利率', p:[
  ['f',String.raw`$$\text{连续复利年利率}=\frac{\ln R_{0,T}}{T}=n\ln\Big(1+\frac jn\Big)$$`,'连续复利年利率等于 ln R 除以年数。'],
  ['sub',String.raw`$$12\ln\Big(1+\frac{0.08}{12}\Big)\approx0.0797=7.97\%;\qquad \text{若连续复利 }8\%:\ 100e^{0.08\times2}\approx117.35$$`,'12 乘 ln(1.006667)，约 7.97%。如果是连续复利 8%，两年后是 117.35，和按月复利不是同一笔投资。'],
  ['warn','同一个“8%”：按月复利 ⇒ 117.29，连续复利 ⇒ 117.35。题目必须说清复利方式。','易错：同样写 8%，复利方式不同，结果不同。'],
  ['chk',{q:'名义年利率 6%，按季度复利，£200 存 3 年，余额和有效年利率各是多少？',a:'200 × (1.015)^12 ≈ £239.12；有效年利率 = 1.015⁴ − 1 ≈ 6.14%。'},'自测：按季度复利。']]}
 ]},
/* ======================================================= 22 */
{id:'zero', ch:'第 6 章 · 基础', t:'零息债、折现因子与零息收益率曲线', src:'讲义 p.32 · W1 s.22–28',
 goal:'会用零息债价格（折现因子）给一串确定的现金流定价、写复制组合，并算零息收益率、判断曲线斜率。',
 known:[
  {k:'C1', y:'C_1', zh:'第 1 年现金流（票息）', v:'5'},
  {k:'C2', y:'C_2', zh:'第 2 年现金流（票息 + 本金）', v:'105'},
  {k:'Z1', y:'Z(0,1)', zh:'1 年期零息债价格', v:'0.96'},
  {k:'Z2', y:'Z(0,2)', zh:'2 年期零息债价格', v:'0.91'}],
 keyf:[String.raw`$P_0=\sum_iC_i\,Z(0,T_i)$`, String.raw`$Z(0,T)=e^{-y_TT}\iff y_T=-\dfrac{\ln Z(0,T)}{T}$`],
 steps:[
 {t:'零息债 = 折现因子', p:[
  ['f',String.raw`$$Z(t,T)=\text{今天买“}T\text{ 时付 £1”的价格},\qquad PV_t(C)=C\cdot Z(t,T)$$`,'零息债 Z(t,T)：今天买一张到 T 付 1 镑的债券要多少钱。它就是折现因子。'],
  ['sym',[
    [String.raw`\Y{Z1}`,'1 年后的 £1 今天值多少',String.raw`$\V{Z1}$`],
    [String.raw`\Y{Z2}`,'2 年后的 £1 今天值多少',String.raw`$\V{Z2}$`]],'1 年期 0.96，2 年期 0.91。'],
  ['why','每个日期的钱用<b>它自己日期</b>的折现因子；零息债没有违约风险、中间不付钱。','每笔钱用它自己日期的折现因子。']]},
 {t:'附息债价格与复制', p:[
  ['f',String.raw`$$P_0=\sum_iC_i\,Z(0,T_i)\qquad(\text{复制：买 }C_i\text{ 份 }T_i\text{ 期零息债})$$`,'附息债价格等于每笔现金流乘它的折现因子再相加。复制它：每个日期买对应份数的零息债。'],
  ['sym',[
    [String.raw`\Y{C1}`,'第 1 年的票息',String.raw`$\V{C1}$`],
    [String.raw`\Y{C2}`,'第 2 年：票息 + 本金',String.raw`$\V{C2}$`]],'第一年 5，第二年 105，已经含了本金。'],
  ['sub',String.raw`$$P_0=\V{C1}(\V{Z1})+\V{C2}(\V{Z2})=4.80+95.55$$`,'5 乘 0.96 加 105 乘 0.91。'],
  ['res',String.raw`$$P_0=\text{£}100.35;\quad \text{复制：买 5 份 1 年期零息债 + 105 份 2 年期零息债}$$`,'价格 100.35；复制组合是 5 份一年期和 105 份两年期零息债。'],
  ['warn','最后一笔 105 <b>已含本金</b>，别再加 100；两个日期不能用同一个折现因子。','易错：105 已含本金。']]},
 {t:'零息收益率与收益率曲线', p:[
  ['f',String.raw`$$Z(0,T)=e^{-y_TT}\quad\Longleftrightarrow\quad y_T=-\frac{\ln Z(0,T)}{T}$$`,'零息收益率（连续复利）：Z 等于 e 的负 y T 次方，所以 y 等于负 ln Z 除以 T。'],
  ['sub',String.raw`$$y_1=-\ln\V{Z1}\approx4.08\%,\qquad y_2=-\tfrac12\ln\V{Z2}\approx4.72\%$$`,'一年期约 4.08%，两年期约 4.72%。'],
  ['res','$y_2>y_1$：零息收益率曲线<b>向上倾斜</b>。','两年期更高，曲线向上倾斜。'],
  ['why','收益率曲线比较的是<b>同一天</b>不同期限的收益率，不是一只债券在不同日期的收益。','曲线比较的是同一天的不同期限。']]}
 ]},
/* ======================================================= 23 */
{id:'ytm', ch:'第 6 章 · 基础', t:'到期收益率 YTM：二次方程取正根', src:'讲义 p.32–33 · W9 s.4',
 goal:'用一个常数年利率解释债券价格：写出方程，两期时变成二次方程，取正根，再换成连续复利。',
 known:[
  {k:'P0', y:'P_0', zh:'债券价格（上一课算的）', v:'100.35'},
  {k:'C1', y:'C_1', zh:'第 1 年现金流', v:'5'},
  {k:'C2', y:'C_2', zh:'第 2 年现金流', v:'105'}],
 keyf:[String.raw`$P_0=\dfrac{C_1}{1+Y}+\dfrac{C_2}{(1+Y)^2}$`, String.raw`$R=\dfrac{C_1+\sqrt{C_1^2+4P_0C_2}}{2P_0},\ \ y=\ln R$`],
 steps:[
 {t:'YTM 的定义', p:[
  ['f',String.raw`$$P_0=\sum_i\frac{C_i}{(1+Y)^{T_i}},\qquad y=\ln(1+Y)$$`,'到期收益率 Y：所有现金流用同一个年利率折现后等于价格。连续复利版本 y 等于 ln(1 加 Y)。'],
  ['sym',[
    [String.raw`Y`,'年复利到期收益率','yield to maturity'],
    [String.raw`y`,'等价的连续复利年收益率','—'],
    [String.raw`\Y{P0}`,'债券现在的价格',String.raw`$\V{P0}$`]],'Y 是年复利 YTM，y 是连续复利版本。'],
  ['why','票面利率（5%）、YTM、零息收益率是三样不同的东西。','票面利率、YTM、零息收益率是三样东西。']]},
 {t:'两期：变成二次方程，取正根', p:[
  ['f',String.raw`$$R=1+Y>0:\quad P_0R^2-C_1R-C_2=0\ \Rightarrow\ R=\frac{C_1+\sqrt{C_1^2+4P_0C_2}}{2P_0}$$`,'令 R 等于 1 加 Y，两边乘 R 方，得到二次方程，取正根。'],
  ['sub',String.raw`$$\V{P0}R^2-\V{C1}R-\V{C2}=0\ \Rightarrow\ R=\frac{5+\sqrt{25+4(100.35)(105)}}{2(100.35)}=\frac{5+\sqrt{42172}}{200.7}\approx1.048123$$`,'代数字：根号下 25 加 42147，等于 42172；R 约 1.048123。'],
  ['res',String.raw`$$Y\approx4.81\%,\qquad y=\ln R\approx4.70\%$$`,'Y 约 4.81%，y 约 4.70%。'],
  ['warn','取<b>正根</b>（负根不能当增长因子）；用<b>未舍入</b>的 $R$ 取对数。','易错：取正根，用没舍入的 R 取对数。']]},
 {t:'YTM 和零息收益率的关系', p:[
  ['sub',String.raw`$$y_1\approx4.08\%\ \lt\ y\approx4.70\%\ \lt\ y_2\approx4.72\%$$`,'YTM 4.70% 落在两个零息收益率之间。'],
  ['why','YTM 相当于各期零息收益率的“加权平均”：这只债的钱大部分在第 2 年（105），所以 YTM 很靠近 $y_2$。','YTM 像零息收益率的加权平均，大部分钱在第二年，所以靠近两年期。'],
  ['chk',{q:'用 R ≈ 1.048123 验算：5/R + 105/R² 是否等于 100.35？',a:'5/1.048123 ≈ 4.7704，105/1.048123² ≈ 95.5796，合计 ≈ 100.35 ✓。'},'自测：把 R 代回去验算价格。']]}
 ]},
/* ======================================================= 24 */
{id:'m2q1', ch:'第 6 章 · Mock', t:'Mock 2 Q1（15 分，债券）', src:'讲义 p.33 · Mock 2 解答 p.2–3',
 q:{title:'Mock 2 Q1', marks:'15 分', parts:{
  '':String.raw`At date 0, default-free zero-coupon bonds paying £1 at years 1 and 2 cost $Z(0,1)=0.97$, $Z(0,2)=0.92$. A separate default-free coupon bond pays £5 at year 1 and £105 at year 2. Trading is frictionless, and there are no other payments.`,
  a:String.raw`Calculate the coupon bond's no-arbitrage price. State the zero-coupon holdings that replicate its dated payments. <b>[5 marks]</b>`,
  b:String.raw`Find the annually compounded yield to maturity $Y$ of this coupon bond and its equivalent continuously compounded annual yield $y$. Show the equation and the admissible root. <b>[5 marks]</b>`,
  c:String.raw`Calculate the one- and two-year continuously compounded zero yields. Describe the slope of this zero-yield curve. <b>[5 marks]</b>`}},
 known:[
  {k:'Z1', y:'Z(0,1)', zh:'1 年期零息债价格', v:'0.97'},
  {k:'Z2', y:'Z(0,2)', zh:'2 年期零息债价格', v:'0.92'},
  {k:'C1', y:'C_1', zh:'附息债第 1 年支付', v:'5'},
  {k:'C2', y:'C_2', zh:'附息债第 2 年支付（含本金）', v:'105'}],
 steps:[
 {t:'(a) 复制持仓与价格', qp:'a', p:[
  ['f',String.raw`$$P_0=C_1Z(0,1)+C_2Z(0,2)$$`,'价格等于两笔现金流各乘自己的折现因子。'],
  ['sub',String.raw`$$P_0=\V{C1}(\V{Z1})+\V{C2}(\V{Z2})=4.85+96.60$$`,'5 乘 0.97 加 105 乘 0.92。'],
  ['res',String.raw`$$P_0=\text{£}101.45$$`,'价格 101.45 镑。'],
  ['exam',String.raw`Buy 5 units of the year-1 zero and 105 units of the year-2 zero; these pay exactly £5 and £105. Price $P_0=5(0.97)+105(0.92)=\text{£}101.45$.`,'考卷写法。'],
  ['txt','<b>分值</b>：持仓 2 + 支付对上 1 + 价格 2。官方：105 已含本金，别再加 100，也别用一个折现因子折两期。','a 问五分。']]},
 {t:'(b) 写方程，取正根', qp:'b', p:[
  ['f',String.raw`$$R=1+Y>0:\quad P_0=\frac{C_1}{R}+\frac{C_2}{R^2}\ \Longleftrightarrow\ P_0R^2-C_1R-C_2=0$$`,'令 R 等于 1 加 Y，写出方程，乘 R 方变成二次方程。'],
  ['sub',String.raw`$$101.45R^2-\V{C1}R-\V{C2}=0\ \Rightarrow\ R=\frac{5+\sqrt{25+4(101.45)(105)}}{2(101.45)}=\frac{5+\sqrt{42634}}{202.9}\approx1.042287$$`,'根号下 25 加 42609，等于 42634；R 约 1.042287。'],
  ['txt','<b>分值</b>：方程 2 + 正根 1。负根不能当增长因子（inadmissible）。','方程两分，正根一分。']]},
 {t:'(b) Y 和 y', qp:'b', p:[
  ['sub',String.raw`$$Y=R-1\approx4.23\%,\qquad y=\ln R=\ln1.042287\approx4.14\%$$`,'Y 约 4.23%，y 等于 ln R 约 4.14%。'],
  ['exam',String.raw`With $R=1+Y>0$: $101.45R^2-5R-105=0$. The positive root is $R=\frac{5+\sqrt{25+4(101.45)(105)}}{2(101.45)}=1.042287$, so $Y=4.23\%$ and $y=\ln R=4.14\%$ per year. The negative root is inadmissible as a gross accumulation factor.`,'考卷写法。'],
  ['warn','用<b>未舍入</b>的 $R$ 取对数。','用没舍入的 R 取对数。'],
  ['txt','<b>分值</b>：Y 1 + y 1。(b) 合计 5 分。','b 问五分。']]},
 {t:'(c) 零息收益率与斜率', qp:'c', p:[
  ['f',String.raw`$$y_T=-\frac{\ln Z(0,T)}{T}$$`,'零息收益率等于负 ln Z 除以 T。'],
  ['sub',String.raw`$$y_1=-\ln\V{Z1}\approx3.05\%,\qquad y_2=-\tfrac12\ln\V{Z2}\approx4.17\%$$`,'一年期 3.05%，两年期 4.17%。'],
  ['res','$y_2>y_1$：零息收益率曲线向上倾斜（upward-sloping）。','曲线向上倾斜。'],
  ['exam',String.raw`$y_1=-\ln0.97=3.05\%$, $y_2=-\tfrac12\ln0.92=4.17\%$ per year; the zero-yield curve slopes upward.`,'考卷写法。'],
  ['txt','<b>分值</b>：两个收益率 4 + 斜率 1。全题 15 分。','c 问五分，全题十五分。']]},
 {t:'自测：换一组数字', p:[
  ['chk',{q:'Z(0,1) = 0.96，Z(0,2) = 0.90，附息债第 1 年付 6、第 2 年付 106。求价格、Y、y、两个零息收益率和斜率。',a:'P0 = 6(0.96) + 106(0.90) = £101.16；101.16R² − 6R − 106 = 0 ⇒ R ≈ 1.053728，Y ≈ 5.37%，y ≈ 5.23%；y1 = −ln0.96 ≈ 4.08%，y2 = −½ln0.90 ≈ 5.27%，向上倾斜。'},'自测：换一组数字做一遍。']]}
 ]},
/* ======================================================= 25 */
{id:'w1q3', ch:'第 6 章 · PS 同类题', t:'W1 PS Q3（和 Mock 2 Q1 同类）', src:'讲义 p.33–34 · W1 Solutions',
 q:{title:'W1 Problem Set Q3', marks:'练习', parts:{
  '':String.raw`A default-free two-year bond has face value GBP 100 and pays an annual coupon of GBP 4 at the end of each year. The safe rates are $r(0)=4\%$ for year 1 and $r(1)=6\%$ for year 2, both known today. There are no fees or taxes.`,
  a:String.raw`Write the bond's total payment at each date. Calculate the unit-face zero-coupon prices $Z(0,1)$ and $Z(0,2)$, then use them to find the coupon bond's price $P_0$.`,
  b:String.raw`Calculate the continuously compounded annual zero yields at one and two years. Is the zero-yield curve upward- or downward-sloping between these maturities? Explain why this comparison is across maturities, not across calendar dates.`,
  c:String.raw`Find the bond's annually compounded yield to maturity $Y$ and its equivalent continuously compounded annual yield $y$. Use $R=1+Y>0$ to obtain a quadratic equation, and check the price using the positive root. Use the unrounded $P_0$ from (a).`}},
 known:[
  {k:'c', y:'c', zh:'每年票息（£）', v:'4'},
  {k:'F', y:'F', zh:'面值（£）', v:'100'},
  {k:'r0', y:'r(0)', zh:'第 1 年利率', v:'0.04'},
  {k:'r1', y:'r(1)', zh:'第 2 年利率', v:'0.06'}],
 steps:[
 {t:'(a) 现金流与两个折现因子', qp:'a', p:[
  ['sub',String.raw`$$\text{第 1 年：}\V{c},\qquad \text{第 2 年：}\V{c}+\V{F}=104$$`,'第一年付 4，第二年付 4 加 100 等于 104。'],
  ['f',String.raw`$$B(1)=1+r(0),\quad B(2)=\big(1+r(0)\big)\big(1+r(1)\big),\qquad Z(0,T)=\frac1{B(T)}$$`,'银行账户：第一年乘 1.04，第二年再乘 1.06；折现因子是它的倒数。'],
  ['sub',String.raw`$$Z(0,1)=\frac1{1.04}\approx0.961538,\qquad Z(0,2)=\frac1{1.04\times1.06}=\frac1{1.1024}\approx0.907112$$`,'Z(0,1) 约 0.9615，Z(0,2) 等于 1 除以 1.1024，约 0.9071。'],
  ['warn','第 2 年用 $1.04\\times1.06$，<b>不是</b> $1.06^2$。','易错：第二年是 1.04 乘 1.06，不是 1.06 平方。']]},
 {t:'(a) 价格', qp:'a', p:[
  ['sub',String.raw`$$P_0=4\,Z(0,1)+104\,Z(0,2)=3.846154+94.339623$$`,'4 乘 0.9615 加 104 乘 0.9071。'],
  ['res',String.raw`$$P_0\approx\text{£}98.19\quad(\text{保留 }98.185776\text{ 给 (c) 用})$$`,'价格约 98.19 镑，后面用未舍入的值。']]},
 {t:'(b) 零息收益率与斜率', qp:'b', p:[
  ['sub',String.raw`$$y_1=\ln1.04\approx3.92\%,\qquad y_2=\tfrac12\ln1.1024\approx4.87\%$$`,'一年期 3.92%，两年期 4.87%。'],
  ['res','$y_2>y_1$：曲线向上倾斜。两个价格都是<b>今天</b>观察到的，所以比较的是不同<b>期限</b>，不是不同日期。','曲线向上；比较的是同一天的不同期限。']]},
 {t:'(c) YTM：二次方程取正根，再验算', qp:'c', p:[
  ['sub',String.raw`$$P_0R^2-4R-104=0\ \Rightarrow\ R=\frac{4+\sqrt{16+416P_0}}{2P_0}\approx1.049754$$`,'二次方程，取正根，R 约 1.049754。'],
  ['res',String.raw`$$Y\approx4.98\%,\qquad y=\ln R\approx4.86\%;\qquad \text{验算：}\frac4R+\frac{104}{R^2}\approx98.19\ \checkmark$$`,'Y 约 4.98%，y 约 4.86%，代回去验算价格正确。'],
  ['why','和 Mock 2 Q1 是同一个套路：现金流 → 折现因子 → 价格 → 零息收益率 → YTM 二次方程。区别只在折现因子要从两年的利率自己算出来。','和 Mock 2 Q1 同一个套路，只是折现因子要自己算。']]}
 ]}
];

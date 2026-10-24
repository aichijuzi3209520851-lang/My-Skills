# 实施全流程：五层光学模型 → 落地九步

## 前置检查

1. **平台能力矩阵**（详见 platforms.md）：
   - 微信小程序 WebView：支持 `-webkit-backdrop-filter`（iOS/DevTools 完整，安卓 X5 部分支持）→ blur 只能当第五层增强，1~4 层必须独立成立。
   - Web：Chrome/Firefox/Safari 均支持 `backdrop-filter`（Safari 需 `-webkit-` 前缀）。
   - Skyline（小程序新渲染器）/ 原生导航栏：未实证，勿直接套用。
2. **术语**：「画布」= 页面根背景层；「面板」= 玻璃容器；「接管」= 不改业务类名、用选择器把既有容器变玻璃；「分档」= regular（常规玻璃）/ strong（兜底强玻璃）/ hero（首页大卡玻璃）。

## 第一步：主题 token 表

- 多主题工程：新主题的键集合与既有主题**同集合同序**（写探针脚本断言 `sameSet && sameOrder`）。
- **派生 token 必须是字面值**。小程序 WXSS 中 `page{}` 里的 `var()` 在解析期固化，继承不响应运行时切换 → 主题以 inline style 注入时，串里直接写 `rgba(...)`/`px` 字面值，禁止 `var()` 引用其他变量。
- 参数分档结构（见 assets/glass-tuning.template.js）：
  - `__default`：所有玻璃项 null/'none' → 旧主题渲染路径逐像素不变（恒等降级）。
  - 每个玻璃主题一档：fillAlpha / strongAlpha / blur / 厚度五项 / outer / specular / refract / aura / hero 四项。
- 判断「是否玻璃档」用 `tune.rim === null`，不要用真值判断（`'none'` 是真值，`||` 会失效）。

## 第二步：aura 环境光层

作用：给 backdrop-filter 提供可折射内容。**没有 aura 就没有玻璃**。

配方（浅档示例，深档见 parameters.md）：
```
4 层小白光尘（半径 2.2%~3%，衰减 58%）
+ 4 层大散景色盘（半径 26%~36% 视口，alpha 0.5~0.8，55% 处快速收尾形成可见球边）
+ 1 层带色底 linear-gradient（队尾）
```

坐标陷阱（关键）：
- `radial-gradient(26% 12% at 20% 32%, ...)` 中前两个百分数是**椭圆的横向/纵向半径**（相对宽/高），不是中心坐标也不是结束位置。
- 想要**圆形**光球：纵向半径 = 横向半径 × (屏宽/屏高)。竖屏 ≈ ×0.46（390×844）。生成器 assets/aura-bokeh-generator.js 已内置该修正（ASPECT 参数）。
- 底色渐变必须放 aura 串的**队尾**：`background-image` 第一层绘制在最上，底色放最后才不会盖住光球。

散景盘规格：
- 半径 22%~40%（更大的盘在 blur 后与背景无差异，「模糊」不可见）。
- alpha 0.5~0.8，衰减在 55%~60% 快速收尾 → 形成可见球体边缘。
- **一部分刻意落在卡片带**（y 4%~90% 分布）→ 卡外看得见锐利圆盘、卡内同位置被 blur 糊成柔光团。
- 色相克制：莫兰迪化（暖沙/干玫/雾蓝/藕紫），禁高饱和大光斑（糖果彩虹 = 廉价感，见 P3）。

## 第三步：材质层（五层叠装）

模板：assets/liquid-glass.wxss.template。结构：

```css
.lg-panel.lg-panel {              /* 双类提特异性，避免 !important */
  background-color: var(--lg-fill, var(--color-surface, #ffffff));
  background-image: var(--lg-specular, none), var(--lg-refract, none);
  outline: var(--lg-rim-width, 0) solid var(--lg-rim-outline, transparent);
  outline-offset: -2rpx;
  box-shadow: /* inset 厚度链 + 极淡外落影 */;
  -webkit-backdrop-filter: var(--lg-blur, none);
  backdrop-filter: var(--lg-blur, none);
}
@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  /* blur 增强层：只有支持时才叠加，基线不依赖它 */
}
```

要点：
- `@supports` 用 **or**（P10）：`-webkit-` 前缀分支单独成立即可，`and` 会让 blur 从未生效。
- 所有 var() 带字面 fallback 链（`var(--lg-fill, var(--color-surface, #ffffff))`），缺 token 不炸。
- 外落影压到「只有接触感」（见 P9）：`0 4rpx 12rpx -8rpx rgba(30,41,70,0.12)`（浅）/ `0 6rpx 16rpx -10rpx rgba(0,0,0,0.55)`（深）。

## 第四步：接管层（自动化接管既有容器）

设计稿写「调用点手动加 .lg-panel 类」必然失败——实际只有 1~2 处会被加（P11）。正确做法：

1. **扫描**：grep 全项目 `background` 消费 `--color-surface*` 的类 → 产出接管清单（covered / missed 两列；missed 必须写正当理由，如小控件、贴边无圆角、语义需实色）。
2. **写法**：双类选择器提特异性（`.day-group.day-group`），接管层集中放在材质层文件里，零 WXML 改动、零页面 WXSS 改动。
3. **分档规则**：
   - 页面级常规容器（卡片/列表/轨道）→ regular（--lg-fill）
   - 浮层（modal/sheet/TabBar/照片上徽标）→ strong（--lg-fill-strong）
   - 首页大卡 → hero 三件套（--lg-hero-bg/ink/orb）
4. 深浅档同走一条接管层（值来自 token，不写死颜色）。

## 第五步：组件样式隔离（小程序特有）

- isolated 组件：页面/app.wxss 的**类选择器进不来**，但 **CSS 自定义属性会继承** → 在组件自己的 wxss 里直接消费 `var(--lg-*)`。
- 浮层组件（modal/sheet）必须用 `--lg-fill-strong`，用 regular 会透出下层页面文字。
- 禁止为「统一」给组件加 `styleIsolation: 'apply-shared'`（会让接管层与页面样式互相打架）。

## 第六步：hero 卡玻璃化

- hero 是「最像实色牌」的元素：heroBg 三层叠 α≈0.87 时是一块自发光塑料牌（卡内外 ΔL=25、卡内横向 ΔL≈0）。
- 修法：heroBg 压到 **≤0.30**，让 aura 光斑成为 hero 颜色的主要来源，玻璃只负责糊开 + 打薄光。
- **浅玻璃配深字**（heroInk 暖调近黑，对比 >10:1）；深色档反过来（heroInk 暖白）。
- 装饰圆改柔和高光：浅 0.42 / 深 0.10。

## 第七步：控件级与 TabBar

- 药丸容器 token 化四件：bg / border / glow / blur（`--lg-tab-*`），图标不垫实色小方块。
- 坑：`border: 1rpx solid <color>` 整体由 JS 派生时，若只覆盖 `border-color` 而 border 简写同时在场，两者会互相覆盖出灰边——统一由一个 token 出。
- 选中态用 **tint 玻璃**（primary α0.14~0.18 底 + primary 字），不用实色块。
- 纯白实心描边（8rpx 白环）= 破材质；改 1.5~2rpx 亮线 + 微内发光。

## 第八步：深色档独立调参

深色档不是「复制浅色改颜色」，独立调参点：
- fill 更低（0.12）：白膜会把夜色洗成灰。
- specular/refract 更低（0.16/0.12）、rim 0.34（浅档 0.95 的白线在深底刺眼）。
- innerShade/edgeDark 用黑（0.55）而非蓝灰。
- brightness 1.05（再多提亮把黑洗灰）；saturate 与浅档同档 150%。
- aura：极暗底（L≈0.08~0.12）+ 低饱和冷光（月光白/靛青/雾紫）。

## 第九步：验收

→ references/verification.md。数值层 + 像素五判据全绿才交付。

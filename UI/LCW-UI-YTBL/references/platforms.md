# 平台适配（WXSS / Web / RN / Flutter）

核心方法论五层模型全平台通用；差异只在 **单位、能力开关、降级链**。

## 1. 微信小程序（WXSS，WebView 渲染）

- 单位：backdrop-filter/blur 只认 **px**（P4）；rpx→px ≈ ×0.52（750rpx 设计稿 = 390px 屏）。描边 2rpx 只有 1px，切面要用 1.5~3rpx。
- 前缀：`-webkit-backdrop-filter` 必写。
- `@supports`：**or** 连接（P10）。
- 主题注入：inline style 串、**派生 token 一律字面值**（page{} 里的 var() 解析期固化）。
- 组件隔离：isolated 组件在组件 wxss 内消费 var(--lg-*)（P12）。
- 降级链：backdrop-filter 失败（安卓 X5 部分机型）→ 1~4 层静态材质独立成立（fill/rim/inset 链/specular），观感退化为「高级半透明卡」而非破碎。
- Skyline 渲染器：未实证，勿直接套用（backdrop-filter 支持不同）。
- 仪器验收：miniprogram-automator + mp.screenshot({path}) + pngjs。

## 2. Web（原生 CSS / React / Vue）

- 单位：直接 px；rem 方案下 blur 半径建议 clamp(18px, 2vw, 26px)。
- 前缀：Safari 需 `-webkit-backdrop-filter`；Firefox/Chrome 原生支持。
- @supports 用 or；`@media (prefers-reduced-transparency)` 时关掉 blur 只留静态层。
- 性能红线：大面积 blur（>50% 视口）+ 滚动 = 合成器压力，`will-change: backdrop-filter` 慎用；移动端实测帧率 <45fps 时把 blur 降到 14px 或改 static 材质。
- 主题注入：CSS 变量挂 `:root`/`[data-theme]`，Web 的 var() 是运行时解析，可以引用其他变量（与小程序相反）。
- 验收：Playwright 截图 + pngjs 同一套五判据。

## 3. React Native

- blur 能力：`@react-native-community/blur`（BlurView）。iOS: `BlurView intensity=40 blurType="light"/"dark"`；Android: ExperimentalBlurMethod（质量差，接受或降级）。
- 映射：fill 白膜 = BlurView 上叠 absolute View backgroundColor rgba(255,255,255,0.10)；rim = borderWidth 1 + borderColor rgba(255,255,255,0.95) + 内层 shadow（elevation 无 inset → 用双层 View 模拟：外层深色 1px、内层亮色 1px）。
- **无 inset shadow**：厚度链用嵌套 View + border 实现；外落影同样压到接触感级。
- Android 降级：blur 不可用时直接用半透明底（fill 0.10 + 高频 aura 背景图），禁止用白底冒充。
- saturate/brightness：iOS 可用 BlurView 属性近似；跨端一致性以 Android 为准校准。

## 4. Flutter

- blur：`BackdropFilter(filter: ImageFilter.blur(sigmaX: 11, sigmaY: 11))`（22px ≈ sigma 11）。
- saturate/brightness：`ColorFiltered(colorFilter: ColorFilter.matrix(...))` 饱和矩阵（s=1.5）/亮度矩阵（b=1.04）叠在 BackdropFilter 内。
- rim/inset 链：Container + BoxDecoration（border + BoxShadow 的 spreadNegative 只支持外阴影；inset 用前景 DecoratedBox 叠加实现）。
- 主题注入：ThemeExtension 携带 glass 参数对象，等价 GLASS_TUNING。
- 注意：BackdropFilter 必须 ClipRRect 与圆角一致，否则模糊矩形溢出圆角。

## 5. 通用换算表

| 本 skill 记法 | WXSS | Web CSS | RN | Flutter |
|---|---|---|---|---|
| blur(22px) | blur(22px) | blur(22px) | BlurView intensity≈40 | sigma 11 |
| saturate(150%) | saturate(150%) | 同 | 无（靠 aura 预饱和） | ColorFilter.matrix s=1.5 |
| brightness(1.04) | 同 | 同 | 无 | ColorFilter.matrix b=1.04 |
| inset 阴影链 | box-shadow inset | 同 | 嵌套 View border | 前景 DecoratedBox |
| α 白膜 0.10 | rgba(...,0.10) | 同 | overlay View | Container.color |

## 6. 不适用/未实证清单

- Skyline 渲染器、原生导航栏压玻璃、相机实时预览上压玻璃（需 strong 0.88 或实色）、视频背景（性能未测）。
- 把面板直接压在本就要读细字的表格上（玻璃 + 密集数字天然冲突，改实色）。

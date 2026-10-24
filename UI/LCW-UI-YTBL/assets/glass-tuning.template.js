# GLASS_TUNING 参数表模板（拷入主题 JS 后按平台换算）

> 用法：每个主题一个档；**旧主题/非玻璃主题走 __default 档（恒等降级）**。
> 判断「是否玻璃档」用 `tune.rim === null`（'none' 是真值，真值判断会失效）。

```js
const GLASS_TUNING = {
  // 旧主题/无玻璃档：全 null → 渲染路径逐像素不变（雷点 P23）
  __default: {
    fillAlpha: null,      // null = 沿用旧 surface 逻辑
    strongAlpha: null,    // null = 不提供强档
    blur: 'none',
    rim: null,            // null = 不追加任何 inset
    rimTop: 'none',
    innerGlow: 'none',
    innerShade: 'none',
    edgeDark: 'none',
    specular: 'none',
    refract: 'none',
    outer: null,          // null = 沿用旧外阴影
    aura: 'none',         // 旧主题不加环境光层 → 背景逐像素不变
    heroBg: null,
    heroInk: null,
    heroOrb: null,
    rimOutline: null
  },

  // 浅色玻璃档（数值 = v37 实证拐点，见 references/parameters.md）
  glassLight: {
    fillAlpha: 0.10,      // regular 白膜；0.18 薄成贴纸，0.62 白墙
    strongAlpha: 0.88,    // 浮层/照片/任意底色兜底；最坏底噪对比 4.79
    blur: 'blur(22px) saturate(150%) brightness(1.04)',
    // —— 厚度链（inset）——
    rim: 'rgba(255,255,255,0.95)',        // 1.5~2 单位宽亮切面（小程序 rpx，Web px×0.75）
    rimTop: 'rgba(255,255,255,0.62)',     // α=1 = 白纸（P13）
    innerGlow: 'rgba(255,255,255,0.42)',
    innerShade: 'rgba(30,41,70,0.09)',
    edgeDark: 'rgba(30,41,70,0.10)',
    // —— 面板静态光 ——
    specular: 'rgba(255,255,255,0.26)',   // 135° 扫光，覆盖高度 ≤9%
    refract: 'rgba(255,255,255,0.22)',    // 左上透镜泛光
    // —— 外落影：只有接触感（P9：半透明面板会把自己的影透回来）——
    outer: '0 2px 6px -4px rgba(30,41,70,0.12)',
    // —— aura 环境光：没有它就没有玻璃（P1）——
    aura: [
      // 4 × 小白光尘（半径 2.2~3%，纵轴 = 横轴 × ASPECT）
      'radial-gradient(2.6% 1.2% at 20% 32%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.76) 58%, rgba(255,255,255,0) 100%)',
      'radial-gradient(3% 1.4% at 64% 44%, rgba(255,251,244,0.92) 0%, rgba(255,251,244,0.72) 58%, rgba(255,251,244,0) 100%)',
      'radial-gradient(2.4% 1.1% at 86% 62%, rgba(255,255,255,0.90) 0%, rgba(255,255,255,0.70) 58%, rgba(255,255,255,0) 100%)',
      'radial-gradient(2.2% 1.0% at 34% 78%, rgba(255,255,255,0.86) 0%, rgba(255,255,255,0.67) 58%, rgba(255,255,255,0) 100%)',
      // 4 × 大散景盘（22~40% 半径、55% 快衰减成可见球边、部分跨卡片带）
      'radial-gradient(62% 34% at 2% -8%, rgba(246,158,96,0.80) 0%, rgba(246,158,96,0.62) 55%, rgba(246,158,96,0) 100%)',
      'radial-gradient(48% 26% at 48% 4%, rgba(238,130,128,0.66) 0%, rgba(238,130,128,0.52) 55%, rgba(238,130,128,0) 100%)',
      'radial-gradient(46% 26% at 96% 48%, rgba(116,142,216,0.66) 0%, rgba(116,142,216,0.52) 55%, rgba(116,142,216,0) 100%)',
      'radial-gradient(58% 32% at 16% 90%, rgba(96,168,214,0.62) 0%, rgba(96,168,214,0.48) 55%, rgba(96,168,214,0) 100%)',
      // 1 × 带色底（必须放队尾，P16）
      'linear-gradient(168deg, #e8cdb4 0%, #e6c3bd 18%, #dcc2cd 36%, #c9c4d9 55%, #b9c8dd 74%, #a9c3da 100%)'
    ].join(', '),
    // —— hero 玻璃（浅玻璃深字，对比 >10:1）——
    heroBg: 'linear-gradient(135deg, rgba(255,246,238,0.30) 0%, rgba(255,240,236,0.22) 46%, rgba(243,242,255,0.20) 100%)',
    heroInk: '#2a1a10',
    heroOrb: 'rgba(255,255,255,0.42)',
    rimOutline: 'rgba(255,255,255,0.92)'
  },

  // 深色玻璃档（独立调参，不是浅档换色，P20）
  glassDark: {
    fillAlpha: 0.12,
    strongAlpha: 0.88,
    blur: 'blur(22px) saturate(150%) brightness(1.05)',
    rim: 'rgba(255,255,255,0.34)',
    rimTop: 'rgba(255,255,255,0.62)',
    innerGlow: 'rgba(255,255,255,0.30)',
    innerShade: 'rgba(0,0,0,0.55)',
    edgeDark: 'rgba(0,0,0,0.55)',
    specular: 'rgba(255,255,255,0.16)',
    refract: 'rgba(255,255,255,0.12)',
    outer: '0 3px 8px -5px rgba(0,0,0,0.55)',
    aura: [
      'radial-gradient(2.6% 1.2% at 20% 32%, rgba(255,232,208,0.72) 0%, rgba(255,232,208,0.56) 58%, rgba(255,232,208,0) 100%)',
      'radial-gradient(3% 1.4% at 64% 44%, rgba(255,218,210,0.66) 0%, rgba(255,218,210,0.52) 58%, rgba(255,218,210,0) 100%)',
      'radial-gradient(2.4% 1.1% at 86% 62%, rgba(200,230,255,0.62) 0%, rgba(200,230,255,0.48) 58%, rgba(200,230,255,0) 100%)',
      'radial-gradient(2.2% 1.0% at 34% 78%, rgba(182,240,255,0.56) 0%, rgba(182,240,255,0.44) 58%, rgba(182,240,255,0) 100%)',
      'radial-gradient(62% 34% at 2% -8%, rgba(222,112,64,0.62) 0%, rgba(222,112,64,0.48) 55%, rgba(222,112,64,0) 100%)',
      'radial-gradient(48% 26% at 48% 4%, rgba(188,78,124,0.50) 0%, rgba(188,78,124,0.39) 55%, rgba(188,78,124,0) 100%)',
      'radial-gradient(46% 26% at 96% 48%, rgba(84,92,206,0.54) 0%, rgba(84,92,206,0.42) 55%, rgba(84,92,206,0) 100%)',
      'radial-gradient(58% 32% at 16% 90%, rgba(32,96,182,0.56) 0%, rgba(32,96,182,0.44) 55%, rgba(32,96,182,0) 100%)',
      'linear-gradient(170deg, #241b2a 0%, #211d36 20%, #1a2039 38%, #141f37 56%, #0f1e30 76%, #091522 100%)'
    ].join(', '),
    heroBg: 'linear-gradient(135deg, rgba(74,58,52,0.30) 0%, rgba(62,54,64,0.24) 46%, rgba(50,54,78,0.22) 100%)',
    heroInk: '#f7f2ec',
    heroOrb: 'rgba(255,255,255,0.10)',
    rimOutline: 'rgba(255,255,255,0.42)'
  }
}

// 消费侧（主题派生函数内）：
// const tune = GLASS_TUNING[themeId] || GLASS_TUNING.__default
// const isGlass = tune.rim !== null   // ← 用 null 判断，不要用真值（'none' 是真值）
```

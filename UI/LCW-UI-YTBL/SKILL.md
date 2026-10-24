---
name: LCW-UI-YTBL
description: 液态玻璃（Liquid Glass / 玻璃拟态 / 毛玻璃）UI 主题制作方法论。适用微信小程序（WXML/WXSS WebView）、Web CSS，参数体系可映射 RN/Flutter。当用户要求「液态玻璃、玻璃质感、毛玻璃、frosted glass、Liquid Glass、通透清爽的高级感主题」时使用。含五层光学模型、70 轮实证终版参数、23 条雷点、像素级验收协议与自我迭代协议。
agent_created: true
version: 1.0.0
source: 橘记JUJI v1→v71 共 70 轮截图取证 + 像素量化实证
---

# LCW-UI-YTBL — 液态玻璃 UI 制作规范

一句话核心：**玻璃的「透」不是把面板调透明，而是让背景有内容可折射，并让玻璃内外产生「一锐一糊」的差**。纯色背景上一切玻璃参数都是白调。

## 0. 快速开始

1. **先造环境光层（aura）**：页面背景必须有**锐边散景色盘 + 光尘**，否则 `backdrop-filter` 模糊纯色 = 一片均匀白雾。
2. **压暗画布**：浅色档背景 L≈0.90 且必须带色（暖砂/雾蓝），不能近纯白；面板浮起靠 `brightness(1.04~1.05)`，不靠白 fill。
3. **抄参数**：`references/parameters.md` 终版值逐项照用，禁止发明新数（每条参数背后是几十轮像素实测）。
4. **套模板**：`assets/glass-tuning.template.js`（参数表）+ `assets/liquid-glass.wxss.template`（材质层）+ `assets/aura-bokeh-generator.js`（光层生成器）。
5. **像素验收**：`references/verification.md` 五条判据全过才许交付。

## 1. 按需阅读

| 需求 | 读 |
|---|---|
| 从零搭一套玻璃主题 | `references/pipeline.md`（九步全流程） |
| 直接取参数 | `references/parameters.md` |
| 效果发灰 / 发暗 / 没玻璃感（排障） | `references/pitfalls.md`（23 条雷点） |
| 上线前验收 | `references/verification.md` |
| 换平台（Web / RN / Flutter） | `references/platforms.md` |
| 优化出更好配方后回写本 skill | `references/iteration.md` |

## 2. 五层光学模型（每层都不可删）

1. **aura 环境光**：背景层叠 4~9 层 `radial-gradient`（小白光尘 + 大散景色盘 + 队尾带色底渐变）。散景盘必须**锐边快衰减**（55% 处快速收尾），一部分刻意跨过卡片带——「卡外锐利、卡内糊开」就是玻璃存在的证据。
2. **画布明度**：画布比面板暗 ~28 级（浅档 L≈0.90 带色；深档 L≈0.08~0.12）。玻璃对比的第一杠杆是画布，不是面板。
3. **fill 白膜**：玻璃自身雾度。浅档 α=0.10、深档 α=0.12。白是乘性叠加的（fill/specular/refract/heroBg 四层全开色彩保留率仅 68%）——调白必须四处同步。
4. **厚度链（inset）**：rim 亮切面 + rimTop 受光 + innerGlow 内发光 + innerShade 内收暗面 + edgeDark 暗描边。玻璃的「厚度」全靠这条链，不靠外落影。
5. **blur 本体**：`backdrop-filter: blur(22px) saturate(150%) brightness(1.04)`，带 `-webkit-` 前缀；`@supports` 必须 `or` 连接（见雷点 P10）。这是第五层增强，**不是材质基线**——不支持的环境靠 1~4 层仍然成立。

## 3. 铁律（违反必翻车，依据见 pitfalls 编号）

- 禁止玻璃压纯色背景（P1）
- 禁止 `saturate()` > 200%（蓝紫饱和把面板压暗，P5）
- 禁止 `brightness()` > 1.08（高光裁切，玻璃内部层次糊掉，P6）
- 禁止 fill 白 α > 0.20（四层白乘性叠加，P7）
- 禁止外落影 α > 0.15（半透明面板会把自己的阴影透回来成灰带，P9）
- 禁止 `@supports (backdrop-filter) and (-webkit-backdrop-filter)`（必须 or，P10）
- 禁止 rim/rimTop α = 1（白纸，P13）
- 禁止只调 fillAlpha 一处（v12 实证单层调参无效，P8）
- 必须「接管层」自动接管既有容器类，禁止指望业务方手动加类（P11）
- 组件隔离环境必须在组件 wxss 内直接消费 CSS 变量（P12）
- 旧主题/无玻璃档必须恒等降级：所有玻璃项为 null/none，渲染路径逐像素不变（P23）

## 4. 交付定义（DoD）

1. 数值层全绿：WCAG 真实配对矩阵（正文 4.5:1、大字/控件 3.0:1）+ 强档最坏底噪扫描（纯黑/纯白/照片色）全过。
2. 像素层五判据全过：浮起差 8~20 级、卡内高频 < 卡隙、色彩保留率 ≥80%、无灰带、旧主题 diff=0。
3. pitfalls 自查表逐条过一遍，0 触发。

## 5. 自我迭代

本 skill 是**活文档**：当出现更好的配方（新渲染器、新 AI、新实验数据），按 `references/iteration.md` 的格式记录实验数据 → 更新 `references/parameters.md` → 在 `CHANGELOG.md` 追加版本号。禁止无数据改参。

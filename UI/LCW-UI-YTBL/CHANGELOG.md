# LCW-UI-YTBL 更新日志

格式遵循 references/iteration.md：参数变更 bump minor，仅文档修正 bump patch。

## v1.0.0 — 2026-10-24
- 初版。全部参数与雷点源自橘记JUJI（微信小程序）v1→v71 共 70 轮实证：
  - 五层光学模型（aura / 画布明度 / fill 白膜 / 厚度链 / blur）
  - 终版参数表（浅档 fill 0.10 / 强档 0.88 / blur(22px) saturate(150%) brightness(1.04)）
  - 23 条雷点（每条含症状/根因/修法/像素判据）
  - 像素验收协议（pngjs 量化 L/饱和度/高频 + 五判据）
  - 平台适配（WXSS / Web / RN / Flutter）
  - 自我迭代协议（实验记录格式 + CHANGELOG 规则）
- 已知适用边界：Skyline 渲染器、原生导航栏、相机实时预览压玻璃（需强档或实色）未实证。

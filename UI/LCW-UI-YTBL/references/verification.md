# 像素级验收协议（DoD 的第二层）

> 原则：**只信真实计算样式与落盘截图，不信代码推断**。每一轮改动 → 重编译 → 截图 → 像素量化 → 判据。

## 1. 数值层（先跑，便宜）

1. WCAG 真实配对矩阵：正文对 4.5:1、大字/控件 3.0:1。用主题真实 token 配对，不凭想象组合（P22）。
2. 强档最坏底噪扫描：纯黑 / 纯白 / 照片主色三底，tertiary 类浅灰字最先破线。
3. 主题键集探针：多主题工程断言 sameSet && sameOrder。
4. 旧主题恒等降级：`__default` 档下所有玻璃 token 为 null/none。

## 2. 真机/仪器取证

- 改代码后必须强制重编译（小程序无热重载：`start-auto.js --force`）。
- 截图必须落盘（mp.screenshot 传 `{path}`），固定分辨率（如 225×483 或 330×711）保证可 diff。
- 每主题 × 每关键页各一张；放大裁切看切面/圆角/TabBar 细节。
- 计算样式断言：backdrop-filter 非 none（P4/P10）、aura 已绘制到根容器（background-image 层数正确）。

## 3. 像素五判据（pngjs 量化：L 亮度 0~255、sat 饱和度、hf 高频能量）

| # | 判据 | 量法 | 阈值 |
|---|---|---|---|
| 1 | **浮起差** | 面板内 vs 同列卡外背景 L 差 | **8~20 级**（面板更亮）。≤0 = 沉底（P5），>25 = 白卡（P7） |
| 2 | **blur 真实生效** | 卡内 hf vs 卡隙 hf（同一光球跨卡内外） | **卡内 < 卡隙**（如 1.25 vs 2.92）。相等 = 模糊不可见（P18） |
| 3 | **色彩保留率** | 卡内 sat / 卡隙 sat | **≥80%**（v37 实测 91% 为最优拐点）。<75% 发灰 |
| 4 | **无灰带** | 卡顶内侧 30px 横向扫描 L 波动 | **≤5 级**（P9 灰带特征：内暗外亮差 >50） |
| 5 | **恒等降级** | 旧主题整屏 diff | **=0 像素变化**（P23） |

## 4. 取样规范（防假绿）

- 取样框**避开文字/图标/金额**：取卡片右侧空白带（x 向 50px 宽）与画布左边缘对照带。
- 每个claim ≥3 个取样区（顶部卡、中部卡、底部背景），单点不算数。
- 接管断言逐类检查三件事：有半透明底（α<1）、有描边（outline 样式≠none 或 box-shadow 含 inset）、backdrop-filter 非 none。
- N/A ≠ FAIL：某类本轮未渲染（如主题页卡片）记 N/A 剔除分母，但要在报告里点名。
- 脚本输出可能被 console 文字污染 → 关键数字二次人工核对一遍。

## 5. 交付门槛（三层全绿）

1. 数值层 0 FAIL；
2. 像素五判据全过；
3. pitfalls.md 23 条逐条自查 0 触发（尤其 P22：先审校验口径再信结果）。

## 6. 最小验收脚本骨架

```js
// 伪码：三主题 × 接管类 × 三查项
for (const theme of ['liquidGlass','liquidGlassDark','fresh']) {
  setTheme(theme); rebuild();
  for (const cls of TAKEOVER_CLASSES) {
    const s = probe(cls);                    // 真实计算样式
    if (!rendered(s)) { recordNA(cls); continue; }
    check(s.backgroundAlpha < 1);
    check(hasRim(s));                        // outline 有效 或 box-shadow 含 inset
    check(s.backdropFilter !== 'none' || THEME_IS_BASELINE(theme));
  }
  const px = shotAndQuantize();              // 五判据
  check(px.floatDelta >= 8 && px.floatDelta <= 20);
  check(px.hfInside < px.hfGap);
  check(px.colorRetention >= 0.8);
  check(px.grayBand <= 5);
}
```

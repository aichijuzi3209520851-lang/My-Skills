# UI 设计 Skills

本目录收录 **UI 设计类**的 DIY Skills。每个 Skill 是一个独立子目录，整体拷贝到对应 Agent 的 skills 目录即可安装使用。

## Skill 索引

| Skill | 用途 | 适用平台 | 运行依赖 |
|---|---|---|---|
| [LCW-UI-YTBL](LCW-UI-YTBL/) | 液态玻璃（Liquid Glass / 玻璃拟态 / 毛玻璃）UI 主题制作方法论：五层光学模型、70 轮截图取证实证的终版参数、23 条雷点、像素级验收协议、自我迭代协议 | 微信小程序（WXSS/WebView）、Web CSS；参数体系可映射 React Native / Flutter | Node.js（仅 aura 生成器脚本；其余为纯文档/模板） |

---

## LCW-UI-YTBL — 液态玻璃 UI 制作规范

> 名称含义：**L**iquid **C**lass **W**orkflow - **UI** - **YTBL**（液态玻璃）

### 一句话核心

**玻璃的「透」不是把面板调透明，而是让背景有内容可折射，并让玻璃内外产生「一锐一糊」的差。** 纯色背景上一切玻璃参数都是白调。

### 来源与可信度

不是理论推导，而是从「橘记JUJI」微信小程序真实项目中 **v1→v71 共 70 轮**「改代码 → 强制重编译 → 真机截图 → pngjs 像素量化」的循环里提炼的。每个默认参数背后都有失败链与量化判据：

| 关键实证 | 数值 |
|---|---|
| fill 白膜最优拐点 | α=0.10（0.18 薄成贴纸 / 0.62 白墙；四层白乘性叠加全开色彩保留率仅 68%） |
| 强档兜底 α | 0.88（最坏底噪 photo-black 上对比度 4.79 ≥ 4.5） |
| blur 本体 | `blur(22px) saturate(150%) brightness(1.04)`（saturate 210% 曾把面板压得比背景暗 59 级） |
| 外落影 | 只有接触感级（半透明面板会把外落影透回来形成灰带，A/B 实证 L177 vs L226） |
| aura 散景盘 | 横半径 22~40% + 55% 快衰减（柔光斑 blur 前后无差异，hf 0.22 vs 12.06） |

### 五层光学模型（每层都不可删）

1. **aura 环境光** — 背景层叠 4~9 层 radial-gradient（小白光尘 + 锐边散景色盘 + 队尾带色底渐变）
2. **画布明度** — 画布比面板暗 ~28 级；浅档 L≈0.90 且必须带色，不能近纯白
3. **fill 白膜** — 玻璃自身雾度；浅 0.10 / 深 0.12；白是乘性的，调白必须四处同步
4. **厚度链（inset）** — rim 亮切面 + rimTop 受光 + innerGlow + innerShade + edgeDark；「厚度」全靠这条链
5. **blur 本体** — `backdrop-filter` 是第五层**增强**而非基线；不支持的环境靠 1~4 层仍成立

### 目录结构

```
LCW-UI-YTBL/
├── SKILL.md                      # 入口：快速开始 + 五层模型 + 12 条铁律 + DoD
├── CHANGELOG.md                  # 版本历史
├── references/
│   ├── pipeline.md               # 九步全流程（token → aura → 材质 → 接管 → 组件 → hero → 控件 → 深档 → 验收）
│   ├── parameters.md             # 终版参数表（禁止发明新数：每个数背后是几十轮像素实测）
│   ├── pitfalls.md               # 23 条雷点全录（症状/根因/修法/判据）+ 6 条工具坑
│   ├── verification.md           # 像素五判据 + 取样规范 + 三层交付门槛 + 验收脚本骨架
│   ├── platforms.md              # WXSS / Web / RN / Flutter 四平台映射与换算表
│   └── iteration.md              # 自我迭代协议（实验记录格式 + 反迭代保护）
└── assets/
    ├── glass-tuning.template.js      # 参数表模板（含 __default 恒等降级档）
    ├── liquid-glass.wxss.template    # 材质层模板（@supports or、双类特异性、fallback 链）
    └── aura-bokeh-generator.js       # 环境光层生成器（--seed/--theme，种子化可复现）
```

### 快速使用

1. 对任意 Agent 说：「**按 LCW-UI-YTBL skill 给本项目做液态玻璃主题**」
2. Agent 按路由表读 `SKILL.md` → `references/pipeline.md` 九步走
3. 参数直接抄 `references/parameters.md`，踩坑查 `references/pitfalls.md`（P1 纯色背景、P5 saturate 压暗、P9 外落影透回、P10 @supports 必须 or、P11 接管层、P23 恒等降级…）
4. 交付前跑 `references/verification.md` 像素五判据：
   - 浮起差 8~20 级（面板比背景亮）
   - 卡内高频 < 卡隙高频（blur 真实生效）
   - 色彩保留率 ≥80%（不发灰）
   - 无灰带（卡顶内侧 30px 扫描波动 ≤5 级）
   - 旧主题 diff=0（恒等降级）

### 安装位置参考

| Agent 环境 | 安装路径 |
|---|---|
| WorkBuddy / 全局 | `~/.workbuddy/skills/LCW-UI-YTBL/` |
| TRAE 项目级 | `<项目>/.trae/skills/LCW-UI-YTBL/` |
| 其他 Agent | 拷贝到该 Agent 的 skills 目录，保持目录名与 frontmatter `name` 一致 |

### 自我迭代

`references/iteration.md` 定义了迭代协议：跑出更好配方 → 按固定格式记实验 log（假设/方法/数据/结论/影响）→ 更新 parameters/pitfalls → CHANGELOG bump。**反迭代保护**：无像素判据支撑的建议不入参；新旧参数双跑五判据，新必须 ≥ 旧。

### 适用边界（不适用清单）

- Skyline 渲染器、原生导航栏压玻璃、相机实时预览、密集数字表格上压玻璃 —— 这些场景需实色或强档兜底，未实证前勿套用
- 详见 `references/platforms.md` §6

---

## 维护约定

- 新增 UI 类 Skill 时：目录名 = Skill 名（与 SKILL.md frontmatter `name` 一致），并同步更新本 README 的索引表
- 每个 Skill 自带 README/说明，本目录 README 只做索引与一句话定位

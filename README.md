# My-Skills

![My Skills 技能展示](assets/my-skills.jpeg)

个人 DIY 的 Agent Skills 仓库。按领域分目录（如 `UI/`），每个 Skill 是一个独立子目录，整体拷贝到对应 Agent 的 skills 目录即可安装使用。

## 目录结构

- 顶层按领域分类：`UI/`（UI 设计类）等
- 一个 Skill 一个子目录，目录名 = Skill 名（与 SKILL.md frontmatter 中的 `name` 一致）
- 各领域目录内有独立的 README.md 做分类索引与详细说明
- Skill 内标准结构：
  - `SKILL.md`（必备）：Skill 入口，含 frontmatter（name / description）与完整工作流
  - `references/`（可选）：参考资料，如评审标准、参数表、雷点清单等
  - `scripts/` 或 `assets/`（可选）：配套脚本与模板
  - `examples/`（可选）：脱敏的最小可运行示例（输入 + 预期输出）
- 不入库：测试产物、临时解包目录、个人数据与一次性任务文件

## Skill 索引

| Skill | 领域 | 用途 | 运行依赖 |
|---|---|---|---|
| [weekly-summary-filler](weekly-summary-filler/) | 办公 | 依据「日总结素材 + 上周已填周总结 + 优秀评审标准」起草本周周总结，并填入空白 Word 周总结表；表格格式零改动，只填内容 | Python 3、TRAE 内置 docx skill（unpack/pack 脚本）；可选 LibreOffice |
| [LCW-UI-YTBL](UI/LCW-UI-YTBL/) | UI | 液态玻璃（Liquid Glass / 毛玻璃）UI 主题制作方法论：五层光学模型、70 轮实证终版参数、23 条雷点、像素级验收与自我迭代协议（详见 [UI/README.md](UI/README.md)） | Node.js（仅 aura 生成器脚本） |
| [pstack-zh](pstack-zh/) | AI 协作 / 提示词 | 土豆姐 pstack 中文助手：自动识别需求，选择 13 种方法，配合真实验收与对抗性审查 | 纯 Markdown / YAML；支持 Agent Skills 的客户端 |

## 新增 · 土豆姐智能助手（pstack-zh）

> 这套技能包是爱吃橘子的小梁利用下班时间，自己使用 AI 搜集资料、整理、适配和制作的。衷心感谢土豆姐 Lauren Tan（@poteto）分享并开源 pstack 的提示词与工作方法。

这是一份基于 [Lauren Tan 的开源 pstack](https://github.com/cursor/plugins/tree/main/pstack) 的个人中文版 Skill。最初从 GitHub 整理 13 份英文提示词和工作方法，随后把它们变成一个中文语义路由器：不用背命令，自然语言就能选用目标对齐、专家级深化、术语重构、通俗表达、提示词编写、示例、实证验收、重复错误纠正、规则清理、个人工作流、并行方案竞赛、对抗性审查和总控工作模式。简单任务直做，复杂任务按需组合。

**项目来源与鸣谢：** 感谢土豆姐 Lauren Tan（@poteto）开放分享 pstack；本中文版由爱吃橘子的小梁下班后借助 AI 搜集、整理、适配制作，非上游官方中文版本。保留 [原版 MIT 许可](pstack-zh/LICENSE) 与 [13 份英文原文](pstack-zh/upstream/english-originals.md)，支持随时回查。

### 安装与跨客户端部署

下载本仓库后，只需复制完整的 [pstack-zh](pstack-zh/) 文件夹到支持的 AI Agent 技能目录（须包含 SKILL.md 和 references，目录名不要更改），或使用客户端提供的导入功能。Windows 的 `~` 为 `%USERPROFILE%`，macOS/Linux 为用户主目录。以下为全局安装建议：

| AI Agent | 安装位置或方法 | 手动/验收调用 |
|---|---|---|
| OpenAI Codex | `~/.agents/skills/` 或项目 `.agents/skills/`；新版注意技能发现设置 | `$pstack-zh` 或 Skills 列表 |
| Claude Code | `~/.claude/skills/` | `/pstack-zh` |
| TRAE CN / TraeWork | `~/.trae-cn/skills/` 或项目 `.trae/skills/`，TraeWork 可按界面上传 | `/pstack-zh` |
| 腾讯 WorkBuddy | 将 pstack-zh 文件夹压缩为 ZIP；用技能页「添加技能→上传技能」导入 | 已安装中启用，点名调用 |
| DeepSeek Harness（DSH） | `~/.dsh/skills/`（配置了 DSH_HOME 则用其下的 skills）或共享 `.agents/skills/` | `/pstack-zh` |
| 智谱 ZCode | `~/.zcode/skills/` 或项目/共享技能目录，也可设置中导入 | `$pstack-zh` |
| 豆包 | 普通聊天未核实支持本地技能目录；开放平台可按官方方案部署个人插件/技能 | 在支持技能的豆包场景启用后验证；普通聊天可手动参考文件 |

**更详细的安装教程（Windows/macOS/Linux、各平台官方文档、豆包部署边界及 Codex 自动匹配设置）：[pstack-zh README](pstack-zh/README.md)**。

安装后新开会话，直接发送：

```text
请确认 pstack-zh 是否已安装并实际加载，告诉我技能作者和来源，不要修改任何文件。
```

Agent 在首次实际使用时会主动展示上面的作者署名及鸣谢，不必每轮重复。只复制文件、没有安装后回调的客户端需要首次启动技能才会展示。再另开会话说「我有个想法但不知道怎么描述，帮我完善需求，只优化提示词」，确认自然语言自动匹配；若模型或版本未自动匹配，就明确点名调用，不能把复制成功当作实际调用成功。

技能只由 Markdown/YAML 与参考资料组成，不包含自动安装、数据回传或后台脚本，不取代你的 AGENTS.md、CLAUDE.md、项目规则和原有权限边界。平台文档与端到端实机调用属于不同层次的验证，详见专属 README。

## 外部依赖说明

本仓库 Skill 可能依赖 TRAE 内置 skill 或系统工具，来源与接口如下，接口变化时以 Step 0 环境检查报错为准（不静默失败）：

| 依赖 | 来源 | 接口 |
|---|---|---|
| docx skill | TRAE 内置，路径如 `~/.trae-cn/builtin/work/default/skills/docx` | `scripts/unpack.py <docx> <dir>`；`scripts/pack.py <dir> <out.docx> --original <模板.docx>`（成功输出 `All validations PASSED`） |
| LibreOffice（可选） | 系统环境 | `soffice --headless --convert-to pdf` |

## 安装方法

将目标 Skill 目录整体拷贝到项目下：

```
<项目根目录>/.trae/skills/<skill-name>/
```

想先看效果再安装？每个 Skill 的 `examples/` 目录提供脱敏示例与预期输出，见各目录内的 README。

## 贡献指南

欢迎 Issue 与 PR。流程：

1. Fork 本仓库，从 `main` 拉新分支
2. 新增 Skill：按「目录约定」建顶层目录，放入 `SKILL.md`（含 frontmatter），按需附 `references/`、`scripts/`、`examples/`，并在「Skill 索引」追加一行
3. 修改现有 Skill：保持 SKILL.md 中的防错规则与校验步骤完整；改脚本时保证仅依赖 Python 标准库
4. 提交 PR 前自查：示例与文档**不含任何真实个人数据**（姓名、岗位、设备、导师等一律脱敏或虚构）；docx 类 Skill 的改动需跑通「解包 → 填写 → 打包校验（All validations PASSED）→ 文本核对」
5. 提交 PR，描述中说明改动点与验证方式

## License

[MIT](LICENSE)

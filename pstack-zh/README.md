# 土豆姐智能助手 · pstack-zh

> 这套技能包是爱吃橘子的小梁利用下班时间，自己使用 AI 搜集资料、整理、适配和制作的。衷心感谢土豆姐 Lauren Tan（@poteto）分享并开源 pstack 的提示词与工作方法。

一个把 Lauren Tan（中文社区常称「土豆姐」）的 pstack AI 协作方法整理成中文自然语言可调用 Agent Skill 的个人开源实践。你不必背 13 个英文名称：说清楚想要的结果，Agent 根据语义选用合适的方法，必要时组合使用。

- 作者/整理者：[爱吃橘子的小梁](https://github.com/aichijuzi3209520851-lang)
- 上游作者：[Lauren Tan（@poteto）](https://x.com/poteto)
- 上游项目：[cursor/plugins · pstack](https://github.com/cursor/plugins/tree/main/pstack)
- 原版提示词入口：[官方 recipes](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-help/references/recipes.md)
- 英文原文备份：[13 份上游原始文件与 MIT 许可](upstream/english-originals.md)
- 许可证：[MIT（保留 Lauren Tan 原版权与许可）](LICENSE)

## 它是怎么来的？

我在下班后的个人时间里使用 AI 搜集土豆姐公开的 pstack 原文、整理中文说明并研究不同 AI Agent 的使用方式。最开始的资料是一份包括 13 个提示词/方法的英文原文合集。实际使用时发现，要记住每条命令、选对时机并不容易，所以将其整理为一个中文路由型 Skill：保留上游方法的关键判断，适配中文日常表达，让 Agent 自己选择最合适的方法，而不是每个问题都照一套重流程执行。

这里是个人维护的跨客户端中文版，不是 Lauren Tan、Cursor 或下列任何软件厂商的官方发行包；没有照搬上游特定的模型路由、工具权限或自动提交规则。感谢原作者愿意公开分享工程经验与提示词，也感谢开源社区提供的 Agent Skills 标准。

## 它能够做什么？

| 原版方法 | 中文用途 | 你可以直接这样说 |
|---|---|---|
| 1. in-your-own-words | 确认目标和歧义 | 你先说说你理解的是什么，先别执行。 |
| 2. sharpen | 把需求做深，不扩大范围 | 帮我把这个开发需求打磨到专家水平，只优化提示词。 |
| 3. reframe | 找到专业术语并重写描述 | 我有个效果想实现，但不知道专业名称。 |
| 4. bro | 通俗、简洁解释 | 我没听懂，说人话，举个例子。 |
| 5. prompting | 编写高质量提示词 | 我该怎样提要求，才能让 AI 把这件事做好？ |
| 6. recipes | 可复制的提问示例 | 给我几个针对这个场景的提示词。 |
| 7. create-verification-skill | 真实验收及可复用验收技能 | 你确定真的修好了吗？用真实操作证明。 |
| 8. correct | 从机制上防止错误再犯 | 怎么又犯同一个错误？想办法防止重复发生。 |
| 9. no-prose | 审计冗余规则与说明 | 我的 AI 规则太长了，先分析哪些可以精简。 |
| 10. automate-me | 总结长期协作方式 | 我经常重复交代这些要求，整理成工作习惯草稿。 |
| 11. arena | 比较独立方案、择优 | 做几种不同方案来比较，让我选择。 |
| 12. interrogate | 找真实问题、独立复核 | 请独立审查这次改动，给出复现证据，先别修改。 |
| 13. poteto-mode | 统筹多阶段复杂交付 | 用土豆姐的方法帮我全程规划、执行和验收。 |

例如开发一个小程序，较复杂时可以组合「术语重构 → 专家深化 → 目标对齐 → 多方案比较 → 开发与实证验收 → 独立审查」。但改一个明确的按钮颜色之类的小任务，不需要完整流程。用户不必听到内部英文代号。

本包为纯文本 Skill（Markdown/YAML），无单独运行的安装脚本、无密钥、无遥测；Agent 执行具体任务时仍受其客户端权限、原有 AGENTS.md / CLAUDE.md、项目规则、模型、工具与用户授权约束。仅在支持独立子代理的环境中才会真正并行，不能假装所有平台具备同样能力。

## 安装前：先下载完整目录

### 方法 A：从 GitHub 下载

1. 打开 [My-Skills 仓库](https://github.com/aichijuzi3209520851-lang/My-Skills)。
2. 点击 **Code → Download ZIP**，解压。
3. 从解压目录里找到 `pstack-zh`，将它整个复制到目标客户端的技能目录，不能只复制入口文件。客户端须看到 `pstack-zh/SKILL.md`，而不能变成 `pstack-zh/pstack-zh/SKILL.md`。
4. 启动/刷新客户端并新开对话；如已有同名技能，先备份并只更新这一项，不覆盖整个 skills 目录或全局规则。

### 方法 B：用 Git 下载（已装 Git 的用户）

```bash
git clone https://github.com/aichijuzi3209520851-lang/My-Skills.git
cd My-Skills
```

随后按下面对应平台复制该仓库的 `pstack-zh/` 子目录即可。安装者不需要修改仓库、不需要 GitHub 写权限。不必把整个 My-Skills 目录复制进技能目录。

目录结构：

```text
pstack-zh/
├── SKILL.md                  # 自动匹配、选择方法、首次鸣谢
├── agents/openai.yaml         # 可选 Codex UI 配置与隐式调用策略
├── references/
│   ├── needs.md              # 需求理解、深化、术语、说人话
│   ├── prompts.md            # 提示词写法和现成案例
│   ├── verification.md       # 实证验收及独立审查
│   ├── maintenance.md        # 错误纠正、规则和工作习惯
│   └── delivery.md           # 方案比较与总控模式
├── upstream/english-originals.md # 英文原文留档，默认不加载
├── LICENSE
└── README.md
```

## 各平台本地部署指南

以下目录均指技能最终应位于的位置。Windows 的 `~` 等价于当前用户主目录，可在资源管理器地址栏使用 `%USERPROFILE%`；macOS/Linux 使用 `~`。全局安装适合所有项目，项目级安装只影响该项目。任选一种受当前客户端支持的路径即可，不需重复安装。

| 客户端 | 全局安装目录 | 项目级路径/替代法 | 手动验证方式 |
|---|---|---|---|
| OpenAI Codex | `~/.agents/skills/pstack-zh/` | `.agents/skills/pstack-zh/` | CLI `/skills` 或 `$pstack-zh`；桌面 Skills/选择技能 |
| Claude Code | `~/.claude/skills/pstack-zh/` | `.claude/skills/pstack-zh/` | `/pstack-zh` |
| TRAE CN | `~/.trae-cn/skills/pstack-zh/` | `.trae/skills/pstack-zh/` | `/pstack-zh` 或技能选择器 |
| 腾讯 WorkBuddy | 推荐 UI 导入技能 ZIP；本地技能目录 `~/.workbuddy/skills/` | 开启相应项目时使用其技能 | 在已安装页启用，再点名调用 |
| DeepSeek Harness（DSH） | `~/.dsh/skills/pstack-zh/` | `.dsh/skills/pstack-zh/`，亦兼容 `.agents/skills` | `/pstack-zh` |
| 智谱 ZCode | `~/.zcode/skills/pstack-zh/` | `.zcode/skills/pstack-zh/`，亦兼容共享 `.agents/skills` 或设置中导入 | `$pstack-zh` |
| 豆包 | **普通聊天客户端未核实有公开的本地技能扫描目录** | 豆包开放平台个人插件或独立技能上传，需要平台方式适配 | 在豆包的技能/插件界面确认启用后实际调用 |
| 其他兼容 Agent Skills 的软件 | 以各客户端官方技能文档为准 | 通常是其专用目录或共享 `.agents/skills` | 在其技能列表选择 `pstack-zh` |

### 1. Codex（桌面客户端、CLI、IDE 扩展）

- 全局：复制到 Windows `%USERPROFILE%\.agents\skills\pstack-zh`。macOS/Linux：`~/.agents/skills/pstack-zh`。
- 项目级：复制到目标项目的 `.agents/skills/pstack-zh`。
- 如当前版本已识别原有 `~/.codex/skills`（或配置的 `CODEX_HOME/skills`），也可保留旧位置，不要在新旧目录同时保留重复独立副本。
- 打开新会话，在 **Skills** 列表找 `pstack-zh`；CLI 输入 `/skills` 查看或输入 `$pstack-zh` 调用。使用桌面 ChatGPT/Codex 的技能选择器时，可选择对应技能。

也可在支持内置技能安装器的 Codex 对话中，明确让 `$skill-installer` 从仓库 `aichijuzi3209520851-lang/My-Skills` 的 `pstack-zh` 路径安装，然后刷新。

**自动调用版本注意：** 官方文档说明，自 Codex CLI **0.176.0** 起，模型初始技能清单默认不注入描述，仅名称与位置。自然语言匹配不佳时优先用 `$pstack-zh`；若希望恢复描述匹配，可由用户自行在 `~/.codex/config.toml` 的现有 `[features]` 段设置：

```toml
[features]
omit_skill_descriptions = false
```

如果配置里已有 `[features]`，只加或修改该项，不重复创建段。此改动为可选，需用户自行决定，重启 Codex 后试验；本技能不会自动修改配置。官方文档：[Build skills](https://learn.chatgpt.com/docs/build-skills)。

### 2. Claude Code

- 全局：Windows `%USERPROFILE%\.claude\skills\pstack-zh`；macOS/Linux `~/.claude/skills/pstack-zh`。
- 项目：`.claude/skills/pstack-zh`。
- 新开 Claude Code 会话，输入 `/pstack-zh` 或用中文明确让它调用技能。入口描述与自动调用兼容，不需要将全文粘贴进 CLAUDE.md。
- 这指 **Claude Code** 配置目录而非 Claude 普通聊天网页。云会话也不一定能读取你本地的这个目录。

官方文档：[Extend Claude with skills](https://code.claude.com/docs/en/skills)。

### 3. TRAE / TRAE CN（含 TraeWork）

- TRAE CN 全局：Windows `%USERPROFILE%\.trae-cn\skills\pstack-zh`；macOS/Linux `~/.trae-cn/skills/pstack-zh`。
- 项目：`.trae/skills/pstack-zh`。支持共享技能目录的版本也可使用 `.agents/skills`，但同名时优先级以客户端为准。
- 在设置的 Skills 页面确认已发现或启用，开启工作区中的新对话，试 `/pstack-zh` 或「用土豆姐的方法帮我处理这个问题」。TraeWork 支持技能上传的版本也可按界面导入整个技能包。
- 国际版路径与产品版本可能不同，先用当前版本设置或官方文档核对，不能把 CN 路径强行套用。

官方中文文档：[TRAE IDE Skills](https://docs.trae.cn/ide_skills)；[TraeWork Skills](https://docs.trae.cn/work_skills)。

### 4. 腾讯 WorkBuddy

建议通过图形界面安装：

1. 在文件资源管理器将完整 `pstack-zh` 文件夹压缩为 `pstack-zh.zip`。解压后能够看到技能目录及其中的 SKILL.md。
2. 打开 WorkBuddy 左侧「专家·技能·连接器」中的技能页，选择「添加技能」→「上传技能」。
3. 选择本地 ZIP，导入后在「已安装」中检查 `pstack-zh` 已启用。
4. 新建任务，明确说「请调用 pstack-zh，完成一次安装验收」。

如果你已经有一套本地技能管理流程，官方 FAQ 也说明了 `~/.workbuddy/skills/` 的本地技能位置。可复制到 Windows `%USERPROFILE%\.workbuddy\skills\pstack-zh` 后在界面确认是否发现；导入 ZIP 是优先推荐的迁移方法。不要只看文件夹存在就当作调用成功。

Windows PowerShell 用户可在仓库目录生成 ZIP（已有同名 ZIP 时请改名或先备份）：

```powershell
Compress-Archive -Path .\pstack-zh -DestinationPath .\pstack-zh.zip
```

官方文档：[WorkBuddy 技能](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market)；[常见问题](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/FAQ)。

### 5. DeepSeek Harness（DSH）

- 全局首选：`$DSH_HOME/skills/pstack-zh`；未设置 DSH_HOME 时默认 `~/.dsh/skills/pstack-zh`。Windows 默认主目录下的 `.dsh\skills\pstack-zh`。
- 已集中管理跨 Agent 技能的用户也可使用 `~/.agents/skills/pstack-zh`。项目级为 Git 仓库根的 `.dsh/skills/pstack-zh` 或 `.agents/skills/pstack-zh`。
- 重启或新开 DSH 会话，使用 `/pstack-zh` 明确调用，随后用自然语言测试自动匹配。请确认实际运行入口是 DeepSeek Harness，不是普通 DeepSeek 网页聊天。

官方仓库：[skill-filesystem](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/skill/skill-filesystem/README.md)；[tool-skill](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/skill/tool-skill/README.md)。

### 6. 智谱 ZCode

- 全局：`~/.zcode/skills/pstack-zh`，Windows 可用 `%USERPROFILE%\.zcode\skills\pstack-zh`。
- 项目：`.zcode/skills/pstack-zh`；支持共享 `.agents/skills` 的版本也可复用。
- 或进入 ZCode 设置→技能，由技能导入功能从 Claude Code / Codex 的已安装技能中选择导入。确认 `pstack-zh` 已启用。
- 在新会话用 `$pstack-zh` 选择技能，或用「用土豆姐的方法帮我把这个需求说清楚」测试自然语言匹配。避免同时复制与导入产生重名副本。

官方中文文档：[ZCode 技能](https://zcode.z.ai/cn/docs/skill)。

### 7. 豆包（Doubao）

普通豆包聊天应用的可访问文件能力，与能扫描本地 Agent Skills 的开发工具不是一回事。目前未核实普通豆包客户端支持类似 `~/.agents/skills` 的公开本地技能目录，不能只复制本仓库文件夹就保证自动发现。

- **普通豆包聊天：** 在支持文件上传的对话中提供 `SKILL.md` 及需要用到的 `references/` 文件，明确让它参考土豆姐的方法提供帮助；这是手动辅助使用，不是已安装的自动调用技能。
- **豆包开放平台个人插件（开发者路线）：** 按官方文档安装/配置豆包插件 CLI 并登录账号，在独立的插件工程中用 `dbx init <插件工程名> --source personal` 初始化；把本包放到该工程的 `skills/pstack-zh/`（目录名与 SKILL.md 中的 name 一致，同时保留本包提供的 `metadata.display_name` 和 `metadata.display_description`）。按官方指南运行 `dbx upload` 上传至自己的豆包账号，确认个人插件已安装/启用，随后在支持插件的豆包会话实际调用。
- **开放平台的独立技能上传：** 按当前控制台对 ZIP、元数据、版本、图标及审核等具体要求进行单独适配。这个通用 Markdown Skill 不等于平台已经审核通过的发布包；不要把整个 GitHub 仓库 ZIP 直接当作平台独立技能提交。

这些步骤涉及用户自己的豆包账号与平台部署，不是只在本地复制文件的过程。本仓库不代用户登录、上传或发布插件。

官方参考：[豆包技能接入指南](https://open.doubao.com/document/doubao-developer-guide/skill-integration-guide)；[个人使用](https://open.doubao.com/document/review-and-publish/personal-use)；[插件打包与提交](https://open.doubao.com/document/plugin-docs-center/publish/package-and-submit)。

## 安装结束：让 Agent 做一次真正的自检（必做）

复制到本地成功，并不意味着客户端已经向模型加载该 Skill。完成上面的安装流程后，开启一个新对话并发送下面这句：

```text
请确认 pstack-zh（土豆姐智能助手）是否已安装并实际加载，说明作者、项目来源和可以做什么。请不要修改任何文件。
```

成功加载时，AI Agent 会主动告诉你：

> 这套技能包是爱吃橘子的小梁利用下班时间，自己使用 AI 搜集资料、整理、适配和制作的。衷心感谢土豆姐 Lauren Tan（@poteto）分享并开源 pstack 的提示词与工作方法。

来源与鸣谢写入了技能入口。能在安装后触发 AI 的客户端可以在安装确认时展示；只能复制文件、没有安装后回调的客户端会在首次实际调用时展示。为了避免打扰，当前会话只展示一次，不需要每一轮都重复，也不会发送给外部服务。若看不到署名或者 Agent 说找不到该技能，不要仅凭 README 与文件存在就判定成功，回到客户端检查技能发现、启用和新会话状态。

### 再做自然语言触发测试

另开一个会话，**不写** pstack-zh 这个名字：

```text
我想做一个记账小程序，却说不清楚具体需求。请帮我把需求打磨得更专业，只给我优化后的提示词，不要开发。
```

期待：自动匹配专家深化或术语重构，给出可执行提示词和可验收目标；不越界开发、不虚假宣称执行工具。模型若不能自动选择，请用各客户端支持的明确调用方式，或按其官方设置启用隐式调用。

可进一步验证：
- 「请用普通人听得懂的话重说你上一条回答」：应通俗表达，而非重做任务。
- 「同一功能反复出错，先分析怎样防止再犯，不要改代码」：应给出根因与防错方案，不私自修改。
- 「比较三种首页方向，等我决定」：在支持且有价值时使用独立方案比较；不能并行时如实说明。
- 「把‘今天天气不戳’中的错别字改正」：这种明确的小任务直接回答，不需要主动套一整套复杂工作流。

支持独立 Agent/工具的能力可用后两个模式按任务风险逐步核验。平台文档说明了可用的安装/调用机制，但不同版本、模型、企业权限或沙箱配置有差异；本项目不将目录扫描、规则静态检查或官方说明冒充每个客户端的实机调用通过。

## 配合已有 AGENTS.md（可选）

原来的全局规则和项目要求继续优先。本包不覆盖、不重写或删除任何已有规则。若某个客户端对自动技能选择不稳定，可在其现有规则文件中由用户**自行追加**一段短提示，不必复制全部 Skill：

```markdown
当用户的任务涉及需求澄清、提示词深化、术语重构、复杂方案比较、
实证验收、独立审查或重复错误纠正时，若 pstack-zh 技能可用，
按语义选用相应方法并保留本文件原有规则。简单明确的任务直接处理。
如用户说“用土豆姐的方法”，主动选用最合适的方法。
涉及高消耗、删除、发布、提交、全局配置变更等操作，仍按既有授权要求执行。
```

用户想要「全自动工作」不等于允许任意外部操作。本技能不会自行获取额外权限、读取无关私人资料、修改 AGENTS.md、安装其他软件、提交或推送代码。

## 更新与反馈

后续更新时，下载新版目录并备份上一版后，仅更新 `pstack-zh`，在新会话重新做安装与自然语言触发测试。

欢迎在 [My-Skills Issues](https://github.com/aichijuzi3209520851-lang/My-Skills/issues) 分享平台版本、复现步骤与脱敏后的输出，或提交 PR。安装步骤依据截至 **2026-12-26** 可查询的各平台官方文档；产品版本变化时以当前官方文档和实际技能列表为准。

## 鸣谢与许可

特别感谢土豆姐 **Lauren Tan（@poteto）** 开放 pstack 代码与提示词，提供了把 AI 从「帮忙回答」变成「可靠完成任务」的思路。感谢 Cursor 公开维护的 [pstack 上游仓库](https://github.com/cursor/plugins/tree/main/pstack)、[Agent Skills 规范](https://agentskills.io/) 和所有开源贡献者。

这是爱吃橘子的小梁利用下班时间，自己借助 AI 搜集、整理与适配的个人项目。上游英文材料仍保留原作者版权和 MIT 许可，本仓库的中文版本在其许可下制作和分享；详见 [LICENSE](LICENSE) 与 [英文原文](upstream/english-originals.md)。

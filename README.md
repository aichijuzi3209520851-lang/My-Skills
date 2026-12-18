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

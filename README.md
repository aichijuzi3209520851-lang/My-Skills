# My-Skills

个人 DIY 的 TRAE Skills 仓库。每个 Skill 是一个独立的顶层目录，整体拷贝到项目的 `.trae/skills/` 下即可安装使用。

## 目录约定

- 一个 Skill 一个顶层目录，目录名 = Skill 名（与 SKILL.md frontmatter 中的 `name` 一致）
- 目录内标准结构：
  - `SKILL.md`（必备）：Skill 入口，含 frontmatter（name / description）与完整工作流
  - `references/`（可选）：参考资料，如评审标准、XML 模板等
  - `scripts/`（可选）：配套脚本
- 不入库：测试产物、临时解包目录、个人数据与一次性任务文件

## Skill 索引

| Skill | 用途 | 运行依赖 |
|---|---|---|
| [weekly-summary-filler](weekly-summary-filler/) | 依据「日总结素材 + 上周已填周总结 + 优秀评审标准」起草本周周总结，并填入空白 Word 周总结表；表格格式零改动，只填内容 | Python、docx skill 的 unpack/pack 脚本；可选 LibreOffice（PDF 目视校验） |

## 安装方法

将目标 Skill 目录整体拷贝到项目下：

```
<项目根目录>/.trae/skills/<skill-name>/
```

## 新增 Skill 流程

1. 在仓库根目录新建顶层目录（目录名 = Skill 名）
2. 放入 `SKILL.md`，按需附 `references/`、`scripts/`
3. 在上方「Skill 索引」表追加一行
4. 提交并推送

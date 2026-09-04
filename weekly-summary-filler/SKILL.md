---
name: "weekly-summary-filler"
description: "Fills blank weekly work-summary docx templates from daily diaries, last week's plan and review criteria while preserving table format. Invoke when user asks to write/fill 周总结, 周报, weekly summary forms."
---

# Weekly Summary Filler（周总结填表助手）

依据「日总结素材 + 上周已填周总结 + 优秀评审标准」起草本周周总结，并填入空白 Word 周总结表。
核心承诺：**表格格式一律不改，只填内容**；内容真实、具体、敢暴露问题，达到"优秀"评审等级。

## When to Use

- 用户要求"写周总结 / 填周总结表 / 根据日总结生成周报 / 把日总结整理成周总结"
- 文件夹中同时存在：空白周总结模板（.docx）+ 日总结素材（.txt / .docx）
- 用户提供评审标准或优秀范例，要求按标准撰写

## 必备输入

| 输入 | 用途 | 缺失时处理 |
|---|---|---|
| 本周空白周总结模板 docx | 填写目标，格式不可改 | 必须向用户索要 |
| 日总结素材 | 内容唯一事实来源 | 必须向用户索要 |
| 上周已填周总结 docx | 字体格式参照 + 计划闭环核对 | 可跳过闭环，格式从模板标签单元格推断 |
| 评审标准（HTML/文档） | 撰写对标 | 使用 `references/criteria.md` 默认标准 |

## 前置条件与依赖

| 依赖 | 来源 | 接口 | 说明 |
|---|---|---|---|
| Python 3 | 系统环境 | `python --version` | 提取与打包均依赖它 |
| docx skill | TRAE 内置 skill，路径如 `~/.trae-cn/builtin/work/default/skills/docx`（Windows：`c:\Users\<用户名>\.trae-cn\builtin\work\default\skills\docx`） | `scripts/unpack.py <docx> <dir>`；`scripts/pack.py <dir> <输出.docx> --original <模板.docx>` | 提供解包/打包与 XML 校验，pack 成功必须输出 `All validations PASSED` |
| LibreOffice（可选） | 系统环境 | `soffice --headless --convert-to pdf` | 最终 PDF 目视校验 |

若 docx skill 路径不存在或接口变化（脚本改名/参数变化），Step 0 会立即报错停止，**不得**自行绕过或手写打包逻辑，告知用户检查 TRAE 版本或 docx skill 安装情况。

## 使用前提醒（调用本 Skill 后，先向用户播报）

开始干活前，先用一两句话提醒用户：

> 电脑运行环境（Python、docx 解包/打包脚本等）本 Skill 会自动检查，无需你操心；
> 但请确认你已在工程文件夹里提前准备好以下三份材料：
> 1. **上周已填好的周总结 Word 文档** —— 用于字体格式参照与"上周计划"闭环核对
> 2. **本周空白周总结模板 Word 文档** —— 填写目标，格式一律不改
> 3. **自己需要补充的内容（日总结素材，.txt / .docx）** —— 撰写内容的唯一事实来源

提醒之后，必须在 Step 0 中**实际核验**这些文件是否存在，不能只口头提醒。

## Step 0：环境与文件检查（先做，不通过不动手）

1. 运行 `python --version` 确认 Python 可用（提取与打包均依赖它）
2. 调用 `docx` skill（Skill 工具）加载 unpack/pack 工作流，确认其 `scripts/unpack.py`、`scripts/pack.py` 路径存在
3. 确认本 skill 目录下的 `scripts/extract_docx_text.py` 可运行：`python scripts/extract_docx_text.py <任一docx>`
4. （可选）`soffice --version` 检查 LibreOffice，用于最终视觉校验
5. **列出工程文件夹目录，实际核验以下三类文件是否存在**（不靠用户口头确认）：
   - 上周已填周总结 docx（格式参照 + 计划闭环）
   - 本周空白周总结模板 docx（填写目标）
   - 日总结 / 自定义补充内容素材（.txt / .docx，内容唯一来源）
   - 若用户未指明具体文件名，按目录中文件名特征（如含"周总结/周报""空白/模板"、日期）匹配候选，并向用户确认选用的文件
6. 任一必备项缺失：立即告知用户缺什么、应放到哪个目录、如何补，**不得带病继续**

## Step 1：读取素材

1. 用 `scripts/extract_docx_text.py` 提取上周周总结、本周模板的全文
2. 完整阅读日总结素材（逐天、逐条）
3. 若提供评审标准文件，提取"优秀"等级标准条目
4. 记录关键信息：
   - 本周模板的表格栏目名称与行顺序
   - 上周已填内容单元格所用字体与字号（如 仿宋_GB2312、sz=21 即五号）
   - 上周"下周工作计划"逐条摘录（供闭环核对）

## Step 2：按优秀标准起草内容

对照 `references/criteria.md` 的五要素撰写：

1. **结构完整、各模块充实**：每个栏目都填满，每栏 3 条编号条目（工作体会可 3-5 条）
2. **具体设备/数据细节**：保留日总结中的设备型号、参数数值、任务数量、时间点，不泛化；描述工作/学习尽量包含五要素：做了什么、怎么做的、结果如何、遇到了什么问题、怎么解决的
3. **敢于暴露问题**：**至少写出 1 个**本周具体问题/失误（工作体会及建议栏宜 2 条以上），卡点、拖延、没听懂、没完成的事如实写，按"现象 → 根因 → 改进动作"展开
4. **真实复盘思考**：提炼方法论（如"先懂原理再动手""讲一遍是检验真懂的方式"），不喊口号；体会用"具体事件 + 我的反思 + 以后怎么做"三段式，每条有具体事例支撑
5. **计划与问题呼应**：下周计划逐条对应本周卡点或上周计划的延续，具体可落地，形成"发现问题 → 制定计划 → 改进提升"闭环
6. **提交前自查**：填表日期正确、文件名无"(1)"类副本后缀、各栏充实无空栏、全文无负面情绪与套话（清单见 `references/criteria.md`）

**闭环核对**：上周"下周计划"每一条，本周总结中都要有交代（已完成 / 进行中 / 未完成及原因）。

**红线**：可以提炼、升华、合理衔接，但**严禁虚构**日总结中不存在的设备、数据、事件、人物。

## Step 3：填入表格（格式零改动）

1. 解包模板：`python <docx-skill>/scripts/unpack.py 模板.docx unpacked/`
2. 阅读 `word/document.xml`，定位每个空白内容单元格（通常只含一个空 `<w:p>`）
3. 按 `references/cell-template.xml` 的结构，用 Edit 工具将空段落替换为内容段落：
   - 字体、字号**必须**照抄上周已填内容单元格（或模板标签单元格）的 `<w:rPr>`
   - 字体 fallback 顺序：上周已填内容单元格 → 模板标签单元格 → 若取到的是主题字体（如 `w:ascii="minorHAnsi"`，无显式字体名，照抄可能不生效），回退为显式写入 `仿宋_GB2312` + `sz=21`（显式字体覆盖主题字体，保证所见即所得），并在交付时向用户说明发生了回退
   - 每条编号条目一个独立 `<w:p>`，不用换行符
   - 中文引号直接写 `“ ”` 字符；不要写 `&#x201C;` 等 XML 实体
   - 保留模板已有的行距设置（如 `<w:spacing w:line="220" w:lineRule="exact"/>`）
   - **每个单元格一次 Edit、逐格顺序执行，严禁同一条消息内并行多个 Edit 改同一文件**（实测并行会互相覆盖，导致中间某格内容丢失）
4. **禁止改动**：表格边框、列宽、表格总宽、标签单元格文字、表头行、填写说明、`<w:sectPr>` 页面设置

## Step 4：打包与校验（防乱码、防格式错乱）

1. 打包：`python <docx-skill>/scripts/pack.py unpacked/ 输出.docx --original 模板.docx`
   - 必须看到 `All validations PASSED`，失败则修复 XML 后重打
   - 核对打包输出的段落增量：`Paragraphs: A → B`，B-A 必须等于实际新增段落数；不符说明有编辑丢失，回 unpacked 检查并重填
   - 若需手工生成 `w14:paraId`，必须小于 `0x80000000`（8 位十六进制），否则校验报 ID 约束违规
2. 用 `scripts/extract_docx_text.py` 重新提取输出文档文本，逐项核对（加 `--coords` 参数可输出「[表t 行r 列c]」坐标，便于逐格核对内容落在正确单元格）：
   - [ ] 各栏目内容齐全、栏目顺序与模板一致
   - [ ] 表头、姓名/岗位/日期行、填写说明与模板完全一致（未被误改）
   - [ ] 无乱码：重点排查编码错乱字符（如"浠"类）、字面量 `&#x...;` 实体、问号/菱形替换符
   - [ ] 无 XML 标签残留（如 `<w:t>` 出现在正文文本中）
   - [ ] 提交前自查清单通过（`references/criteria.md`）：至少 1 个问题暴露、计划呼应问题、填表日期正确、无负面情绪与套话
3. 若环境有 LibreOffice，转 PDF 目视确认表格未错乱：`soffice --headless --convert-to pdf 输出.docx`
4. 任何一项不通过：回到 unpacked XML 定位问题段落，修复后重新打包校验，**不得带问题交付**

## Step 5：交付

1. 将输出文件覆盖保存到用户指定的目标路径
2. 提供 `[文件名](computer://绝对路径)` 链接
3. 主动列出可能与事实有出入的条目（如依据上周计划合理延续的内容），请用户核对修正

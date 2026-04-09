---
date: 2026-04-07
---

# Module Index System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a unified module-directory system for the nine numbered root folders, including a dedicated CSS snippet, one root hub note, and one styled module index note per numbered module.

**Architecture:** Use one isolated snippet, `Module Index Themes.css`, to define shared layout plus per-module color variables. Create one root hub note at the vault root and one mixed-mode directory note inside each numbered module. Use hand-authored overview sections for stable navigation and Dataview blocks for first-level auto expansion plus selected second-level expansion.

**Tech Stack:** Obsidian Markdown, CSS snippets, Dataview queries, YAML frontmatter

---

## File Structure

### Create

- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/.obsidian/snippets/Module Index Themes.css`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/知识库总目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/1-科研/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/2-LLM学习/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/3-上下文知识库/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/4-就业技能/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/5-专业课程/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/6-Prompt/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/7-AI实验室/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/8-读书笔记/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/9-Notes/模块目录.md`

### Read-Only References

- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/.obsidian/snippets/Daily Note Themes.css`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/.obsidian/snippets/General Tweaks.css`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/1-科研/1-目录索引.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/8-读书笔记/书籍总览目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/9-Notes/Notes Home.md`

### Do Not Modify

- Existing daily and weekly styling files
- Existing notes that are not the new module index notes
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/1-科研/1-目录索引.md`

### Constraints

- This workspace is not a git repository. Do not add commit steps during execution.
- Use isolated `cssclasses` only. Do not add global selectors that style unrelated notes.
- Keep Dataview expansion shallow by default.

### Shared Query Pattern

Use this query shape for first-level module expansion:

```dataview
TABLE WITHOUT ID
  choice(file.folder = this.file.folder, "当前目录", replace(file.folder, this.file.folder + "/", "")) AS "位置",
  file.link AS "内容"
FROM ""
WHERE startswith(file.folder, this.file.folder)
  AND file.path != this.file.path
  AND length(split(replace(file.folder, this.file.folder, ""), "/")) <= 2
SORT file.folder ASC, file.name ASC
```

Use this query shape for second-level focused sections:

```dataview
LIST FROM "9-Notes/9-1 Daily Note"
SORT file.name DESC
```

Adjust the `FROM` path per module.

### Shared Frontmatter Pattern

```yaml
---
cssclasses:
  - module-index
  - module-1
---
```

Replace the second class with `module-2` through `module-9` as needed.

### Shared Section Skeleton

```md
# 1-科研 · 模块目录

> [!NOTE]
> [[知识库总目录|返回知识库总目录]] · [[1-科研|打开模块根目录]]

## 模块概览
一句话说明这个模块主要收纳什么内容。

## 核心入口
- [[模块目录]]
- [[某个重点笔记]]
- [[某个重点子目录]]

## 内容展开
```dataview
TABLE WITHOUT ID
  choice(file.folder = this.file.folder, "当前目录", replace(file.folder, this.file.folder + "/", "")) AS "位置",
  file.link AS "内容"
FROM ""
WHERE startswith(file.folder, this.file.folder)
  AND file.path != this.file.path
  AND length(split(replace(file.folder, this.file.folder, ""), "/")) <= 2
SORT file.folder ASC, file.name ASC
```
```

### Manual Verification Pattern

Use these commands during execution:

```bash
rg -n "module-index|module-hub|module-[1-9]" /Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库
rg -n "cssclasses:" /Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/*/模块目录.md
```

Expected:

- every new directory note has `module-index` plus one module color class
- root hub has `module-hub`
- snippet defines shared classes and module color overrides

### Visual Verification Checklist

- Enable the new snippet in Obsidian appearance settings.
- Open `知识库总目录.md` and confirm the hero/header block, module entry blocks, and internal links render correctly.
- Open at least three module notes with different content density, including `1-科研`, `8-读书笔记`, and `9-Notes`.
- Confirm daily and weekly notes are visually unchanged.

---

### Task 1: Create The Shared Module CSS Snippet

**Files:**
- Create: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/.obsidian/snippets/Module Index Themes.css`
- Read: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/.obsidian/snippets/Daily Note Themes.css`

- [ ] **Step 1: Write the snippet skeleton with shared variables and scope guards**

```css
:root {
  --module-radius: 16px;
  --module-gap: 16px;
  --module-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
}

.module-index,
.module-hub {
  --module-primary: #3b87f0;
  --module-highlight: #aedbfa;
  --module-bg: #f7fbff;
  --module-panel: rgba(255, 255, 255, 0.88);
  --module-text: #122033;
  --module-muted: #526173;
  color: var(--module-text);
}
```

- [ ] **Step 2: Add shared page layout, hero, section, and list styling**

```css
.module-index,
.module-hub {
  line-height: 1.8;
}

.module-index .markdown-preview-sizer,
.module-hub .markdown-preview-sizer {
  background:
    radial-gradient(circle at top right, color-mix(in srgb, var(--module-highlight) 55%, transparent), transparent 28%),
    linear-gradient(180deg, color-mix(in srgb, var(--module-bg) 96%, white), white);
  border-radius: 24px;
  padding: 28px;
}

.module-index :is(h1, h2, h3, h4),
.module-hub :is(h1, h2, h3, h4) {
  font-family: "Times New Roman", "JetBrainsMono Nerd Font Mono", "JetBrains Mono", serif;
}

.module-index h2,
.module-hub h2 {
  background: var(--module-primary);
  color: white;
  width: fit-content;
  padding: 4px 16px;
  border-radius: 999px;
}

.module-index blockquote,
.module-hub blockquote {
  background: var(--module-panel);
  border: 1px solid color-mix(in srgb, var(--module-primary) 18%, transparent);
  border-radius: var(--module-radius);
  padding: 12px 18px;
  box-shadow: var(--module-shadow);
}
```

- [ ] **Step 3: Add dedicated styles for list blocks, tables, and internal links**

```css
.module-index :is(ul, ol),
.module-hub :is(ul, ol) {
  padding-left: 1.4em;
}

.module-index table,
.module-hub table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: var(--module-panel);
  border-radius: var(--module-radius);
  overflow: hidden;
}

.module-index :is(a, .internal-link),
.module-hub :is(a, .internal-link) {
  color: var(--module-primary);
  text-decoration: none;
  font-weight: 700;
}
```

- [ ] **Step 4: Add per-module color overrides**

```css
.module-1 { --module-primary: #b84545; --module-highlight: #f6c2c2; --module-bg: #fff7f7; }
.module-2 { --module-primary: #3b87f0; --module-highlight: #aedbfa; --module-bg: #f4f9ff; }
.module-3 { --module-primary: #7a5af8; --module-highlight: #d9ccff; --module-bg: #faf7ff; }
.module-4 { --module-primary: #e57a28; --module-highlight: #ffd2ad; --module-bg: #fff8f1; }
.module-5 { --module-primary: #2f9e44; --module-highlight: #c8efce; --module-bg: #f5fff6; }
.module-6 { --module-primary: #8f5bd6; --module-highlight: #e1d0ff; --module-bg: #fbf7ff; }
.module-7 { --module-primary: #008b8b; --module-highlight: #b9ecec; --module-bg: #f2ffff; }
.module-8 { --module-primary: #d25f8f; --module-highlight: #f7cade; --module-bg: #fff7fb; }
.module-9 { --module-primary: #4f46e5; --module-highlight: #c7c8ff; --module-bg: #f6f6ff; }
```

- [ ] **Step 5: Verify the snippet file contains all shared and color classes**

Run:

```bash
rg -n "module-index|module-hub|module-1|module-9" '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/.obsidian/snippets/Module Index Themes.css'
```

Expected:

- matches for shared classes
- matches for all module color classes

---

### Task 2: Create The Root Hub Note

**Files:**
- Create: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/知识库总目录.md`
- Read: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/9-Notes/Notes Home.md`

- [ ] **Step 1: Write the hub frontmatter and top-level hero**

```md
---
cssclasses:
  - module-hub
---

# 知识库总目录

> [!NOTE]
> 这是整个知识库的统一导航入口。优先从这里进入各模块目录，再跳转到具体内容。
```

- [ ] **Step 2: Add the nine module entry blocks**

```md
## 模块导航

- [[1-科研/模块目录|1-科研]]
- [[2-LLM学习/模块目录|2-LLM学习]]
- [[3-上下文知识库/模块目录|3-上下文知识库]]
- [[4-就业技能/模块目录|4-就业技能]]
- [[5-专业课程/模块目录|5-专业课程]]
- [[6-Prompt/模块目录|6-Prompt]]
- [[7-AI实验室/模块目录|7-AI实验室]]
- [[8-读书笔记/模块目录|8-读书笔记]]
- [[9-Notes/模块目录|9-Notes]]
```

- [ ] **Step 3: Add cross-module utility links**

```md
## 常用入口

- [[9-Notes/Notes Home|Notes Home]]
- [[8-读书笔记/书籍总览目录|书籍总览目录]]
```

- [ ] **Step 4: Verify the hub note links to all nine modules**

Run:

```bash
rg -n "\[\[[1-9]-.*模块目录" '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/知识库总目录.md'
```

Expected:

- nine matches, one for each numbered module

---

### Task 3: Create Directory Notes For Modules 1 To 3

**Files:**
- Create: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/1-科研/模块目录.md`
- Create: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/2-LLM学习/模块目录.md`
- Create: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/3-上下文知识库/模块目录.md`
- Read: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/1-科研/1-目录索引.md`
- Read: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/3-上下文知识库/Self-Preference.md`

- [ ] **Step 1: Create `1-科研/模块目录.md` with module class, hero, and focused sections**

```md
---
cssclasses:
  - module-index
  - module-1
---

# 1-科研 · 模块目录

> [!NOTE]
> [[知识库总目录|返回知识库总目录]] · [[1-科研|打开模块根目录]] · [[1-目录索引|现有索引]]

## 模块概览
科研模块主要收纳科研绘图、论文阅读、写作和科研想法。

## 核心入口
- [[1-1科研绘图]]
- [[1-2论文md]]
- [[1-3科研写作]]
- [[1-4科研Idea]]

## 内容展开
```dataview
TABLE WITHOUT ID
  choice(file.folder = this.file.folder, "当前目录", replace(file.folder, this.file.folder + "/", "")) AS "位置",
  file.link AS "内容"
FROM "1-科研"
WHERE startswith(file.folder, this.file.folder)
  AND file.path != this.file.path
SORT file.folder ASC, file.name ASC
```
```

- [ ] **Step 2: Create `2-LLM学习/模块目录.md` with empty-state friendly copy**

```md
---
cssclasses:
  - module-index
  - module-2
---

# 2-LLM学习 · 模块目录

> [!NOTE]
> [[知识库总目录|返回知识库总目录]] · [[2-LLM学习|打开模块根目录]]

## 模块概览
LLM 学习模块用于沉淀模型原理、工具链、实验记录和应用方法。

## 核心入口
- [[知识库总目录]]
- [[2-LLM学习]]

## 内容展开
```dataview
TABLE WITHOUT ID
  file.folder AS "位置",
  file.link AS "内容"
FROM "2-LLM学习"
WHERE file.path != this.file.path
SORT file.folder ASC, file.name ASC
```
```

- [ ] **Step 3: Create `3-上下文知识库/模块目录.md` with a link to `Self-Preference`**

```md
---
cssclasses:
  - module-index
  - module-3
---

# 3-上下文知识库 · 模块目录

> [!NOTE]
> [[知识库总目录|返回知识库总目录]] · [[3-上下文知识库|打开模块根目录]]

## 模块概览
这个模块用于沉淀稳定偏好、个人上下文和可复用背景信息。

## 核心入口
- [[Self-Preference]]

## 内容展开
```dataview
TABLE WITHOUT ID
  file.folder AS "位置",
  file.link AS "内容"
FROM "3-上下文知识库"
WHERE file.path != this.file.path
SORT file.folder ASC, file.name ASC
```
```

- [ ] **Step 4: Verify modules 1 to 3 use the right classes and links**

Run:

```bash
rg -n "module-index|module-[1-3]|知识库总目录|内容展开" \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/1-科研/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/2-LLM学习/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/3-上下文知识库/模块目录.md'
```

Expected:

- each file contains `module-index`
- each file contains the correct module color class
- each file links back to `知识库总目录`

---

### Task 4: Create Directory Notes For Modules 4 To 6

**Files:**
- Create: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/4-就业技能/模块目录.md`
- Create: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/5-专业课程/模块目录.md`
- Create: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/6-Prompt/模块目录.md`
- Read: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/4-就业技能/学习路线.md`
- Read: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/6-Prompt/日报转周报提示词.md`
- Read: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/6-Prompt/科研论文提示词.md`

- [ ] **Step 1: Create `4-就业技能/模块目录.md`**

```md
---
cssclasses:
  - module-index
  - module-4
---

# 4-就业技能 · 模块目录

> [!NOTE]
> [[知识库总目录|返回知识库总目录]] · [[4-就业技能|打开模块根目录]]

## 模块概览
这个模块整理求职准备、技能路线和相关积累。

## 核心入口
- [[学习路线]]

## 内容展开
```dataview
TABLE WITHOUT ID file.folder AS "位置", file.link AS "内容"
FROM "4-就业技能"
WHERE file.path != this.file.path
SORT file.folder ASC, file.name ASC
```
```

- [ ] **Step 2: Create `5-专业课程/模块目录.md`**

```md
---
cssclasses:
  - module-index
  - module-5
---

# 5-专业课程 · 模块目录

> [!NOTE]
> [[知识库总目录|返回知识库总目录]] · [[5-专业课程|打开模块根目录]]

## 模块概览
专业课程模块用于整理课程笔记、复习资料和知识归档。

## 核心入口
- [[知识库总目录]]

## 内容展开
```dataview
TABLE WITHOUT ID file.folder AS "位置", file.link AS "内容"
FROM "5-专业课程"
WHERE file.path != this.file.path
SORT file.folder ASC, file.name ASC
```
```

- [ ] **Step 3: Create `6-Prompt/模块目录.md` with second-level skill expansion**

```md
---
cssclasses:
  - module-index
  - module-6
---

# 6-Prompt · 模块目录

> [!NOTE]
> [[知识库总目录|返回知识库总目录]] · [[6-Prompt|打开模块根目录]]

## 模块概览
Prompt 模块用于沉淀可复用提示词、技能组织和写作模版。

## 核心入口
- [[日报转周报提示词]]
- [[科研论文提示词]]
- [[6-1技能skills]]

## 内容展开
```dataview
TABLE WITHOUT ID file.folder AS "位置", file.link AS "内容"
FROM "6-Prompt"
WHERE file.path != this.file.path
SORT file.folder ASC, file.name ASC
```

## 技能子目录
```dataview
LIST FROM "6-Prompt/6-1技能skills"
SORT file.name ASC
```
```

- [ ] **Step 4: Verify modules 4 to 6**

Run:

```bash
rg -n "module-4|module-5|module-6|技能子目录|学习路线" \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/4-就业技能/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/5-专业课程/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/6-Prompt/模块目录.md'
```

Expected:

- each file contains the correct module color class
- prompt directory note includes the dedicated second-level section

---

### Task 5: Create Directory Notes For Modules 7 To 9

**Files:**
- Create: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/7-AI实验室/模块目录.md`
- Create: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/8-读书笔记/模块目录.md`
- Create: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/9-Notes/模块目录.md`
- Read: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/8-读书笔记/书籍总览目录.md`
- Read: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/9-Notes/Notes Home.md`

- [ ] **Step 1: Create `7-AI实验室/模块目录.md`**

```md
---
cssclasses:
  - module-index
  - module-7
---

# 7-AI实验室 · 模块目录

> [!NOTE]
> [[知识库总目录|返回知识库总目录]] · [[7-AI实验室|打开模块根目录]]

## 模块概览
AI 实验室模块用于组织实验、原型和验证记录。

## 核心入口
- [[知识库总目录]]

## 内容展开
```dataview
TABLE WITHOUT ID file.folder AS "位置", file.link AS "内容"
FROM "7-AI实验室"
WHERE file.path != this.file.path
SORT file.folder ASC, file.name ASC
```
```

- [ ] **Step 2: Create `8-读书笔记/模块目录.md` with a second-level books section**

```md
---
cssclasses:
  - module-index
  - module-8
---

# 8-读书笔记 · 模块目录

> [!NOTE]
> [[知识库总目录|返回知识库总目录]] · [[8-读书笔记|打开模块根目录]]

## 模块概览
读书笔记模块用于组织书籍总览、单本书笔记和阅读相关记录。

## 核心入口
- [[书籍总览目录]]
- [[书籍]]

## 内容展开
```dataview
TABLE WITHOUT ID file.folder AS "位置", file.link AS "内容"
FROM "8-读书笔记"
WHERE file.path != this.file.path
SORT file.folder ASC, file.name ASC
```

## 书籍子目录
```dataview
LIST FROM "8-读书笔记/书籍"
SORT file.name ASC
```
```

- [ ] **Step 3: Create `9-Notes/模块目录.md` with focused second-level sections for Daily and Weekly**

```md
---
cssclasses:
  - module-index
  - module-9
---

# 9-Notes · 模块目录

> [!NOTE]
> [[知识库总目录|返回知识库总目录]] · [[9-Notes|打开模块根目录]] · [[Notes Home]]

## 模块概览
Notes 模块收纳日报、周报、月报、季度、年度和会议记录。

## 核心入口
- [[Notes Home]]
- [[9-1 Daily Note]]
- [[9-2 Weekly Note]]
- [[9-6 Group Meeting]]

## 内容展开
```dataview
TABLE WITHOUT ID file.folder AS "位置", file.link AS "内容"
FROM "9-Notes"
WHERE file.path != this.file.path
SORT file.folder ASC, file.name ASC
```

## 日报
```dataview
LIST FROM "9-Notes/9-1 Daily Note"
SORT file.name DESC
```

## 周报
```dataview
LIST FROM "9-Notes/9-2 Weekly Note"
SORT file.name DESC
```
```

- [ ] **Step 4: Verify modules 7 to 9**

Run:

```bash
rg -n "module-7|module-8|module-9|书籍子目录|日报|周报|Notes Home" \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/7-AI实验室/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/8-读书笔记/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/9-Notes/模块目录.md'
```

Expected:

- each file contains the correct module color class
- reading and notes modules include their second-level sections

---

### Task 6: Enable, Review, And Validate The Whole System

**Files:**
- Modify: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/.obsidian/appearance.json`
- Review: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/知识库总目录.md`
- Review: `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/*/模块目录.md`

- [ ] **Step 1: Add the new snippet name to enabled snippets if you want it on by default**

```json
{
  "enabledCssSnippets": [
    "General Tweaks",
    "Daily Note Themes",
    "line-spacing",
    "Module Index Themes"
  ]
}
```

- [ ] **Step 2: Verify appearance config and new snippet filename agree**

Run:

```bash
rg -n "Module Index Themes" \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/.obsidian/appearance.json' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/.obsidian/snippets/Module Index Themes.css'
```

Expected:

- one match in `appearance.json`
- one match in the snippet filename path

- [ ] **Step 3: Run final content verification**

Run:

```bash
rg -n "module-index|module-hub|知识库总目录|内容展开" \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/知识库总目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/1-科研/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/2-LLM学习/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/3-上下文知识库/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/4-就业技能/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/5-专业课程/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/6-Prompt/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/7-AI实验室/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/8-读书笔记/模块目录.md' \
  '/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/9-Notes/模块目录.md'
```

Expected:

- root hub uses `module-hub`
- all module notes use `module-index`
- all notes include content expansion sections

- [ ] **Step 4: Perform manual Obsidian spot checks**

Check:

- `知识库总目录.md` renders the module hub correctly
- `1-科研/模块目录.md` renders curated entries plus auto-expanded items
- `8-读书笔记/模块目录.md` renders the books section correctly
- `9-Notes/模块目录.md` renders daily and weekly sublists correctly
- daily and weekly notes still match their existing theme

---

## Self-Review

### Spec Coverage

- Shared isolated CSS snippet: covered by Task 1
- Root hub note: covered by Task 2
- One directory note per numbered root module: covered by Tasks 3 to 5
- Unified visual language with module color classes: covered by Task 1 and note frontmatter in Tasks 3 to 5
- One-level default expansion and selective second-level expansion: covered by Tasks 3 to 5
- Root hub as navigation home rather than full recursive dump: covered by Task 2

### Placeholder Scan

- No unresolved placeholders or deferred wording in executable steps
- Every file path is explicit
- Every note task contains concrete content blocks

### Type And Naming Consistency

- Shared CSS class names are consistent: `module-index`, `module-hub`, `module-1` through `module-9`
- Shared note file name is consistent: `模块目录.md`
- Root hub file name is consistent: `知识库总目录.md`

# Module Index Design

Date: 2026-04-07
Scope: knowledge base root modules `1-科研` through `9-Notes`
Status: approved design, pending implementation plan

## Goal

Create a unified module-directory system for every root-level folder whose name starts with a number. Each module gets a dedicated directory note with a shared visual language and independent `cssclasses` control. A single root-level hub note links to all module directory notes.

## User Intent

- Every numbered root module should have a directory note that expands its contents.
- All module directory notes should share one consistent style.
- The style must be isolated through dedicated `cssclasses`, not by global selectors that affect unrelated notes.
- The root of the knowledge base should contain one large hub note that gathers all module directories.
- The visual language should feel related to the existing daily-note styling, but adapted into a lighter card-based index layout.
- Each module directory should combine hand-authored overview content with automatic content listing.
- Automatic listing should show one level by default, with selected commonly used subfolders allowed to get separate second-level expansion blocks.

## Out of Scope

- Reworking existing daily, weekly, or prose styling.
- Building a full recursive explorer that dumps every note in the vault.
- Moving content files or reorganizing existing folders.
- Creating per-module custom layouts that diverge from the shared structure.

## Affected Modules

- `1-科研`
- `2-LLM学习`
- `3-上下文知识库`
- `4-就业技能`
- `5-专业课程`
- `6-Prompt`
- `7-AI实验室`
- `8-读书笔记`
- `9-Notes`

## File Layout

### Root Hub

- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/知识库总目录.md`

### Module Directory Notes

- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/1-科研/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/2-LLM学习/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/3-上下文知识库/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/4-就业技能/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/5-专业课程/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/6-Prompt/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/7-AI实验室/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/8-读书笔记/模块目录.md`
- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/9-Notes/模块目录.md`

### CSS Snippet

- `/Users/epiphanyer/Desktop/knowledge_bases/lh的计算机知识库/.obsidian/snippets/Module Index Themes.css`

## CSS Strategy

Use a brand-new snippet instead of extending `Daily Note Themes.css`. This keeps module-directory styling independent from daily/weekly note behavior.

### Shared Classes

- `module-index`: shared layout and typography for module directory notes
- `module-hub`: shared layout for the root hub note
- `module-hero`: hero/header block
- `module-nav`: curated navigation block
- `module-section`: reusable section container
- `module-links`: styled lists of links
- `module-meta`: supporting metadata row

### Module Color Classes

- `module-1`
- `module-2`
- `module-3`
- `module-4`
- `module-5`
- `module-6`
- `module-7`
- `module-8`
- `module-9`

These classes only override color variables such as:

- `--module-primary`
- `--module-highlight`
- `--module-bg`
- `--module-text`
- `--module-muted`

Layout, spacing, borders, and heading treatment stay in `module-index` and `module-hub`.

## Visual Direction

- Preserve the strong identity of the daily-note style while shifting to a lighter, more index-friendly presentation.
- Use soft background gradients instead of a full dark canvas.
- Keep bold high-contrast headings and accent bars.
- Style subsection labels and important links with pill-like blocks inspired by the previous `h4` treatment.
- Keep auto-generated lists simpler than hero/navigation blocks so directory pages remain readable.

## Frontmatter Convention

### Module Directory Notes

```yaml
cssclasses:
  - module-index
  - module-1
```

The second class changes by module number.

### Root Hub Note

```yaml
cssclasses:
  - module-hub
```

## Page Structure

Every module directory note follows the same four-part structure.

### 1. Hero

- Module title
- One-sentence summary
- Shortcut links such as return to root hub, open module folder, and a few common entry points

### 2. Core Navigation

- A hand-authored set of 3 to 6 important links
- Presented as highlighted navigation blocks or link pills

### 3. Auto Expansion

- Dataview output for first-level contents inside the module root
- Additional second-level Dataview blocks only for selected high-value subfolders

### 4. Footer Support

- Recent updates
- Cross-module links
- Return to root hub

The root hub note is intentionally simpler:

- top-level title and short explanation
- nine module entry blocks
- a small number of cross-module utility links

## Dataview Rules

- Each module directory note lists only the next level under its own module root by default.
- No full recursive dump of the whole module.
- Common subfolders may get dedicated second-level Dataview sections.
- The root hub note does not auto-expand all module contents; it remains a navigation home.

## Content Model

Each module directory note is mixed-mode:

- top section is stable, curated, and hand-authored
- lower section is automatically maintained through Dataview

This avoids constant manual upkeep while preserving a deliberate information architecture.

## Implementation Deliverables

- Add `Module Index Themes.css`
- Create `知识库总目录.md`
- Create one `模块目录.md` note under each numbered root module
- Wire module notes to the hub and the hub back to module notes
- Add frontmatter `cssclasses` to every new directory note
- Include Dataview blocks with one-level default expansion
- Add selected second-level blocks where they materially improve navigation

## Risks and Constraints

- The workspace is not currently a git repository, so the design document cannot be committed here.
- Dataview formatting can be visually inconsistent if the CSS assumes a stricter DOM than Dataview actually renders.
- Some modules may have sparse contents; their directory notes should still preserve the same frame without looking empty.
- Second-level expansion needs moderation; overusing it would recreate the clutter this design is meant to solve.

## Rejected Alternatives

- Pure manual directory notes: rejected due to maintenance cost
- Fully recursive automatic vault listings: rejected due to poor readability
- Reusing daily-note CSS directly: rejected because it would couple unrelated note types and repeat the recent selector conflict
- Creating a separate physical `0-目录/` folder: rejected because the user explicitly wants one root hub note instead

## Testing and Verification Expectations

Implementation should verify:

- new snippet appears in `.obsidian/snippets`
- each generated note has the expected `cssclasses`
- Dataview blocks point at the intended module paths
- root hub links to all nine module directory notes
- no existing daily/weekly styling files are modified in a way that reintroduces selector collisions

## Next Step

Write an implementation plan that covers:

- snippet creation
- shared note template structure
- module-by-module note creation
- Dataview query pattern
- verification steps

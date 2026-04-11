---
date: 2026-04-09
---
	流程类

  - using-superpowers：会话起始总规则。刚开新任务、需要判断该走什么流程时用。
  - brainstorming：先澄清设计再动手。做新功能、改行为、做组件前用。
  - plan：输出执行计划。任务多步骤、先想清楚再做时用。
  - ralplan：更强调权衡和共识的计划版。复杂改动、架构取舍时用。
  - writing-plans：把设计落成可执行计划。已有方案后进入实施前用。
  - executing-plans：按现成计划执行。计划已写好时用。
  - autopilot：从想法到实现全自动推进。需求明确、希望我自己推进到底时用。
  - ralph：持续循环直到完成。任务要我别停、一路做完时用。
  - cancel：取消当前 OMX 模式。停止 autopilot/ralph/team 等时用。
  - trace：查看这次代理流程记录。排查流程、复盘时用。

  并行/多代理

  - dispatching-parallel-agents：识别并行机会。多个独立小任务可同时做时用。
  - subagent-driven-development：当前会话里拆任务给子代理。功能实现可分块时用。
  - team：tmux 团队协作模式。大任务、明确多工种分工时用。
  - worker：团队模式下的工作协议。只有 team/swarm 中用。
  - ultrawork：高吞吐并行执行。大量独立任务时用。

  需求澄清/深访谈

  - deep-interview：逐步追问需求，避免误解。你说“别假设”“先问清楚”时用。
  - analyze：深入分析问题，不急着改代码。调查现状、看问题成因时用。

  调试/修复

  - systematic-debugging：严格按根因排查。遇到 bug、报错、异常行为时先用。
  - test-driven-development：先写失败测试再实现。功能/修 bug 时用。
  - build-fix：修构建、类型、工具链错误。编译不过、类型爆炸时用。
  - doctor：检查 oh-my-codex 安装问题。工具本身出问题时用。
  - receiving-code-review：处理评审意见。收到 review comment 后用。

  评审/验证

  - code-review：全面代码审查。你说“review”默认优先用它。
  - security-review：安全审查。认证、权限、注入、泄露风险时用。
  - requesting-code-review：提交前请求审查。功能完成准备收尾时用。
  - verification-before-completion：完成前强制验证。准备宣布“搞定了”之前用。
  - visual-verdict：视觉对比验收。页面样式、截图比对时用.

  清理/重构

  - ai-slop-cleaner：去 AI 味、简化代码。清理臃肿实现时用。
  - writing-plans：重构前先出方案。多步骤 cleanup 时很适合。
  - finishing-a-development-branch：开发完成后决定怎么收尾。准备 merge/整理分支时用。

  Obsidian 专用

  - obsidian-markdown：写 Obsidian 风格 Markdown。改笔记、callout、wikilink 时用。
  - obsidian-cli：对 Obsidian vault 做命令操作。搜笔记、批量改、插件调试时用。
  - obsidian-bases：处理 .base 文件。你这次这种 Bases 视图就适合。
  - json-canvas：处理 .canvas 文件。画布节点、连线编辑时用。
  - obsidian-bases：表格/卡片/过滤视图设计。做笔记数据库时用。
  - obsidian-markdown：frontmatter、embed、callout 等语法。写规范 Obsidian 笔记时用。

  OpenAI / 文档 / 外部资料

  - openai-docs：查 OpenAI 官方文档。问 API、模型、官方能力时用。
  - defuddle：读取网页正文去噪。给我 URL 要我读文章/文档时用。
  - researcher：这不是 skill，而是可派的子代理角色。外部文档调查时可派。

  前端 / 页面 / 视觉

  - web-clone：按 URL 克隆网页。要仿站时用。
  - visual-verdict：页面视觉验收。改 UI 后看差异时用。
  - designer：这是子代理角色，不是 skill。做交互方案时可派。

  通知/环境/辅助

  - configure-notifications：配置 OMX 通知。
  - hud：显示或配置 HUD 状态栏。
  - omx-setup：初始化 OMX。
  - help：查看 oh-my-codex 用法。
  - note：把关键上下文写进 notepad，便于跨轮保留。
  - skill：管理本地技能，查找/安装/编辑 skill。
  - skill-installer：安装技能。
  - skill-creator / writing-skills：创建或修改 skill。
  - plugin-creator：创建 Codex 插件骨架。

  Git / 分支 / 工作区

  - using-git-worktrees：需要隔离工作区时用。
  - git-master：这是子代理角色，不是 skill。整理提交历史时可派。

  自动化巡检

  - 每日Skills巡检优化（见 `6-Prompt/6-3自动流定时任务/自动持续改进skill.md`）：固定顺序为“先读当天对话文件->再分析->再改 skills->最后报告”。
  - 若当天对话文件是总结而非原文逐轮记录，必须触发原文阻断并回退读取 `.omx/logs/turns-YYYY-MM-DD.jsonl`，且在报告标注风险边界。

  图像 / 多模态

  - imagegen：生成或编辑位图图片。
  - vision：这是子代理角色，不是 skill。看截图、图像分析时可派。

  其他实用

  - brainstorming：任何“创建/新增/改行为”前都很重要。
  - test-driven-development：功能和 bugfix 最稳。
  - systematic-debugging：只要有 bug，优先它。
  - obsidian-bases / obsidian-markdown：你这个知识库场景最常用。
  - verification-before-completion：收尾时很值。

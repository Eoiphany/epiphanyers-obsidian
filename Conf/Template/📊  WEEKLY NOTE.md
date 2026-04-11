<%*
const currentWeek = tp.file.title || window.moment().add(1, "day").format("gggg-[W]ww");
const weekBase = window.moment(currentWeek, "gggg-[W]ww", true)
  .startOf("isoWeek")
  .subtract(1, "day");
const weekStart = weekBase.format("YYYY-MM-DD");
const weekEnd = weekBase.clone().add(6, "days").format("YYYY-MM-DD");
-%>
---
type: weekly
week: <% currentWeek %>
start: <% weekStart %>
end: <% weekEnd %>
cssclasses:
  - weekly
tags:
  - weekly
---

# 📊 周报 <% currentWeek %>

- 周次：`<% currentWeek %>`
- 起始日期：`<% weekStart %>`
- 结束日期：`<% weekEnd %>`

## 🧭 本周概览

- 本周最重要的 3 件事：
- 最大阻碍：
- 下周优先级：

## 📅 本周日报列表

```dataview
TABLE WITHOUT ID file.link AS "日报", join(tags, ", ") AS "标签"
FROM "9-Notes/9-1 Daily Note"
WHERE type = "daily" AND week = this.week
SORT file.name ASC
```

## ✅ 本周已完成事项

```dataviewjs
const pages = dv.pages('"9-Notes/9-1 Daily Note"')
  .where((page) => page.type === "daily" && page.week === dv.current().week)
  .sort((page) => page.file.name, "asc");

const rows = [];
for (const page of pages) {
  for (const task of Array.from(page.file.tasks ?? [])) {
    const section = task.section?.subpath ?? "";
    const text = String(task.text ?? "").replace(/^💻\s*/, "").replace(/^🌱\s*/, "").trim();
    if (!task.completed) continue;
    if (!text) continue;
    if (section.includes("习惯打卡")) continue;
    if (section.includes("编程细节")) continue;
    rows.push([text, page.file.link]);
  }
}
if (rows.length > 0) dv.table(["事项", "日报"], rows);
```

## 🔁 本周未完成事项

```dataviewjs
const pages = dv.pages('"9-Notes/9-1 Daily Note"')
  .where((page) => page.type === "daily" && page.week === dv.current().week)
  .sort((page) => page.file.name, "asc");

const rows = [];
for (const page of pages) {
  for (const task of Array.from(page.file.tasks ?? [])) {
    const section = task.section?.subpath ?? "";
    const text = String(task.text ?? "").trim();
    if (task.completed) continue;
    if (!section.includes("明日计划")) continue;
    if (!text) continue;
    rows.push([text, page.file.link]);
  }
}
if (rows.length > 0) dv.table(["事项", "日报"], rows);
```

## 💻 本周编程细节

```dataviewjs
const pages = dv.pages('"9-Notes/9-1 Daily Note"')
  .where((page) => page.type === "daily" && page.week === dv.current().week)
  .sort((page) => page.file.name, "asc");

const tasks = [];
for (const page of pages) {
  for (const task of Array.from(page.file.tasks ?? [])) {
    const section = task.section?.subpath ?? "";
    const text = String(task.text ?? "").replace(/^💻\s*/, "").trim();
    if (!section.includes("编程细节")) continue;
    if (!text) continue;
    tasks.push(task);
  }
}
if (tasks.length > 0) dv.taskList(tasks, false);
```

## 🏃 本周运动记录

```dataview
TABLE file.link AS "日报", run_distance AS "距离", run_pace AS "配速", run_duration AS "时间", strength_part AS "力量部位"
FROM "9-Notes/9-1 Daily Note"
WHERE type = "daily"
  AND week = this.week
  AND (
    (run_distance != null AND run_distance != "" AND run_distance != "0 km")
    OR (run_pace != null AND run_pace != "")
    OR (run_duration != null AND run_duration != "")
    OR (strength_part != null AND strength_part != "" AND strength_part != "无")
  )
SORT file.name ASC
```

## 📊 本周习惯打卡

```dataviewjs
const pages = dv.pages('"9-Notes/9-1 Daily Note"')
  .where((page) => page.type === "daily" && page.week === dv.current().week)
  .sort((page) => page.file.name, "asc");

const habits = new Map();
for (const page of pages) {
  for (const task of Array.from(page.file.tasks ?? [])) {
    const section = task.section?.subpath ?? "";
    const text = String(task.text ?? "").replace(/^🌱\s*/, "").trim();
    if (!section.includes("习惯打卡")) continue;
    if (!text) continue;
    habits.set(text, (habits.get(text) ?? 0) + (task.completed ? 1 : 0));
  }
}
const rows = [...habits.entries()]
  .sort((a, b) => a[0].localeCompare(b[0]))
  .map(([habit, count]) => [habit, `[${count}/7]`]);
if (rows.length > 0) dv.table(["习惯", "完成情况"], rows);
```

## 💭 本周反思

- 本周最有效的做法：
- 本周最需要修正的问题：
- 下周准备如何调整：

## 🤖 AI 总结输入区

将以下内容粘贴给任意 AI 工具进行总结，不需要接入 API：

- 周次：`<% currentWeek %>`
- 时间范围：`<% weekStart %>` 至 `<% weekEnd %>`
- 建议输入来源：本周概览、已完成事项、未完成事项、编程细节、运动记录、习惯打卡、本周反思
- 建议提问方向：科研进展总结、编程任务推进、运动执行情况、主要问题、下周建议

## 🤖 AI 总结输出区

- 总结：
- 亮点：
- 问题：
- 下周建议：

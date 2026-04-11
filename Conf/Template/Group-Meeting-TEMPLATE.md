<%*
let d = moment(tp.file.title, "YYYY-MM-DD");
let q = "Q" + (Math.floor(d.month() / 3) + 1);
let weekRef = d.clone().add(1, 'day');
let weekYear = weekRef.isoWeekYear();
let w = weekRef.isoWeek().toString().padStart(2, '0');
-%>
---
week: '[[<% weekYear %>-W<% w %>]]'
date: '<% tp.file.title %>'
cssclasses:
  - daily
  - line-spaced
---
## [[<% d.format("YYYY")%>]] / [[<%d.format("YYYY")%>-<% q %>|<% q %>]] / [[<% d.format("YYYY-MM") %>|<% d.format("MMMM") %>]] / [[<% weekYear %>-W<% w %>|Week <% weekRef.isoWeek() %>]]

# 组会记录
注：会议笔记使用 Ctrl+G 创建，名称为记录时间，如果会议时间和记录时间不一致，则可以修改元数据 date 以适配时间。
## 待解决问题
- [ ] 1 
- [ ] 2 
- [ ] 3 

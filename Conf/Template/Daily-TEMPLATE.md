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
  <% "- " + tp.date.now("dddd", 0, tp.file.title, "YYYYMMDD").toLowerCase() %>
  
---
## [[<% d.format("YYYY")%>]] / [[<%d.format("YYYY")%>-<% q %>|<% q %>]] / [[<% d.format("YYYY-MM") %>|<% d.format("MMMM") %>]] / [[<% weekYear %>-W<% w %>|Week <% weekRef.isoWeek() %>]]
# DAILY NOTE
##### ❮ [[<% d.clone().subtract(1, 'days').format("YYYY-MM-DD") %>]] | <% tp.file.title %> | [[<% d.clone().add(1, 'days').format("YYYY-MM-DD") %>]] ❯
---
## 📕 What Encountered
- 

---

### 📊 Regular check-in
- [ ] 🌱 早起
- [ ] 🌱 跑步
- [ ] 🌱 论文
- [ ] 🌱 力量训练

### 📚 Study
科研学习包含今天阅读的论文和编程遇到的问题。
#### 📝 paper
- 

#### 💻 programing [programing::]
- 

### ⚛️ Habits
习惯分为早中晚三个模块。
#### ☀️ Morning [Morning::]
- [ ] Iron supplement and vitamin C
- [ ] Eat breakfast and drink milk
- [ ] Washing face and skin care

#### 🕛 Noon [Noon::]
- [ ] Coenzyme Q10 and zinc element
- [ ] Multivitamin B
- [ ] K2 Calcium

####  🌃 Evening
- [ ] Protein
- [ ] Electrolyte
- [ ] Wash face
- [ ] Brush teeth



### 🏅 Exercise
运动包含跑步和力量训练两个模块。
#### 🏃‍♂️ Running [Running:: ]

- 距离： [run_distance::]
- 配速： [run_pace:: ]
- 时间： [run_duration:: ]

#### 💪 Strength training [Strength training:: ]

- 部位： [strength_part:: ]
- 动作：


### 🤔 End-of-Day Checklist
承认价值，三省吾身。
- 做得好的：
- 存在问题：

<%*
let postgraduate = "2026-09-01";
let death = moment(postgraduate).add(3, 'years');
let daysLeft = death.diff(moment(tp.file.title, "YYYY-MM-DD"), 'days');
%>

> [!alarm]+ ATTENTION
> 研究生毕业倒计时：**<% daysLeft %> 天**

![[On This Day.base]] 

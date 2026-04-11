---
banner: "https://api.dujin.org/bing/1920.php"
cssclasses:
  - noyaml
  - noscroll
  - myhome
  - hide-properties
  - fullwidth
banner_y: 0.5
banner_icon: 🫠 😋 🤓
---
---
````ad-flex
```dataviewjs
moment.locale("zh-cn");
const history = Object.assign(JSON.parse(await app.vault.adapter.read(".obsidian/.diary-stats")));
const today = moment().format("YYYY-MM-DD");
const weather = history?.[today]?.weather;
const container = dv.container;
const weekday = moment().format("ddd");
const greeting = `${moment().format("A")}好，今天是${moment().format("YYYY年MM月DD日")}<br>${weekday}`;
function renderHtml(html) {
  const host = container.createDiv();
  host.style.height = "100%";
  host.style.display = "flex";
  host.style.alignItems = "center";
  host.style.justifyContent = "center";
  host.innerHTML = html.trim();
}
if (!weather) {
  renderHtml(`<div style="display:flex;justify-content:center;"><div style="width:min(240px,100%);padding:14px 16px;border-radius:18px;background:linear-gradient(180deg,#eef6ff 0%,#d8ebff 100%);box-shadow:0 10px 30px rgba(45,84,130,0.16);text-align:left;color:#17324d;"><div style="font-size:12px;line-height:1.5;white-space:normal;overflow-wrap:anywhere;color:#4c6580;margin-bottom:6px;">${greeting}</div>请先执行一次“刷新主页”以获取天气数据。</div></div>`);
  return;
}
if (Array.isArray(weather) && weather.length > 0) {
  const todayWeather = weather[0];
  const location = todayWeather.locationText ?? todayWeather.city ?? "当前位置";
  const temp = todayWeather.tempText ?? `${todayWeather.tempMin}~${todayWeather.tempMax}°C`;
  const windKmh = todayWeather.windSpeedKmh ?? todayWeather.windSpeed ?? Math.max(todayWeather.windSpeedDay ?? 0, todayWeather.windSpeedNight ?? 0);
  const wind = windKmh ? `${windKmh} km/h` : (todayWeather.windydesc ?? "暂无");
  const weatherText = todayWeather.textDay ?? "";
  const moon = todayWeather.moonPhase ?? todayWeather.moon ?? "";
  const html = `
    <div style="display:flex;justify-content:center;align-items:center;min-height:100%;width:100%;">
      <div style="width:min(240px,100%);padding:14px 16px;border-radius:18px;background:linear-gradient(180deg,#eef6ff 0%,#d8ebff 100%);box-shadow:0 10px 30px rgba(45,84,130,0.16);text-align:center;display:flex;flex-direction:column;justify-content:center;align-items:center;">
        <div style="font-size:12px;line-height:1.5;white-space:normal;overflow-wrap:anywhere;color:#4c6580;margin-bottom:6px;">${greeting}</div>
        <div style="font-size:18px;font-weight:700;color:#17324d;line-height:1.35;word-break:break-word;">${location}</div>
        <div style="display:grid;grid-template-columns:1fr auto;align-items:center;gap:10px;width:100%;margin:10px 0 12px;">
          <div></div>
          <div style="font-size:22px;font-weight:700;color:#22476a;white-space:nowrap;text-align:right;line-height:1.2;">${weatherText}</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr;gap:8px;width:100%;">
          <div style="padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.7);color:#23425f;font-size:13px;text-align:center;">风速：${wind}</div>
          <div style="padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.7);color:#23425f;font-size:13px;text-align:center;">温度：${temp}</div>
          <div style="padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.7);color:#23425f;font-size:13px;text-align:center;">月相：${moon || "暂无"}</div>
        </div>
      </div>
    </div>
  `;
  renderHtml(html);
  return;
}
if (typeof weather === "string" && weather.trim()) {
  renderHtml(`
    <div style="display:flex;justify-content:center;">
      <div style="width:min(240px,100%);padding:14px 16px;border-radius:18px;background:linear-gradient(180deg,#eef6ff 0%,#d8ebff 100%);box-shadow:0 10px 30px rgba(45,84,130,0.16);text-align:left;color:#17324d;">
        <div style="font-size:12px;line-height:1.5;white-space:normal;overflow-wrap:anywhere;color:#4c6580;margin-bottom:6px;">${greeting}</div>
        <div style="font-size:14px;line-height:1.6;">${weather.trim()}</div>
      </div>
    </div>
  `);
  return;
}
renderHtml(`<div style="display:flex;justify-content:center;"><div style="width:min(240px,100%);padding:14px 16px;border-radius:18px;background:linear-gradient(180deg,#eef6ff 0%,#d8ebff 100%);box-shadow:0 10px 30px rgba(45,84,130,0.16);text-align:left;color:#17324d;"><div style="font-size:12px;line-height:1.5;white-space:normal;overflow-wrap:anywhere;color:#4c6580;margin-bottom:6px;">${greeting}</div>天气数据格式无法识别。</div></div>`);
```

> [!abstract]+ 笔记面板
> `button-daily`
> `button-weekly`
> `button-monthly`
> `button-quarterly`
> `button-yearly`
> `button-zuhui`
> `button-paper`

> [!profile-card|cards] `button-refreshhomepage-lyy`
> ***快乐摸鱼又一天***
> **瞅瞅你的笔记写了多少篇**
>> [!profile-card-inf|noborder]
>> ```dataviewjs
>>let statsPage = dv.page("Conf/Lib/笔记动态分布")
>>let total = Number(statsPage?.obsidian_days ?? 0)
>>let allFile = dv.pages()
>>  .where(page => !page.file.path.startsWith("Conf/"))
>>  .file
>>let databaseCount = dv.pages().length
>>let todoPage = dv.page("TODO List")
>>let todoCount = todoPage?.file?.tasks?.length ?? 0
>>const internalLink = (target, label) =>
>>  `<a class="internal-link" data-href="${target}" href="${target}">${label}</a>`;
>>dv.paragraph(`
>>  <div class="profile-card-stats">
>>    <p>Ob天数：${internalLink('Conf/Lib/笔记动态分布', total)}</p>
>>    <p>文档：${internalLink('base/database.base#表格', databaseCount)}</p>
>>    <p>标签：${internalLink('文件夹所有标签', allFile.etags.distinct().length)}</p>
>>    <p>事项：${internalLink('TODO List', todoCount)}</p>
>>  </div>`)
>> ```

```dataviewjs
let history = Object.assign(JSON.parse(await app.vault.adapter.read(".obsidian/.diary-stats")));
let today = moment().format("YYYY-MM-DD");
if (history.hasOwnProperty(today))
{
let posters=history[today].posters;
dv.paragraph(posters);
}
```
````





```ad-kanban
- **快速导航**
	- `button-flushhome` &nbsp;&nbsp;&nbsp; `button-refreshhome`
	- [[TODO List|近期TODO列表]]
	- [[Calendar.base#Notes|查看笔记概览]]
	- [[Habits Tracker|查看进步热力图]]
	- [[使用说明|记录ob使用tips]]
	- [[知识库总目录|模块导航窗口]]
	- [[总结当日修复bug提示词]]
	- [[总结当日修复bug提示词]]
	- [[总结当日修复bug提示词]]
	- [[总结当日修复bug提示词]]
	- [[总结当日修复bug提示词]]
	- [[总结当日修复bug提示词]]
	- [[总结当日修复bug提示词]]
	- [[总结当日修复bug提示词]]
	- [[总结当日修复bug提示词]]	
			
- **教程**
	- 
	- 
	- 
	- 
	- 
	- 

- **帮助**
	- [Obsidian示例库使用](https://forum-zh.obsidian.md/t/topic/37359)
	- [Cuman的B站](https://space.bilibili.com/1970226?spm_id_from=333.788.upinfo.head.click)
	- 
	- 
	- 

```

<br>

---
banner: "assets/【哲风壁纸】少年毛泽东-山水.jpg"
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

```ad-flex
<div style="float:left">
  <%+ tp.date.now("A好，今天是YYYY年MM月DD日 dddd") %>
</div>

```dataviewjs
const history = Object.assign(JSON.parse(await app.vault.adapter.read(".obsidian/.diary-stats")));
const today = moment().format("YYYY-MM-DD");
const weather = history?.[today]?.weather;
const container = dv.container;

function renderHtml(html) {
  const host = container.createDiv();
  host.innerHTML = html.trim();
}

if (!weather) {
  renderHtml(`<div style="display:flex;justify-content:center;"><div style="width:216px;padding:14px 16px;border-radius:18px;background:linear-gradient(180deg,#eef6ff 0%,#d8ebff 100%);box-shadow:0 10px 30px rgba(45,84,130,0.16);text-align:left;color:#17324d;">请先执行一次“刷新主页”以获取天气数据。</div></div>`);
  return;
}

if (Array.isArray(weather) && weather.length > 0) {
  const todayWeather = weather[0];
  const location = todayWeather.locationText ?? todayWeather.city ?? "当前位置";
  const temp = todayWeather.tempText ?? `${todayWeather.tempMin}~${todayWeather.tempMax}°C`;
  const wind = `${todayWeather.windSpeedKmh ?? Math.max(todayWeather.windSpeedDay ?? 0, todayWeather.windSpeedNight ?? 0)} km/h`;
  const air = (todayWeather.air ?? "").replaceAll("==", "");
  const moon = todayWeather.moonPhase ?? "";
  const html = `
    <div style="display:flex;justify-content:center;">
      <div style="width:216px;padding:14px 16px;border-radius:18px;background:linear-gradient(180deg,#eef6ff 0%,#d8ebff 100%);box-shadow:0 10px 30px rgba(45,84,130,0.16);text-align:left;">
        <div style="font-size:12px;color:#4c6580;margin-bottom:6px;">${moment().format("YYYY-MM-DD dddd")}</div>
        <div style="font-size:18px;font-weight:700;color:#17324d;line-height:1.35;">${location}</div>
        <div style="font-size:28px;font-weight:800;color:#17324d;margin:10px 0 4px;">${todayWeather.textDay ?? ""}</div>
        <div style="font-size:16px;color:#22476a;margin-bottom:12px;">${temp}</div>
        <div style="display:grid;grid-template-columns:1fr;gap:8px;">
          <div style="padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.7);color:#23425f;font-size:13px;">风速：${wind}</div>
          <div style="padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.7);color:#23425f;font-size:13px;">空气：${air || "暂无"}</div>
          <div style="padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.7);color:#23425f;font-size:13px;">月相：${moon || "暂无"}</div>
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
      <div style="width:216px;padding:14px 16px;border-radius:18px;background:linear-gradient(180deg,#eef6ff 0%,#d8ebff 100%);box-shadow:0 10px 30px rgba(45,84,130,0.16);text-align:left;color:#17324d;">
        <div style="font-size:12px;color:#4c6580;margin-bottom:6px;">${moment().format("YYYY-MM-DD dddd")}</div>
        <div style="font-size:14px;line-height:1.6;">${weather.trim()}</div>
      </div>
    </div>
  `);
  return;
}

renderHtml(`<div style="display:flex;justify-content:center;"><div style="width:216px;padding:14px 16px;border-radius:18px;background:linear-gradient(180deg,#eef6ff 0%,#d8ebff 100%);box-shadow:0 10px 30px rgba(45,84,130,0.16);text-align:left;color:#17324d;">天气数据格式无法识别。</div></div>`);
```




<br>


```ad-abstract
title:笔记面板
collapse: open
`button-daily` `button-weekly` `button-monthly` `button-quarterly` 
`button-yearly` `button-zuhui` `button-paper`

```



```ad-kanban
- **快速导航**
	- `button-flushhome`  &nbsp;&nbsp;&nbsp;&nbsp;  `button-refreshhome`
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

````ad-grid
> [!profile-card|cards]  `button-refreshhomepage-lyy`
> ***快乐摸鱼又一天***
> **瞅瞅你的笔记写了多少篇**
>>[!profile-card-inf|noborder]
>>```dataviewjs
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
>>const externalLink = (target, label) =>
>>  `<a class="external-link" href="${target}" target="_blank" rel="noopener">${label}</a>`;
>>dv.paragraph(`
>>  <div class="profile-card-stats">
>>    <p>Ob天数：${internalLink('Conf/Lib/笔记动态分布', total)}</p>
>>    <p>文档：${internalLink('base/database.base#表格', databaseCount)}</p>
>>    <p>标签：${internalLink('文件夹所有标签', allFile.etags.distinct().length)}</p>
>>    <p>事项：${internalLink('TODO List', todoCount)}</p>
>>  </div>`)
>>```

>[!profile-card-inf|noborder]
> ```dataviewjs
>let nofold = '!"88-Template" and !"99-Attachment" and !"50-Inbox" and #book or #Movie'
>let reg =/!\[[^\]]*\]\((?<=\!\[.*\]\()(.*(jpg|jpeg|bmp|gif|png|JPG|JPEG|BMP|GIF|PNG|WebP).*)(?=\))\)/ //匹配网络链接图片
>let files = dv.pages(nofold).file
>const arr = files.map(async (file) => {
>const sampleTFile = this.app.vault.getAbstractFileByPath(file.path);
>const content = await this.app.vault.cachedRead(sampleTFile); 
>const links = content.match(reg);
>if (links) 
>{let res ={'file':file.path,'link':links[1]}
>return res}
>})
>Promise.all(arr).then(
>values => 
>{
> dv.paragraph(`![image|440](assets/dog.jpg)`)
>}
>)
>```
%%调用词霸的每日海报%%
%%数据位于.obsidian/.diary-stats%%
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

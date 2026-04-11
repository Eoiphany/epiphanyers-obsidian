const CITY = "City name";
const QWEATHER_API_HOST = "pe5khwfequ.re.qweatherapi.com";
const QWEATHER_API_KEY = "03af94d9710d453a88c4fff5dbface2d";
const fs = require("fs");
const path = require("path");
const STATS_NOTE_PATH = "Conf/Lib/笔记动态分布.md";
module.exports = {
	entry: fetchhomepage,
	settings: {
	  name: "Get Weather",
	  author: "",
	  options: {
		[CITY]: {
		  type: "text",
		  defaultValue: "",
		  placeholder: "Enter the city name",
		},
		[QWEATHER_API_HOST]: {
		  type: "text",
		  defaultValue: "",
		  placeholder: "pe5khwfequ.re.qweatherapi.com",
		},
		[QWEATHER_API_KEY]: {
		  type: "text",
		  defaultValue: "",
		  placeholder: "03af94d9710d453a88c4fff5dbface2d",
		},
	  },
	},
  };
  

let Settings;
let history ;
let today;
let lastWeatherDebug = {};

function isTrackedNote(file) {
	return file && file.extension === "md" && !file.path.startsWith("Conf/");
}

function getFileBirthtimeMs(file) {
	const basePath = app.vault.adapter.getBasePath?.();
	if (!basePath) {
		return file.stat.ctime;
	}

	try {
		const absolutePath = path.join(basePath, file.path);
		const stat = fs.statSync(absolutePath);
		return stat.birthtimeMs > 0 ? stat.birthtimeMs : stat.ctimeMs;
	} catch (error) {
		console.warn(`Failed to read birthtime for ${file.path}`, error);
		return file.stat.ctime;
	}
}

function getInclusiveDaysSince(timestampMs) {
	const today = moment().startOf("day");
	const firstDay = moment(timestampMs).startOf("day");
	return today.diff(firstDay, "days") + 1;
}

async function updateStatsNote() {
	const statsNote = app.vault.getAbstractFileByPath(STATS_NOTE_PATH);
	const markdownFiles = app.vault.getMarkdownFiles().filter(isTrackedNote);

	if (!statsNote || markdownFiles.length === 0) {
		return;
	}

	const oldestFile = markdownFiles.reduce((earliest, current) => {
		const currentBirthtime = getFileBirthtimeMs(current);
		if (!earliest) {
			return { file: current, birthtimeMs: currentBirthtime };
		}
		return currentBirthtime < earliest.birthtimeMs
			? { file: current, birthtimeMs: currentBirthtime }
			: earliest;
	}, null);

	await app.fileManager.processFrontMatter(statsNote, (frontmatter) => {
		frontmatter.title = "笔记动态分布";
		frontmatter.aliases = ["echarts-笔记动态显示-分布"];
		frontmatter.obsidian_days = getInclusiveDaysSince(oldestFile.birthtimeMs);
		frontmatter.note_count = markdownFiles.length;
		frontmatter.first_note_date = moment(oldestFile.birthtimeMs).format("YYYY-MM-DD");
		frontmatter.last_refresh = moment().format("YYYY-MM-DD HH:mm");
	});
}

function normalizeQWeatherHost(host) {
	if (!host) return "";
	return host.trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
}

function getQWeatherConfig() {
	const hostFromSettings =
		Settings?.[QWEATHER_API_HOST] ||
		Settings?.QWEATHER_API_HOST ||
		"";
	const keyFromSettings =
		Settings?.[QWEATHER_API_KEY] ||
		Settings?.QWEATHER_API_KEY ||
		"";

	return {
		host: normalizeQWeatherHost(hostFromSettings) || normalizeQWeatherHost(QWEATHER_API_HOST),
		key: String(keyFromSettings).trim() || String(QWEATHER_API_KEY).trim(),
	};
}

function buildQWeatherUrl(path, query) {
	const { host } = getQWeatherConfig();
	if (!host) return null;
	const url = new URL(`https://${host}${path}`);
	Object.entries(query).forEach(([name, value]) => {
		if (value !== undefined && value !== null && value !== "") {
			url.searchParams.set(name, value);
		}
	});
	return url;
}

async function requestQWeatherJson(path, query) {
	const { host, key } = getQWeatherConfig();
	if (!host || !key) {
		console.warn("QWeather host/key missing, fallback will be used.");
		return null;
	}

	const url = buildQWeatherUrl(path, { ...query, key });
	try {
		const res = await request({
			url: url.href,
			method: "GET",
		});
		return JSON.parse(res);
	} catch (error) {
		console.error(`QWeather request failed for ${path}`, error);
		return null;
	}
}

async function requestQWeatherAirCurrent(lat, lon) {
	const { host, key } = getQWeatherConfig();
	if (!host || !key) {
		return null;
	}

	const latitude = Number(lat).toFixed(2);
	const longitude = Number(lon).toFixed(2);
	const url = new URL(`https://${host}/airquality/v1/current/${latitude}/${longitude}`);
	url.searchParams.set("lang", "zh");

	try {
		const res = await request({
			url: url.href,
			method: "GET",
			headers: {
				Authorization: `Bearer ${key}`,
			},
		});
		return JSON.parse(res);
	} catch (error) {
		return {
			_error: String(error?.message || error || "unknown-error"),
		};
	}
}

async function fetchhomepage (params,settings) {
    ({quickAddApi} = params) 
	Settings = settings;
//查看文件是否存在
 app.vault.adapter.exists(".obsidian/.diary-stats").then(async (exists) => {
            if (!exists) {
                app.vault.adapter.write(".obsidian/.diary-stats", "{}");
            }

});
history = Object.assign(JSON.parse(await app.vault.adapter.read(".obsidian/.diary-stats")));
//查看当天信息
today = moment().format("YYYY-MM-DD");
await updateToday();
await updateStatsNote();

}

//获取每日一言信息
//语句接口 (https://developer.hitokoto.cn/sentence/#%E8%AF%B7%E6%B1%82%E5%8F%82%E6%95%B0)
async function getinfo() 
{
      console.log("beigin fetch hitokoto...");
let url='https://v1.hitokoto.cn/?encode=json&c=d&c=i';
   let finalURL = new URL(url);
let response = await request({method: 'GET', url: finalURL.toString()});
let data = JSON.parse(response);
console.log(data)
	if(data.length===0)
	{
		return null;
	}else{
	let who =data['from'];
		 if(!who) who =' ';
  const new_content = `${data['hitokoto'].trim()} <br> <em style="line-height: 2.8;float: right;"> &mdash; 来自 ${who}  《${data['from']}》</em>`; 
  return new_content;
	}
}
//每日一句接口2
async function getinfo2() 
{
      console.log("beigin fetch getinfo2...");
	let url='https://api.xygeng.cn/one';
	  let finalURL = new URL(url);
	  let result='';
	  let str='';
    result=await  fetch(finalURL, {
        method: 'GET',mode:'cors', cache: 'no-cache',
			 headers: {
            'Content-Type': 'application/json',
        }
    }).then(async (res) => await res.json());
	
	if(result.length===0)
	{
		return null;
	}else
	{
		
	 const origin =result['data']['origin'];
	 let content =result['data']['content'];
	  content = content.trim();
	  str=` ${content}<br>  <em style="line-height: 3;float: right;">&mdash; 来自 ${origin} </em>`;
	 return str;
	}
}
//在Ob中获取网易音乐热歌榜
//首发于Blue topaz Examples 
//转发请注明出处谢谢！
function getUrlQueryParams(url){
	const params = {};
	const keys = url.match(/([^?&]+)(?==)/g);
	const values = url.match(/(?<==)([^&]*)/g);
	for(const index in keys){
		params[keys[index]] =  values[index];
	}
	return params;
}



async function getmusicinfo() 
{
     console.log("beigin fetch getmusicinfo...");
let music_id='1819970423';
let iframe='';
let url='https://api.uomg.com/api/rand.music?sort=%E7%83%AD%E6%AD%8C%E6%A6%9C&format=json';
   let finalURL = new URL(url);
   let result='';
	result=await  fetch(finalURL, {
		method: 'GET'
	}).then(async (res) => await res.json());
	let data =result['data'];
	let code =result['code'];
	if(code==1)
	{
	   let music_url=getUrlQueryParams(data.url);
		music_id= music_url.id;
		iframe='<iframe id="music" frameborder="no" border="0" marginwidth="0" marginheight="0" width=280 height=86 src="https://music.163.com/outchain/player?type=2&id='+music_id+'&auto=0&height=66"></iframe>' ;
		return iframe;
	}
}

async function get_BlueTopaz() {
    console.log("beigin fetch get_BlueTopaz...");
    let themeday= moment().diff(moment("2020-10-01"), 'days');
    let result =  "\n#### 🥑Blue Topaz已更新 =="+themeday+"==天";
    result = result + "\n##### [如果喜欢请Star⭐](https://github.com/whyt-byte/Blue-Topaz_Obsidian-css)";
    return result;
}

//写入信息

async function updateToday() {

        if (!history.hasOwnProperty(moment().format("YYYY-MM-DD"))) {
			const quote1 = await getinfo();
			const quote2 ='';
		//	const quote2 = await getinfo2();
			let quote='';
		if(quote1!=null)
			{   quote=quote1;
				//let quotearr = [quote1,quote2];
				//quote = quotearr[Math.floor(Math.random()*quotearr.length)];
			}else
			{
				quote=" 再困难的事情，你一去做便不再困难了。\n Difficult thing again, you no longer difficult to do.";
			}
		const newDay = {
            quotes: quote,
            posters: await get_ciba(),
           // music: await getmusicinfo(),
            themes: await get_BlueTopaz(),
			weather: await getWeather(Settings[CITY]), //默认是自动获取，如果想获取在quicadd中设置
			debug: lastWeatherDebug,
            state: 0,       
        };
            history[moment().format("YYYY-MM-DD")] = newDay;
			 await update();
        }
        today = moment().format("YYYY-MM-DD");
       
    }
async function update() 
{
 app.vault.adapter.write(".obsidian/.diary-stats", JSON.stringify(history));
}

//在Ob中获取每日词霸
//首发于Blue topaz Examples 
//转发请注明出处谢谢

async function get_ciba() {
    console.log("beigin fetch get_ciba...");
let pic='';
let tts='';
let posters='';
let ciba_url = new URL("http://open.iciba.com/dsapi/");		
let response = await request({method: 'GET', url: ciba_url.toString()});
let data = JSON.parse(response);
if (data.sid.length == 0) {
    await new Notice("No data found !");
} else {
	pic= data.fenxiang_img;
	tts=data.tts;
	posters='<div class="cus_pic"><audio id="music"  controls  width="50" src=" '+ tts +'"> </audio><img src="'+ pic +'" referrerpolicy="no-referrer" width="null" height="null" alt="null" style="box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);border-radius: 10px;"></div>'
	return posters;
}
}

//获取天气脚本
// Modified by cuman  from author:@Lumos https://github.com/LumosLovegood/myScripts
// 数据来源：和风天气（https://www.qweather.com/）

async function getWeather(city){
	console.log("beigin fetch getWeather..."+city);
	lastWeatherDebug = {
		source: city ? "qweather-city-lookup" : "qweather-geo-lookup",
		cityInput: city || "",
		timestamp: moment().format("YYYY-MM-DD HH:mm:ss"),
	};

	const { host, key } = getQWeatherConfig();
	if (!host || !key) {
		return "和风天气 host/key 未配置。";
	}

	let locationInfo = null;
	if (city) {
		locationInfo = await searchCity(city, key);
	} else {
		locationInfo = await getpos(key);
	}

	if (locationInfo === -1 || !locationInfo?.id) {
		return city
			? `和风定位失败：${city}`
			: "定位失败，请允许浏览器定位权限或在 QuickAdd 中设置城市。";
	}

	const locationId = locationInfo.id;
	const locationText = formatLocation(locationInfo);
	lastWeatherDebug.locationLookup = {
		query: city || "browser-geolocation",
		locationId,
		adm1: locationInfo.adm1 || "",
		adm2: locationInfo.adm2 || "",
		name: locationInfo.name || "",
		locationText,
	};

	let weather = await getQWeather(locationId,key);
	if(weather=='-1')
	{
		return "和风天气获取失败。";
	}else
	{
		let windydesc = '';
		weather[0].city = getCityName(locationInfo) || city || locationText;
		weather[0].locationText = locationText;
		weather[0].air = '';
		const airLabel = await getAirLabel(locationInfo, key);
		if (airLabel) {
			weather[0].air = `==${airLabel}==`;
		}
		let windyspeed =Math.max(weather[0].windSpeedDay,weather[0].windSpeedNight);
		if(windyspeed<12)
		{
		 windydesc = "微风习习";
		}else if(windyspeed<39)
		{
		 windydesc = "清风徐徐";	
		}else 
			windydesc = "有"+weather[0].windDirDay+"风出没，风力"+weather[0].windScaleDay+'级';	

		weather[0].windydesc=windydesc;
		weather[0].windSpeedKmh = windyspeed;
		lastWeatherDebug.weather = {
			locationText: weather[0].locationText || "",
			city: weather[0].city || "",
			air: weather[0].air || "",
			windSpeedKmh: weather[0].windSpeedKmh ?? "",
			moonPhase: weather[0].moonPhase || "",
		};
		return weather;	
	}
}

function getWeatherEmoji(text) {
	if (!text) return "";
	if (/雷/.test(text) || /thunder/i.test(text)) return "⛈";
	if (/雪|冰雹|霰/.test(text) || /snow|sleet|blizzard|ice/i.test(text)) return "❄";
	if (/雨|阵雨/.test(text) || /rain|drizzle|shower/i.test(text)) return "🌧";
	if (/雾|霾|薄雾/.test(text) || /fog|mist|haze/i.test(text)) return "🌫";
	if (/云|阴/.test(text) || /cloud|overcast/i.test(text)) return "⛅";
	if (/晴/.test(text) || /sun|clear/i.test(text)) return "🌞";
	if (/风/.test(text) || /wind/i.test(text)) return "🍃";
	return "";
}
// 和风天气入口获取天气信息
async function getQWeather(locationId,key){
	days=1;
	console.log('locationId:'+locationId);
	let data = await requestQWeatherJson("/v7/weather/3d", { location: locationId, key });
	if (!data) {
		return -1;
	}
	if(data.code!="200"){
	 	return -1;
 	}
	 let weather= data.daily;
	//添加表情
	for(let i=0;i<days;i++){
		let textDay = weather[i].textDay;
		let moon = weather[i].moonPhase;
		if(textDay.includes("雨")){
			weather[i].textDay="🌧"+textDay;
		}else if(textDay.includes("云")){
			weather[i].textDay="⛅"+textDay;
		}else if(textDay.includes("晴")){
			weather[i].textDay="🌞"+textDay;
		}else if(textDay.includes("雪")){
			weather[i].textDay="❄"+textDay;
		}else if(textDay.includes("阴")){
			weather[i].textDay="🌥"+textDay;
		}else if(textDay.includes("风")){
			weather[i].textDay="🍃"+textDay;
		}else if(textDay.includes("雷")){
			weather[i].textDay="⛈"+textDay;
		}else if(textDay.includes("雾")){
			weather[i].textDay="🌫"+textDay;
		}
		switch(moon){
			case "新月":
				weather[i].moonPhase="🌑"+moon;
				break;
			case "峨眉月":
				weather[i].moonPhase="🌒"+moon;
				break;
			case "朔月":
				weather[i].moonPhase="🌑"+moon;
				break;
			case "娥眉月":
				weather[i].moonPhase="🌒"+moon;
				break;
			case "上弦月":
				weather[i].moonPhase="🌓"+moon;
				break;
			case "盈凸月":
				weather[i].moonPhase="🌔"+moon;
				break;
			case "满月":
				weather[i].moonPhase="🌕"+moon;
				break;
			case "亏凸月":
				weather[i].moonPhase="🌖"+moon;
				break;
			case "下弦月":
				weather[i].moonPhase="🌗"+moon;
				break;
			default:
				weather[i].moonPhase="🌘"+moon;
		}
	}
	return weather;
}
// 获取空气质量信息（按和风官方支持的 locationId / lon,lat 查询）
async function getair(location, key){
	console.log("空气质量查询 location =", location);
	let data = await requestQWeatherJson("/v7/air/now", { location, key });
	if (!data) {
		return -1;
	}
	console.log("空气质量 label =", data);
	return data;
}

function extractAirLabel(air) {
	if (!air || air === -1 || air.code != "200") return "";
	return air?.now?.category || (air?.now?.aqi ? `AQI ${air.now.aqi}` : "");
}

function extractAirCurrentLabel(air) {
	if (!air || air === -1 || !Array.isArray(air.indexes) || air.indexes.length === 0) {
		return "";
	}
	const preferred =
		air.indexes.find((item) => item.code === "qaqi") ||
		air.indexes.find((item) => item.code === "cn-aqi") ||
		air.indexes[0];
	return preferred?.category || (preferred?.aqiDisplay ? `AQI ${preferred.aqiDisplay}` : "");
}

// async function getAirLabel(locationInfo, key) {
// 	if (!locationInfo) return "";
// 	const byId = await getair(locationInfo.id, key);
// 	let label = extractAirLabel(byId);
// 	if (label) return label;

// 	if (locationInfo.lon && locationInfo.lat) {
// 		const byLonLat = await getair(`${locationInfo.lon},${locationInfo.lat}`, key);
// 		label = extractAirLabel(byLonLat);
// 		if (label) return label;
// 	}
// 	return "";
// }
async function getAirLabel(locationInfo, key) {
	if (!locationInfo?.id) return "";

	const queries = [];
	if (locationInfo.lon && locationInfo.lat) {
		const lat = Number(locationInfo.lat).toFixed(2);
		const lon = Number(locationInfo.lon).toFixed(2);
		queries.push({ type: "v1-current", value: `${lat}/${lon}` });
	}
	queries.push({ type: "v7-air-now", value: String(locationInfo.id) });
	if (locationInfo.lon && locationInfo.lat) {
		const lon = Number(locationInfo.lon).toFixed(2);
		const lat = Number(locationInfo.lat).toFixed(2);
		queries.push({ type: "v7-air-now", value: `${lon},${lat}` });
	}
	lastWeatherDebug.airQueries = queries;
	lastWeatherDebug.airResponses = [];

	for (const query of queries) {
		let label = "";
		let code = "no-response";
		let error = "";
		let airData = null;

		if (query.type === "v1-current") {
			const [lat, lon] = query.value.split("/");
			airData = await requestQWeatherAirCurrent(lat, lon);
			label = extractAirCurrentLabel(airData);
			code = label ? "200" : airData?._error ? "request-error" : "no-label";
			error = airData?._error || "";
		} else {
			airData = await getair(query.value, key);
			label = extractAirLabel(airData);
			code = airData?.code ?? "no-response";
		}

		lastWeatherDebug.airResponses.push({
			endpoint: query.type,
			query: query.value,
			code,
			error,
		});
		if (label) return label;
	}
	return "";
}

//查询位置
async function urlGet(url) {

  let finalURL = new URL(url);
  const res = await request({
    url: finalURL.href,
    method: "GET",
    cache: "no-cache",
    headers: {
      'Content-Type': 'application/json;charset=gb2312',
	  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/98.100.4758.11 Safari/537.36'
    },
  });
  
  return res;

}

async function getBrowserCoords() {
	return await new Promise((resolve) => {
		if (!navigator?.geolocation) {
			resolve(null);
			return;
		}

		navigator.geolocation.getCurrentPosition(
			(position) => {
				resolve({
					latitude: position.coords.latitude,
					longitude: position.coords.longitude,
				});
			},
			() => resolve(null),
			{
				enableHighAccuracy: true,
				timeout: 10000,
				maximumAge: 300000,
			}
		);
	});
}

async function getpos(key) {
	const coords = await getBrowserCoords();
	if (coords?.longitude != null && coords?.latitude != null) {
		lastWeatherDebug.browserCoords = {
			longitude: coords.longitude,
			latitude: coords.latitude,
		};
		const location = `${coords.longitude.toFixed(2)},${coords.latitude.toFixed(2)}`;
		const geoLocation = await searchCity(location, key);
		if (geoLocation !== -1 && geoLocation?.id) {
			return geoLocation;
		}
	}
	return -1;
}

function formatLocation(location) {
	if (!location) return "";
	const parts = [location.adm1, location.adm2, location.name]
		.filter(Boolean)
		.filter((part, index, arr) => arr.indexOf(part) === index);
	return parts.join(" ");
}

function getCityName(location) {
	if (!location) return "";
	return location.adm2 || location.name || location.adm1 || "";
}
//查询城市ID
async function searchCity(city,key){
	let data = await requestQWeatherJson("/geo/v2/city/lookup", { location: city, key, number: 1 });
	if (!data) {
		return -1;
	}
	if(data.code=="200"){
	return data.location[0];
 }
 	return -1;
}


// const CITY = "City name";
// const QWEATHER_API_HOST = "pe5khwfequ.re.qweatherapi.com";
// const QWEATHER_API_KEY = "03af94d9710d453a88c4fff5dbface2d";

const CITY = "City name";
const QWEATHER_API_HOST = "QWeather API Host";
const QWEATHER_API_KEY = "QWeather API Key";
const REPORT_PATH = "Conf/Lib/定位检测报告.md";

module.exports = {
  entry: testWeatherLocation,
  settings: {
    name: "Test Weather Location",
    author: "",
    options: {
      [CITY]: {
        type: "text",
        defaultValue: "",
        placeholder: "Optional city name",
      },
      [QWEATHER_API_HOST]: {
        type: "text",
        defaultValue: "",
        placeholder: "your-api-host.qweatherapi.com",
      },
      [QWEATHER_API_KEY]: {
        type: "text",
        defaultValue: "",
        placeholder: "Enter your QWeather API key",
      },
    },
  },
};

function normalizeQWeatherHost(host) {
  if (!host) return "";
  return host.trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
}

function getQWeatherConfig(settings) {
  return {
    // host: normalizeQWeatherHost(settings?.[QWEATHER_API_HOST]),
    // key: settings?.[QWEATHER_API_KEY]?.trim() || "",
    host: "pe5khwfequ.re.qweatherapi.com",
    key: "03af94d9710d453a88c4fff5dbface2d",
  };
}

function formatLocation(location) {
  if (!location) return "";
  return [location.country, location.adm1, location.adm2, location.name]
    .filter(Boolean)
    .filter((part, index, arr) => arr.indexOf(part) === index)
    .join(" / ");
}

async function requestQWeatherJson(settings, path, query) {
  const { host, key } = getQWeatherConfig(settings);
  if (!host || !key) {
    return { ok: false, reason: "QWeather host/key missing" };
  }

  const url = new URL(`https://${host}${path}`);
  Object.entries(query || {}).forEach(([name, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(name, value);
    }
  });

  try {
    const res = await request({
      url: url.href,
      method: "GET",
      headers: {
        "X-QW-Api-Key": key,
      },
    });
    return { ok: true, data: JSON.parse(res) };
  } catch (error) {
    return { ok: false, reason: String(error) };
  }
}

async function searchCity(settings, location) {
  const result = await requestQWeatherJson(settings, "/geo/v2/city/lookup", {
    location,
    number: 1,
  });

  if (!result.ok) {
    return { ok: false, reason: result.reason };
  }
  if (result.data?.code !== "200" || !result.data?.location?.[0]) {
    return { ok: false, reason: `lookup failed: ${result.data?.code ?? "unknown"}` };
  }

  return { ok: true, location: result.data.location[0] };
}

async function urlGet(url) {
  const finalURL = new URL(url);
  return await request({
    url: finalURL.href,
    method: "GET",
    cache: "no-cache",
    headers: {
      "Content-Type": "application/json;charset=gb2312",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/98.100.4758.11 Safari/537.36",
    },
  });
}

async function getBrowserCoords() {
  return await new Promise((resolve) => {
    if (!navigator?.geolocation) {
      resolve({ ok: false, reason: "navigator.geolocation unavailable" });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) =>
        resolve({
          ok: true,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        }),
      (error) =>
        resolve({
          ok: false,
          reason: `${error.code}: ${error.message}`,
        }),
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  });
}

async function getIpLocation(settings) {
  try {
    const result = JSON.parse(await urlGet("http://whois.pconline.com.cn/ipJson.jsp?json=true"));
    const cityCode = result.cityCode || result.city || result.pro || "";
    if (!cityCode) {
      return { ok: false, reason: "ip lookup returned empty cityCode" };
    }
    const lookup = await searchCity(settings, cityCode);
    if (!lookup.ok) {
      return { ok: false, reason: `ip city lookup failed: ${lookup.reason}`, cityCode };
    }
    return { ok: true, cityCode, location: lookup.location };
  } catch (error) {
    return { ok: false, reason: String(error) };
  }
}

async function writeReport(report) {
  const content = `---
title: 定位检测报告
updated: ${moment().format("YYYY-MM-DD HH:mm")}
---

# 定位检测报告

- 检测时间：${report.checkedAt}
- 浏览器定位可用：${report.browser.ok ? "是" : "否"}
- 浏览器定位结果：${report.browserSummary}
- IP 定位结果：${report.ipSummary}
- 推荐使用：${report.recommended}
`;

  if (await app.vault.adapter.exists(REPORT_PATH)) {
    await app.vault.adapter.write(REPORT_PATH, content);
  } else {
    await app.vault.create(REPORT_PATH, content);
  }
}

async function testWeatherLocation(params, settings) {
  const browser = await getBrowserCoords();

  let browserSummary = browser.reason || "未获取";
  let recommended = "IP fallback";
  if (browser.ok) {
    const coordString = `${browser.longitude.toFixed(4)},${browser.latitude.toFixed(4)}`;
    const lookup = await searchCity(settings, coordString);
    if (lookup.ok) {
      browser.location = lookup.location;
      browserSummary = `${coordString} -> ${formatLocation(lookup.location)}`;
      recommended = "经纬度定位";
    } else {
      browserSummary = `${coordString} -> 反查失败: ${lookup.reason}`;
    }
  }

  const ip = await getIpLocation(settings);
  const ipSummary = ip.ok
    ? `${ip.cityCode} -> ${formatLocation(ip.location)}`
    : ip.reason || "未获取";

  const report = {
    checkedAt: moment().format("YYYY-MM-DD HH:mm:ss"),
    browser,
    browserSummary,
    ip,
    ipSummary,
    recommended,
  };

  await writeReport(report);

  return `定位检测完成：${recommended}。报告已写入 ${REPORT_PATH}`;
}

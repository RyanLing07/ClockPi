// desk.html-specific logic. Clock, alarm, and white-noise handling all
// live in common.js — this file only adds the weather forecast display.

updateWeather();
updateWeatherIcons();

// Called by common.js once a day, at midnight rollover.
function onDayRollover() {
    updateWeather();
    updateWeatherIcons();
}

async function updateWeather() {
    try {
        const weather = await fetch("https://api.open-meteo.com/v1/forecast?latitude=30.2852&longitude=-97.734&daily=weather_code,temperature_2m_max&timezone=auto&forecast_days=3&temperature_unit=fahrenheit");
        if (!weather.ok) {
            throw new Error("Weather request failed with status " + weather.status);
        }
        const parsedWeather = await weather.json();
    
    document.getElementById("dayweather").innerHTML = 
        parsedWeather.daily.temperature_2m_max[0].toFixed(0) + "\u00B0 " + 
        parsedWeather.daily.temperature_2m_max[1].toFixed(0) + "\u00B0 " + 
        parsedWeather.daily.temperature_2m_max[2].toFixed(0) + "\u00B0"; 
    } catch (error) { 
    console.error("updateWeather failed:", error); 
    document.getElementById("dayweather").innerHTML = "--\u00B0 --\u00B0 --\u00B0";
    }
}

function getWeatherIcon(code) { 
    if (code === 0) return "SUN"; 
    if (code >= 1 && code <= 3) return "CLD"; 
    if (code === 45 || code === 48) return "FOG"; 
    if (code >= 51 && code <= 67) return "RAN"; 
    if (code >= 71 && code <= 86) return "SNO"; 
    if (code >= 95 && code <= 99) return "THU"; 
    return "SUN"; 
}

async function updateWeatherIcons() {
    try {
        const weather = await fetch("https://api.open-meteo.com/v1/forecast?latitude=30.2852&longitude=-97.734&daily=temperature_2m_max&hourly=weather_code&timezone=auto&forecast_days=3&temperature_unit=fahrenheit");
        if (!weather.ok) {
            throw new Error("Weather request failed with status " + weather.status);
        }
        const parsedWeather = await weather.json();

        const code0 = parsedWeather.hourly.weather_code[14];       // today, 2pm
        const code1 = parsedWeather.hourly.weather_code[14 + 24];  // tomorrow, 2pm
        const code2 = parsedWeather.hourly.weather_code[14 + 48];  // day after, 2pm

        const icon0 = getWeatherIcon(code0);
        const icon1 = getWeatherIcon(code1);
        const icon2 = getWeatherIcon(code2);

        document.getElementById("weatheremote").innerHTML = "<span>" + icon0 + "-" + icon1 + "-" + icon2 + "</span>";
    } catch (error) {
        console.error("updateWeatherIcons failed:", error);
        document.getElementById("weatheremote").innerHTML = "<span> -----</span>";
    }
}

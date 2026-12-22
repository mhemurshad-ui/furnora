

function selectLanguage(language) {
    localStorage.setItem("furnoraLanguage", language);
    applyLanguage(language);
}

function applyLanguage(language) {
    document.querySelectorAll("[data-en]").forEach(function(element) {
        let translation = element.getAttribute("data-" + language);

        if (translation !== null) {
            element.textContent = translation;
        }
    });

    document.querySelectorAll("[data-placeholder-en]").forEach(function(element) {
        let placeholder = element.getAttribute("data-placeholder-" + language);

        if (placeholder !== null) {
            element.placeholder = placeholder;
        }
    });

    document.querySelectorAll(".language-switcher select, #languageBtn")
        .forEach(function(select) {
            select.value = language;
        });

    document.documentElement.lang = language;
    document.documentElement.dir =
        (language === "ur" || language === "ar") ? "rtl" : "ltr";
}

// Load language without showing a popup
document.addEventListener("DOMContentLoaded", function() {
    let savedLanguage = localStorage.getItem("furnoraLanguage") || "en";

    applyLanguage(savedLanguage);
    getWeather();
});

// Weather
async function getWeather() {
    try {
        const response = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=32.26&longitude=74.67&current=temperature_2m,weather_code&timezone=Asia%2FKarachi"
        );

        const data = await response.json();

        let temp = data.current.temperature_2m;
        let code = data.current.weather_code;

        let icon = "☀️";

        if (code === 0) {
            icon = "☀️";
        } else if (code <= 3) {
            icon = "☁️";
        } else if (code <= 48) {
            icon = "🌫️";
        } else if (code <= 67) {
            icon = "🌧️";
        } else if (code <= 77) {
            icon = "❄️";
        } else {
            icon = "🌦️";
        }

        let language = localStorage.getItem("furnoraLanguage") || "en";

        const weatherTranslations = {
            en: {
                clear: "Clear Sky",
                cloudy: "Cloudy Weather",
                fog: "Foggy Weather",
                rain: "Rainy Weather",
                snow: "Snowy Weather",
                showers: "Rain Showers"
            },
            ur: {
                clear: "صاف موسم",
                cloudy: "ابر آلود موسم",
                fog: "دھند والا موسم",
                rain: "بارش کا موسم",
                snow: "برف باری",
                showers: "بارش کی پھوار"
            },
            ar: {
                clear: "سماء صافية",
                cloudy: "طقس غائم",
                fog: "طقس ضبابي",
                rain: "طقس ممطر",
                snow: "تساقط الثلوج",
                showers: "زخات مطر"
            }
        };

        let key = "clear";

        if (code >= 1 && code <= 3) key = "cloudy";
        else if (code >= 45 && code <= 48) key = "fog";
        else if (code >= 51 && code <= 67) key = "rain";
        else if (code >= 71 && code <= 77) key = "snow";
        else if (code > 77) key = "showers";

        const city = document.getElementById("weather-city");
        const temperature = document.getElementById("temperature");
        const condition = document.getElementById("weather-condition");
        const weatherIcon = document.getElementById("weather-icon");

        if (city) city.innerText = "Pasrur, Pakistan";
        if (temperature) temperature.innerText = temp + "°C";
        if (condition) condition.innerText = weatherTranslations[language][key];
        if (weatherIcon) weatherIcon.innerText = icon;

    } catch (error) {
        const condition = document.getElementById("weather-condition");

        if (condition) {
            condition.innerText = "Weather currently unavailable";
        }
    }
}

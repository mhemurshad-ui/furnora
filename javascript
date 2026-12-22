

function selectLanguage(language) {
    localStorage.setItem("furnoraLanguage", language);
    applyLanguage(language);

    let popup = document.getElementById("language-popup");
    if (popup) {
        popup.style.display = "none";
    }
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

    document.querySelectorAll(".language-switcher select").forEach(function(select) {
        select.value = language;
    });

    document.documentElement.lang = language;
    document.documentElement.dir =
        (language === "ur" || language === "ar") ? "rtl" : "ltr";
}

document.addEventListener("DOMContentLoaded", function() {

    let savedLanguage = localStorage.getItem("furnoraLanguage") || "en";

    applyLanguage(savedLanguage);

    let popup = document.getElementById("language-popup");

    if (popup) {
        popup.style.display =
            localStorage.getItem("furnoraLanguage") ? "none" : "flex";
    }
});


document.addEventListener("DOMContentLoaded", function() {

    let savedLanguage = localStorage.getItem("furnoraLanguage");
    let popup = document.getElementById("language-popup");

    if (savedLanguage) {
        applyLanguage(savedLanguage);

        if (popup) {
            popup.style.display = "none";
        }
    } else if (popup) {
        popup.style.display = "flex";
    }

    getWeather();
});

async function getWeather() {
    try {
        const response = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=32.26&longitude=74.67&current=temperature_2m,weather_code&timezone=Asia%2FKarachi"
        );

        const data = await response.json();

        let temp = data.current.temperature_2m;
        let code = data.current.weather_code;

        let condition = "Clear Sky";
        let icon = "☀️";

        if (code === 0) {
            condition = "Clear Sky";
            icon = "☀️";
        } else if (code <= 3) {
            condition = "Cloudy Weather";
            icon = "☁️";
        } else if (code <= 48) {
            condition = "Foggy Weather";
            icon = "🌫️";
        } else if (code <= 67) {
            condition = "Rainy Weather";
            icon = "🌧️";
        } else if (code <= 77) {
            condition = "Snowy Weather";
            icon = "❄️";
        } else {
            condition = "Rain Showers";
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

        document.getElementById("weather-city").innerText = "Pasrur, Pakistan";
        document.getElementById("temperature").innerText = temp + "°C";
        document.getElementById("weather-condition").innerText =
            weatherTranslations[language][key];
        document.getElementById("weather-icon").innerText = icon;

    } catch (error) {
        document.getElementById("weather-condition").innerText =
            "Weather currently unavailable";
    }
}

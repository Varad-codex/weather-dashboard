const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const weatherIcon = document.getElementById("weatherIcon");
const countryFlag = document.getElementById("countryFlag");

const dateTime = document.getElementById("dateTime");


const locationBtn = document.getElementById("locationBtn");

const loading = document.getElementById("loading");
const error = document.getElementById("error");


/* ============================
   ADD YOUR API KEY HERE
============================ */

const API_KEY = "296059bf5bd5cecc942b1ffe33ac6902";

/* ============================
   FETCH WEATHER
============================ */

async function getWeather(city) {

    if (city.trim() === "") {

        error.textContent = "Please enter a city name.";
        error.classList.remove("hidden");
        weatherCard.classList.add("hidden");
        return;

    }

    loading.classList.remove("hidden");
    weatherCard.classList.add("hidden");
    error.classList.add("hidden");

    try {

        const response = await fetch(

            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

        );

        if (!response.ok) {

            throw new Error("City not found");

        }

        const data = await response.json();

        displayWeather(data);

    }

    catch (err) {

        error.textContent = err.message;
        error.classList.remove("hidden");

    }

    finally {

        loading.classList.add("hidden");

    }

}

/* ============================
   DISPLAY WEATHER
============================ */

function displayWeather(data) {

    cityName.textContent = `${data.name}, ${data.sys.country}`;

    countryFlag.src =
        `https://flagsapi.com/${data.sys.country}/flat/64.png`;

    countryFlag.alt =
        data.sys.country;

    const localTime = new Date((data.dt + data.timezone) * 1000);

    dateTime.textContent = localTime.toLocaleString("en-IN", {

        weekday: "long",

        day: "numeric",

        month: "long",

        year: "numeric",

        hour: "2-digit",

        minute: "2-digit"

    });


    temperature.textContent = `${Math.round(data.main.temp)}°C`;

    description.textContent =
        data.weather[0].description.replace(/\b\w/g, c => c.toUpperCase());

    humidity.textContent = `${data.main.humidity}%`;

    wind.textContent =
        `${Math.round(data.wind.speed * 3.6)} km/h`;



    const iconCode = data.weather[0].icon;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

    weatherIcon.alt = data.weather[0].description;

    sunrise.textContent = convertTime(data.sys.sunrise);

    sunset.textContent = convertTime(data.sys.sunset);

    weatherCard.classList.remove("hidden");

}
/* ============================
   TIME CONVERTER
============================ */

function convertTime(unix) {

    const date = new Date(unix * 1000);

    return date.toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit"

    });

}

/* ============================
   SEARCH BUTTON
============================ */

searchBtn.addEventListener("click", () => {

    getWeather(cityInput.value);

});

/* ============================
   ENTER KEY
============================ */

cityInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        getWeather(cityInput.value);

    }

});

/* ============================
   DEFAULT CITY
============================ */

window.addEventListener("load", () => {

    getWeather("Mumbai");

});

locationBtn.addEventListener("click", () => {

    if (!navigator.geolocation) {

        alert("Geolocation is not supported.");

        return;

    }

    navigator.geolocation.getCurrentPosition(

        async (position) => {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            loading.classList.remove("hidden");
            error.classList.add("hidden");

            try {

                const response = await fetch(

                    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`

                );

                if (!response.ok) {

                    throw new Error("Unable to fetch weather.");

                }

                const data = await response.json();

                displayWeather(data);

            }

            catch (err) {

                error.textContent = err.message;
                error.classList.remove("hidden");

            }

            finally {

                loading.classList.add("hidden");

            }

        },

        () => {

            alert("Unable to get location.");

        }

    );

});
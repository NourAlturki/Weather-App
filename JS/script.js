// const apiKey = "db467202b6f2452283844718251007";

const apiKey = "db467202b6f2452283844718251007";
const apiUrl = "https://api.weatherapi.com/v1/current.json?key=" + apiKey + "&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");


async function checkWeather(cityName) {
    const response = await fetch(
    `${apiUrl}${cityName}`,
    );

    if(response.status == 400) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }
    else {
        const data = await response.json();

        document.querySelector(".city").innerHTML = data.location.name;
        document.querySelector(".temp").innerHTML =
        Math.round(data.current.temp_c) + "°C";
        document.querySelector(".humidity").innerHTML =
        data.current.humidity + "%";
        document.querySelector(".wind").innerHTML =
        data.current.wind_kph + " km/h";

        if (data.current.condition.text == "Sunny") {
        weatherIcon.src = "images/clear.png";
        } else if (data.current.condition.text == "Partly cloudy") {
        weatherIcon.src = "images/clouds.png";
        } else if (data.current.condition.text == "Overcast") {
        weatherIcon.src = "images/clouds.png";
        } else if (data.current.condition.text == "Mist") {
        weatherIcon.src = "images/mist.png";
        } else if (data.current.condition.text == "Patchy rain possible") {
        weatherIcon.src = "images/rain.png";
        } else if (data.current.condition.text == "Light rain") {
        weatherIcon.src = "images/drizzle.png";
        } else if (data.current.condition.text == "Moderate rain") {
        weatherIcon.src = "images/rain.png";
        } else if (data.current.condition.text == "Heavy rain") {
        weatherIcon.src = "images/rain.png";
        } else if (data.current.condition.text == "Thunderstorm") {
        weatherIcon.src = "images/wind.png";
        } else {
        weatherIcon.src = "images/clouds.png";
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
    }

}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});



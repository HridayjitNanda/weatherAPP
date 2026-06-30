const user = sessionStorage.getItem("loggedInUser");

if (!user) {
    window.location.href = "index.html";
}

document.getElementById("welcomeUser").textContent = "PLAYER : " + user;

document.getElementById("logoutBtn").addEventListener("click", () => {
    sessionStorage.clear();
    window.location.href = "index.html";
});

const API_KEY = "73ac0baec28f44f3b9a144323263006";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value);
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather(cityInput.value);
    }
});

async function getWeather(city) {
    localStorage.setItem("lastCity", city);

    if (city.trim() === "") return;

    try {
        const loading = document.getElementById("loading");

loading.classList.remove("hidden");

searchBtn.disabled = true;
searchBtn.textContent = "LOADING...";

        const response = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3`
        );

        const data = await response.json();

        if (data.error) {
            alert(data.error.message);
            return;
        }

        updateWeather(data);
        loading.classList.add("hidden");

searchBtn.disabled = false;
searchBtn.textContent = "SEARCH";

    }catch (err) {

    loading.classList.add("hidden");

    searchBtn.disabled = false;
    searchBtn.textContent = "SEARCH";

    alert("Unable to fetch weather.");

    console.error(err);

}
}
function updateWeather(data){

document.getElementById("cityName").textContent =
data.location.name;

document.getElementById("temperature").textContent =
Math.round(data.current.temp_c)+"°C";

document.getElementById("condition").textContent =
data.current.condition.text;

document.getElementById("humidity").textContent =
data.current.humidity+"%";

document.getElementById("wind").textContent =
data.current.wind_kph+" km/h";

document.getElementById("feelsLike").textContent =
Math.round(data.current.feelslike_c)+"°C";

const icon = document.querySelector(".weather-icon");

const text =
data.current.condition.text.toLowerCase();

document.body.className="";

if(text.includes("sun") || text.includes("clear")){

icon.textContent="☀";

document.body.classList.add("sunny");

}
else if(text.includes("rain")){

icon.textContent="🌧";

document.body.classList.add("rainy");

}
else if(text.includes("snow")){

icon.textContent="❄";

document.body.classList.add("snowy");

}
else if(text.includes("cloud")){

icon.textContent="☁";

document.body.classList.add("sunny");

}
else{

icon.textContent="🌤";

document.body.classList.add("sunny");

}

const cards=document.querySelectorAll(".forecast-card");

data.forecast.forecastday.forEach((day,index)=>{

cards[index].querySelector("h3").textContent=
new Date(day.date).toLocaleDateString("en-US",{weekday:"short"});

cards[index].querySelector("p").textContent=
Math.round(day.day.avgtemp_c)+"°C";

const weather=day.day.condition.text.toLowerCase();

let emoji="☀";

if(weather.includes("rain")) emoji="🌧";
else if(weather.includes("snow")) emoji="❄";
else if(weather.includes("cloud")) emoji="☁";

cards[index].querySelector("div").textContent=emoji;

});

}
const lastCity = localStorage.getItem("lastCity") || "Delhi";

getWeather(lastCity);
const apiKey = "YOUR_API_KEY";

async function getWeather(){

const city = document.getElementById("cityInput").value;

// const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=024c6864c16a62b52cf5ccf74ca28e19&units=metric`

try{

const response = await fetch(url);

const data = await response.json();

document.getElementById("city").innerText = data.name;

document.getElementById("temp").innerText =
"Temperature: " + data.main.temp + " °C";

document.getElementById("humidity").innerText =
"Humidity: " + data.main.humidity + "%";

const iconCode = data.weather[0].icon;


// document.getElementById("icon").src =
// `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
// document.getElementById("icon").src =
// `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

}

catch(error){

alert("City not found");

}

}
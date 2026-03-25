async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8649124ac0513e049a9b308701cb7d89&units=metric`
    const response = await fetch (url);
    const data = await response.json()
    return data
}
document.getElementById("search-btn").addEventListener("click", async function(){
    const city = document.getElementById("search-input");
    const inputElement =  city.value;
    if (!inputElement){
        alert("Please input a city");
    }else{
        document.getElementById("city-name").innerHTML = "Loading....";
    }
        const data = await getWeather(inputElement);
        const icon = data.weather[0].icon;
         const iconUrl = `https://openweathermap.org/img/wn/${icon}.png`;
        if(data.cod === 200){
        document.getElementById("city-name").innerHTML = `
        <h2>${data.name}</h2>
        <h3>${data.main.temp}°C</h3>
        `;
        document.getElementById("properties").innerHTML = `
        <h3>Wind:</h3>
        <h3>Humidity:</h3>
        <h3>Weather:</h3>
        `;
        document.getElementById("figures").innerHTML = `<h3>
         ${data.wind.speed} m/s</h3>`;
        document.getElementById("figures").innerHTML += `<h3>
         ${data.main.humidity}%</h3>`;
         document.getElementById("figures").innerHTML += `<h3>
         ${data.weather[0].description}</h3>`;
         document.getElementById("weather-symbols").innerHTML = `<img src="${iconUrl}" alt="Weather Icon" styles="width: 150px; height: 150px;">`;
        } else if (data.cod === "404"){
        document.getElementById("city-name").innerHTML = "<h2>City not found</h2>";
        }
        city.value = "";
        console.log(data.weather[0].icon)
})
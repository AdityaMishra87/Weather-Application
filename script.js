// http://api.weatherapi.com/v1/current.json?key=a09788e6a6394bd692e94052251210&q=Mumbai&aqi=no

const temperatureField = document.querySelector(".temp");
const locationField = document.querySelector(".time-location p");
const dateandTimeField = document.querySelector(".time-location span");
const conditionField = document.querySelector(".condition p");
const searchField = document.querySelector(".search_area");
const form = document.querySelector('form');

form.addEventListener('submit', searchForLocation);



let target = 'Lucknow';
const fetchResults = async (targetLocation) => 
    {
       try{ 
    let url = `http://api.weatherapi.com/v1/current.json?key=a09788e6a6394bd692e94052251210&q=${targetLocation}&aqi=no`;
    const res = await fetch(url);
    const data = await res.json();
    console.log (data)
    

    let locationName = data.location.name;
    let time = data.location.localtime;
    let temp = data.current.temp_c;
    let condition = data.current.condition.text;
    


    updateDetails(temp, locationName, time, condition);
       }
       catch (error) {
        console.error("Error fetching weather data:", error);
        alert("Failed to fetch weather data. Please check the location name.");
    }



};
async function getWeather() {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=Lucknow&appid=YOUR_API_KEY&units=metric`);
      const data = await response.json();
      
      const iconCode = data.weather[0].icon;
      const iconUrl = ``;
      document.getElementById('weather-icon').src = iconUrl;
      
      document.getElementById('temp').innerText = `${data.main.temp}°C`;
    }
     getWeather();


function updateDetails(temp, locationName, time, condition) {
    let splitDate = time.split(' ')[0];
    let splitTime = time.split(' ')[1];
    let currentDay = getDayName (new Date (splitDate). getDay())
    temperatureField.innerText = `${temp}°C`;
    locationField.innerText = locationName;
    dateandTimeField.innerText = ` ${splitDate} ${currentDay} ${splitTime} `;
    conditionField.innerText = condition;
    
}
function searchForLocation(e) {
    e.preventDefault();

    target = searchField.value;
    fetchResults(target);
}

fetchResults(target);


function getDayName(number) {
    switch (number) {
        case 0:
            return 'Sunday';

        case 1:
            return 'Monday';

        case 2:
            return 'Tuesday';

        case 3:
            return 'Wednesday';

        case 4:
            return 'Thursday';

        case 5:
            return 'Friday';

        case 6:
            return 'Saturday';
    }
}


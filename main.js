

document.title = 'Weather App';

const temp = document.querySelector('.temp');
const city = document.querySelector('h2.city');
const humidity = document.querySelector('.humidity');
const wind = document.querySelector('.wind');
const imageWeather = document.querySelector('.weather-icon');
const inputFeild = document.querySelector('.search > input');
const addBtn = document.querySelector('.search > button');

const apiKey = 'ad924a6b7efe617c6c40a857669d0c43';
const apiLink = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';//amman&appid=


async function checkWeather(city) {
    const respose = await fetch(apiLink + city + `&appid=${apiKey}`);

    if (respose.status == 404) {
        document.querySelector('.error').style.display = 'block';
        document.querySelector('.weather-app .weather').style.display= 'none';
    } else {
        let data = await respose.json();
        console.log(data);

        document.querySelector('h2.city').innerHTML = `${data.name}`;
        temp.innerHTML = Math.round(data.main.temp) + 'c';
        humidity.innerHTML = `${data.main.humidity} %`;
        wind.innerHTML = `${data.wind.speed} + km/h`;

        if (data.weather[0].main == 'Clouds') {
            imageWeather.src = 'images/clouds.png';
        } else if (data.weather[0].main == 'Clear') {
            imageWeather.src = 'images/clear.png';
        } else if (data.weather[0].main == 'Rain') {
            imageWeather.src = 'images/rain.png';
        } else if (data.weather[0].main == 'Drizzle') {
            imageWeather.src = 'images/drizzle.png';
        } else if (data.weather[0].main == 'Mist') {
            imageWeather.src = 'images/mist.png';
        }

        document.querySelector('.weather-app .weather').style.display= 'block';
        document.querySelector('.error').style.display = 'none';
    }

    

}

addBtn.addEventListener('click', function() {
    if (inputFeild.value !== '') {
        checkWeather(inputFeild.value);
    } 
})


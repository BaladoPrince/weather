// Using Open-Meteo API (completely free, no API key required)

document.getElementById('getWeatherBtn').addEventListener('click', function() {
    const city = document.getElementById('cityInput').value.trim();
    if (city) {
        fetchWeatherData(city);
    } else {
        alert('Please enter a city name.');
    }
});

// Allow Enter key to trigger search
document.getElementById('cityInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('getWeatherBtn').click();
    }
});

async function fetchWeatherData(city) {
    try {
        // First, get coordinates for the city using geocoding API
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            alert('City not found. Please try again.');
            return;
        }

        const { latitude, longitude, name } = geoData.results[0];

        // Now fetch weather data using coordinates
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relative_humidity_2m,windspeed_10m&timezone=auto`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        const currentWeather = weatherData.current_weather;
        const currentHour = new Date().getHours();

        const weatherInfo = {
            city: name,
            temperature: Math.round(currentWeather.temperature) + '°C',
            description: getWeatherDescription(currentWeather.weathercode),
            icon: getWeatherIcon(currentWeather.weathercode),
            humidity: weatherData.hourly.relative_humidity_2m[currentHour] + '%',
            windSpeed: Math.round(weatherData.hourly.windspeed_10m[currentHour]) + ' km/h'
        };

        // Update display
        document.getElementById('weatherIcon').textContent = weatherInfo.icon;
        document.getElementById('cityName').textContent = weatherInfo.city;
        document.getElementById('temperature').textContent = weatherInfo.temperature;
        document.getElementById('description').textContent = weatherInfo.description;
        document.getElementById('humidity').textContent = weatherInfo.humidity;
        document.getElementById('windSpeed').textContent = weatherInfo.windSpeed;

        // Show weather card
        document.getElementById('weatherCard').style.display = 'block';

    } catch (error) {
        console.error('Error fetching weather data:', error);
        alert('Error fetching weather data. Please try again.');
    }
}

function getWeatherIcon(weatherCode) {
    // WMO Weather interpretation codes
    const iconMap = {
        0: '☀️', // Clear sky
        1: '🌤️', // Mainly clear
        2: '⛅', // Partly cloudy
        3: '☁️', // Overcast
        45: '🌫️', // Fog
        48: '🌫️', // Depositing rime fog
        51: '🌦️', // Light drizzle
        53: '🌦️', // Moderate drizzle
        55: '🌦️', // Dense drizzle
        56: '🌨️', // Light freezing drizzle
        57: '🌨️', // Dense freezing drizzle
        61: '🌧️', // Slight rain
        63: '🌧️', // Moderate rain
        65: '🌧️', // Heavy rain
        66: '🌨️', // Light freezing rain
        67: '🌨️', // Heavy freezing rain
        71: '❄️', // Slight snow fall
        73: '❄️', // Moderate snow fall
        75: '❄️', // Heavy snow fall
        77: '❄️', // Snow grains
        80: '🌧️', // Slight rain showers
        81: '🌧️', // Moderate rain showers
        82: '🌧️', // Violent rain showers
        85: '❄️', // Slight snow showers
        86: '❄️', // Heavy snow showers
        95: '⛈️', // Thunderstorm
        96: '⛈️', // Thunderstorm with slight hail
        99: '⛈️'  // Thunderstorm with heavy hail
    };

    return iconMap[weatherCode] || '☀️';
}

function getWeatherDescription(weatherCode) {
    // WMO Weather interpretation codes
    const descriptionMap = {
        0: 'Clear sky',
        1: 'Mainly clear',
        2: 'Partly cloudy',
        3: 'Overcast',
        45: 'Fog',
        48: 'Depositing rime fog',
        51: 'Light drizzle',
        53: 'Moderate drizzle',
        55: 'Dense drizzle',
        56: 'Light freezing drizzle',
        57: 'Dense freezing drizzle',
        61: 'Slight rain',
        63: 'Moderate rain',
        65: 'Heavy rain',
        66: 'Light freezing rain',
        67: 'Heavy freezing rain',
        71: 'Slight snow fall',
        73: 'Moderate snow fall',
        75: 'Heavy snow fall',
        77: 'Snow grains',
        80: 'Slight rain showers',
        81: 'Moderate rain showers',
        82: 'Violent rain showers',
        85: 'Slight snow showers',
        86: 'Heavy snow showers',
        95: 'Thunderstorm',
        96: 'Thunderstorm with slight hail',
        99: 'Thunderstorm with heavy hail'
    };

    return descriptionMap[weatherCode] || 'Unknown';
}

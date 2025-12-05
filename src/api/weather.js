const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

export const searchCities = async (query) => {
    if (!query || query.length < 2) return [];

    try {
        const response = await fetch(`${GEOCODING_URL}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`);
        const data = await response.json();

        if (!data.results) return [];

        return data.results.map(city => ({
            id: city.id,
            name: city.name,
            country: city.country,
            admin1: city.admin1,
            lat: city.latitude,
            lon: city.longitude,
        }));
    } catch (error) {
        console.error('Error searching cities:', error);
        throw error;
    }
};

export const getWeatherData = async (lat, lon) => {
    try {
        const params = new URLSearchParams({
            latitude: lat,
            longitude: lon,
            current: 'temperature_2m,relative_humidity_2m,is_day,weather_code,wind_speed_10m',
            daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
            timezone: 'auto',
        });

        const response = await fetch(`${WEATHER_URL}?${params.toString()}`);
        const data = await response.json();

        return data;
    } catch (error) {
        console.error('Error fetching weather data:', error);
        throw error;
    }
};

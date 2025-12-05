import {
    Sun,
    Cloud,
    CloudRain,
    CloudSnow,
    CloudLightning,
    CloudDrizzle,
    CloudFog,
    Moon
} from 'lucide-react';

export const getWeatherIcon = (code, isDay = 1) => {
    // WMO Weather interpretation codes (WW)
    // https://open-meteo.com/en/docs

    if (code === 0) return isDay ? Sun : Moon; // Clear sky
    if (code >= 1 && code <= 3) return Cloud; // Partly cloudy
    if (code >= 45 && code <= 48) return CloudFog; // Fog
    if (code >= 51 && code <= 55) return CloudDrizzle; // Drizzle
    if (code >= 61 && code <= 67) return CloudRain; // Rain
    if (code >= 71 && code <= 77) return CloudSnow; // Snow
    if (code >= 80 && code <= 82) return CloudRain; // Rain showers
    if (code >= 85 && code <= 86) return CloudSnow; // Snow showers
    if (code >= 95 && code <= 99) return CloudLightning; // Thunderstorm

    return Cloud;
};

export const getWeatherDescription = (code) => {
    const codes = {
        0: 'Clear sky',
        1: 'Mainly clear',
        2: 'Partly cloudy',
        3: 'Overcast',
        45: 'Fog',
        48: 'Depositing rime fog',
        51: 'Light drizzle',
        53: 'Moderate drizzle',
        55: 'Dense drizzle',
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
        99: 'Thunderstorm with heavy hail',
    };

    return codes[code] || 'Unknown';
};

export const formatTemp = (temp) => Math.round(temp);

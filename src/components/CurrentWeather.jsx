import { Wind, Droplets } from 'lucide-react';
import { getWeatherIcon, getWeatherDescription, formatTemp } from '../utils/weatherUtils';

export const CurrentWeather = ({ data, city }) => {
    if (!data || !data.current) return null;

    const { temperature_2m, weather_code, wind_speed_10m, relative_humidity_2m, is_day } = data.current;
    const WeatherIcon = getWeatherIcon(weather_code, is_day);

    return (
        <div className="current-weather card">
            <div className="weather-header">
                <div>
                    <h2>{city.name}</h2>
                    <p className="subtitle">{city.admin1 ? `${city.admin1}, ` : ''}{city.country}</p>
                </div>
                <div className="weather-icon-large">
                    <WeatherIcon size={64} />
                </div>
            </div>

            <div className="weather-main">
                <div className="temperature">
                    {formatTemp(temperature_2m)}°
                </div>
                <div className="condition">
                    {getWeatherDescription(weather_code)}
                </div>
            </div>

            <div className="weather-details">
                <div className="detail-item">
                    <Wind size={20} />
                    <span>{wind_speed_10m} km/h</span>
                    <span className="label">Wind</span>
                </div>
                <div className="detail-item">
                    <Droplets size={20} />
                    <span>{relative_humidity_2m}%</span>
                    <span className="label">Humidity</span>
                </div>
            </div>
        </div>
    );
};

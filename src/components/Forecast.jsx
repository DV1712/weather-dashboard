import { getWeatherIcon, formatTemp } from '../utils/weatherUtils';

export const Forecast = ({ data }) => {
    if (!data || !data.daily) return null;

    const { time, weather_code, temperature_2m_max, temperature_2m_min } = data.daily;

    // Open-Meteo returns arrays for each property
    // We need to slice to get next 5 days (excluding today usually, or including? API returns 7 days by default)
    // Let's show next 5 days.

    const forecastDays = time.slice(1, 6).map((date, index) => {
        // index + 1 because we sliced from 1
        const realIndex = index + 1;
        return {
            date: new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
            code: weather_code[realIndex],
            max: temperature_2m_max[realIndex],
            min: temperature_2m_min[realIndex],
        };
    });

    return (
        <div className="forecast card">
            <h3>5-Day Forecast</h3>
            <div className="forecast-list">
                {forecastDays.map((day, i) => {
                    const Icon = getWeatherIcon(day.code);
                    return (
                        <div key={i} className="forecast-item">
                            <span className="forecast-date">{day.date}</span>
                            <div className="forecast-icon">
                                <Icon size={24} />
                            </div>
                            <div className="forecast-temp">
                                <span className="max">{formatTemp(day.max)}°</span>
                                <span className="min">{formatTemp(day.min)}°</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

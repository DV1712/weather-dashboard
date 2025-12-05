import { useState, useCallback } from 'react';
import { getWeatherData, searchCities } from '../api/weather';

export const useWeather = () => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchResults, setSearchResults] = useState([]);

    const fetchWeather = useCallback(async (lat, lon) => {
        setLoading(true);
        setError(null);
        try {
            const data = await getWeatherData(lat, lon);
            setWeather(data);
        } catch (err) {
            setError('Failed to fetch weather data');
        } finally {
            setLoading(false);
        }
    }, []);

    const search = useCallback(async (query) => {
        if (!query) {
            setSearchResults([]);
            return;
        }
        try {
            const results = await searchCities(query);
            setSearchResults(results);
        } catch (err) {
            console.error(err);
            setSearchResults([]);
        }
    }, []);

    return {
        weather,
        loading,
        error,
        searchResults,
        fetchWeather,
        search,
        setSearchResults,
    };
};

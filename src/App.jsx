import { useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { CurrentWeather } from './components/CurrentWeather';
import { Forecast } from './components/Forecast';
import { Favorites } from './components/Favorites';
import { ThemeToggle } from './components/ThemeToggle';
import { useWeather } from './hooks/useWeather';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Star } from 'lucide-react';
import './styles/App.css';

function App() {
  const { weather, loading, error, fetchWeather } = useWeather();
  const [currentCity, setCurrentCity] = useLocalStorage('currentCity', null);
  const [favorites, setFavorites] = useLocalStorage('favorites', []);

  useEffect(() => {
    if (currentCity) {
      fetchWeather(currentCity.lat, currentCity.lon);
    }
  }, [currentCity, fetchWeather]);

  const handleCitySelect = (city) => {
    setCurrentCity(city);
  };

  const toggleFavorite = () => {
    if (!currentCity) return;

    const isFav = favorites.some(f => f.id === currentCity.id);
    if (isFav) {
      setFavorites(favorites.filter(f => f.id !== currentCity.id));
    } else {
      setFavorites([...favorites, currentCity]);
    }
  };

  const isCurrentFavorite = currentCity && favorites.some(f => f.id === currentCity.id);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Weather Dashboard</h1>
        <ThemeToggle />
      </header>

      <main className="main-content">
        <section className="search-section">
          <SearchBar onCitySelect={handleCitySelect} />
        </section>

        {error && <div className="error-message">{error}</div>}

        {loading && <div className="loading">Loading weather data...</div>}

        {!loading && weather && currentCity && (
          <div className="weather-grid">
            <div className="main-weather">
              <div className="actions">
                <button
                  className={`fav-toggle-btn ${isCurrentFavorite ? 'active' : ''}`}
                  onClick={toggleFavorite}
                >
                  <Star size={20} fill={isCurrentFavorite ? "currentColor" : "none"} />
                  {isCurrentFavorite ? 'Saved' : 'Save to Favorites'}
                </button>
              </div>
              <CurrentWeather data={weather} city={currentCity} />
              <Forecast data={weather} />
            </div>

            <aside className="sidebar">
              <Favorites
                favorites={favorites}
                onSelect={handleCitySelect}
                onRemove={(id) => setFavorites(favorites.filter(f => f.id !== id))}
              />
            </aside>
          </div>
        )}

        {!currentCity && !loading && (
          <div className="welcome-message">
            <h2>Welcome!</h2>
            <p>Search for a city to see the weather forecast.</p>
            {favorites.length > 0 && (
              <div className="favorites-only">
                <Favorites
                  favorites={favorites}
                  onSelect={handleCitySelect}
                  onRemove={(id) => setFavorites(favorites.filter(f => f.id !== id))}
                />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

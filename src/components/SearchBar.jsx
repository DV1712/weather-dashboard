import { useState, useEffect, useRef } from 'react';
import { Search, MapPin } from 'lucide-react';
import { useWeather } from '../hooks/useWeather';

export const SearchBar = ({ onCitySelect }) => {
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const { searchResults, search, setSearchResults } = useWeather();
    const wrapperRef = useRef(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (query.length >= 2) {
                search(query);
                setIsOpen(true);
            } else {
                setSearchResults([]);
                setIsOpen(false);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [query, search, setSearchResults]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (city) => {
        onCitySelect(city);
        setQuery(`${city.name}, ${city.country}`);
        setIsOpen(false);
        setSearchResults([]);
    };

    return (
        <div className="search-container" ref={wrapperRef}>
            <div className="search-input-wrapper">
                <Search className="search-icon" size={20} />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for a city..."
                    className="search-input"
                />
            </div>

            {isOpen && searchResults.length > 0 && (
                <ul className="search-results">
                    {searchResults.map((city) => (
                        <li key={city.id} onClick={() => handleSelect(city)}>
                            <MapPin size={16} />
                            <span>{city.name}, {city.admin1 ? `${city.admin1}, ` : ''}{city.country}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

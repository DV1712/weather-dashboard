import { Trash2, MapPin } from 'lucide-react';

export const Favorites = ({ favorites, onSelect, onRemove }) => {
    if (!favorites || favorites.length === 0) {
        return (
            <div className="favorites card">
                <h3>Favorites</h3>
                <p className="empty-message">No favorite cities saved yet.</p>
            </div>
        );
    }

    return (
        <div className="favorites card">
            <h3>Favorites</h3>
            <ul className="favorites-list">
                {favorites.map((city) => (
                    <li key={city.id} className="favorite-item">
                        <button className="favorite-btn" onClick={() => onSelect(city)}>
                            <MapPin size={16} />
                            <span>{city.name}</span>
                        </button>
                        <button
                            className="remove-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                onRemove(city.id);
                            }}
                            aria-label="Remove favorite"
                        >
                            <Trash2 size={16} />
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

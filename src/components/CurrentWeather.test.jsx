import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CurrentWeather } from '../components/CurrentWeather';

describe('CurrentWeather', () => {
    const mockData = {
        current: {
            temperature_2m: 20,
            weather_code: 0,
            wind_speed_10m: 10,
            relative_humidity_2m: 50,
            is_day: 1,
        }
    };

    const mockCity = {
        name: 'London',
        country: 'United Kingdom',
        admin1: 'London',
    };

    it('renders city name and temperature', () => {
        render(<CurrentWeather data={mockData} city={mockCity} />);

        expect(screen.getByText('London')).toBeInTheDocument();
        expect(screen.getByText('20°')).toBeInTheDocument();
    });

    it('renders weather details', () => {
        render(<CurrentWeather data={mockData} city={mockCity} />);

        expect(screen.getByText('10 km/h')).toBeInTheDocument();
        expect(screen.getByText('50%')).toBeInTheDocument();
        expect(screen.getByText('Clear sky')).toBeInTheDocument();
    });

    it('renders nothing if data is missing', () => {
        const { container } = render(<CurrentWeather data={null} city={mockCity} />);
        expect(container).toBeEmptyDOMElement();
    });
});

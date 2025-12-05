import { describe, it, expect } from 'vitest';
import { getWeatherDescription, formatTemp } from '../utils/weatherUtils';

describe('weatherUtils', () => {
    describe('getWeatherDescription', () => {
        it('returns correct description for code 0', () => {
            expect(getWeatherDescription(0)).toBe('Clear sky');
        });

        it('returns correct description for code 95', () => {
            expect(getWeatherDescription(95)).toBe('Thunderstorm');
        });

        it('returns Unknown for invalid code', () => {
            expect(getWeatherDescription(999)).toBe('Unknown');
        });
    });

    describe('formatTemp', () => {
        it('rounds temperature correctly', () => {
            expect(formatTemp(23.4)).toBe(23);
            expect(formatTemp(23.6)).toBe(24);
            expect(formatTemp(23.5)).toBe(24);
        });
    });
});

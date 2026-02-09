import { describe, expect, test } from 'vitest';
import { calculateTravelEmissions } from './carbonCalculator2';

describe('Logic: Carbon Footprint Travel Calculator (FR-02)', () => {

    test('calculates standard vehicle emissions correctly (Normal Data)', () => {
        // 100 miles * 0.27 = 27
        expect(calculateTravelEmissions(100, 'standard')).toBe(27);
    });

    test('calculates electric vehicle emissions correctly (Normal Data)', () => {
        // 100 miles * 0.05 = 5
        expect(calculateTravelEmissions(100, 'electric')).toBe(5);
    });

    test('returns error message for negative mileage (Erroneous Data)', () => {
        // Proves robust error handling for invalid user input
        expect(calculateTravelEmissions(-10)).toBe("Invalid mileage input");
    });

    test('handles zero mileage correctly (Boundary/Extreme Data)', () => {
        // Testing the absolute lower limit of mileage
        expect(calculateTravelEmissions(0, 'standard')).toBe(0);
    });

    test('rejects non-numeric inputs (Erroneous Data)', () => {
        // Ensures system integrity when data types are incorrect
        expect(calculateTravelEmissions("100", 'standard')).toBe("Invalid mileage input");
    });
});
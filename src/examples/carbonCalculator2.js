export function calculateTravelEmissions(miles, vehicleType = 'standard') {
    // Presence and Type Check
    if (typeof miles !== 'number' || miles < 0) {
        return "Invalid mileage input";
    }

    // Emission factors (kg of CO2 per mile)
    const factors = {
        'electric': 0.05,
        'standard': 0.27,
        'suv': 0.35
    };

    const factor = factors[vehicleType.toLowerCase()] || factors.standard;
    const result = miles * factor;

    // Return formatted to 2 decimal places
    return parseFloat(result.toFixed(2));
}
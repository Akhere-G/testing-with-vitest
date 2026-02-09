export function calculateSolarSavings(energyUsed) {
    if (typeof energyUsed !== 'number' || energyUsed < 0) {
        return 0;
    }
    return energyUsed * 0.25; // Standard 25% savings
}
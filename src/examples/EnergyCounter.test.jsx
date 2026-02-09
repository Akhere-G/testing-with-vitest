import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import EnergyCounter from './EnergyCounter';

describe('UI Component: Energy Counter Interaction (FR-02)', () => {

    test('should increment usage when plus button is clicked (Normal Interaction)', () => {
        render(<EnergyCounter />);
        
        const incrementBtn = screen.getByLabelText(/Increase usage/i);
        const usageDisplay = screen.getByTestId('usage-value');

        // Simulate user clicking the button
        fireEvent.click(incrementBtn);
        
        // Assert that the UI updated correctly
        expect(usageDisplay.textContent).toBe('1');
    });

    test('should not allow usage to go below zero (Boundary/Extreme Data)', () => {
        render(<EnergyCounter />);
        
        const decrementBtn = screen.getByLabelText(/Decrease usage/i);
        const usageDisplay = screen.getByTestId('usage-value');

        // Usage starts at 0, clicking decrement should stay at 0
        fireEvent.click(decrementBtn);
        
        // Proves the boundary logic prevents erroneous negative values
        expect(usageDisplay.textContent).toBe('0');
    });

    test('should display high usage alert at 20 kWh (Logic Trigger)', () => {
        render(<EnergyCounter />);
        
        const incrementBtn = screen.getByLabelText(/Increase usage/i);

        // Rapidly simulate 20 clicks to reach the threshold
        for (let i = 0; i < 20; i++) {
            fireEvent.click(incrementBtn);
        }

        // Check that the conditional feedback message appears for the user
        const alert = screen.getByRole('alert');
        expect(alert.innerHTML).toMatch(/High usage detected/i);
        
        // Distinction Check: Verifies accessibility by using role="alert"
        expect(alert).toBeDefined();
    });
});
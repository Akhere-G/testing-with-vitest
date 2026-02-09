import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import BookingSummary from './BookingSummary';

describe('UI Component: Booking Summary (FR-03)', () => {

    test('renders booking details correctly (Normal Journey)', () => {
        render(<BookingSummary service="Solar Panel Survey" date="2026-05-12" />);
        
        // Check for presence of key text elements
        expect(screen.getByText(/Solar Panel Survey/i)).toBeDefined();
        expect(screen.getByText(/2026-05-12/i)).toBeDefined();
    });

    test('shows alert message if data is missing (Presence Check)', () => {
        // Testing how the UI handles absent data
        render(<BookingSummary service="" date="" />);
        
        const alert = screen.getByRole('alert');
        expect(alert.innerHTML).toBe("Missing booking details");
    });

    test('applies Rolsa Green to Confirmed status (Visual Design)', () => {
        render(<BookingSummary service="EV Charger" date="2026-06-01" status="Confirmed" />);
        
        const statusElement = screen.getByText(/Confirmed/i);
        
        // Verifies the UI applies the correct brand styles defined in Task 1
        expect(statusElement.style.color).toBe('rgb(46, 204, 113)'); // #2ecc71
    });
});
import { render, screen, fireEvent } from '@testing-library/react';
import RegistrationForm from './RegistrationForm';
import { describe, test } from 'vitest';

describe('UI Component: Registration Form', () => {

    test('should render both input fields and the sign up button (Presence)', () => {
        // TODO: Implement test
    });

    test('should show correct error when username is left blank (UI Feedback)', () => {
        // TODO: Use fireEvent.click() and expect()
    });

    test('should show success message for valid data (Normal Journey)', () => {
        // TODO: Implement test
    });

});
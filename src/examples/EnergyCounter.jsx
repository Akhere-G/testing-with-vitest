import React, { useState } from 'react';

export default function EnergyCounter() {
    const [usage, setUsage] = useState(0);

    const handleIncrement = () => setUsage(prev => prev + 1);
    
    const handleDecrement = () => {
        // Boundary Logic: Energy usage cannot be negative
        if (usage > 0) {
            setUsage(prev => prev - 1);
        }
    };

    return (
        <div className="energy-tracker" style={{ padding: '20px', textAlign: 'center' }}>
            <h2>Daily Energy Monitor</h2>
            <p>Current Usage: <span data-testid="usage-value">{usage}</span> kWh</p>
            
            <button 
                onClick={handleDecrement} 
                aria-label="Decrease usage"
                style={{ marginRight: '10px' }}
            >
                -
            </button>
            
            <button 
                onClick={handleIncrement} 
                aria-label="Increase usage"
                style={{ backgroundColor: '#2ecc71', color: 'white' }}
            >
                +
            </button>

            {usage >= 20 && (
                <p role="alert" style={{ color: '#e74c3c', marginTop: '10px' }}>
                    High usage detected! Consider solar panels.
                </p>
            )}
        </div>
    );
}
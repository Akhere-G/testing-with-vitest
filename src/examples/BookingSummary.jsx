import React from 'react';

export default function BookingSummary({ service, date, status = 'Pending' }) {
    if (!service || !date) {
        return <p role="alert">Missing booking details</p>;
    }

    const statusStyle = {
        color: status === 'Confirmed' ? '#2ecc71' : '#f39c12',
        fontWeight: 'bold'
    };

    return (
        <div className="summary-card" style={{ border: '1px solid #ccc', padding: '15px' }}>
            <h3>Consultation Summary</h3>
            <p><strong>Service:</strong> {service}</p>
            <p><strong>Date:</strong> {date}</p>
            <p><strong>Status:</strong> <span style={statusStyle}>{status}</span></p>
        </div>
    );
}
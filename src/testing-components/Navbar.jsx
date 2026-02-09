import React from 'react';

export default function Navbar() {
    return (
        <nav className="rolsa-navbar bg-dark" style={{ padding: '10px' }}>
            <h1 style={{ color: '#2ecc71' }}>Rolsa Tech</h1>
            <button>Logout</button>
        </nav>
    );
}
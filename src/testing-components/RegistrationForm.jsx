import React, { useState } from 'react';
import { validateUser } from '../testing-functions/validation';

export default function RegistrationForm() {
    const [msg, setMsg] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const error = validateUser(e.target.username.value, e.target.password.value);
        setMsg(error || "Account Created Successfully");
    };

    return (
        <form onSubmit={handleSubmit} style={{ backgroundColor: '#2c3e50', color: 'white', padding: '20px' }}>
            <h2>Rolsa Registration</h2>
            <label htmlFor="username">Username</label>
            <input id="username" name="username" type="text" />
            
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" />
            
            <button type="submit">Sign Up</button>
            {msg && <p role="alert">{msg}</p>}
        </form>
    );
}
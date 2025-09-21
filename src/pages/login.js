import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8000/api/auth/login', { email, password });
      setMessage(res.data.message);
      if (res.data.message === 'Login successful') {
        window.location.href = 'http://localhost:8501';
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ backgroundColor: '#f4f6f8', minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif', padding: '0 2rem', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'row', gap: '2rem', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: '1400px' }}>
        {/* Left Section */}
        <div style={{ flex: 1, textAlign: 'center', minWidth: '320px', maxHeight: '85vh', overflowY: 'auto', paddingRight: '1rem' }}>
          <img src="/logo.png" alt="Numeraxial Logo" style={{ width: '200px', marginBottom: '1rem' }} />
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>Smart Investment & Reinforcement Learning Platform (SIRLP)</h2>
          <p style={{ fontSize: '1.15rem', marginTop: '1rem', lineHeight: 1.85 }}>
            SIRLP is a unified, AI-powered financial analytics and portfolio management platform...
          </p>
          <h3 style={{ marginTop: '2rem', fontWeight: 'bold', fontSize: '1.25rem' }}>Key Features:</h3>
          <ul style={{ textAlign: 'left', fontSize: '1.1rem', lineHeight: 1.8, listStyleType: 'disc', margin: '1rem auto', maxWidth: '500px' }}>
            <li><strong>REINFORCEMENT LEARNING</strong> (Self Trading)</li>
            <li><strong>SCREENING & RESEARCH</strong></li>
            <li><strong>PORTFOLIO ANALYTICS & AI SUITES</strong></li>
            <li><strong>CHARTS & REPORTING</strong></li>
            <li><strong>API & INTEGRATION</strong></li>
          </ul>
        </div>

        {/* Right Section */}
        <form onSubmit={handleSubmit} style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', width: '360px', display: 'flex', flexDirection: 'column', fontSize: '1.1rem' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', fontWeight: 'bold', fontSize: '1.5rem' }}>Login</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ marginBottom: '1rem', padding: '0.85rem', borderRadius: '6px', border: '1px solid #ccc' }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ marginBottom: '1rem', padding: '0.85rem', borderRadius: '6px', border: '1px solid #ccc' }}
          />
          <button type="submit" style={{ padding: '0.85rem', backgroundColor: '#007BFF', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem' }}>
            Login
          </button>
          {message && <p style={{ marginTop: '1rem', textAlign: 'center', color: '#ff0000' }}>{message}</p>}
          <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '1rem' }}>
            Don't have an account? <Link to="/register">Register</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;

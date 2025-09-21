import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8000/api/auth/request-verification', {
        email,
        password,
        first_name: "User",     // You can replace these with form fields later
        last_name: "Signup",
        company: "",
        job_title: ""
      });
      setMessage(res.data.message || "Verification email sent. Please check your inbox.");
    } catch (err) {
      setMessage(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f4f6f8',
      fontFamily: 'Segoe UI, sans-serif',
      padding: '0 2rem',
      overflow: 'hidden'
    }}>
      <form onSubmit={handleRegister} style={{
        backgroundColor: '#fff',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
        width: '360px',
        display: 'flex',
        flexDirection: 'column',
        fontSize: '1.1rem'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', fontWeight: 'bold', fontSize: '1.5rem' }}>Register</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{ marginBottom: '1rem', padding: '0.85rem', borderRadius: '6px', border: '1px solid #ccc' }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{ marginBottom: '1rem', padding: '0.85rem', borderRadius: '6px', border: '1px solid #ccc' }}
        />
        <button
          type="submit"
          style={{
            padding: '0.85rem',
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}
        >
          Register
        </button>
        {message && <p style={{ marginTop: '1rem', textAlign: 'center', color: '#ff0000' }}>{message}</p>}
        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '1rem' }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;

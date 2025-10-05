import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/login', form);
      localStorage.setItem('token', res.data.token);
      navigate(`/${res.data.role}`);
    } catch (err) {
      setMessage('Login failed: ' + (err.response?.data?.message || err.message));
    }
  };

  const goBack = () => {
    navigate('/welcome');
  };

  return (
    <div style={{ backgroundColor: '#ffefd5', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ backgroundColor: '#b0c4de', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
        <div style={{ marginBottom: '20px' }}>
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="6" r="4" fill="#000080"/>
            <path d="M12 14C8.13 14 5 17.13 5 21H19C19 17.13 15.87 14 12 14Z" fill="#000080"/>
          </svg>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              style={{ padding: '10px', border: '2px solid #000080', borderRadius: '5px', width: '200px', background: 'none', color: '#000080', outline: 'none' }}
              onChange={handleChange}
            />
          </div>
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              style={{ padding: '10px', border: '2px solid #000080', borderRadius: '5px', width: '200px', background: 'none', color: '#000080', outline: 'none' }}
              onChange={handleChange}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
            <label style={{ color: '#000080' }}>
              <input type="checkbox" style={{ marginRight: '5px' }} /> Remember me
            </label>
            <a href="#" style={{ color: '#000080', textDecoration: 'none' }}>Forgot password?</a>
          </div>
          <button
            type="submit"
            style={{ backgroundColor: '#000080', color: '#fff', padding: '10px', border: 'none', borderRadius: '5px', cursor: 'pointer', width: '200px' }}
          >
            LOGIN
          </button>
          <a href="/register" style={{ color: '#000080', marginTop: '10px', display: 'block', textDecoration: 'none' }}>Register</a>
          {message && <p style={{ color: 'red', marginTop: '10px' }}>{message}</p>}
          <button
            onClick={goBack}
            style={{ backgroundColor: '#000080', color: '#fff', padding: '10px', border: 'none', borderRadius: '5px', cursor: 'pointer', width: '200px', marginTop: '10px' }}
          >
            Back to Welcome
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
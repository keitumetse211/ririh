import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'student',
    department: 'Faculty of Information Communication Technology'
  });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Submitting form data:', form); // For debugging
    try {
      await axios.post('/api/register', form);
      alert('Registration successful!');
      navigate('/login');
    } catch (err) {
      alert('Registration failed');
      console.error('Registration error:', err);
    }
  };

  return (
    <div style={{
      backgroundColor: '#ffefd5', height: '100vh',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        backgroundColor: '#b0c4de', padding: '20px', borderRadius: '10px',
        textAlign: 'center'
      }}>
        {/* SVG Logo */}
        <div style={{ marginBottom: '20px' }}>
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="6" r="4" fill="#000080" />
            <path d="M12 14C8.13 14 5 17.13 5 21H19C19 17.13 15.87 14 12 14Z" fill="#000080" />
          </svg>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {/* Full Name */}
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            style={{ padding: '10px', border: '2px solid #000080', borderRadius: '5px', width: '200px', background: 'none', color: '#000080', outline: 'none' }}
            onChange={handleChange}
            required
          />
          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            style={{ padding: '10px', border: '2px solid #000080', borderRadius: '5px', width: '200px', background: 'none', color: '#000080', outline: 'none' }}
            onChange={handleChange}
            required
          />
          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            style={{ padding: '10px', border: '2px solid #000080', borderRadius: '5px', width: '200px', background: 'none', color: '#000080', outline: 'none' }}
            onChange={handleChange}
            required
          />
          {/* Role */}
          <select
            name="role"
            style={{ padding: '10px', border: '2px solid #000080', borderRadius: '5px', width: '200px', background: 'none', color: '#000080', outline: 'none' }}
            onChange={handleChange}
            required
          >
            <option value="student">Student</option>
            <option value="lecturer">Lecturer</option>
            <option value="prl">Principal Lecturer</option>
            <option value="pl">Program Leader</option>
          </select>
          {/* Department */}
          <input
            type="text"
            name="department"
            placeholder="Department"
            style={{ padding: '10px', border: '2px solid #000080', borderRadius: '5px', width: '200px', background: 'none', color: '#000080', outline: 'none' }}
            onChange={handleChange}
            required
          />
          {/* Submit Button */}
          <button
            type="submit"
            style={{ backgroundColor: '#000080', color: '#fff', padding: '10px', border: 'none', borderRadius: '5px', cursor: 'pointer', width: '200px' }}
          >
            Register
          </button>
          {/* Login Link */}
          <a href="/login" style={{ color: '#000080', marginTop: '10px', display: 'block', textDecoration: 'none' }}>Login</a>
        </form>
      </div>
    </div>
  );
};

export default Register;
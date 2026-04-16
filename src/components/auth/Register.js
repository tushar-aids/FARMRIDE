import React, { useState } from 'react';
import { registerUser } from '../../services/authService';

function Register({ role, onSwitch, onOTPSent }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [cpass, setCpass] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    setError('');
    if (!name || !phone || !email || !password || !cpass) {
      setError('Please fill all fields');
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      setError('Enter valid 10-digit phone number');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter valid email address');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== cpass) {
      setError('Passwords do not match');
      return;
    }
    try {
      setLoading(true);
      await registerUser(name, phone, password, role, email);
      onOTPSent({ name, phone, email, password, role });
    } catch (err) {
      console.error(err);
      if (err.code === 'auth/email-already-in-use') {
        setError('Email already registered. Please login.');
      } else {
        setError('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {error && <div className="msg-err">{error}</div>}

      <div className="form-group">
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Phone Number</label>
        <input
          type="text"
          placeholder="10-digit mobile number"
          maxLength="10"
          value={phone}
          onChange={e => setPhone(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          placeholder="Create a password (min 6 chars)"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm your password"
          value={cpass}
          onChange={e => setCpass(e.target.value)}
        />
      </div>

      <button
        className="auth-btn"
        onClick={handleRegister}
        disabled={loading}
      >
        {loading ? 'Registering...' : 'Register & Send OTP →'}
      </button>

      <div className="switch-link">
        Already registered?{' '}
        <span onClick={onSwitch}>Login here</span>
      </div>
    </div>
  );
}

export default Register;
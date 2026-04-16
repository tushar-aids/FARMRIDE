import React, { useState } from 'react';
import { loginUser } from '../../services/authService';

function Login({ role, onSwitch }) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setError('');
    if (!phone || !password) {
      setError('Please enter phone and password');
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      setError('Enter valid 10-digit phone number');
      return;
    }
    try {
      setLoading(true);
      await loginUser(phone, password, role);
    } catch (err) {
      console.error(err);
      if (err.code === 'auth/user-not-found') {
        setError('Phone number not registered');
      } else if (err.code === 'auth/wrong-password') {
        setError('Wrong password');
      } else if (err.code === 'auth/invalid-credential') {
        setError('Invalid phone or password');
      } else {
        setError('Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {error && <div className="msg-err">{error}</div>}

      <div className="form-group">
        <label>Phone Number</label>
        <input
          type="text"
          placeholder="Enter 10-digit phone number"
          maxLength="10"
          value={phone}
          onChange={e => setPhone(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
        />
      </div>

      <button
        className="auth-btn"
        onClick={handleLogin}
        disabled={loading}
      >
        {loading ? 'Logging in...' : 'Login →'}
      </button>

      <div className="switch-link">
        New user?{' '}
        <span onClick={onSwitch}>Register here</span>
      </div>

      <div className="demo-hint">
        Register karke apne phone aur password se login karo
      </div>
    </div>
  );
}

export default Login;
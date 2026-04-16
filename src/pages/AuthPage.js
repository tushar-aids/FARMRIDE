import React, { useState } from 'react';
import Login from '../components/auth/Login';
import Register from '../components/auth/Register';
import OtpVerify from '../components/auth/OtpVerify';

function AuthPage() {
  const [mode, setMode] = useState('login'); // login | register | otp
  const [selectedRole, setSelectedRole] = useState('farmer');
  const [pendingData, setPendingData] = useState(null);
  const [verificationId, setVerificationId] = useState(null);

  return (
    <div className="auth-wrap">
      <div className="auth-box">
        <div className="auth-logo">
          <div style={{ fontSize: '44px' }}>🚜</div>
          <h1>FarmRide</h1>
          <p>गाडी बुकिंग सिस्टम | Vehicle Booking</p>
        </div>

        <div className="auth-title">
          {mode === 'login' && 'Login'}
          {mode === 'register' && 'Register'}
          {mode === 'otp' && 'Verify Phone'}
        </div>

        <div className="role-tabs">
          <button
            className={`role-tab ${selectedRole === 'farmer' ? 'active' : ''}`}
            onClick={() => setSelectedRole('farmer')}
          >
            👨‍🌾 Farmer
          </button>
          <button
            className={`role-tab ${selectedRole === 'driver' ? 'active' : ''}`}
            onClick={() => setSelectedRole('driver')}
          >
            🚛 Driver
          </button>
        </div>

        {mode === 'login' && (
          <Login
            role={selectedRole}
            onSwitch={() => setMode('register')}
          />
        )}

        {mode === 'register' && (
          <Register
            role={selectedRole}
            onSwitch={() => setMode('login')}
            onOTPSent={(data, vid) => {
              setPendingData(data);
              setVerificationId(vid);
              setMode('otp');
            }}
          />
        )}

        {mode === 'otp' && (
          <OtpVerify
            pendingData={pendingData}
            verificationId={verificationId}
            onBack={() => setMode('register')}
          />
        )}
      </div>
    </div>
  );
}

export default AuthPage;
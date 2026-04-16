import React, { useState } from 'react';
import { auth } from '../../firebase';
import { reload } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase';

function OtpVerify({ pendingData, onBack }) {
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleVerifyCheck() {
    setError('');
    setChecking(true);
    try {
      await reload(auth.currentUser);
      if (auth.currentUser.emailVerified) {
        await updateDoc(doc(db, 'users', auth.currentUser.uid), {
          verified: true
        });
        setSuccess('✅ Email verified! Logging you in...');
      } else {
        setError('Email not verified yet. Please check your inbox and click the link.');
      }
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setChecking(false);
    }
  }

  async function handleResend() {
    try {
      const { sendEmailVerification } = await import('firebase/auth');
      await sendEmailVerification(auth.currentUser);
      setSuccess('✅ Verification email sent again!');
      setError('');
    } catch (err) {
      setError('Failed to resend email. Try again.');
    }
  }

  return (
    <div style={{ textAlign: 'center' }}>
      {error && <div className="msg-err">{error}</div>}
      {success && <div className="msg-ok">{success}</div>}

      <div style={{
        fontSize: '48px',
        marginBottom: '12px'
      }}>
        📧
      </div>

      <div style={{
        background: '#f0ede0',
        borderRadius: '10px',
        padding: '14px',
        fontSize: '14px',
        fontWeight: '600',
        color: '#2d2d1a',
        marginBottom: '16px'
      }}>
        Verification email sent to:<br />
        <span style={{ color: '#4a7c3f' }}>
          {pendingData?.email}
        </span>
      </div>

      <p style={{
        fontSize: '13px',
        color: '#777',
        marginBottom: '20px',
        lineHeight: '1.6'
      }}>
        Apni email kholo aur verification link pe click karo.
        Phir neeche "I have verified" button click karo.
      </p>

      <button
        className="auth-btn"
        onClick={handleVerifyCheck}
        disabled={checking}
        style={{ marginBottom: '10px' }}
      >
        {checking ? 'Checking...' : '✅ I have verified my email'}
      </button>

      <button
        onClick={handleResend}
        style={{
          width: '100%',
          background: 'transparent',
          border: '1.5px solid #4a7c3f',
          color: '#4a7c3f',
          padding: '10px',
          borderRadius: '10px',
          fontSize: '13px',
          fontWeight: '600',
          cursor: 'pointer',
          marginBottom: '12px'
        }}
      >
        📨 Resend Verification Email
      </button>

      <div className="switch-link">
        <span onClick={onBack}>← Change details</span>
      </div>
    </div>
  );
}

export default OtpVerify;
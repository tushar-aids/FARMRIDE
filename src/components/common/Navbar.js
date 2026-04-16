import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { logoutUser } from '../../services/authService';

function Navbar() {
  const { currentUser, userRole } = useAuth();

  async function handleLogout() {
    try {
      await logoutUser();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '24px' }}>🚜</span>
        <div>
          <div className="brand-name">FarmRide</div>
          <div className="brand-sub">गाडी बुकिंग सिस्टम | Vehicle Booking</div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div className="user-chip">
          {userRole === 'farmer' ? '👨‍🌾 ' : '🚛 '}
          {currentUser?.name}
        </div>
        <div className={`role-chip ${userRole === 'farmer' ? 'role-farmer' : 'role-driver'}`}>
          {userRole === 'farmer' ? 'Farmer' : 'Driver'}
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
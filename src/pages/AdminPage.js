import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import {
  getAllUsers,
  getAllRidesAdmin,
  deleteUser,
  verifyDriver,
  calcCommission,
  calcStats
} from '../services/adminService';
import Loader from '../components/common/Loader';
import Toast from '../components/common/Toast';

function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ show: false, message: '' });

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [u, r] = await Promise.all([getAllUsers(), getAllRidesAdmin()]);
      setUsers(u);
      setRides(r);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteUser(uid) {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await deleteUser(uid);
      showToast('✅ User deleted!');
      fetchData();
    } catch (err) {
      showToast('❌ Failed to delete user');
    }
  }

  async function handleVerifyDriver(uid) {
    try {
      await verifyDriver(uid);
      showToast('✅ Driver verified!');
      fetchData();
    } catch (err) {
      showToast('❌ Failed to verify driver');
    }
  }

  function showToast(message) {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  }

  function fmtDate(d) {
    if (!d) return '';
    return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
  }

  if (loading) return <Loader />;

  const stats = calcStats(rides, users);

  return (
    <div>
      <Navbar />
      <div className="main">

        {/* TABS */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`tab ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            👥 Users
          </button>
          <button
            className={`tab ${activeTab === 'rides' ? 'active' : ''}`}
            onClick={() => setActiveTab('rides')}
          >
            🚛 Rides
          </button>
          <button
            className={`tab ${activeTab === 'commission' ? 'active' : ''}`}
            onClick={() => setActiveTab('commission')}
          >
            💰 Commission
          </button>
        </div>

        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div>
            <div className="section-title">📊 Admin Dashboard</div>
            <div className="stats-row">
              <div className="stat-card">
                <div className="stat-num">{stats.totalFarmers}</div>
                <div className="stat-label">Total Farmers</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">{stats.totalDrivers}</div>
                <div className="stat-label">Total Drivers</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">{stats.totalRides}</div>
                <div className="stat-label">Total Rides</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">{stats.bookedRides}</div>
                <div className="stat-label">Booked Rides</div>
              </div>
            </div>

            <div className="stats-row" style={{ marginTop: '12px' }}>
              <div className="stat-card">
                <div className="stat-num">
                  ₹{stats.totalFare.toLocaleString('en-IN')}
                </div>
                <div className="stat-label">Total Fare</div>
              </div>
              <div className="stat-card" style={{ border: '2px solid #4a7c3f' }}>
                <div className="stat-num" style={{ color: '#4a7c3f' }}>
                  ₹{stats.totalCommission.toLocaleString('en-IN')}
                </div>
                <div className="stat-label">Your Commission (5%)</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">
                  ₹{stats.totalDriverEarnings.toLocaleString('en-IN')}
                </div>
                <div className="stat-label">Driver Earnings (95%)</div>
              </div>
            </div>
          </div>
        )}

        {/* USERS TAB */}
        {activeTab === 'users' && (
          <div>
            <div className="section-title">👥 All Users</div>
            {users.filter(u => !u.isAdmin).map(user => (
              <div className="my-ride-card" key={user.id}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '6px'
                }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: '#2d2d1a' }}>
                      {user.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#777' }}>
                      📞 {user.phone} | ✉️ {user.email}
                    </div>
                  </div>
                  <span className={`status-pill ${user.role === 'farmer' ? 'sp-active' : 'sp-booked'}`}>
                    {user.role === 'farmer' ? '👨‍🌾 Farmer' : '🚛 Driver'}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                  {user.role === 'driver' && !user.verified && (
                    <button
                      className="btn-primary"
                      style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '6px' }}
                      onClick={() => handleVerifyDriver(user.id)}
                    >
                      ✅ Verify Driver
                    </button>
                  )}
                  {user.role === 'driver' && user.verified && (
                    <span style={{
                      background: '#e8f5e3',
                      color: '#2a6a1a',
                      padding: '4px 10px',
                      borderRadius: '20px',
                      fontSize: '11px',
                      fontWeight: '600'
                    }}>
                      ✅ Verified
                    </span>
                  )}
                  <button
                    className="cancel-btn"
                    style={{ width: 'auto', padding: '6px 12px', fontSize: '12px' }}
                    onClick={() => handleDeleteUser(user.id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* RIDES TAB */}
        {activeTab === 'rides' && (
          <div>
            <div className="section-title">🚛 All Rides</div>
            {rides.length === 0 ? (
              <div className="empty">No rides yet</div>
            ) : (
              rides.map(ride => (
                <div className="my-ride-card" key={ride.id}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '6px'
                  }}>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: '#2d2d1a' }}>
                      {ride.from} → {ride.to}
                    </div>
                    <span className={`status-pill ${ride.status === 'available' ? 'sp-active' : 'sp-booked'}`}>
                      {ride.status === 'available' ? 'Available' : 'Booked'}
                    </span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#777', marginBottom: '4px' }}>
                    👨‍🌾 Driver: {ride.driver} | 📅 {fmtDate(ride.date)}
                  </div>
                  {ride.bookedByName && (
                    <div style={{ fontSize: '12px', color: '#777', marginBottom: '4px' }}>
                      🧑 Booked by: {ride.bookedByName}
                    </div>
                  )}
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#4a7c3f' }}>
                    ₹{ride.fare}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* COMMISSION TAB */}
        {activeTab === 'commission' && (
          <div>
            <div className="section-title">💰 Commission Details (5%)</div>
            {rides.filter(r => r.status === 'booked').length === 0 ? (
              <div className="empty">No booked rides yet</div>
            ) : (
              rides.filter(r => r.status === 'booked').map(ride => {
                const { commission, driverEarning } = calcCommission(ride.fare);
                return (
                  <div className="my-ride-card" key={ride.id}>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: '#2d2d1a', marginBottom: '8px' }}>
                      {ride.from} → {ride.to}
                    </div>
                    <div style={{ fontSize: '12px', color: '#777', marginBottom: '8px' }}>
                      🚛 {ride.driver} | 👨‍🌾 {ride.bookedByName}
                    </div>
                    <div style={{
                      background: '#f8f5ec',
                      borderRadius: '8px',
                      padding: '10px',
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 1fr',
                      gap: '8px',
                      textAlign: 'center'
                    }}>
                      <div>
                        <div style={{ fontSize: '11px', color: '#777' }}>Total Fare</div>
                        <div style={{ fontSize: '15px', fontWeight: '700', color: '#2d2d1a' }}>
                          ₹{ride.fare}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: '11px', color: '#777' }}>Your Commission</div>
                        <div style={{ fontSize: '15px', fontWeight: '700', color: '#4a7c3f' }}>
                          ₹{commission}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: '11px', color: '#777' }}>Driver Gets</div>
                        <div style={{ fontSize: '15px', fontWeight: '700', color: '#e8a020' }}>
                          ₹{driverEarning}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}

            {/* Total Commission */}
            <div style={{
              background: '#e8f5e3',
              borderRadius: '12px',
              padding: '16px',
              marginTop: '16px',
              textAlign: 'center',
              border: '2px solid #4a7c3f'
            }}>
              <div style={{ fontSize: '13px', color: '#777' }}>
                Total Commission Earned
              </div>
              <div style={{ fontSize: '28px', fontWeight: '800', color: '#4a7c3f' }}>
                ₹{stats.totalCommission.toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        )}

      </div>
      <Toast message={toast.message} show={toast.show} />
    </div>
  );
}

export default AdminPage;
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getDriverRides, addRide } from '../../services/ridesService';
import AddRideModal from './AddRideModal';
import Loader from '../common/Loader';
import Toast from '../common/Toast';

function MyRides() {
  const { currentUser } = useAuth();
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '' });

  useEffect(() => {
    fetchRides();
  }, []);

  async function fetchRides() {
    try {
      const data = await getDriverRides(currentUser.phone);
      setRides(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddRide(rideData) {
    try {
      await addRide({
        ...rideData,
        driverPhone: currentUser.phone,
        driver: currentUser.name,
        type: currentUser.vehicle?.type,
        emoji: currentUser.vehicle?.emoji,
      });
      showToast('✅ Ride added successfully!');
      setShowModal(false);
      fetchRides();
    } catch (err) {
      console.error(err);
      showToast('❌ Failed to add ride');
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

  function fmtTime(t) {
    if (!t) return '';
    const [h, m] = t.split(':');
    const hh = +h;
    return (hh % 12 || 12) + ':' + (m || '00') + ' ' + (hh < 12 ? 'AM' : 'PM');
  }

  if (loading) return <Loader />;

  return (
    <div>
      <div className="section-title">🚛 My Posted Rides</div>

      {currentUser?.vehicle ? (
        <button
          className="add-ride-btn"
          onClick={() => setShowModal(true)}
        >
          + Add New Ride
        </button>
      ) : (
        <div className="msg-err" style={{ display: 'block', marginBottom: '16px' }}>
          ⚠️ Please add your vehicle first from Dashboard tab!
        </div>
      )}

      {rides.length === 0 ? (
        <div className="empty">No rides posted yet. Add your first ride!</div>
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
                {ride.status === 'available' ? 'Active' : 'Booked'}
              </span>
            </div>
            <div style={{ fontSize: '12px', color: '#777' }}>
              {fmtDate(ride.date)} | {fmtTime(ride.time)} | {ride.cargo}
            </div>
            <div style={{ fontSize: '15px', fontWeight: '700', color: '#4a7c3f', marginTop: '5px' }}>
              ₹{ride.fare}
            </div>
          </div>
        ))
      )}

      {showModal && (
        <AddRideModal
          onAdd={handleAddRide}
          onClose={() => setShowModal(false)}
        />
      )}

      <Toast message={toast.message} show={toast.show} />
    </div>
  );
}

export default MyRides;
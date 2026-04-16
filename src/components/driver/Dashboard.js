import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getDriverRides } from '../../services/ridesService';
import { saveVehicle } from '../../services/userService';
import AddVehicleModal from './AddVehicleModal';
import Loader from '../common/Loader';
import Toast from '../common/Toast';

function Dashboard() {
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

  async function handleSaveVehicle(vehicleData) {
    try {
      await saveVehicle(currentUser.uid, vehicleData);
      showToast('✅ Vehicle saved successfully!');
      setShowModal(false);
    } catch (err) {
      console.error(err);
      showToast('❌ Failed to save vehicle');
    }
  }

  function showToast(message) {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  }

  const totalRides = rides.length;
  const bookedRides = rides.filter(r => r.status === 'booked').length;
  const totalFare = rides.reduce((a, r) => a + (r.fare || 0), 0);
  const rating = currentUser?.rating || 4.0;

  if (loading) return <Loader />;

  return (
    <div>
      <div className="section-title">📊 Driver Dashboard</div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-num">{totalRides}</div>
          <div className="stat-label">Total Rides</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{bookedRides}</div>
          <div className="stat-label">Booked</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">₹{totalFare.toLocaleString('en-IN')}</div>
          <div className="stat-label">Total Fare</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{rating.toFixed(1)}</div>
          <div className="stat-label">Rating ⭐</div>
        </div>
      </div>

      <div className="info-card">
        <div style={{ fontSize: '13px', color: '#777', marginBottom: '8px' }}>
          Vehicle Info
        </div>
        {currentUser?.vehicle ? (
          <div>
            <div style={{ fontSize: '15px', fontWeight: '700', color: '#2d2d1a' }}>
              🚗 {currentUser.vehicle.name}
            </div>
            <div style={{ fontSize: '12px', color: '#777', marginTop: '3px' }}>
              ID: {currentUser.vehicle.vid} | {currentUser.vehicle.type}
            </div>
            <div className="stars" style={{ marginTop: '6px' }}>
              {'★'.repeat(Math.floor(rating))}
              {'☆'.repeat(5 - Math.floor(rating))}
              {' '}{rating.toFixed(1)}
            </div>
            <button
              className="add-ride-btn"
              style={{ marginTop: '12px' }}
              onClick={() => setShowModal(true)}
            >
              ✏️ Update Vehicle
            </button>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: '13px', color: '#777', marginBottom: '10px' }}>
              No vehicle added yet
            </div>
            <button
              className="add-ride-btn"
              style={{ margin: '0' }}
              onClick={() => setShowModal(true)}
            >
              + Add Your Vehicle
            </button>
          </div>
        )}
      </div>

      {showModal && (
        <AddVehicleModal
          onSave={handleSaveVehicle}
          onClose={() => setShowModal(false)}
          existing={currentUser?.vehicle}
        />
      )}

      <Toast message={toast.message} show={toast.show} />
    </div>
  );
}

export default Dashboard;
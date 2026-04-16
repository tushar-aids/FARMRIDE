import React, { useState, useEffect } from 'react';
import { getAllRides, bookRide } from '../../services/ridesService';
import { useAuth } from '../../context/AuthContext';
import RideCard from './RideCard';
import Loader from '../common/Loader';
import Toast from '../common/Toast';

function AvailableRides() {
  const { currentUser } = useAuth();
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [toast, setToast] = useState({ show: false, message: '' });

  useEffect(() => {
    fetchRides();
  }, []);

  async function fetchRides() {
    try {
      const data = await getAllRides();
      setRides(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleBook(rideId) {
    try {
      await bookRide(rideId, {
        uid: currentUser.uid,
        name: currentUser.name,
        phone: currentUser.phone
      });
      showToast('✅ Ride booked successfully!');
      fetchRides();
    } catch (err) {
      console.error(err);
      showToast('❌ Booking failed. Try again.');
    }
  }

  function showToast(message) {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  }

  const filtered = rides.filter(r =>
    r.status === 'available' &&
    (!search ||
      r.driver.toLowerCase().includes(search.toLowerCase()) ||
      r.from.toLowerCase().includes(search.toLowerCase()) ||
      r.to.toLowerCase().includes(search.toLowerCase())
    ) &&
    (filter === 'all' || r.type === filter)
  );

  if (loading) return <Loader />;

  return (
    <div>
      <div className="section-title">📦 Available Rides</div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search location or driver..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-row">
        {['all', 'Tractor', 'Mini Truck', 'Tempo', 'Pickup'].map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'All' : f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty">No rides available</div>
      ) : (
        <div className="cards-grid">
          {filtered.map(ride => (
            <RideCard
              key={ride.id}
              ride={ride}
              onBook={handleBook}
            />
          ))}
        </div>
      )}

      <Toast message={toast.message} show={toast.show} />
    </div>
  );
}

export default AvailableRides;
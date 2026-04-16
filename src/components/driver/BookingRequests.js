import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getDriverRides } from '../../services/ridesService';
import Loader from '../common/Loader';

function BookingRequests() {
  const { currentUser } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  async function fetchBookings() {
    try {
      const data = await getDriverRides(currentUser.phone);
      setBookings(data.filter(r => r.status === 'booked'));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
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
      <div className="section-title">📋 Booking Requests</div>

      {bookings.length === 0 ? (
        <div className="empty">No booking requests yet</div>
      ) : (
        bookings.map(ride => (
          <div className="my-ride-card" key={ride.id}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '8px'
            }}>
              <div style={{ fontSize: '14px', fontWeight: '700', color: '#2d2d1a' }}>
                {ride.from} → {ride.to}
              </div>
              <span className="status-pill sp-active">Confirmed</span>
            </div>

            <div style={{ fontSize: '12px', color: '#777', marginBottom: '6px' }}>
              📅 {fmtDate(ride.date)} | 🕐 {fmtTime(ride.time)}
            </div>

            <div style={{ fontSize: '12px', color: '#777', marginBottom: '6px' }}>
              📦 Cargo: {ride.cargo}
            </div>

            <div style={{
              background: '#f8f5ec',
              borderRadius: '8px',
              padding: '8px 12px',
              marginBottom: '8px'
            }}>
              <div style={{ fontSize: '11px', color: '#777' }}>Booked By</div>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#2d2d1a' }}>
                👨‍🌾 {ride.bookedByName}
              </div>
              <div style={{ fontSize: '12px', color: '#777' }}>
                📞 {ride.bookedByPhone}
              </div>
            </div>

            <div style={{ fontSize: '15px', fontWeight: '700', color: '#4a7c3f' }}>
              ₹{ride.fare}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default BookingRequests;
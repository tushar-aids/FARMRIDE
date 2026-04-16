import React from 'react';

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

function RideCard({ ride, onBook, showCancel, onCancel }) {
  return (
    <div className="ride-card">
      <div style={{ fontSize: '14px', fontWeight: '700', color: '#2d2d1a', marginBottom: '5px' }}>
        {ride.driver}
      </div>

      <div className="type-badge">
        {ride.type}
      </div>

      <div className="date-pill">
        <div style={{ fontSize: '12px', fontWeight: '700' }}>
          📅 {fmtDate(ride.date)}
        </div>
        <div style={{ fontSize: '11px', marginTop: '1px' }}>
          🕐 {fmtTime(ride.time)}
        </div>
      </div>

      <div className="route-box">
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '10px', color: '#777', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            FROM
          </div>
          <div style={{ fontSize: '13px', fontWeight: '700', color: '#2d2d1a' }}>
            {ride.from}
          </div>
        </div>
        <div style={{
          background: '#2a6abf',
          color: '#fff',
          width: '24px',
          height: '24px',
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '12px',
          flexShrink: 0
        }}>
          →
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '10px', color: '#777', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            TO
          </div>
          <div style={{ fontSize: '13px', fontWeight: '700', color: '#2d2d1a' }}>
            {ride.to}
          </div>
        </div>
      </div>

      <div className="fare-box">
        <div style={{ fontSize: '11px', color: '#777' }}>
          {showCancel ? 'Fare Paid' : 'Estimated Fare'}
        </div>
        <div className="fare-amount">₹{ride.fare}</div>
      </div>

      {ride.cargo && (
        <div style={{ fontSize: '12px', color: '#777', marginTop: '8px' }}>
          📦 Cargo: {ride.cargo}
        </div>
      )}

      {showCancel ? (
        <>
          <div className="booked-badge">📌 Booked</div>
          <button
            className="cancel-btn"
            onClick={() => onCancel(ride.id)}
          >
            ✕ Cancel Booking
          </button>
        </>
      ) : (
        <button
          className="book-btn"
          onClick={() => onBook(ride.id)}
        >
          📋 Book This Ride
        </button>
      )}
    </div>
  );
}

export default RideCard;
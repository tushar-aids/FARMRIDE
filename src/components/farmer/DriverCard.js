import React from 'react';

const COLORS = ['#e74c3c','#3498db','#9b59b6','#e67e22','#1abc9c','#e91e63','#00bcd4','#ff5722'];

function avatarColor(name) {
  return COLORS[name.charCodeAt(0) % COLORS.length];
}

function initials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function stars(r) {
  return '★'.repeat(Math.floor(r)) + '☆'.repeat(5 - Math.floor(r)) + ' ' + r.toFixed(1);
}

const emojiMap = {
  Tractor: '🌾',
  'Mini Truck': '🚛',
  Tempo: '🚐',
  Pickup: '🛻'
};

function DriverCard({ driver }) {
  return (
    <div className="driver-card">
      <div style={{ padding: '13px 15px', display: 'flex', alignItems: 'center', gap: '11px' }}>
        <div style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          background: avatarColor(driver.name),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '16px',
          fontWeight: '700',
          color: '#fff'
        }}>
          {initials(driver.name)}
        </div>
        <div>
          <div style={{ fontSize: '14px', fontWeight: '700', color: '#2d2d1a' }}>
            {driver.name}
          </div>
          <div style={{ fontSize: '11px', color: '#777', marginTop: '2px' }}>
            📞 {driver.phone}
          </div>
          <div className="avail-badge">✅ Available</div>
        </div>
      </div>

      <div style={{
        width: '100%',
        height: '120px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '54px',
        background: 'linear-gradient(135deg, #d4e8a0, #8bc34a)'
      }}>
        {emojiMap[driver.vehicle?.type] || '🚗'}
      </div>

      <div style={{ padding: '11px 14px' }}>
        <div style={{ fontSize: '13px', fontWeight: '700', color: '#2d2d1a', marginBottom: '2px' }}>
          🚗 {driver.vehicle?.name}
        </div>
        <div style={{ fontSize: '11px', color: '#777', marginBottom: '7px' }}>
          ID: {driver.vehicle?.vid}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="type-badge">
            {driver.vehicle?.type}
          </div>
          <div className="stars">
            {stars(driver.rating || 4.0)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DriverCard;
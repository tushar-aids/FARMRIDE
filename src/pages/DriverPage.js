import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Dashboard from '../components/driver/Dashboard';
import MyRides from '../components/driver/MyRides';
import BookingRequests from '../components/driver/BookingRequests';

function DriverPage() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div>
      <Navbar />
      <div className="main">
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`tab ${activeTab === 'myrides' ? 'active' : ''}`}
            onClick={() => setActiveTab('myrides')}
          >
            🚛 My Rides
          </button>
          <button
            className={`tab ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            📋 Bookings
          </button>
        </div>

        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'myrides' && <MyRides />}
        {activeTab === 'bookings' && <BookingRequests />}
      </div>
    </div>
  );
}

export default DriverPage;
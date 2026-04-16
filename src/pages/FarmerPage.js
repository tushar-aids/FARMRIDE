import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import DriversList from '../components/farmer/DriversList';
import AvailableRides from '../components/farmer/AvailableRides';
import MyBookings from '../components/farmer/MyBookings';

function FarmerPage() {
  const [activeTab, setActiveTab] = useState('drivers');

  return (
    <div>
      <Navbar />
      <div className="main">
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'drivers' ? 'active' : ''}`}
            onClick={() => setActiveTab('drivers')}
          >
            👨‍🌾 Drivers
          </button>
          <button
            className={`tab ${activeTab === 'rides' ? 'active' : ''}`}
            onClick={() => setActiveTab('rides')}
          >
            📦 Available Rides
          </button>
          <button
            className={`tab ${activeTab === 'mybookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('mybookings')}
          >
            📋 My Bookings
          </button>
        </div>

        {activeTab === 'drivers' && <DriversList />}
        {activeTab === 'rides' && <AvailableRides />}
        {activeTab === 'mybookings' && <MyBookings />}
      </div>
    </div>
  );
}

export default FarmerPage;
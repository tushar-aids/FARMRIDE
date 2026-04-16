import React, { useState, useEffect } from 'react';
import { getFarmerBookings, cancelRide } from '../../services/ridesService';
import { checkAlreadyRated } from '../../services/ratingService';
import { useAuth } from '../../context/AuthContext';
import RideCard from './RideCard';
import RatingModal from './RatingModal';
import Loader from '../common/Loader';
import Toast from '../common/Toast';

function MyBookings() {
  const { currentUser } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ show: false, message: '' });
  const [selectedRide, setSelectedRide] = useState(null);
  const [ratedRides, setRatedRides] = useState({});

  useEffect(() => {
    fetchBookings();
  }, []);

  async function fetchBookings() {
    try {
      const data = await getFarmerBookings(currentUser.uid);
      setBookings(data);

      // Check karo kaunsi rides already rated hain
      const ratedMap = {};
      for (const booking of data) {
        const alreadyRated = await checkAlreadyRated(booking.id);
        ratedMap[booking.id] = alreadyRated;
      }
      setRatedRides(ratedMap);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleCancel(rideId) {
    try {
      await cancelRide(rideId);
      showToast('❌ Booking cancelled');
      fetchBookings();
    } catch (err) {
      console.error(err);
      showToast('❌ Cancel failed. Try again.');
    }
  }

  function showToast(message) {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  }

  if (loading) return <Loader />;

  return (
    <div>
      <div className="section-title">📋 My Bookings / माझ्या बुकिंग</div>

      {bookings.length === 0 ? (
        <div className="empty">
          No bookings yet. Browse rides to book!
        </div>
      ) : (
        <div className="cards-grid">
          {bookings.map(booking => (
            <div key={booking.id}>
              <RideCard
                ride={booking}
                showCancel={true}
                onCancel={handleCancel}
              />

              {/* Rating Button */}
              {ratedRides[booking.id] ? (
                <div style={{
                  textAlign: 'center',
                  padding: '8px',
                  background: '#e8f5e3',
                  borderRadius: '8px',
                  marginTop: '8px',
                  fontSize: '13px',
                  fontWeight: '600',
                  color: '#2a6a1a'
                }}>
                  ⭐ Already Rated
                </div>
              ) : (
                <button
                  style={{
                    width: '100%',
                    background: '#fff8e1',
                    border: '1.5px solid #f0a030',
                    color: '#7a4a00',
                    borderRadius: '8px',
                    padding: '10px',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    marginTop: '8px'
                  }}
                  onClick={() => setSelectedRide(booking)}
                >
                  ⭐ Rate This Driver
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {selectedRide && (
        <RatingModal
          ride={selectedRide}
          onClose={() => setSelectedRide(null)}
          onRated={() => {
            showToast('⭐ Rating submitted! Thank you!');
            fetchBookings();
          }}
        />
      )}

      <Toast message={toast.message} show={toast.show} />
    </div>
  );
}

export default MyBookings;
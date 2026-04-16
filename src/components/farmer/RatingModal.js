import React, { useState } from 'react';
import { submitRating } from '../../services/ratingService';

function RatingModal({ ride, onClose, onRated }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [review, setReview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit() {
    if (rating === 0) {
      setError('Please select a rating');
      return;
    }
    try {
      setLoading(true);
      await submitRating(
        ride.id,
        ride.driverId,
        ride.driverPhone,
        ride.bookedByName,
        rating,
        review
      );
      onRated();
      onClose();
    } catch (err) {
      console.error(err);
      setError('Failed to submit rating. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-bg">
      <div className="modal">
        <h3>⭐ Rate Your Driver</h3>

        {error && <div className="msg-err">{error}</div>}

        <div style={{
          background: '#f8f5ec',
          borderRadius: '10px',
          padding: '12px',
          marginBottom: '16px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '14px', fontWeight: '700', color: '#2d2d1a' }}>
            {ride.driver}
          </div>
          <div style={{ fontSize: '12px', color: '#777', marginTop: '4px' }}>
            {ride.from} → {ride.to}
          </div>
        </div>

        {/* Stars */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '16px'
        }}>
          {[1, 2, 3, 4, 5].map(star => (
            <span
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              style={{
                fontSize: '36px',
                cursor: 'pointer',
                color: star <= (hover || rating) ? '#f0a030' : '#ddd',
                transition: 'color 0.15s'
              }}
            >
              ★
            </span>
          ))}
        </div>

        <div style={{
          textAlign: 'center',
          fontSize: '14px',
          fontWeight: '600',
          color: '#2d2d1a',
          marginBottom: '16px'
        }}>
          {rating === 1 && '😞 Poor'}
          {rating === 2 && '😐 Fair'}
          {rating === 3 && '🙂 Good'}
          {rating === 4 && '😊 Very Good'}
          {rating === 5 && '🤩 Excellent!'}
        </div>

        <div className="form-group">
          <label>Review (Optional)</label>
          <input
            type="text"
            placeholder="Write your experience..."
            value={review}
            onChange={e => setReview(e.target.value)}
          />
        </div>

        <div className="modal-btns">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn-primary"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Submitting...' : '⭐ Submit Rating'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RatingModal;
import React, { useState } from 'react';

function AddRideModal({ onAdd, onClose }) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [fare, setFare] = useState('');
  const [cargo, setCargo] = useState('Crops');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleAdd() {
    setError('');
    if (!from || !to || !date || !time || !fare) {
      setError('Please fill all fields');
      return;
    }
    if (isNaN(fare) || +fare <= 0) {
      setError('Please enter valid fare amount');
      return;
    }
    try {
      setLoading(true);
      await onAdd({ from, to, date, time, fare: +fare, cargo });
    } catch (err) {
      setError('Failed to add ride. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-bg">
      <div className="modal">
        <h3>➕ Add New Ride</h3>

        {error && <div className="msg-err">{error}</div>}

        <div className="form-group">
          <label>From</label>
          <input
            type="text"
            placeholder="Pickup location"
            value={from}
            onChange={e => setFrom(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>To</label>
          <input
            type="text"
            placeholder="Drop location"
            value={to}
            onChange={e => setTo(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Time</label>
          <input
            type="time"
            value={time}
            onChange={e => setTime(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Fare (₹)</label>
          <input
            type="number"
            placeholder="e.g. 1500"
            value={fare}
            onChange={e => setFare(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Cargo Type</label>
          <select
            value={cargo}
            onChange={e => setCargo(e.target.value)}
          >
            <option>Crops</option>
            <option>Vegetables</option>
            <option>Manure</option>
            <option>Produce</option>
            <option>Other</option>
          </select>
        </div>

        <div className="modal-btns">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn-primary"
            onClick={handleAdd}
            disabled={loading}
          >
            {loading ? 'Adding...' : 'Add Ride'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddRideModal;
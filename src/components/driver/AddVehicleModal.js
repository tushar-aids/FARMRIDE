import React, { useState } from 'react';

const emojiMap = {
  Tractor: '🚜',
  'Mini Truck': '🚛',
  Tempo: '🚐',
  Pickup: '🛻'
};

const imgMap = {
  Tractor: '🌾',
  'Mini Truck': '🚛',
  Tempo: '🚐',
  Pickup: '🛻'
};

function AddVehicleModal({ onSave, onClose, existing }) {
  const [name, setName] = useState(existing?.name || '');
  const [vid, setVid] = useState(existing?.vid || '');
  const [type, setType] = useState(existing?.type || 'Tractor');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    setError('');
    if (!name || !vid) {
      setError('Please fill vehicle name and number plate');
      return;
    }
    if (!/^[A-Z]{2}\d{2}-[A-Z]{2}-\d{4}$/.test(vid) &&
        !/^[A-Z]{2}\d{2}[A-Z]{2}\d{4}$/.test(vid)) {
      setError('Enter valid number plate e.g. MH15-TR-1234');
      return;
    }
    try {
      setLoading(true);
      await onSave({
        name,
        vid,
        type,
        emoji: emojiMap[type],
        img: imgMap[type]
      });
    } catch (err) {
      setError('Failed to save vehicle. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-bg">
      <div className="modal">
        <h3>🚗 {existing ? 'Update Vehicle' : 'Add Your Vehicle'}</h3>

        {error && <div className="msg-err">{error}</div>}

        <div className="form-group">
          <label>Vehicle Name</label>
          <input
            type="text"
            placeholder="e.g. Tata 407"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Number Plate</label>
          <input
            type="text"
            placeholder="e.g. MH15-TR-1234"
            value={vid}
            onChange={e => setVid(e.target.value.toUpperCase())}
          />
        </div>

        <div className="form-group">
          <label>Vehicle Type</label>
          <select
            value={type}
            onChange={e => setType(e.target.value)}
          >
            <option value="Tractor">🚜 Tractor</option>
            <option value="Mini Truck">🚛 Mini Truck</option>
            <option value="Tempo">🚐 Tempo</option>
            <option value="Pickup">🛻 Pickup Truck</option>
          </select>
        </div>

        <div style={{
          background: '#f8f5ec',
          borderRadius: '8px',
          padding: '10px',
          marginBottom: '14px',
          textAlign: 'center',
          fontSize: '32px'
        }}>
          {emojiMap[type]}
        </div>

        <div className="modal-btns">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn-primary"
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save Vehicle'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddVehicleModal;
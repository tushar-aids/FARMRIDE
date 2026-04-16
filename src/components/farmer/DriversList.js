import React, { useState, useEffect } from 'react';
import { getAllDrivers } from '../../services/userService';
import DriverCard from './DriverCard';
import Loader from '../common/Loader';

function DriversList() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');

  useEffect(() => {
    async function fetchDrivers() {
      try {
        const data = await getAllDrivers();
        setDrivers(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchDrivers();
  }, []);

  const filtered = drivers.filter(d =>
    d.vehicle &&
    (!search ||
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.vehicle.name.toLowerCase().includes(search.toLowerCase())
    ) &&
    (!filter || d.vehicle.type === filter)
  );

  if (loading) return <Loader />;

  return (
    <div>
      <div className="section-title">👨‍🌾 Available Drivers</div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search driver or vehicle..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="Tractor">Tractor</option>
          <option value="Mini Truck">Mini Truck</option>
          <option value="Tempo">Tempo</option>
          <option value="Pickup">Pickup</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">No drivers found</div>
      ) : (
        <div className="cards-grid">
          {filtered.map(driver => (
            <DriverCard key={driver.id} driver={driver} />
          ))}
        </div>
      )}
    </div>
  );
}

export default DriversList;
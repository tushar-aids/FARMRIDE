import React, { createContext, useContext, useState, useEffect } from 'react';
import { getAllRides } from '../services/ridesService';

const RidesContext = createContext();

export function useRides() {
  return useContext(RidesContext);
}

export function RidesProvider({ children }) {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRides();
  }, []);

  async function fetchRides() {
    try {
      const data = await getAllRides();
      setRides(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function refreshRides() {
    fetchRides();
  }

  const value = { rides, loading, refreshRides };

  return (
    <RidesContext.Provider value={value}>
      {children}
    </RidesContext.Provider>
  );
}
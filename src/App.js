import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthPage from './pages/AuthPage';
import FarmerPage from './pages/FarmerPage';
import DriverPage from './pages/DriverPage';
import AdminPage from './pages/AdminPage';
import './App.css';

function AppRoutes() {
  const { currentUser, userRole } = useAuth();

  if (!currentUser) {
    return (
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    );
  }

  if (currentUser.isAdmin) {
    return (
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/admin" />} />
      </Routes>
    );
  }

  if (userRole === 'farmer') {
    return (
      <Routes>
        <Route path="/farmer" element={<FarmerPage />} />
        <Route path="*" element={<Navigate to="/farmer" />} />
      </Routes>
    );
  }

  if (userRole === 'driver') {
    return (
      <Routes>
        <Route path="/driver" element={<DriverPage />} />
        <Route path="*" element={<Navigate to="/driver" />} />
      </Routes>
    );
  }
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
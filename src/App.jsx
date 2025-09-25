import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import MapPage from './pages/MapPage';
import useAuth from './hooks/useAuth';

function App() {
  const { user, login, logout, completeProfile } = useAuth();

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!user ? <LoginPage onLogin={login} /> : <Navigate to="/" />} />
        <Route path="/profile" element={user && !user.profileCompleted ? <ProfilePage onComplete={completeProfile} /> : <Navigate to="/" />} />
        <Route path="/" element={user ? (user.profileCompleted ? <MapPage user={user} onLogout={logout} /> : <Navigate to="/profile" />) : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
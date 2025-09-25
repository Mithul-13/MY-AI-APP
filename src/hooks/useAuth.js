import { useState, useEffect } from 'react';

const useAuth = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check for user data in localStorage on initial load
    const storedUser = localStorage.getItem('femshield_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (mobile) => {
    const newUser = { mobile, profileCompleted: false };
    localStorage.setItem('femshield_user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const completeProfile = async (profile) => {
    const updatedUser = { ...user, profile, profileCompleted: true };

    try {
      // Also save to the mock backend
      await fetch('http://localhost:3001/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedUser)
      });
    } catch (error) {
      console.error("Failed to save profile to backend:", error);
      // We can proceed without the backend for this demo
    }

    localStorage.setItem('femshield_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const logout = () => {
    localStorage.removeItem('femshield_user');
    setUser(null);
  };

  return { user, login, logout, completeProfile };
};

export default useAuth;
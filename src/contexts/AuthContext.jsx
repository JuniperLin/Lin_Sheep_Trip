import React, { createContext, useContext, useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from 'firebase/auth';

const AuthContext = createContext();

// Mock User for development
const MOCK_USER = {
  uid: 'mock-user-123',
  displayName: 'Traveler Sheep',
  email: 'sheep@example.com',
  photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sheep'
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMockMode, setIsMockMode] = useState(true); // Default to mock for now

  useEffect(() => {
    // In a real app, we would initialize Firebase here if keys are present
    // For now, we simulate a check
    const checkAuth = async () => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(500));

      if (isMockMode) {
        // Auto-login as mock user if in mock mode
        setCurrentUser(MOCK_USER);
      }
      setLoading(false);
    };

    checkAuth();
  }, [isMockMode]);

  const login = async () => {
    if (isMockMode) {
      setCurrentUser(MOCK_USER);
      return;
    }
    // Implement real Firebase login here
  };

  const logout = async () => {
    if (isMockMode) {
      setCurrentUser(null);
      return;
    }
    // Implement real Firebase logout here
  };

  const value = {
    currentUser,
    login,
    logout,
    isMockMode
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

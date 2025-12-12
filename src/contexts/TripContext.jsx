import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const TripContext = createContext();

const MOCK_TRIPS = [
  {
    id: 'trip-1',
    title: 'Tokyo Adventure 🌸',
    startDate: '2025-04-01',
    days: [
      {
        id: 'day-1',
        date: '2025-04-01',
        activities: [
          { id: 'act-1', time: '10:00', title: 'Arrive at Narita', type: 'transport', location: { lat: 35.7719, lng: 140.3929 } },
          { id: 'act-2', time: '13:00', title: 'Check-in Hotel', type: 'hotel', location: { lat: 35.6895, lng: 139.6917 } },
          { id: 'act-3', time: '15:00', title: 'Senso-ji Temple', type: 'sightseeing', location: { lat: 35.7148, lng: 139.7967 } },
        ]
      },
      {
        id: 'day-2',
        date: '2025-04-02',
        activities: [
          { id: 'act-4', time: '09:00', title: 'Shibuya Crossing', type: 'sightseeing', location: { lat: 35.6595, lng: 139.7004 } },
        ]
      }
    ]
  }
];

export function TripProvider({ children }) {
  const { currentUser } = useAuth();
  const [trips, setTrips] = useState([]);
  const [currentTripId, setCurrentTripId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      // Load trips for user
      // For now, load mock data
      setTrips(MOCK_TRIPS);
      setCurrentTripId(MOCK_TRIPS[0].id);
    } else {
      setTrips([]);
      setCurrentTripId(null);
    }
    setLoading(false);
  }, [currentUser]);

  const currentTrip = trips.find(t => t.id === currentTripId);

  const updateTrip = (updatedTrip) => {
    setTrips(prev => prev.map(t => t.id === updatedTrip.id ? updatedTrip : t));
  };

  const addTrip = (newTrip) => {
    setTrips(prev => [...prev, newTrip]);
  };

  const deleteTrip = (tripId) => {
    setTrips(prev => prev.filter(t => t.id !== tripId));
    if (currentTripId === tripId) {
      setCurrentTripId(null);
    }
  };

  const value = {
    trips,
    currentTrip,
    currentTripId,
    setCurrentTripId,
    updateTrip,
    addTrip,
    deleteTrip,
    loading
  };

  return (
    <TripContext.Provider value={value}>
      {children}
    </TripContext.Provider>
  );
}

export function useTrip() {
  return useContext(TripContext);
}

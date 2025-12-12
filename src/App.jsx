import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { TripProvider } from '@/contexts/TripContext';
import TripEditor from '@/pages/TripEditor';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <TripProvider>
          <Routes>
            <Route path="/" element={<TripEditor />} />
            {/* Add more routes like /login, /dashboard later */}
          </Routes>
        </TripProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

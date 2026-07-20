import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-ink">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-16 h-72 w-72 rounded-full bg-moss/15 blur-3xl" />
        <div className="absolute right-[-10%] bottom-20 h-96 w-96 rounded-full bg-clay/15 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-moss/10 blur-3xl" />
      </div>
      <div className="relative z-10">
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;

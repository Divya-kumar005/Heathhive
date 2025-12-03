// client/src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Component and Page Imports
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Prescriptions from './pages/Prescriptions';
import DiseaseInfo from './pages/DiseaseInfo';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main>
          <div className="main-content">
            <Routes>
              {/* Public Routes - These must come BEFORE the fallback route */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />

              {/* 
                Protected Routes Wrapper. 
                All routes inside here will require authentication.
              */}
              <Route path="/dashboard" element={<ProtectedRoute />}>
                <Route index element={<Navigate to="/prescriptions" replace />} />
                <Route path="prescriptions" element={<Prescriptions />} />
                <Route path="disease-info" element={<DiseaseInfo />} />
              </Route>
              
              {/* Fallback route for any other path, redirecting to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
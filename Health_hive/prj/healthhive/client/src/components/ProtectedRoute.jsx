// client/src/components/ProtectedRoute.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    const { userInfo } = useSelector((state) => state.auth);

    // If user is logged in, show the page. Otherwise, redirect to home.
    return userInfo ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { auth } = useContext(AuthContext);
  
  if (auth.loading) {
    // Loading state while checking authentication
    return <div className="d-flex justify-content-center mt-5"><div className="spinner-border" role="status"></div></div>;
  }
  
  // If not authenticated, redirect to login
  if (!auth.isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  // If role is required and user doesn't have it, redirect to appropriate dashboard
  if (requiredRole && auth.user.role !== requiredRole) {
    return <Navigate to={auth.user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'} />;
  }
  
  // If authenticated with correct role, render the component
  return children;
};

export default ProtectedRoute;

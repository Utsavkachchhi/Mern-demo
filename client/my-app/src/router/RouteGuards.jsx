import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthUtils } from '../utils/authUtils';

// Protected Route Component - Only authenticated users can access
const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const isAuthenticated = AuthUtils.isAuthenticated();

  if (!isAuthenticated) {
    // Redirect to login page with return url
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return children;
};

// Public Route Component - Only non-authenticated users can access (like login, signup)
const PublicRoute = ({ children }) => {
  const isAuthenticated = AuthUtils.isAuthenticated();
  console.log('PublicRoute - isAuthenticated:', isAuthenticated);
  console.log('User role:', AuthUtils.getUserRole());
  // if (isAuthenticated) {
  //   // Redirect to dashboard if user is already logged in
  //   return <Navigate to="/dashboard" replace />;
  // }

  return children;
};

// Semi-Protected Route - Can be accessed by both authenticated and non-authenticated users
const SemiProtectedRoute = ({ children }) => {
  return children;
};

// Role-Based Route Component - Only users with specific roles can access
export const RoleBasedRoute = ({ children, allowedRoles = [], redirectTo = '/unauthorized' }) => {
  const location = useLocation();
  const isAuthenticated = AuthUtils.isAuthenticated();
  
  // First check if user is authenticated
  if (!isAuthenticated) {
    return (
      <Navigate 
        to="/" 
        state={{ from: location }} 
        replace 
      />
    );
  }

  // Check if user has required role
  const hasRequiredRole = AuthUtils.hasAnyRole(allowedRoles);
  
  if (!hasRequiredRole) {
    // Redirect to unauthorized page if user doesn't have required role
    return <Navigate to={redirectTo} replace />;
  }

  return children;
};

// Admin Only Route Component - Only admin users can access
export const AdminRoute = ({ children, redirectTo = '/unauthorized' }) => {
  const location = useLocation();
  const isAuthenticated = AuthUtils.isAuthenticated();
  
  // First check if user is authenticated
  if (!isAuthenticated) {
    return (
      <Navigate 
        to="/" 
        state={{ from: location }} 
        replace 
      />
    );
  }

  // Check if user is admin
  const isAdmin = AuthUtils.isAdmin();

  if (!isAdmin) {
    // Redirect to unauthorized page if user is not admin
    return <Navigate to={redirectTo} replace />;
  }

  return children;
};

// User Route Component - Only regular users can access (not admin)
export const UserRoute = ({ children, redirectTo = '/unauthorized' }) => {
  const location = useLocation();
  const isAuthenticated = AuthUtils.isAuthenticated();
  
  // First check if user is authenticated
  if (!isAuthenticated) {
    return (
      <Navigate 
        to="/" 
        state={{ from: location }} 
        replace 
      />
    );
  }

  // Check if user has 'user' role
  const isUser = AuthUtils.isUser();
  
  if (!isUser) {
    // Redirect to unauthorized page if user doesn't have 'user' role
    return <Navigate to={redirectTo} replace />;
  }

  return children;
};

// Multi-Role Route Component - Users with any of the specified roles can access
export const MultiRoleRoute = ({ children, allowedRoles = [], redirectTo = '/unauthorized' }) => {
  return (
    <RoleBasedRoute allowedRoles={allowedRoles} redirectTo={redirectTo}>
      {children}
    </RoleBasedRoute>
  );
};

export { ProtectedRoute, PublicRoute, SemiProtectedRoute };

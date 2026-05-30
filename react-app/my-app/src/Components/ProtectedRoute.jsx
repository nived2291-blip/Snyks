import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext.jsx';

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();

  // 1. CRITICAL: Wait for AuthContext to finish reading from localStorage/Firebase
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-400 font-bold text-xs">
        Verifying Session Layer...
      </div>
    );
  }

  // 2. If no user session exists, push safely back to login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. If a specific role (like admin) is required but mismatching, redirect home
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  // 4. Everything is fine, render the wrapped layout page safely
  return children;
}

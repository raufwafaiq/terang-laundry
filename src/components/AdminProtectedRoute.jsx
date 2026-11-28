import React from 'react';
import { Navigate } from 'react-router-dom';
import { getAdminSession } from '../api/supabaseClient';

export default function AdminProtectedRoute({ children }) {
  const adminSession = getAdminSession();

  if (!adminSession || adminSession.role !== 'admin') {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
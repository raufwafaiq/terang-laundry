import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase, isAdminEmail } from '../api/supabaseClient';

export default function AdminProtectedRoute({ children }) {
  const [checking, setChecking] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    let active = true;

    const verifyAdmin = (session) => {
      if (!active) return;
      const valid = Boolean(session?.user && isAdminEmail(session.user.email));
      setIsAuthorized(valid);
      setChecking(false);
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      verifyAdmin(session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      verifyAdmin(session);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen bg-[#073452] flex items-center justify-center p-4">
        <div className="text-white text-xs font-semibold tracking-wide">
          Memverifikasi sesi admin...
        </div>
      </div>
    );
  }

  if (!isAuthorized) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
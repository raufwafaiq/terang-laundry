import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShirtIcon } from './Icons';
import { supabase, isAdminEmail, logoutClient } from '../api/supabaseClient';

export default function ClientNavbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [clientUser, setClientUser] = useState(null);

  useEffect(() => {
    const syncUser = (session) => {
      if (session?.user && !isAdminEmail(session.user.email)) {
        const displayName =
          session.user.user_metadata?.full_name ||
          session.user.user_metadata?.name ||
          session.user.email?.split('@')[0] ||
          'Pelanggan';
        setClientUser({ ...session.user, name: displayName });
      } else {
        setClientUser(null);
      }
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      syncUser(session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      syncUser(session);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await logoutClient();
    setClientUser(null);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#0B5D8F] flex items-center justify-center text-white shadow-sm">
            <ShirtIcon className="w-4 h-4" />
          </div>
          <span className="font-bold text-slate-900 text-sm sm:text-base tracking-tight">
            Terang Laundry
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-600">
          <a href="/#layanan" className="hover:text-[#0B5D8F]">Layanan</a>
          <a href="/#cara-kerja" className="hover:text-[#0B5D8F]">Cara Kerja</a>
          <a href="/#lacak-pesanan" className="hover:text-[#0B5D8F]">Lacak Pesanan</a>
          <Link
            to="/pesanan-saya"
            className={
              location.pathname === '/pesanan-saya'
                ? 'text-[#0B5D8F] font-bold'
                : 'hover:text-[#0B5D8F]'
            }
          >
            Pesanan Saya
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          {clientUser ? (
            <>
              <span className="text-xs text-slate-600 hidden sm:inline">
                Halo, <strong>{clientUser.name}</strong>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="text-xs font-medium text-slate-500 hover:text-rose-600 px-2.5 py-1.5 cursor-pointer"
              >
                Keluar
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="text-xs font-medium text-slate-600 hover:text-slate-900 px-2.5 py-1.5"
            >
              Masuk
            </Link>
          )}
          <Link
            to="/pesan"
            className="text-xs font-semibold bg-[#0B5D8F] hover:bg-[#094E78] text-white px-3.5 py-2 rounded-lg transition-colors shadow-sm"
          >
            Pesan Sekarang
          </Link>
        </div>
      </div>
    </header>
  );
}
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShirtIcon, ShieldIcon } from './Icons';
import { supabase, isAdminEmail, logoutAdmin } from '../api/supabaseClient';

export default function AdminNavbar({ adminName = 'Administrator' }) {
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState(adminName);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user && isAdminEmail(session.user.email)) {
        const name =
          session.user.user_metadata?.full_name ||
          session.user.user_metadata?.name ||
          session.user.email;
        setDisplayName(name);
      }
    });
  }, []);

  const handleLogout = async () => {
    await logoutAdmin();
    navigate('/admin/login', { replace: true });
  };

  return (
    <header className="bg-gradient-to-r from-[#07426A] via-[#0B5583] to-[#0D6296] text-white shadow-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-3.5">
        <div className="flex items-center justify-between pb-3">
          <Link to="/admin" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
              <ShirtIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-sm sm:text-base leading-tight">
                Terang Laundry
              </div>
              <div className="flex items-center gap-1 text-[10px] tracking-wider uppercase text-sky-200 font-semibold mt-0.5">
                <ShieldIcon className="w-3 h-3" />
                <span>PANEL ADMIN</span>
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-sky-100 hidden sm:inline">{displayName}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="text-sky-100 hover:text-white font-medium transition-colors cursor-pointer"
            >
              Keluar
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-t-lg bg-[#F4F8FA] text-[#0B5D8F]">
            ⊞ Kelola pesanan
          </span>
        </div>
      </div>
    </header>
  );
}
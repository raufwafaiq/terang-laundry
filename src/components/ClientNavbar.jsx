import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShirtIcon } from './Icons';
import { supabase, isAdminEmail, logoutClient } from '../api/supabaseClient';

export default function ClientNavbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        if (isAdminEmail(session.user.email)) {
          await logoutClient();
          setUser(null);
        } else {
          setUser(session.user);
        }
      }
    };

    loadUser();

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        if (isAdminEmail(session.user.email)) {
          await logoutClient();
          setUser(null);
        } else {
          setUser(session.user);
        }
      } else {
        setUser(null);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await logoutClient();
    setUser(null);
    navigate('/');
  };

  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split('@')[0];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#0B5D8F] text-white flex items-center justify-center shadow-sm">
            <ShirtIcon className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-lg tracking-tight text-slate-900">
            Terang<span className="text-[#0B5D8F]">Laundry</span>
          </span>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6 text-sm font-semibold">
          <Link
            to="/"
            className={location.pathname === '/' ? 'text-[#0B5D8F]' : 'text-slate-600 hover:text-slate-900'}
          >
            Layanan
          </Link>
          <Link
            to="/pesan"
            className={location.pathname === '/pesan' ? 'text-[#0B5D8F]' : 'text-slate-600 hover:text-slate-900'}
          >
            Pesan Sekarang
          </Link>

          {user ? (
            <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
              <span className="text-slate-700 hidden sm:inline">Halo, {displayName}</span>
              <button
                onClick={handleLogout}
                className="px-3.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition cursor-pointer"
              >
                Keluar
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 rounded-xl bg-[#0B5D8F] text-white hover:bg-[#094a73] transition shadow-sm"
            >
              Masuk
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
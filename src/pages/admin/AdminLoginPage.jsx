import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldIcon } from '../../components/Icons';
import { supabase, isAdminEmail, loginAdmin } from '../../api/supabaseClient';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user && isAdminEmail(session.user.email)) {
        navigate('/admin', { replace: true });
      }
    });
  }, [navigate]);

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    try {
      await loginAdmin(email, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'Gagal masuk ke Panel Admin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#073452] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 p-6 shadow-xl">
        <div className="text-center mb-6">
          <div className="w-11 h-11 rounded-2xl bg-[#0B5D8F] text-white flex items-center justify-center mx-auto mb-3 shadow-sm">
            <ShieldIcon className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#0B5D8F] bg-sky-50 px-2.5 py-1 rounded-full">
            INTERNAL PORTAL
          </span>
          <h1 className="text-xl font-extrabold text-slate-900 mt-2">
            Admin Terang Laundry
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Halaman ini khusus pengelola outlet. Pelanggan tidak memiliki akses.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleAdminSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Email Administrator
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@teranglaundry.com"
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0B5D8F]"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-slate-200 rounded-xl pl-3.5 pr-12 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0B5D8F]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-[11px] font-semibold text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0B5D8F] hover:bg-[#094E78] text-white font-bold py-2.5 rounded-xl transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loading ? 'Memverifikasi akses...' : 'Masuk Panel Admin'}
          </button>
        </form>
      </div>
    </div>
  );
}
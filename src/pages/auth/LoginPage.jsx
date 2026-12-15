import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShirtIcon } from '../../components/Icons';
import {
  supabase,
  isAdminEmail,
  loginClient,
  loginWithGoogle,
} from '../../api/supabaseClient';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleSessionCheck = async (session) => {
      if (!session?.user) return;

      const isOAuthAttempt = sessionStorage.getItem('client_oauth_pending') === '1';

      if (isAdminEmail(session.user.email)) {
        if (isOAuthAttempt) {
          sessionStorage.removeItem('client_oauth_pending');
          await supabase.auth.signOut();
          setErrorMsg('Akses ditolak: Akun admin tidak diizinkan masuk melalui halaman pelanggan.');
        }
        return;
      }

      sessionStorage.removeItem('client_oauth_pending');
      navigate('/pesanan-saya', { replace: true });
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      handleSessionCheck(session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN') {
        handleSessionCheck(session);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [navigate]);

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      sessionStorage.setItem('client_oauth_pending', '1');
      await loginWithGoogle();
    } catch (err) {
      sessionStorage.removeItem('client_oauth_pending');
      setErrorMsg(err.message || 'Gagal menghubungkan ke akun Google.');
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (isAdminEmail(email)) {
      setErrorMsg('Akses ditolak: Akun admin tidak diizinkan masuk melalui halaman pelanggan.');
      return;
    }

    setLoading(true);
    try {
      await loginClient(email, password);
      navigate('/pesanan-saya', { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'Email atau kata sandi salah. Silakan periksa kembali.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F8FA] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="text-center mb-5">
          <Link to="/" className="w-11 h-11 rounded-2xl bg-[#0B5D8F] text-white flex items-center justify-center mx-auto mb-3">
            <ShirtIcon className="w-5 h-5" />
          </Link>
          <h1 className="text-xl font-extrabold text-slate-900">Welcome back</h1>
          <p className="text-xs text-slate-500 mt-1">Log in to your account</p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        <button
          type="button"
          disabled={loading}
          onClick={handleGoogleLogin}
          className="w-full border border-slate-200 hover:bg-slate-50 rounded-xl py-2.5 text-xs font-semibold text-slate-700 flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
        >
          <span className="font-bold text-blue-600">G</span>
          <span>Continue with Google</span>
        </button>

        <div className="relative my-5 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <span className="relative bg-white px-3 text-[10px] font-semibold text-slate-400 uppercase">
            OR
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#0B5D8F]"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-semibold text-slate-700">Password</label>
              <Link to="/reset-password" className="text-[11px] text-[#0B5D8F] font-semibold">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-slate-200 rounded-xl pl-3.5 pr-12 py-2.5 focus:outline-none focus:border-[#0B5D8F]"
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
            className="w-full bg-[#0B5D8F] hover:bg-[#094E78] text-white font-bold py-2.5 rounded-xl disabled:opacity-60 cursor-pointer"
          >
            {loading ? 'Memverifikasi...' : 'Log in'}
          </button>
        </form>

        <div className="mt-5 text-center text-xs text-slate-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#0B5D8F] font-bold hover:underline">
            Create one
          </Link>
        </div>
      </div>
    </div>
  );
}
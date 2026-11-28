import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShirtIcon } from '../../components/Icons';
import { loginClient } from '../../api/supabaseClient';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await loginClient(email, password);
    navigate('/pesanan-saya');
  };

  return (
    <div className="min-h-screen bg-[#F4F8FA] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="text-center mb-5">
          <div className="w-11 h-11 rounded-2xl bg-[#0B5D8F] text-white flex items-center justify-center mx-auto mb-3">
            <ShirtIcon className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-extrabold text-slate-900">Welcome back</h1>
          <p className="text-xs text-slate-500 mt-1">Log in to your account</p>
        </div>

        <button
          type="button"
          onClick={async () => {
            await loginClient('pelanggan@gmail.com', 'google-oauth');
            navigate('/pesanan-saya');
          }}
          className="w-full border border-slate-200 hover:bg-slate-50 rounded-xl py-2.5 text-xs font-semibold text-slate-700 flex items-center justify-center gap-2 transition-colors"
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
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-semibold text-slate-700">Password</label>
              <Link to="/reset-password" className="text-[11px] text-[#0B5D8F] font-semibold">
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#0B5D8F] hover:bg-[#094E78] text-white font-bold py-2.5 rounded-xl"
          >
            Log in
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
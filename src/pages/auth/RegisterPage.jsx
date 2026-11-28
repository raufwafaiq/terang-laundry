import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShirtIcon } from '../../components/Icons';

export default function RegisterPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/pesanan-saya');
  };

  return (
    <div className="min-h-screen bg-[#F4F8FA] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="text-center mb-5">
          <div className="w-11 h-11 rounded-2xl bg-[#0B5D8F] text-white flex items-center justify-center mx-auto mb-3">
            <ShirtIcon className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-extrabold text-slate-900">Create your account</h1>
          <p className="text-xs text-slate-500 mt-1">Sign up to get started</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Email</label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Confirm password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#0B5D8F] hover:bg-[#094E78] text-white font-bold py-2.5 rounded-xl"
          >
            Create account
          </button>
        </form>

        <div className="mt-5 text-center text-xs text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="text-[#0B5D8F] font-bold hover:underline">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}

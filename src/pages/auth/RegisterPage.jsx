import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShirtIcon } from '../../components/Icons';
import { registerClient, isAdminEmail } from '../../api/supabaseClient';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (isAdminEmail(email)) {
      setErrorMsg('Email ini terdaftar sebagai admin dan tidak dapat digunakan untuk akun pelanggan.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Kata sandi minimal harus terdiri dari 6 karakter.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Konfirmasi kata sandi tidak cocok.');
      return;
    }

    setLoading(true);
    try {
      const result = await registerClient(fullName, email, password);
      if (result?.session) {
        navigate('/pesanan-saya', { replace: true });
      } else {
        setSuccessMsg('Akun berhasil dibuat! Silakan cek email Anda untuk konfirmasi atau langsung masuk.');
        setFullName('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Gagal membuat akun. Silakan coba lagi.');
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
          <h1 className="text-xl font-extrabold text-slate-900">Create your account</h1>
          <p className="text-xs text-slate-500 mt-1">Sign up to get started</p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Nama lengkap Anda"
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#0B5D8F]"
            />
          </div>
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
            <label className="block font-semibold text-slate-700 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#0B5D8F]"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Confirm password</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#0B5D8F]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0B5D8F] hover:bg-[#094E78] text-white font-bold py-2.5 rounded-xl disabled:opacity-60 cursor-pointer"
          >
            {loading ? 'Mendaftarkan...' : 'Create account'}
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
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginClient } from '../../api/supabaseClient';

export default function ClientLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    await loginClient(email, password);
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-sm">
        <h1 className="text-xl font-extrabold text-slate-900">Masuk Pelanggan</h1>
        <p className="text-xs text-slate-500 mt-1 mb-6">
          Masuk untuk menyimpan riwayat pemesanan laundry Anda.
        </p>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Kata Sandi</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#0B5D8F] text-white font-bold text-sm hover:bg-[#094a73] transition"
          >
            Masuk
          </button>
        </form>
      </div>
    </div>
  );
}
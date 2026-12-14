import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  supabase,
  isAdminEmail,
  loginWithGoogle,
  loginWithEmail,
  registerWithEmail,
} from '../../api/supabaseClient';
import { ShirtIcon } from '../../components/Icons';

export default function LoginPage() {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Cek sesi setelah redirect dari Google Login atau saat membuka halaman
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        if (isAdminEmail(session.user.email)) {
          await supabase.auth.signOut();
          setErrorMsg('Akses ditolak: Akun admin tidak diizinkan masuk melalui halaman pelanggan.');
        } else {
          navigate('/');
        }
      }
    };

    checkSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        if (isAdminEmail(session.user.email)) {
          await supabase.auth.signOut();
          setErrorMsg('Akses ditolak: Akun admin tidak diizinkan masuk melalui halaman pelanggan.');
        } else {
          navigate('/');
        }
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [navigate]);

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setErrorMsg(err.message || 'Gagal menghubungkan ke Google. Coba lagi.');
      setLoading(false);
    }
  };

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    // Validasi awal sebelum mengirim ke server
    if (!email.trim() || !password) {
      setErrorMsg('Email dan kata sandi wajib diisi.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Kata sandi minimal harus terdiri dari 6 karakter.');
      return;
    }

    if (isAdminEmail(email)) {
      setErrorMsg('Akses ditolak: Akun admin tidak diizinkan masuk melalui halaman pelanggan.');
      return;
    }

    setLoading(true);
    try {
      if (isRegister) {
        if (!fullName.trim()) {
          throw new Error('Nama lengkap wajib diisi.');
        }
        if (password !== confirmPassword) {
          throw new Error('Konfirmasi kata sandi tidak cocok.');
        }

        const result = await registerWithEmail(fullName, email, password);
        if (result?.session) {
          navigate('/');
        } else {
          setSuccessMsg('Pendaftaran berhasil! Silakan masuk menggunakan email dan sandi Anda.');
          setIsRegister(false);
          setPassword('');
          setConfirmPassword('');
        }
      } else {
        await loginWithEmail(email, password);
        navigate('/');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Terjadi kesalahan saat memverifikasi akun.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-slate-50">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-9 shadow-sm">
        {/* Header Logo */}
        <div className="text-center mb-7">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#0B5D8F] text-white flex items-center justify-center shadow-sm">
              <ShirtIcon className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-slate-900">
              Terang<span className="text-[#0B5D8F]">Laundry</span>
            </span>
          </Link>
          <h1 className="text-xl font-extrabold text-slate-900">
            {isRegister ? 'Buat Akun Pelanggan' : 'Masuk ke Akun Anda'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {isRegister
              ? 'Daftar untuk memesan penjemputan dan memantau riwayat cucian.'
              : 'Masuk dengan Google atau email untuk melihat pesanan Anda.'}
          </p>
        </div>

        {/* Pesan Error / Verifikasi */}
        {errorMsg && (
          <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2.5">
            <span className="text-base leading-none">⚠️</span>
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Pesan Sukses */}
        {successMsg && (
          <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-start gap-2.5">
            <span className="text-base leading-none">✅</span>
            <span>{successMsg}</span>
          </div>
        )}

        {/* Tombol Login Google */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full py-3 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm flex items-center justify-center gap-3 transition shadow-xs disabled:opacity-60 cursor-pointer"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
            />
          </svg>
          <span>Lanjutkan dengan Google</span>
        </button>

        {/* Pembatas */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="px-3 bg-white text-slate-400 font-medium">atau ketik email manual</span>
          </div>
        </div>

        {/* Form Login / Register Manual */}
        <form onSubmit={handleManualSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Nama Lengkap</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Contoh: Budi Santoso"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0B5D8F]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Alamat Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@gmail.com"
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0B5D8F]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Kata Sandi</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                required
                className="w-full pl-3.5 pr-11 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0B5D8F]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-xs font-bold text-slate-400 hover:text-slate-700"
              >
                {showPassword ? 'Sembunyi' : 'Lihat'}
              </button>
            </div>
          </div>

          {isRegister && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Ulangi Kata Sandi</label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ketik ulang kata sandi"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0B5D8F]"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#0B5D8F] text-white font-bold text-sm hover:bg-[#094a73] transition shadow-sm disabled:opacity-60 cursor-pointer"
          >
            {loading
              ? 'Memverifikasi...'
              : isRegister
              ? 'Daftar Sekarang'
              : 'Masuk'}
          </button>
        </form>

        {/* Pindah mode Masuk / Daftar */}
        <p className="text-center text-xs text-slate-500 mt-6">
          {isRegister ? 'Sudah punya akun?' : 'Belum punya akun?'}{' '}
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className="font-bold text-[#0B5D8F] hover:underline"
          >
            {isRegister ? 'Masuk di sini' : 'Daftar sekarang'}
          </button>
        </p>
      </div>
    </div>
  );
}
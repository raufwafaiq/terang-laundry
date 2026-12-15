import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ClientNavbar from '../../components/ClientNavbar';
import Footer from '../../components/Footer';
import { SearchIcon } from '../../components/Icons';
import { formatRupiah, getStatusBadgeStyle } from '../../constants/laundryData';
import { supabase, isAdminEmail } from '../../api/supabaseClient';

export default function PesananSayaPage({ orders, onInspectOrder }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [clientUser, setClientUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const location = useLocation();
  const newlyCreatedCode = location.state?.newOrderCode;

  useEffect(() => {
    const syncSession = (session) => {
      if (session?.user && !isAdminEmail(session.user.email)) {
        setClientUser(session.user);
      } else {
        setClientUser(null);
      }
      setCheckingAuth(false);
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      syncSession(session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      syncSession(session);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // Hanya tampilkan pesanan milik akun yang sedang login
  const myOrders = clientUser
    ? orders.filter((ord) => {
        const matchId = ord.user_id && ord.user_id === clientUser.id;
        const matchEmail =
          ord.user_email &&
          clientUser.email &&
          ord.user_email.toLowerCase() === clientUser.email.toLowerCase();
        return matchId || matchEmail;
      })
    : [];

  const filteredOrders = myOrders.filter((ord) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    return (
      ord.order_code.toLowerCase().includes(q) ||
      ord.summary_text.toLowerCase().includes(q) ||
      ord.status.toLowerCase().includes(q)
    );
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const clean = searchQuery.trim().toUpperCase();
    if (!clean) return;
    const exact = myOrders.find((o) => o.order_code.toUpperCase() === clean);
    if (exact) {
      onInspectOrder(exact.order_code);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FA]">
      <ClientNavbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-8 pb-16">
        {newlyCreatedCode && (
          <div className="mb-5 bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between text-xs text-emerald-800">
            <span>
              Pesanan baru berhasil dibuat! Simpan kode pesanan Anda:{' '}
              <strong className="font-bold">{newlyCreatedCode}</strong>
            </span>
            <button
              type="button"
              onClick={() => onInspectOrder(newlyCreatedCode)}
              className="font-bold underline cursor-pointer"
            >
              Lacak Real-Time
            </button>
          </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Pesanan saya
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Semua pesanan yang pernah kamu buat beserta statusnya secara real-time.
            </p>
          </div>

          <Link
            to="/pesan"
            className="bg-[#0B5D8F] hover:bg-[#094E78] text-white text-xs font-bold px-4 py-2.5 rounded-xl"
          >
            Pesan baru
          </Link>
        </div>

        {checkingAuth ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Memuat riwayat pesanan...
          </div>
        ) : !clientUser ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm">
            <h2 className="text-base font-extrabold text-slate-900">
              Masuk untuk melihat riwayat pesanan
            </h2>
            <p className="text-xs text-slate-500 mt-1.5 max-w-md mx-auto leading-relaxed">
              Demi menjaga privasi, daftar pesanan hanya ditampilkan saat Anda masuk ke akun
              Anda. Jika Anda memesan tanpa akun atau offline, gunakan fitur Lacak Pesanan
              dengan kode pesanan Anda.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                to="/login"
                className="bg-[#0B5D8F] hover:bg-[#094E78] text-white text-xs font-bold px-5 py-2.5 rounded-xl"
              >
                Masuk ke Akun
              </Link>
              <a
                href="/#lacak-pesanan"
                className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold px-4 py-2.5 rounded-xl"
              >
                Lacak dengan Kode
              </a>
            </div>
          </div>
        ) : (
          <>
            <form onSubmit={handleSearchSubmit} className="flex gap-2.5 mb-5">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="CARI KODE PESANAN, MISAL LDR-XXXXX"
                className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs uppercase tracking-wider font-medium"
              />
              <button
                type="submit"
                className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
              >
                <SearchIcon className="w-3.5 h-3.5" />
                <span>Cari</span>
              </button>
            </form>

            {filteredOrders.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
                {myOrders.length === 0
                  ? 'Belum ada pesanan pada akun ini. Yuk, buat pesanan pertamamu!'
                  : 'Tidak ada pesanan yang cocok dengan pencarianmu.'}
              </div>
            ) : (
              <div className="space-y-3.5">
                {filteredOrders.map((ord) => (
                  <div
                    key={ord.order_code}
                    onClick={() => onInspectOrder(ord.order_code)}
                    className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between hover:border-[#0B5D8F] cursor-pointer transition-all"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-extrabold text-sm text-slate-900">
                          {ord.order_code}
                        </span>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${getStatusBadgeStyle(
                            ord.status
                          )}`}
                        >
                          {ord.status}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500">
                        {ord.summary_text} · {ord.date_label}
                      </div>
                      <div className="text-xs font-extrabold text-slate-900">
                        {formatRupiah(ord.total_price)}
                      </div>
                    </div>
                    <span className="text-slate-400 font-bold text-lg">›</span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
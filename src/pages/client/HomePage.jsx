import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getOrderByCode, subscribeToRealtimeOrders } from '../../api/supabaseClient';
import OrderProgressTracker from '../../components/OrderProgressTracker';
import { SearchIcon } from '../../components/Icons';

export default function HomePage() {
  const [searchCode, setSearchCode] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const handleTrack = async (e) => {
    if (e) e.preventDefault();
    const trimmedCode = searchCode.trim();
    if (!trimmedCode) return;

    setIsSearching(true);
    setNotFound(false);

    try {
      const found = await getOrderByCode(trimmedCode);
      setTrackedOrder(found);
      setNotFound(!found);
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    const unsubscribe = subscribeToRealtimeOrders(async () => {
      if (trackedOrder?.order_code) {
        const updated = await getOrderByCode(trackedOrder.order_code);
        if (updated) setTrackedOrder(updated);
      }
    });
    return () => unsubscribe();
  }, [trackedOrder?.order_code]);

  return (
    <div className="space-y-16 pb-16">
      {/* 1. HERO SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 text-center">
        <span className="inline-block px-3.5 py-1.5 rounded-full bg-sky-100 text-[#0B5D8F] text-xs font-bold mb-4 shadow-sm">
          ✨ ANTAR-JEMPUT GRATIS
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-[64px] font-extrabold tracking-[-0.03em] leading-[1.12] text-slate-900 pb-1">
          Cucian bersih, tanpa repot.
        </h1>
        <p className="text-slate-600 text-base sm:text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
          Kami jemput cucianmu, cuci, kering, dan setrika — selesai dalam 48 jam. Pantau setiap tahapnya langsung dari ponsel.
        </p>
        <div className="mt-7">
          <Link
            to="/pesan"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B5D8F] text-white font-bold text-sm hover:bg-[#094a73] transition shadow-md"
          >
            Pesan sekarang &rarr;
          </Link>
          <p className="text-xs text-slate-400 mt-2">
            Tanpa minimum order • Bayar setelah cucian selesai
          </p>
        </div>

        {/* 3 Gambar Galeri Hero */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
          <div className="rounded-2xl overflow-hidden shadow-sm h-48 bg-slate-200">
            <img
              src="https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=600&q=80"
              alt="Handuk bersih terlipat rapi"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-sm h-48 bg-slate-200">
            <img
              src="https://images.unsplash.com/photo-1545173190-9f15d2e41271?auto=format&fit=crop&w=600&q=80"
              alt="Mesin cuci modern"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-sm h-48 bg-slate-200">
            <img
              src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=600&q=80"
              alt="Pakaian tergantung rapi"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. LAYANAN KAMI (HARGA JELAS, HASIL RAPI) */}
      <section id="layanan" className="max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0B5D8F]">
            Layanan Kami
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Harga jelas, hasil rapi
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Pilih layanan sesuai kebutuhan. Semua paket sudah termasuk deterjen, pewangi, dan pengemasan rapi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Paket 1: Cuci Kering */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition">
            <div>
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#0B5D8F] flex items-center justify-center font-bold mb-4">
                👕
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Cuci Kering</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Dicuci, dikeringkan, dan dilipat rapi siap masuk lemari.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-lg font-extrabold text-slate-900">
                  Rp8.000<span className="text-xs font-normal text-slate-500"> /kg</span>
                </span>
                <p className="text-[11px] text-slate-400">Estimasi 24 jam</p>
              </div>
              <Link to="/pesan" className="text-xs font-bold text-[#0B5D8F] hover:underline">
                Pesan &rarr;
              </Link>
            </div>
          </div>

          {/* Paket 2: Cuci Setrika (Terpopuler) */}
          <div className="bg-white rounded-2xl border-2 border-[#0B5D8F] p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition relative">
            <span className="absolute top-4 right-4 bg-emerald-50 text-emerald-700 text-[10px] font-extrabold px-2.5 py-1 rounded-full border border-emerald-200">
              Terpopuler
            </span>
            <div>
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#0B5D8F] flex items-center justify-center font-bold mb-4">
                👔
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Cuci Setrika</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Paket lengkap: cuci, kering, setrika, dan lipat.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-lg font-extrabold text-slate-900">
                  Rp12.000<span className="text-xs font-normal text-slate-500"> /kg</span>
                </span>
                <p className="text-[11px] text-slate-400">Estimasi 2 hari</p>
              </div>
              <Link to="/pesan" className="text-xs font-bold text-[#0B5D8F] hover:underline">
                Pesan &rarr;
              </Link>
            </div>
          </div>

          {/* Paket 3: Setrika Saja */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition">
            <div>
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#0B5D8F] flex items-center justify-center font-bold mb-4">
                👖
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Setrika Saja</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Untuk pakaian yang sudah bersih dan hanya perlu disetrika.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-lg font-extrabold text-slate-900">
                  Rp7.000<span className="text-xs font-normal text-slate-500"> /kg</span>
                </span>
                <p className="text-[11px] text-slate-400">Estimasi 24 jam</p>
              </div>
              <Link to="/pesan" className="text-xs font-bold text-[#0B5D8F] hover:underline">
                Pesan &rarr;
              </Link>
            </div>
          </div>

          {/* Paket 4: Cuci Sepatu */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition">
            <div>
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#0B5D8F] flex items-center justify-center font-bold mb-4">
                👟
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Cuci Sepatu</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Bersih menyeluruh sampai sol, dikeringkan dengan aman.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-lg font-extrabold text-slate-900">
                  Rp25.000<span className="text-xs font-normal text-slate-500"> /pasang</span>
                </span>
                <p className="text-[11px] text-slate-400">Estimasi 3 hari</p>
              </div>
              <Link to="/pesan" className="text-xs font-bold text-[#0B5D8F] hover:underline">
                Pesan &rarr;
              </Link>
            </div>
          </div>

          {/* Paket 5: Bed Cover & Selimut */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition">
            <div>
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#0B5D8F] flex items-center justify-center font-bold mb-4">
                🛏️
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Bed Cover & Selimut</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Dicuci terpisah dengan deterjen khusus bahan tebal.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-lg font-extrabold text-slate-900">
                  Rp30.000<span className="text-xs font-normal text-slate-500"> /pcs</span>
                </span>
                <p className="text-[11px] text-slate-400">Estimasi 3 hari</p>
              </div>
              <Link to="/pesan" className="text-xs font-bold text-[#0B5D8F] hover:underline">
                Pesan &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CARA KERJA (TIGA LANGKAH, CUCIAN BERES) */}
      <section id="cara-kerja" className="max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0B5D8F]">
            Cara Kerja
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Tiga langkah, cucian beres
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 relative shadow-sm">
            <span className="absolute top-6 right-6 text-3xl font-extrabold text-slate-200">
              01
            </span>
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0B5D8F] flex items-center justify-center font-bold mb-4">
              📅
            </div>
            <h3 className="text-base font-extrabold text-slate-900">Pesan & pilih jadwal</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Tentukan layanan, jumlah, dan jam penjemputan. Cukup satu menit.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 relative shadow-sm">
            <span className="absolute top-6 right-6 text-3xl font-extrabold text-slate-200">
              02
            </span>
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0B5D8F] flex items-center justify-center font-bold mb-4">
              🛵
            </div>
            <h3 className="text-base font-extrabold text-slate-900">Kami jemput & proses</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Kurir mengambil cucianmu, lalu dicuci sesuai paket yang dipilih.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 relative shadow-sm">
            <span className="absolute top-6 right-6 text-3xl font-extrabold text-slate-200">
              03
            </span>
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0B5D8F] flex items-center justify-center font-bold mb-4">
              ✨
            </div>
            <h3 className="text-base font-extrabold text-slate-900">Diantar kembali</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Pantau status dari dicuci sampai diantar, lalu bayar saat terima.
            </p>
          </div>
        </div>
      </section>

      {/* 4. KOTAK LACAK PESANAN (REAL-TIME TANPA DATA DUMMY) */}
      <section id="lacak" className="max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="bg-[#062c49] rounded-3xl p-8 sm:p-12 text-white shadow-lg flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-md">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-bold mb-3">
              🔍 Lacak Pesanan
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">Di tahap mana cucianmu?</h2>
            <p className="text-xs sm:text-sm text-sky-100/80 mt-2 leading-relaxed">
              Masukkan kode pesanan yang kamu terima setelah memesan untuk melihat status terbaru — dijemput, dicuci, disetrika, sampai diantar.
            </p>
          </div>

          <div className="w-full lg:w-auto bg-white rounded-2xl p-4 sm:p-5 text-slate-900 shadow-md">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Kode pesanan
            </label>
            <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-2">
              <div className="relative">
                <input
                  type="text"
                  value={searchCode}
                  onChange={(e) => setSearchCode(e.target.value.toUpperCase())}
                  placeholder="Masukkan kode pesanan"
                  className="w-full sm:w-64 pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold uppercase tracking-wider focus:outline-none focus:border-[#0B5D8F]"
                />
                <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
              <button
                type="submit"
                disabled={isSearching || !searchCode.trim()}
                className="px-5 py-2.5 rounded-xl bg-[#0B5D8F] text-white text-xs font-bold hover:bg-[#094a73] transition disabled:opacity-60 cursor-pointer"
              >
                {isSearching ? 'Mencari...' : 'Lacak'}
              </button>
            </form>
            <p className="text-[11px] text-slate-400 mt-2 max-w-xs">
              Kode pesanan diberikan otomatis setelah Anda menyelesaikan pemesanan penjemputan.
            </p>
          </div>
        </div>

        {trackedOrder && (
          <div className="mt-6">
            <OrderProgressTracker order={trackedOrder} />
          </div>
        )}

        {notFound && (
          <div className="mt-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold text-center max-w-md mx-auto">
            Kode pesanan <span className="font-extrabold">{searchCode}</span> tidak ditemukan. Pastikan kode yang dimasukkan sudah sesuai.
          </div>
        )}
      </section>
    </div>
  );
}
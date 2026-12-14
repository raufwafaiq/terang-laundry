import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ClientNavbar from '../../components/ClientNavbar';
import Footer from '../../components/Footer';
import { ShirtIcon, SearchIcon } from '../../components/Icons';
import {
  SERVICES,
  PROGRESS_STEPS,
  formatRupiah,
  getStatusBadgeStyle
} from '../../constants/laundryData';

export default function HomePage({ orders, onInspectOrder }) {
  const [trackingCode, setTrackingCode] = useState('');
  const [inlineTrackedCode, setInlineTrackedCode] = useState('');
  const [trackingError, setTrackingError] = useState('');
  const navigate = useNavigate();

  // Objek pesanan yang dilacak secara real-time di halaman Home
  const liveTrackedOrder = inlineTrackedCode
    ? orders.find((o) => o.order_code.toUpperCase() === inlineTrackedCode.toUpperCase())
    : null;

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    const clean = trackingCode.trim().toUpperCase();
    if (!clean) {
      setTrackingError('Masukkan kode pesanan terlebih dahulu (contoh: LDR-UZJC7).');
      return;
    }
    const found = orders.find((o) => o.order_code.toUpperCase() === clean);
    if (found) {
      setTrackingError('');
      setInlineTrackedCode(found.order_code);
    } else {
      setInlineTrackedCode('');
      setTrackingError(
        `Kode pesanan "${clean}" tidak ditemukan. Coba gunakan LDR-UZJC7 atau LDR-PD2J3.`
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ClientNavbar />

      {/* HERO SECTION */}
      <section className="bg-gradient-to-b from-[#E5F2F8] via-[#EFF7FB] to-white pt-12 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 bg-white border border-sky-200 text-[#0B5D8F] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            <span>ANTAR-JEMPUT GRATIS</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-[64px] font-extrabold tracking-[-0.03em] leading-[1.12] pb-1 animate-blue-gradient">
            Cucian bersih, tanpa repot.
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto mt-3.5 leading-relaxed">
            Kami jemput cucianmu, cuci, kering, dan setrika — selesai dalam 48 jam.
            Pantau setiap tahapnya langsung dari ponsel secara real-time.
          </p>

          <div className="mt-7 flex flex-col items-center">
            <Link
              to="/pesan"
              className="inline-flex items-center gap-2 bg-[#0B5D8F] hover:bg-[#094E78] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full shadow-md transition-all"
            >
              <span>Pesan sekarang →</span>
            </Link>
            <span className="text-[11px] text-slate-400 mt-2.5">
              Tanpa minimum order · Bayar setelah cucian selesai
            </span>
          </div>
        </div>
      </section>

      {/* LACAK PESANAN REAL-TIME (CLIENT SIDE) */}
      <section id="lacak-pesanan" className="py-8 px-4 sm:px-6 max-w-4xl mx-auto w-full">
        <div className="bg-gradient-to-r from-[#07426A] via-[#0B5583] to-[#0D6296] rounded-3xl p-6 sm:p-8 text-white shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-6">
              <div className="inline-flex items-center gap-1.5 bg-white/10 text-sky-200 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-3">
                <span>● REAL-TIME TRACKING PELANGGAN</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
                Di tahap mana cucianmu?
              </h3>
              <p className="text-xs text-sky-100/90 mt-2 leading-relaxed">
                Masukkan kode pesanan yang kamu terima untuk memantau proses pencucian
                secara langsung tanpa perlu refresh halaman.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-sky-200">
                <span>Klik kode contoh:</span>
                {orders.slice(0, 3).map((o) => (
                  <button
                    key={o.order_code}
                    type="button"
                    onClick={() => {
                      setTrackingCode(o.order_code);
                      setInlineTrackedCode(o.order_code);
                      setTrackingError('');
                    }}
                    className="underline font-bold hover:text-white px-2 py-0.5 rounded bg-white/10"
                  >
                    {o.order_code}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-6">
              <form
                onSubmit={handleTrackSubmit}
                className="bg-white rounded-2xl p-4 sm:p-5 text-slate-900 shadow-md"
              >
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Masukkan Kode Pesanan
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    placeholder="CONTOH: LDR-UZJC7"
                    className="flex-1 text-xs border border-slate-200 rounded-xl px-3.5 py-2.5 uppercase font-semibold tracking-wider focus:outline-none focus:ring-2 focus:ring-[#0B5D8F]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 bg-[#0B5D8F] hover:bg-[#094E78] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
                  >
                    <SearchIcon className="w-3.5 h-3.5" />
                    <span>Lacak</span>
                  </button>
                </div>
                {trackingError && (
                  <p className="text-[11px] text-rose-600 font-medium mt-2">
                    {trackingError}
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* HASIL PELACAKAN REAL-TIME LANGSUNG DI HALAMAN PELANGGAN */}
          {liveTrackedOrder && (
            <div className="mt-6 bg-white text-slate-900 rounded-2xl p-5 shadow-md border border-sky-100">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                    ● TERHUBUNG REAL-TIME DENGAN PANEL ADMIN
                  </span>
                  <div className="flex items-center gap-2.5 mt-0.5">
                    <span className="text-lg font-extrabold text-slate-900">
                      {liveTrackedOrder.order_code}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${getStatusBadgeStyle(
                        liveTrackedOrder.status
                      )}`}
                    >
                      {liveTrackedOrder.status}
                    </span>
                    <span className="text-xs text-slate-500">
                      ({liveTrackedOrder.payment_status})
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">{liveTrackedOrder.summary_text}</div>
                  <div className="text-sm font-extrabold text-slate-900">
                    {formatRupiah(liveTrackedOrder.total_price)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-7 gap-2 mt-4">
                {PROGRESS_STEPS.map((step, idx) => {
                  const currentIdx = PROGRESS_STEPS.findIndex(
                    (s) => s.key === liveTrackedOrder.status
                  );
                  const isDone = currentIdx >= idx;
                  const isCurrent = currentIdx === idx;
                  return (
                    <div
                      key={step.key}
                      className={`p-2.5 rounded-xl border text-center ${
                        isCurrent
                          ? 'border-[#0B5D8F] bg-sky-50 font-bold text-[#0B5D8F]'
                          : isDone
                          ? 'border-emerald-200 bg-emerald-50/40 text-emerald-800'
                          : 'border-slate-200 bg-slate-50 text-slate-400'
                      }`}
                    >
                      <div className="text-xs font-extrabold mb-1">
                        {isDone ? '✓' : idx + 1}
                      </div>
                      <div className="text-[11px] leading-tight">{step.label}</div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => onInspectOrder(liveTrackedOrder.order_code)}
                  className="text-xs font-bold text-[#0B5D8F] hover:underline"
                >
                  Lihat Riwayat Waktu Lengkap →
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* KATALOG LAYANAN */}
      <section id="layanan" className="py-12 px-4 sm:px-6 max-w-4xl mx-auto w-full">
        <div className="mb-8">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#0B5D8F]">
            LAYANAN KAMI
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Harga jelas, hasil rapi
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SERVICES.map((srv) => (
            <div
              key={srv.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-xl bg-[#EAF4F9] flex items-center justify-center text-[#0B5D8F]">
                    <ShirtIcon className="w-4 h-4" />
                  </div>
                  {srv.popular && (
                    <span className="text-[10px] font-bold bg-[#E6F4F9] text-[#0B5D8F] px-2.5 py-0.5 rounded-full">
                      Terpopuler
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-slate-900 text-sm">{srv.name}</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {srv.description}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100 flex items-end justify-between">
                <div>
                  <div className="text-base font-extrabold text-slate-900">
                    {formatRupiah(srv.price)}
                    <span className="text-[11px] font-normal text-slate-400">
                      {' '}/{srv.unit}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{srv.estimation}</div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('/pesan', { state: { preselect: srv.id } })}
                  className="text-xs font-bold text-[#0B5D8F] hover:text-[#094E78]"
                >
                  Pesan →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

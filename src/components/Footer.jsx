import React from 'react';
import { Link } from 'react-router-dom';
import { ShirtIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-slate-600">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-7 h-7 rounded-lg bg-[#0B5D8F] flex items-center justify-center text-white">
                <ShirtIcon className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-900 text-sm">Terang Laundry</span>
            </div>
            <p className="text-slate-500 leading-relaxed max-w-xs">
              Layanan laundry antar-jemput untuk pakaian harian, sepatu, dan perlengkapan tidur.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-3">
              SISI PELANGGAN
            </h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-[#0B5D8F]">Beranda & Lacak Kode</Link></li>
              <li><Link to="/pesan" className="hover:text-[#0B5D8F]">Pesan Laundry</Link></li>
              <li><Link to="/pesanan-saya" className="hover:text-[#0B5D8F]">Pesanan Saya</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-3">
              AKUN & PANEL ADMIN
            </h4>
            <ul className="space-y-2">
              <li><Link to="/login" className="hover:text-[#0B5D8F]">Masuk Akun</Link></li>
              <li><Link to="/register" className="hover:text-[#0B5D8F]">Daftar Akun</Link></li>
              <li><Link to="/admin" className="text-[#0B5D8F] font-semibold hover:underline">Panel Admin</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-100 mt-8 pt-6 text-center text-[11px] text-slate-400">
          © 2026 Terang Laundry. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  );
}

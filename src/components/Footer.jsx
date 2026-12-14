import { Link } from 'react-router-dom';
import { ShirtIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200/80 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#0B5D8F] text-white flex items-center justify-center">
                <ShirtIcon className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-base text-slate-900">
                Terang<span className="text-[#0B5D8F]">Laundry</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Layanan laundry antar-jemput untuk pakaian harian, sepatu, dan perlengkapan tidur.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm text-slate-900 mb-3">NAVIGASI</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link to="/" className="hover:text-[#0B5D8F]">Layanan</Link></li>
              <li><Link to="/" className="hover:text-[#0B5D8F]">Cara Kerja</Link></li>
              <li><Link to="/" className="hover:text-[#0B5D8F]">Lacak Pesanan</Link></li>
              <li><Link to="/pesan" className="hover:text-[#0B5D8F]">Pesan Sekarang</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm text-slate-900 mb-3">UNTUK PELANGGAN</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link to="/" className="hover:text-[#0B5D8F]">Pesanan Saya</Link></li>
              <li><Link to="/login" className="hover:text-[#0B5D8F]">Masuk</Link></li>
              <li><Link to="/login" className="hover:text-[#0B5D8F]">Daftar akun</Link></li>
            </ul>
            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              Pembayaran dilakukan setelah cucian selesai (tunai atau transfer).
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100 mt-10 pt-6 text-center text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Terang Laundry. Seluruh hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}
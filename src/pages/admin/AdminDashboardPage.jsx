import React, { useState } from 'react';
import AdminNavbar from '../../components/AdminNavbar';
import {
  ORDER_STATUSES,
  formatRupiah,
  getStatusBadgeStyle
} from '../../constants/laundryData';

export default function AdminDashboardPage({
  orders,
  onUpdateStatus,
  onTogglePayment,
  onInspectOrder
}) {
  const [activeFilter, setActiveFilter] = useState('Semua');

  const countByStatus = (status) => {
    if (status === 'Semua') return orders.length;
    return orders.filter((o) => o.status === status).length;
  };

  const filteredOrders =
    activeFilter === 'Semua'
      ? orders
      : orders.filter((o) => o.status === activeFilter);

  const filterTabs = ['Semua', ...ORDER_STATUSES];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FA]">
      {/* MENGGUNAKAN ADMIN NAVBAR (MURNI SISI PANEL ADMIN) */}
      <AdminNavbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-8 pb-16">
        <div className="mb-5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Kelola pesanan
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Perbarui status pengerjaan dan tandai pembayaran yang sudah masuk. Perubahan
            otomatis tampil secara real-time di layar pelanggan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-6">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-colors ${
                  isActive
                    ? 'bg-[#0B5D8F] text-white border-[#0B5D8F]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {tab} ({countByStatus(tab)})
              </button>
            );
          })}
        </div>

        <div className="space-y-4">
          {filteredOrders.map((ord) => {
            const isPaid = ord.payment_status === 'Lunas';
            return (
              <div
                key={ord.order_code}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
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

                      <button
                        type="button"
                        onClick={() =>
                          onTogglePayment(
                            ord.order_code,
                            isPaid ? 'Belum Lunas' : 'Lunas'
                          )
                        }
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                          isPaid
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                      >
                        ✓ {ord.payment_status}
                      </button>
                    </div>

                    <div className="text-xs text-slate-700 font-medium pt-1">
                      {ord.customer_name} · {ord.customer_phone}
                    </div>
                    <div className="text-xs text-slate-500">
                      {ord.summary_text} · {ord.date_label} · {ord.pickup_schedule}
                    </div>
                    {ord.notes && (
                      <div className="text-xs text-slate-500 pt-0.5">{ord.notes}</div>
                    )}
                  </div>

                  <div className="text-base sm:text-lg font-extrabold text-slate-900">
                    {formatRupiah(ord.total_price)}
                  </div>
                </div>

                <div className="border-t border-slate-100 mt-4 pt-3.5 flex items-center justify-between">
                  <select
                    value={ord.status}
                    onChange={(e) => onUpdateStatus(ord.order_code, e.target.value)}
                    className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-800 w-52 focus:outline-none focus:ring-2 focus:ring-[#0B5D8F]"
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => onInspectOrder(ord.order_code)}
                    className="text-xs font-semibold text-slate-700 hover:text-[#0B5D8F]"
                  >
                    Lihat detail
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-3.5 text-center text-[11px] text-slate-500">
        Mode admin - setiap perubahan status langsung tersimpan ke pesanan pelanggan.
      </footer>
    </div>
  );
}

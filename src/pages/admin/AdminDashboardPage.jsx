import React, { useState } from 'react';
import AdminNavbar from '../../components/AdminNavbar';
import {
  SERVICES,
  ORDER_STATUSES,
  formatRupiah,
  getStatusBadgeStyle
} from '../../constants/laundryData';

function createInitialQuantities() {
  const init = {};
  SERVICES.forEach((s) => {
    init[s.id] = 0;
  });
  return init;
}

export default function AdminDashboardPage({
  orders,
  onCreateOrder,
  onUpdateStatus,
  onTogglePayment,
  onInspectOrder
}) {
  const [activeFilter, setActiveFilter] = useState('Semua');

  // State untuk modal tambah pesanan offline
  const [showOfflineModal, setShowOfflineModal] = useState(false);
  const [quantities, setQuantities] = useState(createInitialQuantities);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [pickupAddress, setPickupAddress] = useState('Antar langsung ke outlet (Offline)');
  const [pickupSchedule, setPickupSchedule] = useState('Pesanan Offline (Outlet)');
  const [initialStatus, setInitialStatus] = useState(
    ORDER_STATUSES[0] || 'Menunggu konfirmasi'
  );
  const [paymentStatus, setPaymentStatus] = useState('Belum Lunas');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [createdOrderInfo, setCreatedOrderInfo] = useState(null);

  const countByStatus = (status) => {
    if (status === 'Semua') return orders.length;
    return orders.filter((o) => o.status === status).length;
  };

  const filteredOrders =
    activeFilter === 'Semua'
      ? orders
      : orders.filter((o) => o.status === activeFilter);

  const filterTabs = ['Semua', ...ORDER_STATUSES];

  const handleQtyChange = (id, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta)
    }));
  };

  const selectedItems = SERVICES.filter((s) => (quantities[s.id] || 0) > 0).map(
    (s) => ({
      ...s,
      qty: quantities[s.id]
    })
  );

  const totalPrice = selectedItems.reduce(
    (acc, item) => acc + item.qty * item.price,
    0
  );

  const resetOfflineForm = () => {
    setQuantities(createInitialQuantities());
    setCustomerName('');
    setCustomerPhone('');
    setPickupAddress('Antar langsung ke outlet (Offline)');
    setPickupSchedule('Pesanan Offline (Outlet)');
    setInitialStatus(ORDER_STATUSES[0] || 'Menunggu konfirmasi');
    setPaymentStatus('Belum Lunas');
    setNotes('');
    setFormError('');
  };

  const handleCloseModal = () => {
    if (submitting) return;
    setShowOfflineModal(false);
    setFormError('');
  };

  const handleOfflineSubmit = async (e) => {
    e.preventDefault();
    if (selectedItems.length === 0 || submitting) return;

    setFormError('');
    setSubmitting(true);

    try {
      const first = selectedItems[0];
      const unitLabel = first.unit === 'kg' ? 'kg' : ` ${first.unit}`;
      const summaryText =
        selectedItems.length > 1
          ? `${first.qty}${unitLabel} ${first.name} +${selectedItems.length - 1} lainnya`
          : `${first.qty}${unitLabel} ${first.name}`;

      const created = await onCreateOrder({
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim(),
        pickup_address: pickupAddress.trim() || 'Antar langsung ke outlet (Offline)',
        pickup_schedule: pickupSchedule.trim() || 'Pesanan Offline (Outlet)',
        notes: notes.trim(),
        summary_text: summaryText,
        total_price: totalPrice,
        status: initialStatus,
        payment_status: paymentStatus
      });

      setCreatedOrderInfo(created);
      resetOfflineForm();
      setShowOfflineModal(false);
    } catch (err) {
      setFormError(err.message || 'Gagal menyimpan pesanan offline.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FA]">
      {/* MENGGUNAKAN ADMIN NAVBAR (MURNI SISI PANEL ADMIN) */}
      <AdminNavbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-8 pb-16">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Kelola pesanan
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Perbarui status pengerjaan dan tandai pembayaran yang sudah masuk. Perubahan
              otomatis tampil secara real-time di layar pelanggan.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setFormError('');
              setShowOfflineModal(true);
            }}
            className="shrink-0 bg-[#0B5D8F] hover:bg-[#094E78] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer"
          >
            + Tambah Pesanan Offline
          </button>
        </div>

        {createdOrderInfo && (
          <div className="mb-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-emerald-800">
              Pesanan offline untuk <strong>{createdOrderInfo.customer_name}</strong> berhasil
              dibuat. Berikan kode lacak ini ke pelanggan:{' '}
              <span className="font-extrabold text-emerald-950 bg-white px-2 py-0.5 rounded-md border border-emerald-200">
                {createdOrderInfo.order_code}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCreatedOrderInfo(null)}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-900 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 mb-6">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-colors cursor-pointer ${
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

        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Belum ada pesanan pada kategori ini.
          </div>
        ) : (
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
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border cursor-pointer ${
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
                      className="text-xs font-semibold text-slate-700 hover:text-[#0B5D8F] cursor-pointer"
                    >
                      Lihat detail
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* MODAL TAMBAH PESANAN OFFLINE */}
      {showOfflineModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 shadow-xl">
            <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Tambah Pesanan Offline
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Input cucian pelanggan yang datang langsung ke outlet.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className="text-xs font-bold text-slate-400 hover:text-slate-700 px-2 py-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleOfflineSubmit} className="p-6 space-y-5 text-xs">
              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-semibold">
                  {formError}
                </div>
              )}

              <div>
                <div className="font-bold text-slate-900 mb-2.5">1. Pilih Layanan</div>
                <div className="space-y-2">
                  {SERVICES.map((srv) => {
                    const qty = quantities[srv.id] || 0;
                    return (
                      <div
                        key={srv.id}
                        className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between ${
                          qty > 0
                            ? 'border-[#0B5D8F] bg-sky-50/30'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-slate-900">{srv.name}</div>
                          <div className="text-[11px] text-slate-500">
                            {formatRupiah(srv.price)}/{srv.unit}
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => handleQtyChange(srv.id, -1)}
                            className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                          >
                            -
                          </button>
                          <span className="w-16 text-center font-bold text-slate-900">
                            {qty} {srv.unit}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQtyChange(srv.id, 1)}
                            className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="font-bold text-slate-900 mb-2.5">2. Data Pelanggan & Status</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Nama Pelanggan *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0B5D8F]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Nomor Telepon / WA *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Contoh: 081234567890"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0B5D8F]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Status Awal
                    </label>
                    <select
                      value={initialStatus}
                      onChange={(e) => setInitialStatus(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0B5D8F]"
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Status Pembayaran
                    </label>
                    <select
                      value={paymentStatus}
                      onChange={(e) => setPaymentStatus(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0B5D8F]"
                    >
                      <option value="Belum Lunas">Belum Lunas</option>
                      <option value="Lunas">Lunas</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Keterangan Pengantaran / Alamat
                    </label>
                    <input
                      type="text"
                      value={pickupAddress}
                      onChange={(e) => setPickupAddress(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0B5D8F]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Label Jadwal / Tipe Pesanan
                    </label>
                    <input
                      type="text"
                      value={pickupSchedule}
                      onChange={(e) => setPickupSchedule(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0B5D8F]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-semibold text-slate-700 mb-1">
                      Catatan (Opsional)
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Contoh: Ambil sendiri besok sore"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0B5D8F]"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <span className="text-slate-500 block">Total Tagihan</span>
                  <span className="text-lg font-extrabold text-slate-900">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={selectedItems.length === 0 || submitting}
                    className={`px-5 py-2.5 rounded-xl font-bold text-white cursor-pointer ${
                      selectedItems.length > 0 && !submitting
                        ? 'bg-[#0B5D8F] hover:bg-[#094E78]'
                        : 'bg-[#82AEC7] cursor-not-allowed'
                    }`}
                  >
                    {submitting ? 'Menyimpan...' : 'Simpan Pesanan'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="bg-white border-t border-slate-200 py-3.5 text-center text-[11px] text-slate-500">
        Mode admin - setiap perubahan status langsung tersimpan ke pesanan pelanggan.
      </footer>
    </div>
  );
}
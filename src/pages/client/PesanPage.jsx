import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ClientNavbar from '../../components/ClientNavbar';
import Footer from '../../components/Footer';
import { SERVICES, formatRupiah } from '../../constants/laundryData';

export default function PesanPage({ onCreateOrder }) {
  const location = useLocation();
  const navigate = useNavigate();
  const preselectId = location.state?.preselect;

  const [quantities, setQuantities] = useState(() => {
    const init = {};
    SERVICES.forEach((s) => {
      init[s.id] = s.id === preselectId ? 1 : 0;
    });
    return init;
  });

  const [customerName, setCustomerName] = useState('miiwmi4-bit');
  const [customerPhone, setCustomerPhone] = useState('082317039697');
  const [pickupAddress, setPickupAddress] = useState('Jl. Melati No. 12, Jakarta');
  const [pickupSchedule, setPickupSchedule] = useState('Besok, 10.00');
  const [notes, setNotes] = useState('');

  const handleQtyChange = (id, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta)
    }));
  };

  const selectedItems = SERVICES.filter((s) => (quantities[s.id] || 0) > 0).map((s) => ({
    ...s,
    qty: quantities[s.id]
  }));

  const totalPrice = selectedItems.reduce((acc, item) => acc + item.qty * item.price, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedItems.length === 0) return;

    const first = selectedItems[0];
    const unitLabel = first.unit === 'kg' ? 'kg' : ` ${first.unit}`;
    const summaryText =
      selectedItems.length > 1
        ? `${first.qty}${unitLabel} ${first.name} +${selectedItems.length - 1} lainnya`
        : `${first.qty}${unitLabel} ${first.name}`;

    const created = await onCreateOrder({
      customer_name: customerName,
      customer_phone: customerPhone,
      pickup_address: pickupAddress,
      pickup_schedule: `jadwal ${pickupSchedule}`,
      notes,
      summary_text: summaryText,
      total_price: totalPrice
    });

    navigate('/pesanan-saya', { state: { newOrderCode: created.order_code } });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FA]">
      {/* MENGGUNAKAN CLIENT NAVBAR (MURNI SISI PELANGGAN) */}
      <ClientNavbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-8 pb-16">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Pesan laundry
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Pilih layanan dan jumlahnya, lalu isi detail penjemputan.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 mb-4">1. Pilih layanan</h2>
            <div className="space-y-3">
              {SERVICES.map((srv) => {
                const qty = quantities[srv.id] || 0;
                return (
                  <div
                    key={srv.id}
                    className={`rounded-xl border px-4 py-3.5 flex items-center justify-between ${
                      qty > 0 ? 'border-[#0B5D8F] bg-sky-50/30' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-slate-900 text-xs sm:text-sm">
                        {srv.name}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {formatRupiah(srv.price)}/{srv.unit} · {srv.estimation}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleQtyChange(srv.id, -1)}
                        className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-100"
                      >
                        -
                      </button>
                      <span className="w-16 text-center text-xs font-bold text-slate-900">
                        {qty} {srv.unit}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQtyChange(srv.id, 1)}
                        className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 mb-4">2. Detail penjemputan</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">Nama lengkap</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">Nomor Telepon</label>
                <input
                  type="text"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">Alamat Penjemputan</label>
                <input
                  type="text"
                  required
                  value={pickupAddress}
                  onChange={(e) => setPickupAddress(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">Jadwal Penjemputan</label>
                <input
                  type="text"
                  required
                  value={pickupSchedule}
                  onChange={(e) => setPickupSchedule(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1.5">Catatan</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Pakaian putih dipisah"
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-md">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-500 font-medium">Total perkiraan</span>
              <span className="text-xl font-extrabold text-slate-900">
                {formatRupiah(totalPrice)}
              </span>
            </div>
            <button
              type="submit"
              disabled={selectedItems.length === 0}
              className={`w-full py-3 rounded-xl text-xs font-bold text-white ${
                selectedItems.length > 0
                  ? 'bg-[#0B5D8F] hover:bg-[#094E78]'
                  : 'bg-[#82AEC7] cursor-not-allowed'
              }`}
            >
              Kirim pesanan
            </button>
            <p className="text-[11px] text-slate-400 mt-2.5">
              ⓘ Total final ditimbang saat cucian tiba di outlet.
            </p>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}

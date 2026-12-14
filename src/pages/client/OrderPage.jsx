import { useState } from 'react';
import { LAUNDRY_PACKAGES } from '../../constants/laundryData';
import { createNewOrder } from '../../api/supabaseClient';
import OrderProgressTracker from '../../components/OrderProgressTracker';

export default function OrderPage() {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [pickupAddress, setPickupAddress] = useState('');
  const [pickupSchedule, setPickupSchedule] = useState('Hari ini, 14.00 WIB');
  const [selectedPkgId, setSelectedPkgId] = useState(LAUNDRY_PACKAGES[0].id);
  const [weightKg, setWeightKg] = useState(3);
  const [notes, setNotes] = useState('');
  const [createdOrder, setCreatedOrder] = useState(null);

  const selectedPkg = LAUNDRY_PACKAGES.find((p) => p.id === selectedPkgId) || LAUNDRY_PACKAGES[0];
  const estimatedTotal = selectedPkg.pricePerKg * Number(weightKg || 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const order = await createNewOrder({
      customer_name: customerName,
      customer_phone: customerPhone,
      pickup_address: pickupAddress,
      pickup_schedule: pickupSchedule,
      notes,
      summary_text: `${selectedPkg.name} (${weightKg} Kg)`,
      total_price: estimatedTotal
    });
    setCreatedOrder(order);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
        Pesan Penjemputan Laundry
      </h1>
      <p className="text-sm text-slate-500 mt-1 mb-6">
        Isi formulir di bawah ini, kurir kami akan menjemput cucian langsung ke alamat Anda.
      </p>

      {createdOrder ? (
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900">
            <h3 className="font-extrabold text-base">Pesanan Berhasil Dibuat!</h3>
            <p className="text-xs mt-1">
              Simpan kode pesanan Anda: <strong className="text-sm">{createdOrder.order_code}</strong> untuk melacak status cucian.
            </p>
          </div>
          <OrderProgressTracker order={createdOrder} />
          <button
            onClick={() => setCreatedOrder(null)}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            Buat Pesanan Baru
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nama Anda"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nomor WhatsApp</label>
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="0812xxxxxxxx"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Alamat Penjemputan</label>
            <textarea
              rows="2"
              required
              value={pickupAddress}
              onChange={(e) => setPickupAddress(e.target.value)}
              placeholder="Nama jalan, nomor rumah, dan patokan"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Paket Layanan</label>
              <select
                value={selectedPkgId}
                onChange={(e) => setSelectedPkgId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {LAUNDRY_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Perkiraan Berat (Kg)</label>
              <input
                type="number"
                min="1"
                max="50"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Jadwal Jemput</label>
              <input
                type="text"
                value={pickupSchedule}
                onChange={(e) => setPickupSchedule(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Catatan Tambahan (Opsional)</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: Pisahkan pakaian putih"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-500">Estimasi Total Biaya</span>
              <p className="text-xl font-extrabold text-[#0B5D8F]">
                Rp {estimatedTotal.toLocaleString('id-ID')}
              </p>
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#0B5D8F] text-white font-bold text-sm hover:bg-[#094a73] transition"
            >
              Kirim Pesanan
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
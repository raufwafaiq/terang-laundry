export const SERVICES = [
  {
    id: 'cuci-kering',
    name: 'Cuci Kering',
    price: 8000,
    unit: 'kg',
    estimate: '24 jam',
    description: 'Dicuci, dikeringkan, dan dilipat rapi siap masuk lemari.',
    popular: false,
  },
  {
    id: 'cuci-setrika',
    name: 'Cuci Setrika',
    price: 12000,
    unit: 'kg',
    estimate: '2 hari',
    description: 'Paket lengkap: cuci, kering, setrika, dan lipat.',
    popular: true,
  },
  {
    id: 'setrika-saja',
    name: 'Setrika Saja',
    price: 7000,
    unit: 'kg',
    estimate: '24 jam',
    description: 'Untuk pakaian yang sudah bersih dan hanya perlu disetrika.',
    popular: false,
  },
  {
    id: 'cuci-sepatu',
    name: 'Cuci Sepatu',
    price: 25000,
    unit: 'pasang',
    estimate: '3 hari',
    description: 'Bersih menyeluruh sampai sol, dikeringkan dengan aman.',
    popular: false,
  },
  {
    id: 'bed-cover',
    name: 'Bed Cover & Selimut',
    price: 30000,
    unit: 'pcs',
    estimate: '3 hari',
    description: 'Dicuci terpisah dengan deterjen khusus bahan tebal.',
    popular: false,
  },
];

export const ORDER_STATUSES = [
  'Menunggu Penjemputan',
  'Dijemput',
  'Dicuci',
  'Disetrika',
  'Diantar',
  'Selesai',
];

export const PROGRESS_STEPS = ORDER_STATUSES;
export const ORDER_STAGES = ORDER_STATUSES;

// Array kosong agar tidak ada data dummy yang tampil
export const INITIAL_ORDERS = [];

export function formatRupiah(amount) {
  const numeric = Number(amount) || 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numeric);
}

export function getStatusBadgeStyle(status) {
  const normalized = (status || '').toLowerCase();

  if (normalized.includes('selesai')) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  }
  if (normalized.includes('antar')) {
    return 'bg-sky-50 text-sky-700 border-sky-200';
  }
  if (normalized.includes('setrika') || normalized.includes('cuci')) {
    return 'bg-amber-50 text-amber-700 border-amber-200';
  }
  if (normalized.includes('jemput')) {
    return 'bg-indigo-50 text-indigo-700 border-indigo-200';
  }
  if (normalized.includes('batal')) {
    return 'bg-rose-50 text-rose-700 border-rose-200';
  }

  return 'bg-slate-100 text-slate-700 border-slate-200';
}
export const SERVICES = [
  {
    id: 'cuci-kering',
    name: 'Cuci Kering',
    description: 'Dicuci, dikeringkan, dan dilipat rapi siap masuk lemari.',
    price: 8000,
    unit: 'kg',
    estimation: 'estimasi 24 jam',
    popular: false
  },
  {
    id: 'cuci-setrika',
    name: 'Cuci Setrika',
    description: 'Paket lengkap: cuci, kering, setrika, dan lipat.',
    price: 12000,
    unit: 'kg',
    estimation: 'estimasi 2 hari',
    popular: true
  },
  {
    id: 'setrika-saja',
    name: 'Setrika Saja',
    description: 'Untuk pakaian yang sudah bersih dan hanya perlu disetrika.',
    price: 7000,
    unit: 'kg',
    estimation: 'estimasi 24 jam',
    popular: false
  },
  {
    id: 'cuci-sepatu',
    name: 'Cuci Sepatu',
    description: 'Bersih menyeluruh sampai sol, dikeringkan dengan aman.',
    price: 25000,
    unit: 'pasang',
    estimation: 'estimasi 3 hari',
    popular: false
  },
  {
    id: 'bed-cover',
    name: 'Bed Cover & Selimut',
    description: 'Dicuci terpisah dengan deterjen khusus bahan tebal.',
    price: 30000,
    unit: 'pcs',
    estimation: 'estimasi 3 hari',
    popular: false
  }
];

export const ORDER_STATUSES = [
  'Menunggu konfirmasi',
  'Dijemput kurir',
  'Dicuci',
  'Disetrika & dilipat',
  'Siap',
  'Diantar',
  'Selesai',
  'Dibatalkan'
];

export const PROGRESS_STEPS = [
  {
    key: 'Menunggu konfirmasi',
    label: 'Menunggu konfirmasi',
    desc: 'Pesanan diterima sistem dan menunggu konfirmasi penjemputan.'
  },
  {
    key: 'Dijemput kurir',
    label: 'Dijemput kurir',
    desc: 'Kurir sedang menuju lokasi Anda untuk mengambil cucian.'
  },
  {
    key: 'Dicuci',
    label: 'Dicuci',
    desc: 'Cucian sedang diproses dan dicuci bersih di outlet.'
  },
  {
    key: 'Disetrika & dilipat',
    label: 'Disetrika & dilipat',
    desc: 'Pakaian disetrika uap dan dilipat rapi.'
  },
  {
    key: 'Siap',
    label: 'Siap',
    desc: 'Cucian telah dikemas dan siap diantar kembali.'
  },
  {
    key: 'Diantar',
    label: 'Diantar',
    desc: 'Kurir sedang mengantarkan cucian bersih ke alamat Anda.'
  },
  {
    key: 'Selesai',
    label: 'Selesai',
    desc: 'Cucian telah diterima pelanggan. Terima kasih!'
  }
];

export function getStatusBadgeStyle(status) {
  switch (status) {
    case 'Dicuci':
    case 'Dijemput kurir':
    case 'Disetrika & dilipat':
      return 'bg-[#E6F4F9] text-[#0B5D8F] border-[#C5E4F0]';
    case 'Siap':
    case 'Menunggu konfirmasi':
      return 'bg-[#FEF5E7] text-[#B9770E] border-[#FAD7A0]';
    case 'Diantar':
      return 'bg-indigo-50 text-indigo-700 border-indigo-200';
    case 'Selesai':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Dibatalkan':
      return 'bg-rose-50 text-rose-700 border-rose-200';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200';
  }
}

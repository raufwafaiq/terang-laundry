import { ORDER_STAGES } from '../constants/laundryData';
import { CheckCircleIcon } from './Icons';

export default function OrderProgressTracker({ order }) {
  if (!order) return null;

  const currentIndex = Math.max(0, ORDER_STAGES.indexOf(order.status));
  const historyList = Array.isArray(order.status_history) ? order.status_history : [];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0B5D8F]">
            Kode Pesanan: {order.order_code}
          </span>
          <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">{order.customer_name}</h3>
          <p className="text-xs text-slate-500">{order.summary_text} • {order.date_label}</p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold ${
              order.payment_status === 'Lunas'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-amber-50 text-amber-700 border border-amber-200'
            }`}
          >
            {order.payment_status}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-50 text-[#0B5D8F] border border-sky-200">
            Rp {(order.total_price || 0).toLocaleString('id-ID')}
          </span>
        </div>
      </div>

      {/* TAMPILAN TAHAP PENCUCIAN (PROGRESS TRACKER) */}
      <div className="mt-6">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
          Sudah Sampai Tahap Mana:
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-7 gap-2.5">
          {ORDER_STAGES.map((stage, idx) => {
            const isCompleted = idx <= currentIndex;
            const isCurrent = idx === currentIndex;
            const historyItem = historyList.find((h) => h.status === stage);

            return (
              <div
                key={stage}
                className={`p-3 rounded-xl border text-left transition ${
                  isCurrent
                    ? 'bg-[#0B5D8F] text-white border-[#0B5D8F] shadow-sm ring-2 ring-sky-200'
                    : isCompleted
                    ? 'bg-sky-50/70 text-slate-800 border-sky-200'
                    : 'bg-slate-50 text-slate-400 border-slate-200/70'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] font-bold ${isCurrent ? 'text-sky-100' : 'text-slate-400'}`}>
                    Tahap {idx + 1}
                  </span>
                  {isCompleted && <CheckCircleIcon className="w-3.5 h-3.5" />}
                </div>
                <p className="text-xs font-bold leading-snug">{stage}</p>
                {historyItem?.time && (
                  <p className={`text-[10px] mt-1 ${isCurrent ? 'text-sky-100 font-semibold' : 'text-slate-500'}`}>
                    {historyItem.time} WIB
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
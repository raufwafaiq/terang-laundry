import React from 'react';
import {
  PROGRESS_STEPS,
  formatRupiah,
  getStatusBadgeStyle
} from '../constants/laundryData';

export default function OrderTrackerModal({ order, onClose }) {
  if (!order) return null;

  const isCancelled = order.status === 'Dibatalkan';
  const currentStepIndex = PROGRESS_STEPS.findIndex((s) => s.key === order.status);

  const getStepTime = (stepKey) => {
    if (!Array.isArray(order.status_history)) return null;
    const found = order.status_history.find((h) => h.status === stepKey);
    return found ? found.time : null;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-[#0B5D8F] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
              <span>● REAL-TIME ORDER TRACKING</span>
            </div>
            <h3 className="text-lg font-bold mt-0.5 flex items-center gap-2.5">
              <span>{order.order_code}</span>
              <span
                className={`text-[11px] px-2.5 py-0.5 rounded-full border font-semibold ${getStatusBadgeStyle(
                  order.status
                )}`}
              >
                {order.status}
              </span>
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
          >
            ✕
          </button>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-5">
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-slate-400 block">Pelanggan</span>
              <span className="font-semibold text-slate-800">{order.customer_name}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Telepon</span>
              <span className="font-semibold text-slate-800">{order.customer_phone}</span>
            </div>
            <div className="col-span-2">
              <span className="text-slate-400 block">Rincian Layanan & Jadwal</span>
              <span className="font-semibold text-slate-800">
                {order.summary_text} · {order.date_label} ({order.pickup_schedule})
              </span>
            </div>
            {order.pickup_address && (
              <div className="col-span-2">
                <span className="text-slate-400 block">Alamat Penjemputan</span>
                <span className="text-slate-700">{order.pickup_address}</span>
              </div>
            )}
            <div className="col-span-2 pt-2 border-t border-slate-200 flex items-center justify-between">
              <span
                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                  order.payment_status === 'Lunas'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}
              >
                {order.payment_status}
              </span>
              <span className="text-base font-extrabold text-slate-900">
                {formatRupiah(order.total_price)}
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Progres Pengerjaan Cucian (Live)
            </h4>

            {isCancelled ? (
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 text-rose-700 text-xs">
                <div className="font-bold">Pesanan Dibatalkan</div>
                <p className="mt-0.5">Pesanan ini telah dibatalkan oleh pihak laundry.</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {PROGRESS_STEPS.map((step, index) => {
                  const isCompleted = currentStepIndex >= index;
                  const isCurrent = currentStepIndex === index;
                  const stepTime = getStepTime(step.key);

                  return (
                    <div
                      key={step.key}
                      className={`p-3 rounded-xl border flex items-start gap-3 transition-all ${
                        isCurrent
                          ? 'border-[#0B5D8F] bg-sky-50/50 shadow-sm'
                          : isCompleted
                          ? 'border-emerald-200 bg-emerald-50/20'
                          : 'border-slate-200 bg-white opacity-60'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                          isCurrent
                            ? 'bg-[#0B5D8F] text-white'
                            : isCompleted
                            ? 'bg-emerald-500 text-white'
                            : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {isCompleted ? '✓' : index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900">{step.label}</span>
                          {stepTime && (
                            <span className="text-[10px] font-medium text-slate-400">
                              {stepTime}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

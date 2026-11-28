import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShirtIcon } from '../../components/Icons';

export default function ResetPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F8FA] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="text-center mb-5">
          <div className="w-11 h-11 rounded-2xl bg-[#0B5D8F] text-white flex items-center justify-center mx-auto mb-3">
            <ShirtIcon className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-extrabold text-slate-900">Reset password</h1>
          <p className="text-xs text-slate-500 mt-1">We'll send you a link to reset it</p>
        </div>

        {sent ? (
          <div className="text-center text-xs text-emerald-700 bg-emerald-50 p-3 rounded-xl">
            Tautan reset password telah dikirim ke email Anda.
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-4 text-xs"
          >
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email address</label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#0B5D8F] hover:bg-[#094E78] text-white font-bold py-2.5 rounded-xl"
            >
              Send reset link
            </button>
          </form>
        )}

        <div className="mt-5 text-center text-xs">
          <Link to="/login" className="text-[#0B5D8F] font-bold hover:underline">
            ← Back to log in
          </Link>
        </div>
      </div>
    </div>
  );
}

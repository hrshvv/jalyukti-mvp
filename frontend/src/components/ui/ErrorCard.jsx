import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function ErrorCard({ message = "Failed to load data.", onRetry }) {
  return (
    <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 sm:p-5 text-rose-700 flex items-center justify-between flex-wrap gap-3 my-6 shadow-sm">
      <div className="flex items-center gap-2.5">
        <AlertTriangle size={20} className="text-rose-600 shrink-0" />
        <span className="text-xs sm:text-sm font-semibold">{message}</span>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-white hover:bg-rose-100/50 border border-rose-200 text-rose-700 px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 transition-colors"
        >
          <RefreshCw size={13} /> Retry
        </button>
      )}
    </div>
  );
}

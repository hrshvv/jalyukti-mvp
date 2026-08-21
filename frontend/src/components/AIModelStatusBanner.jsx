import React from 'react';
import { Cpu, RefreshCw } from 'lucide-react';

export default function AIModelStatusBanner({ districtName, onRerun }) {
  return (
    <div className="bg-gradient-to-r from-white to-emerald-50/70 border border-emerald-500/25 rounded-2xl p-3.5 sm:p-4 mb-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 sm:gap-4 shadow-sm">
      {/* Left: AI Status & Summary */}
      <div className="flex items-center gap-3">
        <div className="bg-emerald-50 border border-emerald-200 p-2 rounded-xl text-emerald-600 shrink-0">
          <Cpu size={20} />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs sm:text-sm font-bold text-emerald-950">
              AI Hydrogeological & Crop Intelligence
            </span>
            <span className="bg-emerald-100/70 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md text-[10px] font-black inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
              ANALYSIS COMPLETE
            </span>
          </div>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
            Tailored crop diversification, water savings, and 500m recharge feasibility for {districtName}
          </p>
        </div>
      </div>

      {/* Center / Right: Metrics & Re-analyze Action */}
      <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap w-full md:w-auto justify-between md:justify-end">
        <div className="flex gap-1.5 sm:gap-2 text-[11px] sm:text-xs flex-wrap">
          <div className="bg-white px-2.5 py-1 rounded-lg border border-slate-200">
            <span className="text-slate-500">Confidence: </span>
            <strong className="text-emerald-700 font-bold">95.2%</strong>
          </div>
          <div className="bg-white px-2.5 py-1 rounded-lg border border-slate-200">
            <span className="text-slate-500">Sat Res: </span>
            <strong className="text-sky-700 font-bold">30m / 250m</strong>
          </div>
          <div className="bg-white px-2.5 py-1 rounded-lg border border-slate-200 hidden sm:block">
            <span className="text-slate-500">Span: </span>
            <strong className="text-slate-900 font-bold">14 Yrs</strong>
          </div>
        </div>

        {onRerun && (
          <button
            onClick={onRerun}
            className="inline-flex items-center gap-1.5 bg-white hover:bg-emerald-600 text-emerald-800 hover:text-white border border-emerald-300 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0"
          >
            <RefreshCw size={12} />
            <span>Re-analyze</span>
          </button>
        )}
      </div>
    </div>
  );
}

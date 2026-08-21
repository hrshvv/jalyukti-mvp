import React from 'react';
import { Waves, TrendingDown, CloudRain, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function OverviewCards({ data }) {
  if (!data) return null;

  const isHighStress = data.groundwater_stress === 'Over-exploited' || data.groundwater_stress === 'Critical';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
      {/* Card 1: Water Level Depth */}
      <div className="bg-white border border-emerald-500/20 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Groundwater Level
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl sm:text-3xl font-black text-emerald-700">
                {data.groundwater_level_mbgl}
              </span>
              <span className="text-xs text-slate-500 font-semibold">meters bgl</span>
            </div>
          </div>
          <div className="bg-emerald-50 p-2.5 rounded-xl text-emerald-600">
            <Waves size={20} />
          </div>
        </div>
        <div className={`text-xs flex items-center gap-1.5 font-bold ${isHighStress ? 'text-rose-600' : 'text-emerald-700'}`}>
          {isHighStress ? <AlertTriangle size={14} /> : <CheckCircle2 size={14} />}
          <span>{isHighStress ? 'Below critical threshold (>20m)' : 'Within manageable depth'}</span>
        </div>
      </div>

      {/* Card 2: Annual Rate of Fall */}
      <div className="bg-white border border-emerald-500/20 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Rate of Depletion
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl sm:text-3xl font-black text-rose-600">
                -{data.annual_decline_m}
              </span>
              <span className="text-xs text-slate-500 font-semibold">m / year</span>
            </div>
          </div>
          <div className="bg-rose-50 p-2.5 rounded-xl text-rose-600">
            <TrendingDown size={20} />
          </div>
        </div>
        <div className="text-xs text-slate-500">
          Extraction exceeds natural monsoon recharge by ~160%
        </div>
      </div>

      {/* Card 3: CGWB Block Exploitation */}
      <div className="bg-white border border-emerald-500/20 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Assessment Units
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl sm:text-3xl font-black text-amber-700">
                {data.cgwb_blocks.over_exploited} / {data.cgwb_blocks.total}
              </span>
              <span className="text-xs text-slate-500 font-semibold">blocks</span>
            </div>
          </div>
          <div className="bg-amber-50 p-2.5 rounded-xl text-amber-600">
            <AlertTriangle size={20} />
          </div>
        </div>
        <div className="text-xs text-slate-600">
          <strong className="text-amber-700">{data.cgwb_blocks.pct_overexploited}%</strong> of blocks Over-exploited
        </div>
      </div>

      {/* Card 4: Rainfall */}
      <div className="bg-white border border-emerald-500/20 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Annual Rainfall
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl sm:text-3xl font-black text-teal-700">
                {data.annual_rainfall_mm}
              </span>
              <span className="text-xs text-slate-500 font-semibold">mm / year</span>
            </div>
          </div>
          <div className="bg-teal-50 p-2.5 rounded-xl text-teal-600">
            <CloudRain size={20} />
          </div>
        </div>
        <div className="text-xs text-slate-500">
          NASA POWER Agroclimatology historical average
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function QuickStartDistricts() {
  const navigate = useNavigate();

  const featured = [
    {
      id: 'sangrur',
      name: 'Sangrur',
      state: 'Punjab',
      stress: 'Over-exploited',
      depth: '32.4m',
      rate: '-0.95 m/yr',
      crop: 'Paddy -> Maize/Moong',
      badgeClass: 'badge-over-exploited',
      tag: 'Critical Priority'
    },
    {
      id: 'kurukshetra',
      name: 'Kurukshetra',
      state: 'Haryana',
      stress: 'Over-exploited',
      depth: '29.8m',
      rate: '-0.85 m/yr',
      crop: 'Paddy -> Bajra/Maize',
      badgeClass: 'badge-over-exploited',
      tag: '₹17,500/ha Subsidy'
    },
    {
      id: 'bathinda',
      name: 'Bathinda',
      state: 'Punjab',
      stress: 'Semi-critical',
      depth: '14.2m',
      rate: '-0.38 m/yr',
      crop: 'Cotton / DSR Paddy',
      badgeClass: 'badge-semi-critical',
      tag: 'Cotton Belt'
    },
    {
      id: 'panchkula',
      name: 'Panchkula',
      state: 'Haryana',
      stress: 'Safe',
      depth: '8.4m',
      rate: '-0.05 m/yr',
      crop: 'Diverse Horticulture',
      badgeClass: 'badge-safe',
      tag: 'Healthy Aquifer'
    }
  ];

  return (
    <div className="bg-white border border-emerald-500/20 rounded-2xl p-4 sm:p-6 shadow-sm mb-6 sm:mb-8">
      <div className="flex justify-between items-start sm:items-center flex-wrap gap-2 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-black uppercase">
              QUICK TEST
            </span>
            <h3 className="text-sm sm:text-base font-bold text-emerald-950">
              Try Sample District Profiles (1-Click)
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Click any featured district below to see live crop optimization and artificial recharge maps:
          </p>
        </div>
      </div>

      {/* District Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {featured.map(item => (
          <div
            key={item.id}
            onClick={() => navigate(`/district/${item.id}`)}
            className="bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-500/50 rounded-xl p-3.5 sm:p-4 cursor-pointer transition-all shadow-sm hover:shadow hover:-translate-y-0.5 group"
          >
            <div className="flex justify-between items-center mb-1.5">
              <h4 className="text-sm sm:text-base font-bold text-emerald-950 group-hover:text-emerald-700 transition-colors">
                {item.name}
              </h4>
              <span className="text-[11px] text-slate-500 font-semibold">
                {item.state}
              </span>
            </div>

            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className={`badge ${item.badgeClass} text-[10px] px-1.5 py-0.5`}>
                {item.stress}
              </span>
              <span className="text-[11px] text-emerald-700 font-bold">
                {item.tag}
              </span>
            </div>

            <div className="flex justify-between text-xs text-slate-500 border-t border-slate-200/80 pt-2 mb-2">
              <span>Depth: <strong className="text-emerald-700">{item.depth}</strong></span>
              <span>Fall: <strong className="text-rose-600">{item.rate}</strong></span>
            </div>

            <div className="text-xs text-slate-700 flex items-center justify-between">
              <span className="truncate pr-1 font-medium">{item.crop}</span>
              <ArrowRight size={13} className="text-emerald-600 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Sprout, Droplet, Award, Sparkles, Cpu } from 'lucide-react';

export default function CropRecommendation({ data, onCropChange }) {
  const [selectedCropId, setSelectedCropId] = useState(data?.recommendations?.[0]?.id || null);

  if (!data) return null;

  const activeRec = data.recommendations.find(r => r.id === selectedCropId) || data.recommendations[0];

  return (
    <div className="bg-white border border-emerald-500/20 rounded-2xl p-4 sm:p-6 mb-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="bg-emerald-50 p-2 rounded-xl text-emerald-600">
              <Sprout size={20} />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-emerald-950">
              AI Crop Diversification & Water-Saving Engine
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            AI-driven high-margin crop alternatives and subsidy calculations for {data.district_name}, {data.state}.
          </p>
        </div>

        {/* Current Crop Switcher */}
        <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-300 w-full sm:w-auto">
          <span className="text-[11px] text-slate-500 font-bold uppercase shrink-0">
            Current Crop:
          </span>
          <select
            value={data.current_crop.id}
            onChange={(e) => onCropChange && onCropChange(e.target.value)}
            className="bg-transparent border-none text-emerald-700 font-extrabold text-xs sm:text-sm outline-none cursor-pointer w-full sm:w-auto"
          >
            <option value="paddy_non_basmati" className="bg-white text-slate-900">Paddy (Non-Basmati / PR)</option>
            <option value="paddy_basmati" className="bg-white text-slate-900">Paddy (Basmati)</option>
          </select>
        </div>
      </div>

      {/* AI Decision Weights Chip Bar */}
      <div className="flex items-center gap-2 bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 mb-5 text-xs text-emerald-900 font-medium flex-wrap">
        <div className="flex items-center gap-1.5 text-emerald-700 font-extrabold shrink-0">
          <Cpu size={15} /> AI CRITERIA:
        </div>
        <span>Water Footprint (35%) • Net Farmer Profit (30%) • State Subsidy Boost (20%) • Soil Suitability (15%)</span>
      </div>

      {/* Current Crop Baseline Stats */}
      <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <span className="text-[11px] text-rose-700 font-bold uppercase tracking-wider block">
            Current Baseline Benchmark
          </span>
          <h4 className="text-base sm:text-lg font-black text-rose-950 mt-0.5">
            {data.current_crop.name}
          </h4>
        </div>
        <div className="flex flex-wrap gap-4 sm:gap-6">
          <div>
            <span className="text-xs text-rose-800 font-semibold block">Water Requirement</span>
            <strong className="text-rose-600 text-sm sm:text-base font-black">{data.current_crop.water_req_mm} mm</strong>
          </div>
          <div>
            <span className="text-xs text-slate-500 font-semibold block">Net Farmer Return</span>
            <strong className="text-slate-900 text-sm sm:text-base font-black">₹{data.current_crop.profit_per_ha.toLocaleString()} / ha</strong>
          </div>
          <div>
            <span className="text-xs text-slate-500 font-semibold block">Govt MSP</span>
            <strong className="text-slate-900 text-sm sm:text-base font-black">₹{data.current_crop.msp_per_quintal} / qtl</strong>
          </div>
        </div>
      </div>

      {/* Candidate Alternatives Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-5">
        {data.recommendations.map((rec, idx) => {
          const isSelected = rec.id === (activeRec ? activeRec.id : null);
          return (
            <div
              key={rec.id}
              onClick={() => setSelectedCropId(rec.id)}
              className={`rounded-2xl p-4 sm:p-5 cursor-pointer transition-all relative ${
                isSelected
                  ? 'bg-emerald-50/80 border-2 border-emerald-600 shadow-md shadow-emerald-700/10'
                  : 'bg-white border border-slate-200 hover:border-emerald-400 hover:bg-slate-50/50 shadow-sm'
              }`}
            >
              {idx === 0 && (
                <div className="absolute -top-2.5 right-3.5 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Sparkles size={10} /> TOP AI RECOMMENDATION
                </div>
              )}

              <div className="flex justify-between items-center mb-2.5">
                <h4 className="text-base font-bold text-emerald-950">
                  {rec.name}
                </h4>
                <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-lg text-xs font-black">
                  {rec.suitability_score}/100
                </div>
              </div>

              {/* Water & Profit Badges */}
              <div className="flex gap-2 flex-wrap mb-3">
                <span className="bg-emerald-100/70 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md text-xs font-bold flex items-center gap-1">
                  <Droplet size={12} className="text-emerald-600" /> Save {rec.water_saving_pct}% Water
                </span>

                {rec.subsidy_applied > 0 && (
                  <span className="badge badge-subsidy text-[11px] py-0.5">
                    <Award size={11} /> +₹{rec.subsidy_applied.toLocaleString()} Subsidy
                  </span>
                )}
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
                <div>Water: <strong className="text-sky-700 font-bold">{rec.water_req_mm} mm</strong></div>
                <div>Net Margin: <strong className="text-emerald-800 font-bold">₹{rec.profit_per_ha.toLocaleString()}</strong></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Crop Explainability Box */}
      {activeRec && (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-2">
            <Award size={18} className="text-emerald-600" />
            <h4 className="text-xs sm:text-sm font-bold text-emerald-950">
              AI Recommendation Rationale: {activeRec.name}
            </h4>
          </div>
          <ul className="space-y-1.5 pl-5 list-disc text-xs sm:text-sm text-slate-700 leading-relaxed">
            {activeRec.reasoning.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

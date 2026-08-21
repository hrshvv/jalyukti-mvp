import React from 'react';
import {
  Sprout,
  Droplets,
  ShieldAlert,
  ArrowRight,
  TrendingDown,
  Award,
  CheckCircle2,
  MapPin
} from 'lucide-react';

export default function HeroSection({ selectedState, onStateChange, summaryData, onExploreMap }) {
  const overExploited = summaryData?.over_exploited_count ?? 32;
  const totalDistricts = summaryData?.total_districts ?? 45;
  const avgDepth = summaryData?.avg_gw_depth_mbgl ?? 22.4;
  const avgDecline = summaryData?.avg_annual_decline_m ?? 0.62;

  const scrollToMap = () => {
    if (onExploreMap) {
      onExploreMap();
    } else {
      const el = document.getElementById('regional-map-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-br from-white via-emerald-50/50 to-teal-50/40 border border-emerald-500/25 shadow-xl shadow-emerald-950/5 p-5 sm:p-8 md:p-10 mb-6 sm:mb-8 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 left-1/5 w-64 h-64 rounded-full bg-teal-400/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 gap-6 sm:gap-8">
        {/* Top Tag & Header Row */}
        <div className="max-w-4xl">
          {/* Top Pill Badges */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap mb-3 sm:mb-4">
            <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1 rounded-full text-[11px] sm:text-xs font-black tracking-wide">
              <Sprout size={14} className="text-emerald-600" />
              AI GROUNDWATER & CROP RESILIENCE PLATFORM
            </span>

            <span className="inline-flex items-center gap-1.5 bg-rose-50 border border-rose-200 text-rose-700 px-3 py-1 rounded-full text-[11px] sm:text-xs font-black">
              <ShieldAlert size={14} className="text-rose-600" />
              32 CRITICAL DISTRICTS
            </span>

            <span className="text-xs text-slate-500 font-semibold">
              CGWB 2024 • NASA POWER • SoilGrids 250m
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-emerald-950 tracking-tight leading-tight mb-3 sm:mb-4">
            Restoring Subsurface Aquifers.{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Breaking the Paddy-Wheat Monoculture.
            </span>
          </h1>

          {/* Conversational Explanation */}
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5 max-w-3xl">
            <strong>What is JalYukti?</strong> Groundwater in Punjab and Haryana is dropping by up to 1 meter per year due to water-intensive flood-irrigated Paddy. <strong>JalYukti is an AI platform</strong> that helps policymakers and farmers switch to high-profit alternative crops (Maize, Cotton, Pulses) with state subsidies up to <strong>₹17,500/ha</strong> and locate optimal <strong>artificial recharge structures</strong>.
          </p>

          {/* State Switcher & Action Buttons */}
          <div className="flex items-center gap-3 flex-wrap">
            {onStateChange && (
              <div className="inline-flex bg-white border border-emerald-500/25 rounded-xl p-1 shadow-sm">
                {[
                  { id: 'all', label: 'All Districts (45)' },
                  { id: 'Punjab', label: 'Punjab (23)' },
                  { id: 'Haryana', label: 'Haryana (22)' }
                ].map(tab => {
                  const isActive = selectedState === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => onStateChange(tab.id)}
                      className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-sm shadow-emerald-700/30'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}

            <button
              onClick={scrollToMap}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-sm shadow-emerald-600/30 transition-all active:scale-98 cursor-pointer"
            >
              <MapPin size={16} />
              <span>Explore Interactive Map</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Dynamic Metric Cards Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {/* Stat 1: Over-Exploited */}
          <div className="bg-white border border-rose-200 rounded-2xl p-4 sm:p-5 shadow-sm flex items-start gap-3.5">
            <div className="bg-rose-50 p-2.5 rounded-xl text-rose-600 shrink-0">
              <ShieldAlert size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Over-Exploited Zones
              </span>
              <div className="text-xl sm:text-2xl font-black text-rose-600 mt-0.5 leading-tight">
                {overExploited} <span className="text-xs sm:text-sm text-slate-500 font-semibold">/ {totalDistricts}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Extraction exceeds natural recharge
              </p>
            </div>
          </div>

          {/* Stat 2: Average Aquifer Depth */}
          <div className="bg-white border border-emerald-200 rounded-2xl p-4 sm:p-5 shadow-sm flex items-start gap-3.5">
            <div className="bg-emerald-50 p-2.5 rounded-xl text-emerald-600 shrink-0">
              <Droplets size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Avg Water Depth
              </span>
              <div className="text-xl sm:text-2xl font-black text-emerald-700 mt-0.5 leading-tight">
                {avgDepth} <span className="text-xs sm:text-sm text-slate-500 font-semibold">m bgl</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Reaching critical bedrock depth
              </p>
            </div>
          </div>

          {/* Stat 3: Rate of Depletion */}
          <div className="bg-white border border-amber-200 rounded-2xl p-4 sm:p-5 shadow-sm flex items-start gap-3.5">
            <div className="bg-amber-50 p-2.5 rounded-xl text-amber-600 shrink-0">
              <TrendingDown size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Avg Depletion Rate
              </span>
              <div className="text-xl sm:text-2xl font-black text-amber-700 mt-0.5 leading-tight">
                -{avgDecline} <span className="text-xs sm:text-sm text-slate-500 font-semibold">m / yr</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Annual water table drop
              </p>
            </div>
          </div>

          {/* Stat 4: Water Saving Potential */}
          <div className="bg-white border border-teal-200 rounded-2xl p-4 sm:p-5 shadow-sm flex items-start gap-3.5">
            <div className="bg-teal-50 p-2.5 rounded-xl text-teal-600 shrink-0">
              <Award size={22} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Diversification Gain
              </span>
              <div className="text-xl sm:text-2xl font-black text-teal-700 mt-0.5 leading-tight">
                Up to 65%
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Irrigation reduction + subsidies
              </p>
            </div>
          </div>
        </div>

        {/* Feature Highlights Ticker */}
        <div className="border-t border-emerald-500/15 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
            <span><strong>Multi-Layer GIS:</strong> 500m soil permeability, slope & runoff overlay</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
            <span><strong>Policy Subsidy Engine:</strong> <em>Mera Pani Meri Virasat</em> & PAU incentives</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
            <span><strong>10-Year OLS Forecaster:</strong> Baseline vs. JalYukti intervention scenarios</span>
          </div>
        </div>
      </div>
    </section>
  );
}

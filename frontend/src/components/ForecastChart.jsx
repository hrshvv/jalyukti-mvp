import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from 'recharts';
import { TrendingUp, Activity, Lightbulb } from 'lucide-react';

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 backdrop-blur-sm border border-emerald-500/30 rounded-xl p-3 shadow-lg text-xs space-y-1">
        <div className="font-bold text-emerald-950 mb-1.5">Year {label}</div>
        {payload.map((p, i) => {
          if (p.value === null || p.value === undefined) return null;
          return (
            <div key={i} className="flex items-center gap-2 text-xs">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
              <span className="text-slate-600 font-medium">{p.name}:</span>
              <strong className="text-slate-900">{p.value} mbgl</strong>
            </div>
          );
        })}
      </div>
    );
  }
  return null;
}

export default function ForecastChart({ data }) {
  const [showConfidence, setShowConfidence] = useState(true);

  if (!data) return null;

  return (
    <div className="bg-white border border-emerald-500/20 rounded-2xl p-4 sm:p-6 mb-6 shadow-sm">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="bg-emerald-50 p-2 rounded-xl text-emerald-600">
              <TrendingUp size={20} />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-emerald-950">
              10-Year Subsurface Aquifer Trajectory & Forecast
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            AI statistical projection comparing baseline depletion vs. JalYukti intervention scenarios (2024–2034).
          </p>
        </div>

        {/* Confidence Band Toggle */}
        <button
          onClick={() => setShowConfidence(!showConfidence)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer w-full sm:w-auto ${
            showConfidence
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
          }`}
        >
          {showConfidence ? '✓ 95% Confidence Band Visible' : 'Show 95% Confidence Band'}
        </button>
      </div>

      {/* Plain English Guide Bar */}
      <div className="flex items-center gap-2 bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 mb-4 text-xs text-emerald-900 font-medium">
        <Lightbulb size={16} className="text-emerald-600 shrink-0" />
        <span>
          <strong>How to read this chart:</strong> The <strong>Red Dashed Line</strong> shows rapid water table collapse if no action is taken. The <strong>Green Solid Line</strong> shows how water levels stabilize when farmers diversify crops and build recharge structures.
        </span>
      </div>

      {/* Impact Metric Banner */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4 mb-5">
        <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-slate-200/80">
          <span className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider block">2024 Depth</span>
          <div className="text-lg sm:text-2xl font-black text-sky-700 mt-0.5">
            {data.impact_summary.current_depth_mbgl} m
          </div>
        </div>
        <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-slate-200/80">
          <span className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider block">2034 Trend</span>
          <div className="text-lg sm:text-2xl font-black text-rose-600 mt-0.5">
            {data.impact_summary.projected_baseline_depth_mbgl} m
          </div>
        </div>
        <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-slate-200/80">
          <span className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider block">2034 JalYukti</span>
          <div className="text-lg sm:text-2xl font-black text-emerald-700 mt-0.5">
            {data.impact_summary.projected_intervention_depth_mbgl} m
          </div>
        </div>
        <div className="bg-emerald-50 p-2.5 sm:p-3 rounded-xl border border-emerald-200">
          <span className="text-[10px] sm:text-xs text-emerald-800 font-bold uppercase tracking-wider block">
            Water Saved
          </span>
          <div className="text-lg sm:text-2xl font-black text-emerald-950 mt-0.5">
            +{data.impact_summary.water_table_depth_saved_meters} m
          </div>
        </div>
      </div>

      {/* Recharts Canvas */}
      <div className="h-[280px] sm:h-[340px] md:h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data.chart_data}
            margin={{ top: 10, right: 15, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="year"
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
            />
            <YAxis
              stroke="#64748b"
              fontSize={11}
              reversed={true}
              domain={['auto', 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: '0.75rem', paddingTop: '10px', color: '#334155' }}
            />

            {showConfidence && (
              <Area
                type="monotone"
                dataKey="confidenceUpper"
                stroke="transparent"
                fill="rgba(225, 29, 72, 0.08)"
                name="95% Confidence Interval"
              />
            )}

            {/* Historical Series */}
            <Line
              type="monotone"
              dataKey="historical"
              stroke="#0284c7"
              strokeWidth={3}
              dot={{ r: 3, fill: '#0284c7' }}
              name="Historical Records"
            />

            {/* Baseline Scenario */}
            <Line
              type="monotone"
              dataKey="baseline"
              stroke="#e11d48"
              strokeWidth={2.5}
              strokeDasharray="5 5"
              dot={{ r: 3.5, fill: '#e11d48' }}
              name="No Action / BAU"
            />

            {/* Intervention Scenario */}
            <Line
              type="monotone"
              dataKey="intervention"
              stroke="#059669"
              strokeWidth={3.5}
              dot={{ r: 4, fill: '#059669' }}
              name="JalYukti Interventions"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Model Transparency Note */}
      <div className="mt-4 p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-center gap-2">
        <Activity size={15} className="text-emerald-600 shrink-0" />
        <span>
          Confidence: <strong>95%</strong> | Annual Fall: <strong>{data.impact_summary.annual_decline_rate_m} m/yr</strong> | Restoration Potential: <strong>+{data.assumptions.combined_annual_restoration_m_yr} m/yr</strong>.
        </span>
      </div>
    </div>
  );
}

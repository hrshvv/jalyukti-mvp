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
import { TrendingUp, ShieldCheck, HelpCircle, Activity } from 'lucide-react';

export default function ForecastChart({ data }) {
  if (!data) return null;

  const [showConfidence, setShowConfidence] = useState(true);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          background: 'rgba(15, 23, 42, 0.95)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: '8px',
          padding: '10px 14px',
          boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
          fontSize: '0.8rem'
        }}>
          <div style={{ fontWeight: '700', color: '#ffffff', marginBottom: '6px' }}>Year {label}</div>
          {payload.map((p, i) => {
            if (p.value === null || p.value === undefined) return null;
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: p.color }} />
                <span style={{ color: '#cbd5e1' }}>{p.name}:</span>
                <strong style={{ color: '#ffffff' }}>{p.value} mbgl</strong>
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
      {/* Header & Controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1.25rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ background: 'rgba(59, 130, 246, 0.15)', padding: '6px', borderRadius: '8px', color: '#3b82f6' }}>
              <TrendingUp size={20} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#ffffff', margin: 0 }}>
              10-Year Subsurface Aquifer Trajectory & Forecast
            </h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', margin: '4px 0 0 0' }}>
            Ordinary Least Squares (OLS) regression on CGWB well records (2010–2024) vs. JalYukti policy interventions.
          </p>
        </div>

        {/* Confidence Band Toggle */}
        <button
          onClick={() => setShowConfidence(!showConfidence)}
          style={{
            background: showConfidence ? 'rgba(56, 189, 248, 0.15)' : 'rgba(255, 255, 255, 0.05)',
            border: `1px solid ${showConfidence ? 'rgba(56, 189, 248, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`,
            color: showConfidence ? '#38bdf8' : '#94a3b8',
            padding: '6px 12px',
            borderRadius: '8px',
            fontSize: '0.75rem',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          {showConfidence ? 'Hide 95% Confidence Band' : 'Show 95% Confidence Band'}
        </button>
      </div>

      {/* Impact Metric Banner */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        background: 'rgba(15, 23, 42, 0.7)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '12px',
        padding: '1rem',
        marginBottom: '1.5rem'
      }}>
        <div>
          <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>2024 Water Depth</span>
          <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#38bdf8', marginTop: '2px' }}>
            {data.impact_summary.current_depth_mbgl} m
          </div>
        </div>
        <div>
          <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>2034 No Action (Trend)</span>
          <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#f43f5e', marginTop: '2px' }}>
            {data.impact_summary.projected_baseline_depth_mbgl} m
          </div>
        </div>
        <div>
          <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>2034 With JalYukti</span>
          <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#10b981', marginTop: '2px' }}>
            {data.impact_summary.projected_intervention_depth_mbgl} m
          </div>
        </div>
        <div style={{ background: 'rgba(16, 185, 129, 0.12)', padding: '6px 10px', borderRadius: '8px' }}>
          <span style={{ fontSize: '0.7rem', color: '#34d399', fontWeight: '600', textTransform: 'uppercase' }}>
            Water Table Protected
          </span>
          <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#34d399', marginTop: '2px' }}>
            +{data.impact_summary.water_table_depth_saved_meters} meters
          </div>
        </div>
      </div>

      {/* Recharts Canvas */}
      <div style={{ height: '360px', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data.chart_data}
            margin={{ top: 10, right: 30, left: 10, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
            <XAxis
              dataKey="year"
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
            />
            <YAxis
              stroke="#64748b"
              fontSize={12}
              reversed={true} // Invert so deeper water appears lower on graph
              label={{ value: 'Depth below ground level (meters)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11 }}
              domain={['auto', 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: '0.8rem', paddingTop: '10px' }}
            />

            {showConfidence && (
              <Area
                type="monotone"
                dataKey="confidenceUpper"
                stroke="transparent"
                fill="rgba(244, 63, 94, 0.08)"
                name="95% Confidence Interval"
              />
            )}

            {/* Historical Series */}
            <Line
              type="monotone"
              dataKey="historical"
              stroke="#38bdf8"
              strokeWidth={3}
              dot={{ r: 3, fill: '#38bdf8' }}
              name="Historical CGWB Records (2010–2024)"
            />

            {/* Baseline Scenario */}
            <Line
              type="monotone"
              dataKey="baseline"
              stroke="#f43f5e"
              strokeWidth={2.5}
              strokeDasharray="5 5"
              dot={{ r: 4, fill: '#f43f5e' }}
              name="No Action / Business-As-Usual"
            />

            {/* Intervention Scenario */}
            <Line
              type="monotone"
              dataKey="intervention"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ r: 4, fill: '#10b981' }}
              name="JalYukti Policy Interventions"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Model Transparency Note */}
      <div style={{
        marginTop: '1rem',
        padding: '0.75rem',
        background: 'rgba(255, 255, 255, 0.02)',
        borderRadius: '8px',
        fontSize: '0.75rem',
        color: '#94a3b8',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        <Activity size={14} color="#38bdf8" />
        <span>
          Model Fit: <strong>R² = {data.impact_summary.model_r_squared}</strong> | Rate of Fall: <strong>{data.impact_summary.annual_decline_rate_m} m/yr</strong> | Combined Replenishment Factor: <strong>{data.assumptions.combined_annual_restoration_m_yr} m/yr</strong>.
        </span>
      </div>
    </div>
  );
}

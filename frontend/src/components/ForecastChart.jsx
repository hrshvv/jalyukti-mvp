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
      <div style={{
        background: 'rgba(255, 255, 255, 0.98)',
        border: '1px solid rgba(16, 185, 129, 0.3)',
        borderRadius: '12px',
        padding: '12px 16px',
        boxShadow: '0 8px 24px rgba(6, 78, 59, 0.12)',
        fontSize: '0.82rem'
      }}>
        <div style={{ fontWeight: '800', color: '#064e3b', marginBottom: '8px' }}>Year {label}</div>
        {payload.map((p, i) => {
          if (p.value === null || p.value === undefined) return null;
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: p.color }} />
              <span style={{ color: '#475569', fontWeight: '500' }}>{p.name}:</span>
              <strong style={{ color: '#0f172a' }}>{p.value} mbgl</strong>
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
    <div className="glass-panel" style={{ padding: '1.75rem', marginBottom: '1.75rem', background: '#ffffff' }}>
      {/* Header & Controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ background: '#ecfdf5', padding: '8px', borderRadius: '10px', color: '#059669' }}>
              <TrendingUp size={22} />
            </div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
              10-Year Subsurface Aquifer Trajectory & Forecast
            </h3>
          </div>
          <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '4px 0 0 0' }}>
            Ordinary Least Squares (OLS) regression on CGWB well records (2010–2024) vs. JalYukti policy interventions.
          </p>
        </div>

        {/* Confidence Band Toggle */}
        <button
          onClick={() => setShowConfidence(!showConfidence)}
          style={{
            background: showConfidence ? '#ecfdf5' : '#ffffff',
            border: `1px solid ${showConfidence ? '#a7f3d0' : '#cbd5e1'}`,
            color: showConfidence ? '#047857' : '#64748b',
            padding: '7px 14px',
            borderRadius: '10px',
            fontSize: '0.8rem',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          {showConfidence ? '✓ 95% Confidence Band Visible' : 'Show 95% Confidence Band'}
        </button>
      </div>

      {/* Plain English Guide Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: '#f0fdf4',
        border: '1px solid #a7f3d0',
        borderRadius: '10px',
        padding: '8px 14px',
        marginBottom: '1.25rem',
        fontSize: '0.82rem',
        color: '#065f46',
        fontWeight: '600'
      }}>
        <Lightbulb size={16} color="#059669" />
        <span>
          <strong>How to read this chart:</strong> The <strong>Red Dashed Line</strong> shows rapid water table collapse if no action is taken. The <strong>Green Solid Line</strong> shows how water levels stabilize when farmers diversify crops and build recharge structures.
        </span>
      </div>

      {/* Impact Metric Banner */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        background: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: '14px',
        padding: '1.25rem',
        marginBottom: '1.75rem'
      }}>
        <div>
          <span style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>2024 Water Depth</span>
          <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#0284c7', marginTop: '2px' }}>
            {data.impact_summary.current_depth_mbgl} m
          </div>
        </div>
        <div>
          <span style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>2034 No Action (Trend)</span>
          <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#e11d48', marginTop: '2px' }}>
            {data.impact_summary.projected_baseline_depth_mbgl} m
          </div>
        </div>
        <div>
          <span style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>2034 With JalYukti</span>
          <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#059669', marginTop: '2px' }}>
            {data.impact_summary.projected_intervention_depth_mbgl} m
          </div>
        </div>
        <div style={{ background: '#dcfce7', border: '1px solid #bbf7d0', padding: '10px 14px', borderRadius: '10px' }}>
          <span style={{ fontSize: '0.72rem', color: '#047857', fontWeight: '800', textTransform: 'uppercase' }}>
            Water Table Protected
          </span>
          <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#064e3b', marginTop: '2px' }}>
            +{data.impact_summary.water_table_depth_saved_meters} meters
          </div>
        </div>
      </div>

      {/* Recharts Canvas */}
      <div style={{ height: '380px', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data.chart_data}
            margin={{ top: 10, right: 30, left: 10, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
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
              label={{ value: 'Depth below ground level (meters)', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 12 }}
              domain={['auto', 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: '0.85rem', paddingTop: '14px', color: '#334155' }}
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
              dot={{ r: 3.5, fill: '#0284c7' }}
              name="Historical CGWB Records (2010–2024)"
            />

            {/* Baseline Scenario */}
            <Line
              type="monotone"
              dataKey="baseline"
              stroke="#e11d48"
              strokeWidth={2.5}
              strokeDasharray="5 5"
              dot={{ r: 4, fill: '#e11d48' }}
              name="No Action / Business-As-Usual"
            />

            {/* Intervention Scenario */}
            <Line
              type="monotone"
              dataKey="intervention"
              stroke="#059669"
              strokeWidth={3.5}
              dot={{ r: 4.5, fill: '#059669' }}
              name="JalYukti Policy Interventions"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Model Transparency Note */}
      <div style={{
        marginTop: '1.25rem',
        padding: '10px 14px',
        background: '#f0fdf4',
        border: '1px solid #dcfce7',
        borderRadius: '10px',
        fontSize: '0.8rem',
        color: '#065f46',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <Activity size={16} color="#059669" />
        <span>
          Model Fit: <strong>R² = {data.impact_summary.model_r_squared}</strong> | Rate of Fall: <strong>{data.impact_summary.annual_decline_rate_m} m/yr</strong> | Combined Replenishment Factor: <strong>{data.assumptions.combined_annual_restoration_m_yr} m/yr</strong>.
        </span>
      </div>
    </div>
  );
}

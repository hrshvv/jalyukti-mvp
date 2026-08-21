import React from 'react';
import { Waves, TrendingDown, CloudRain, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function OverviewCards({ data }) {
  if (!data) return null;

  const isHighStress = data.groundwater_stress === 'Over-exploited' || data.groundwater_stress === 'Critical';

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '1.25rem',
      marginBottom: '1.75rem'
    }}>
      {/* Card 1: Water Level Depth */}
      <div className="glass-panel" style={{ padding: '1.4rem', background: '#ffffff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '700' }}>
              Groundwater Level
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
              <span style={{ fontSize: '2rem', fontWeight: '900', color: '#047857' }}>
                {data.groundwater_level_mbgl}
              </span>
              <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>meters bgl</span>
            </div>
          </div>
          <div style={{
            background: '#ecfdf5',
            padding: '10px',
            borderRadius: '12px',
            color: '#059669'
          }}>
            <Waves size={22} />
          </div>
        </div>
        <div style={{ fontSize: '0.78rem', color: isHighStress ? '#be123c' : '#047857', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '600' }}>
          {isHighStress ? <AlertTriangle size={15} color="#e11d48" /> : <CheckCircle2 size={15} color="#059669" />}
          <span>{isHighStress ? 'Below critical aquifer threshold (>20m)' : 'Within manageable depth'}</span>
        </div>
      </div>

      {/* Card 2: Annual Rate of Fall */}
      <div className="glass-panel" style={{ padding: '1.4rem', background: '#ffffff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '700' }}>
              Rate of Depletion
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
              <span style={{ fontSize: '2rem', fontWeight: '900', color: '#e11d48' }}>
                -{data.annual_decline_m}
              </span>
              <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>m / year</span>
            </div>
          </div>
          <div style={{
            background: '#ffe4e6',
            padding: '10px',
            borderRadius: '12px',
            color: '#e11d48'
          }}>
            <TrendingDown size={22} />
          </div>
        </div>
        <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
          Extraction exceeds natural monsoon recharge by ~160%
        </div>
      </div>

      {/* Card 3: CGWB Block Exploitation */}
      <div className="glass-panel" style={{ padding: '1.4rem', background: '#ffffff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '700' }}>
              Assessment Units
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
              <span style={{ fontSize: '2rem', fontWeight: '900', color: '#d97706' }}>
                {data.cgwb_blocks.over_exploited} / {data.cgwb_blocks.total}
              </span>
              <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>blocks</span>
            </div>
          </div>
          <div style={{
            background: '#fef3c7',
            padding: '10px',
            borderRadius: '12px',
            color: '#d97706'
          }}>
            <AlertTriangle size={22} />
          </div>
        </div>
        <div style={{ fontSize: '0.78rem', color: '#334155' }}>
          <strong style={{ color: '#b45309' }}>{data.cgwb_blocks.pct_overexploited}%</strong> of district blocks Over-exploited
        </div>
      </div>

      {/* Card 4: Rainfall */}
      <div className="glass-panel" style={{ padding: '1.4rem', background: '#ffffff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '700' }}>
              Annual Rainfall
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
              <span style={{ fontSize: '2rem', fontWeight: '900', color: '#0d9488' }}>
                {data.annual_rainfall_mm}
              </span>
              <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>mm / year</span>
            </div>
          </div>
          <div style={{
            background: '#f0fdfa',
            padding: '10px',
            borderRadius: '12px',
            color: '#0d9488'
          }}>
            <CloudRain size={22} />
          </div>
        </div>
        <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
          NASA POWER Agroclimatology historical average
        </div>
      </div>
    </div>
  );
}

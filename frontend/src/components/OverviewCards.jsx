import React from 'react';
import { Waves, TrendingDown, CloudRain, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function OverviewCards({ data }) {
  if (!data) return null;

  const isHighStress = data.groundwater_stress === 'Over-exploited' || data.groundwater_stress === 'Critical';

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '1rem',
      marginBottom: '1.5rem'
    }}>
      {/* Card 1: Water Level Depth */}
      <div className="glass-panel" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '600' }}>
              Groundwater Level
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
              <span style={{ fontSize: '1.9rem', fontWeight: '800', color: '#38bdf8' }}>
                {data.groundwater_level_mbgl}
              </span>
              <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>meters bgl</span>
            </div>
          </div>
          <div style={{
            background: 'rgba(56, 189, 248, 0.15)',
            padding: '8px',
            borderRadius: '10px',
            color: '#38bdf8'
          }}>
            <Waves size={20} />
          </div>
        </div>
        <div style={{ fontSize: '0.75rem', color: isHighStress ? '#f43f5e' : '#34d399', display: 'flex', alignItems: 'center', gap: '4px' }}>
          {isHighStress ? <AlertTriangle size={14} /> : <CheckCircle2 size={14} />}
          <span>{isHighStress ? 'Below critical aquifer threshold (>20m)' : 'Within manageable depth'}</span>
        </div>
      </div>

      {/* Card 2: Annual Rate of Fall */}
      <div className="glass-panel" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '600' }}>
              Rate of Depletion
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
              <span style={{ fontSize: '1.9rem', fontWeight: '800', color: '#f43f5e' }}>
                -{data.annual_decline_m}
              </span>
              <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>m / year</span>
            </div>
          </div>
          <div style={{
            background: 'rgba(244, 63, 94, 0.15)',
            padding: '8px',
            borderRadius: '10px',
            color: '#f43f5e'
          }}>
            <TrendingDown size={20} />
          </div>
        </div>
        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
          Extraction exceeds natural monsoon recharge by ~160%
        </div>
      </div>

      {/* Card 3: CGWB Block Exploitation */}
      <div className="glass-panel" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '600' }}>
              Assessment Units
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
              <span style={{ fontSize: '1.9rem', fontWeight: '800', color: '#fbbf24' }}>
                {data.cgwb_blocks.over_exploited} / {data.cgwb_blocks.total}
              </span>
              <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>blocks</span>
            </div>
          </div>
          <div style={{
            background: 'rgba(245, 158, 11, 0.15)',
            padding: '8px',
            borderRadius: '10px',
            color: '#fbbf24'
          }}>
            <AlertTriangle size={20} />
          </div>
        </div>
        <div style={{ fontSize: '0.75rem', color: '#e2e8f0' }}>
          <strong>{data.cgwb_blocks.pct_overexploited}%</strong> of district blocks Over-exploited
        </div>
      </div>

      {/* Card 4: Rainfall */}
      <div className="glass-panel" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '600' }}>
              Annual Rainfall
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
              <span style={{ fontSize: '1.9rem', fontWeight: '800', color: '#10b981' }}>
                {data.annual_rainfall_mm}
              </span>
              <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>mm / year</span>
            </div>
          </div>
          <div style={{
            background: 'rgba(16, 185, 129, 0.15)',
            padding: '8px',
            borderRadius: '10px',
            color: '#10b981'
          }}>
            <CloudRain size={20} />
          </div>
        </div>
        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
          NASA POWER Agroclimatology historical average
        </div>
      </div>
    </div>
  );
}

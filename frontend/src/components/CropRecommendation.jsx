import React, { useState } from 'react';
import { Sprout, Droplet, Award, Sparkles, Cpu } from 'lucide-react';

export default function CropRecommendation({ data, onCropChange }) {
  const [selectedCropId, setSelectedCropId] = useState(data?.recommendations?.[0]?.id || null);

  if (!data) return null;

  const activeRec = data.recommendations.find(r => r.id === selectedCropId) || data.recommendations[0];

  return (
    <div className="glass-panel" style={{ padding: '1.75rem', marginBottom: '1.75rem', background: '#ffffff' }}>
      {/* Header */}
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
              <Sprout size={22} />
            </div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
              AI Crop Diversification & Water-Saving Engine
            </h3>
          </div>
          <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '4px 0 0 0' }}>
            AI-driven high-margin crop alternatives and subsidy calculations for {data.district_name}, {data.state}.
          </p>
        </div>

        {/* Current Crop Switcher */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: '#f8fafc',
          padding: '6px 14px',
          borderRadius: '12px',
          border: '1px solid #cbd5e1'
        }}>
          <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>
            Current Crop:
          </span>
          <select
            value={data.current_crop.id}
            onChange={(e) => onCropChange && onCropChange(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#047857',
              fontWeight: '800',
              fontSize: '0.88rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="paddy_non_basmati" style={{ background: '#ffffff', color: '#0f172a' }}>Paddy (Non-Basmati / PR)</option>
            <option value="paddy_basmati" style={{ background: '#ffffff', color: '#0f172a' }}>Paddy (Basmati)</option>
          </select>
        </div>
      </div>

      {/* AI Decision Weights Chip Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: '#f0fdf4',
        border: '1px solid #a7f3d0',
        borderRadius: '10px',
        padding: '8px 14px',
        marginBottom: '1.25rem',
        fontSize: '0.8rem',
        color: '#065f46',
        fontWeight: '600',
        flexWrap: 'wrap'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#059669', fontWeight: '800' }}>
          <Cpu size={15} /> AI EVALUATION CRITERIA:
        </div>
        <span>Water Footprint (35%) • Net Farmer Profit (30%) • State Subsidy Boost (20%) • Soil Suitability (15%)</span>
      </div>

      {/* Current Crop Baseline Stats */}
      <div style={{
        background: '#fff1f2',
        border: '1px solid #fecdd3',
        borderRadius: '14px',
        padding: '1.2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1.5rem'
      }}>
        <div>
          <span style={{ fontSize: '0.75rem', color: '#be123c', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Current Baseline Benchmark
          </span>
          <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#881337', margin: '2px 0 0 0' }}>
            {data.current_crop.name}
          </h4>
        </div>
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#9f1239', fontWeight: '600', display: 'block' }}>Water Requirement</span>
            <strong style={{ color: '#be123c', fontSize: '1.1rem', fontWeight: '800' }}>{data.current_crop.water_req_mm} mm</strong>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600', display: 'block' }}>Net Farmer Return</span>
            <strong style={{ color: '#0f172a', fontSize: '1.1rem', fontWeight: '800' }}>₹{data.current_crop.profit_per_ha.toLocaleString()} / ha</strong>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600', display: 'block' }}>Govt MSP</span>
            <strong style={{ color: '#0f172a', fontSize: '1.1rem', fontWeight: '800' }}>₹{data.current_crop.msp_per_quintal} / qtl</strong>
          </div>
        </div>
      </div>

      {/* Candidate Alternatives Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
        {data.recommendations.map((rec, idx) => {
          const isSelected = rec.id === (activeRec ? activeRec.id : null);
          return (
            <div
              key={rec.id}
              onClick={() => setSelectedCropId(rec.id)}
              style={{
                background: isSelected ? '#f0fdf4' : '#ffffff',
                border: isSelected ? '2px solid #059669' : '1px solid rgba(16, 185, 129, 0.2)',
                borderRadius: '16px',
                padding: '1.2rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                position: 'relative',
                boxShadow: isSelected ? '0 8px 20px rgba(5, 150, 105, 0.12)' : '0 2px 6px rgba(0, 0, 0, 0.02)'
              }}
              onMouseEnter={(e) => {
                if (!isSelected) e.currentTarget.style.borderColor = '#10b981';
              }}
              onMouseLeave={(e) => {
                if (!isSelected) e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.2)';
              }}
            >
              {idx === 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '14px',
                  background: 'linear-gradient(135deg, #059669, #047857)',
                  color: '#ffffff',
                  fontSize: '0.68rem',
                  fontWeight: '800',
                  padding: '3px 10px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  boxShadow: '0 2px 8px rgba(5, 150, 105, 0.35)'
                }}>
                  <Sparkles size={11} /> TOP AI RECOMMENDATION
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
                  {rec.name}
                </h4>
                <div style={{
                  background: '#ecfdf5',
                  color: '#047857',
                  border: '1px solid #a7f3d0',
                  padding: '3px 9px',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  fontWeight: '800'
                }}>
                  {rec.suitability_score}/100
                </div>
              </div>

              {/* Water & Profit Badges */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                <span style={{
                  background: '#dcfce7',
                  color: '#047857',
                  border: '1px solid #bbf7d0',
                  padding: '4px 9px',
                  borderRadius: '8px',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Droplet size={13} color="#059669" /> Save {rec.water_saving_pct}% Water
                </span>

                {rec.subsidy_applied > 0 && (
                  <span className="badge badge-subsidy">
                    <Award size={12} /> +₹{rec.subsidy_applied.toLocaleString()} Subsidy
                  </span>
                )}
              </div>

              {/* Metrics Row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.8rem', color: '#64748b' }}>
                <div>Water: <strong style={{ color: '#0284c7' }}>{rec.water_req_mm} mm</strong></div>
                <div>Net Margin: <strong style={{ color: '#064e3b' }}>₹{rec.profit_per_ha.toLocaleString()}</strong></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Crop Explainability Box */}
      {activeRec && (
        <div style={{
          background: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '14px',
          padding: '1.4rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Award size={20} color="#059669" />
            <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
              AI Recommendation Rationale: {activeRec.name}
            </h4>
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.88rem', color: '#334155', lineHeight: '1.6' }}>
            {activeRec.reasoning.map((item, i) => (
              <li key={i} style={{ marginBottom: '4px' }}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

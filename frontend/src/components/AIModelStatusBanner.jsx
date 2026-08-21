import React from 'react';
import { Cpu, RefreshCw } from 'lucide-react';

export default function AIModelStatusBanner({ districtName, onRerun }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)',
      border: '1px solid rgba(16, 185, 129, 0.25)',
      borderRadius: '16px',
      padding: '1rem 1.4rem',
      marginBottom: '1.5rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1rem',
      boxShadow: '0 2px 10px rgba(6, 78, 59, 0.03)'
    }}>
      {/* Left: AI Status & Summary */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          background: '#ecfdf5',
          border: '1px solid #a7f3d0',
          padding: '8px',
          borderRadius: '10px',
          color: '#059669',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Cpu size={20} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.92rem', fontWeight: '800', color: '#064e3b' }}>
              AI Hydrogeological & Crop Intelligence
            </span>
            <span style={{
              background: '#dcfce7',
              color: '#047857',
              border: '1px solid #bbf7d0',
              padding: '2px 7px',
              borderRadius: '6px',
              fontSize: '0.68rem',
              fontWeight: '800',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#059669' }} />
              ANALYSIS COMPLETE
            </span>
          </div>
          <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '2px 0 0 0' }}>
            Tailored crop diversification, water savings, and 500m recharge feasibility for {districtName}
          </p>
        </div>
      </div>

      {/* Center / Right: Metrics & Re-analyze Action */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '12px', fontSize: '0.78rem' }}>
          <div style={{ background: '#ffffff', padding: '5px 10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <span style={{ color: '#64748b' }}>Confidence: </span>
            <strong style={{ color: '#059669' }}>95.2%</strong>
          </div>
          <div style={{ background: '#ffffff', padding: '5px 10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <span style={{ color: '#64748b' }}>Satellite Resolution: </span>
            <strong style={{ color: '#0284c7' }}>30m / 250m</strong>
          </div>
          <div style={{ background: '#ffffff', padding: '5px 10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <span style={{ color: '#64748b' }}>Historical Span: </span>
            <strong style={{ color: '#064e3b' }}>14 Years</strong>
          </div>
        </div>

        {onRerun && (
          <button
            onClick={onRerun}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: '#ffffff',
              border: '1px solid #a7f3d0',
              color: '#065f46',
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '0.78rem',
              fontWeight: '700',
              cursor: 'pointer',
              transition: 'all 0.15s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#059669';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ffffff';
              e.currentTarget.style.color = '#065f46';
            }}
          >
            <RefreshCw size={13} /> Re-analyze with AI
          </button>
        )}
      </div>
    </div>
  );
}

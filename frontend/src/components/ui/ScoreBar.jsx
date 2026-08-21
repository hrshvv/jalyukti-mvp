import React from 'react';

export default function ScoreBar({ label, value, max = 100, color = "#059669" }) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div style={{ marginBottom: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '4px', color: '#475569', fontWeight: '500' }}>
        <span>{label}</span>
        <strong style={{ color: color, fontWeight: '700' }}>{value}/{max}</strong>
      </div>
      <div style={{
        height: '7px',
        width: '100%',
        backgroundColor: '#e2e8f0',
        borderRadius: '4px',
        overflow: 'hidden'
      }}>
        <div style={{
          height: '100%',
          width: `${percentage}%`,
          backgroundColor: color,
          borderRadius: '4px',
          transition: 'width 0.5s ease-in-out'
        }} />
      </div>
    </div>
  );
}

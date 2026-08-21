import React from 'react';

export default function ScoreBar({ label, value, max = 100, color = "#38bdf8" }) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div style={{ marginBottom: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '3px', color: '#cbd5e1' }}>
        <span>{label}</span>
        <strong style={{ color: color }}>{value}/{max}</strong>
      </div>
      <div style={{
        height: '6px',
        width: '100%',
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: '3px',
        overflow: 'hidden'
      }}>
        <div style={{
          height: '100%',
          width: `${percentage}%`,
          backgroundColor: color,
          borderRadius: '3px',
          transition: 'width 0.5s ease-in-out'
        }} />
      </div>
    </div>
  );
}

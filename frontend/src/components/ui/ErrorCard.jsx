import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function ErrorCard({ message = "Failed to load data.", onRetry }) {
  return (
    <div style={{
      background: 'rgba(244, 63, 94, 0.1)',
      border: '1px solid rgba(244, 63, 94, 0.3)',
      borderRadius: '12px',
      padding: '1.5rem',
      color: '#fda4af',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '1rem',
      margin: '1rem 0'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <AlertTriangle size={20} color="#f43f5e" />
        <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{message}</span>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          style={{
            background: 'rgba(244, 63, 94, 0.2)',
            border: '1px solid rgba(244, 63, 94, 0.4)',
            color: '#ffffff',
            padding: '6px 14px',
            borderRadius: '6px',
            fontSize: '0.8rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <RefreshCw size={14} /> Retry
        </button>
      )}
    </div>
  );
}

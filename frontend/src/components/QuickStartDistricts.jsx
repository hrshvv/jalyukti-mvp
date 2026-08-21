import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function QuickStartDistricts() {
  const navigate = useNavigate();

  const featured = [
    {
      id: 'sangrur',
      name: 'Sangrur',
      state: 'Punjab',
      stress: 'Over-exploited',
      depth: '32.4m',
      rate: '-0.95 m/yr',
      crop: 'Paddy -> Maize/Moong',
      badgeClass: 'badge-over-exploited',
      tag: 'Critical Priority'
    },
    {
      id: 'kurukshetra',
      name: 'Kurukshetra',
      state: 'Haryana',
      stress: 'Over-exploited',
      depth: '29.8m',
      rate: '-0.85 m/yr',
      crop: 'Paddy -> Bajra/Maize',
      badgeClass: 'badge-over-exploited',
      tag: '₹17,500/ha Subsidy'
    },
    {
      id: 'bathinda',
      name: 'Bathinda',
      state: 'Punjab',
      stress: 'Semi-critical',
      depth: '14.2m',
      rate: '-0.38 m/yr',
      crop: 'Cotton / DSR Paddy',
      badgeClass: 'badge-semi-critical',
      tag: 'Cotton Belt'
    },
    {
      id: 'panchkula',
      name: 'Panchkula',
      state: 'Haryana',
      stress: 'Safe',
      depth: '8.4m',
      rate: '-0.05 m/yr',
      crop: 'Diverse Horticulture',
      badgeClass: 'badge-safe',
      tag: 'Healthy Aquifer'
    }
  ];

  return (
    <div style={{
      marginBottom: '2rem',
      background: '#ffffff',
      border: '1px solid rgba(16, 185, 129, 0.2)',
      borderRadius: '20px',
      padding: '1.5rem 1.75rem',
      boxShadow: '0 4px 16px rgba(6, 78, 59, 0.03)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1.2rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              background: '#ecfdf5',
              color: '#047857',
              border: '1px solid #a7f3d0',
              padding: '3px 8px',
              borderRadius: '6px',
              fontSize: '0.72rem',
              fontWeight: '800'
            }}>
              QUICK TEST
            </span>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
              Try Sample District Profiles (1-Click)
            </h3>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '2px 0 0 0' }}>
            Click any featured district below to see live crop optimization and artificial recharge maps:
          </p>
        </div>
      </div>

      {/* District Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: '1rem'
      }}>
        {featured.map(item => (
          <div
            key={item.id}
            onClick={() => navigate(`/district/${item.id}`)}
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              padding: '1rem 1.15rem',
              cursor: 'pointer',
              transition: 'all 0.2s',
              position: 'relative'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#059669';
              e.currentTarget.style.background = '#f0fdf4';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e2e8f0';
              e.currentTarget.style.background = '#f8fafc';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
                {item.name}
              </h4>
              <span style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '600' }}>
                {item.state}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
              <span className={`badge ${item.badgeClass}`} style={{ fontSize: '0.7rem', padding: '2px 7px' }}>
                {item.stress}
              </span>
              <span style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '700' }}>
                {item.tag}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', borderTop: '1px solid #e2e8f0', paddingTop: '6px' }}>
              <span>Depth: <strong style={{ color: '#047857' }}>{item.depth}</strong></span>
              <span>Fall: <strong style={{ color: '#e11d48' }}>{item.rate}</strong></span>
            </div>

            <div style={{ marginTop: '6px', fontSize: '0.74rem', color: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.crop}</span>
              <ArrowRight size={13} color="#059669" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Droplets, Compass, ShieldAlert, ArrowLeft } from 'lucide-react';

export default function Header({ selectedState, onStateChange, currentDistrict }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isDistrictPage = location.pathname.startsWith('/district/');

  return (
    <header style={{
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      backgroundColor: 'rgba(9, 13, 22, 0.85)',
      backdropFilter: 'blur(16px)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      padding: '0.85rem 2rem'
    }}>
      <div style={{
        maxWidth: '1440px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        {/* Left: Branding */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          {isDistrictPage && (
            <button
              onClick={() => navigate('/')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#94a3b8',
                padding: '6px 14px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: '500',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.borderColor = 'rgba(6, 182, 212, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#94a3b8';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
              }}
            >
              <ArrowLeft size={16} /> Regional Map
            </button>
          )}

          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px rgba(6, 182, 212, 0.4)'
            }}>
              <Droplets size={22} color="#ffffff" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '-0.03em', color: '#ffffff' }}>
                  Jal<span style={{ color: '#38bdf8' }}>Yukti</span>
                </span>
                <span style={{
                  fontSize: '0.65rem',
                  background: 'rgba(6, 182, 212, 0.15)',
                  color: '#38bdf8',
                  border: '1px solid rgba(6, 182, 212, 0.3)',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontWeight: '700',
                  letterSpacing: '0.05em'
                }}>
                  PUNJAB & HARYANA
                </span>
              </div>
              <p style={{ fontSize: '0.75rem', color: '#94a3b8', margin: 0 }}>
                Subsurface Groundwater & Crop Diversification Intelligence
              </p>
            </div>
          </Link>
        </div>

        {/* Center / Right: Filter or District Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {!isDistrictPage && onStateChange && (
            <div style={{
              display: 'flex',
              backgroundColor: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '10px',
              padding: '3px'
            }}>
              {[
                { id: 'all', label: 'All (45)' },
                { id: 'Punjab', label: 'Punjab (23)' },
                { id: 'Haryana', label: 'Haryana (22)' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => onStateChange(tab.id)}
                  style={{
                    background: selectedState === tab.id ? 'linear-gradient(135deg, #0284c7, #2563eb)' : 'transparent',
                    color: selectedState === tab.id ? '#ffffff' : '#94a3b8',
                    border: 'none',
                    padding: '6px 14px',
                    borderRadius: '7px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          {isDistrictPage && currentDistrict && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className={`badge badge-${currentDistrict.stress.toLowerCase().replace(/\s+/g, '-')}`}>
                <ShieldAlert size={12} /> {currentDistrict.stress}
              </span>
              <span style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: '500' }}>
                {currentDistrict.name}, {currentDistrict.state}
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

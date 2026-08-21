import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Droplets, ShieldAlert, ArrowLeft } from 'lucide-react';

export default function Header({ selectedState, onStateChange, currentDistrict }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isDistrictPage = location.pathname.startsWith('/district/');

  return (
    <header style={{
      borderBottom: '1px solid rgba(16, 185, 129, 0.15)',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(16px)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      padding: '0.85rem 2rem',
      boxShadow: '0 4px 20px rgba(6, 78, 59, 0.04)'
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
                background: '#f0fdf4',
                border: '1px solid #a7f3d0',
                color: '#065f46',
                padding: '6px 14px',
                borderRadius: '10px',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: '600',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#dcfce7';
                e.currentTarget.style.borderColor = '#059669';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#f0fdf4';
                e.currentTarget.style.borderColor = '#a7f3d0';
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
              background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(16, 185, 129, 0.35)'
            }}>
              <Droplets size={22} color="#ffffff" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '-0.03em', color: '#064e3b' }}>
                  Jal<span style={{ color: '#059669' }}>Yukti</span>
                </span>
                <span style={{
                  fontSize: '0.65rem',
                  background: '#ecfdf5',
                  color: '#047857',
                  border: '1px solid #a7f3d0',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontWeight: '700',
                  letterSpacing: '0.05em'
                }}>
                  PUNJAB & HARYANA
                </span>
              </div>
              <p style={{ fontSize: '0.75rem', color: '#64748b', margin: 0 }}>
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
              backgroundColor: '#f1f5f9',
              border: '1px solid #e2e8f0',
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
                    background: selectedState === tab.id ? 'linear-gradient(135deg, #059669, #047857)' : 'transparent',
                    color: selectedState === tab.id ? '#ffffff' : '#64748b',
                    border: 'none',
                    padding: '6px 14px',
                    borderRadius: '7px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: selectedState === tab.id ? '0 2px 8px rgba(5, 150, 105, 0.25)' : 'none'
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
              <span style={{ fontSize: '0.85rem', color: '#334155', fontWeight: '600' }}>
                {currentDistrict.name}, {currentDistrict.state}
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

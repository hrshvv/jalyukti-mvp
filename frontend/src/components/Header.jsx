import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Droplets, ShieldAlert, ArrowLeft, Map, Table, BookOpen, Home } from 'lucide-react';

export default function Header({ selectedState, onStateChange, currentDistrict }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isDistrictPage = location.pathname.startsWith('/district/');

  const navLinks = [
    { path: '/', label: 'Overview', icon: <Home size={15} /> },
    { path: '/map', label: 'Map Explorer', icon: <Map size={15} /> },
    { path: '/districts', label: 'All Districts (45)', icon: <Table size={15} /> },
    { path: '/methodology', label: 'Methodology', icon: <BookOpen size={15} /> }
  ];

  return (
    <header style={{
      borderBottom: '1px solid rgba(16, 185, 129, 0.15)',
      backgroundColor: 'rgba(255, 255, 255, 0.92)',
      backdropFilter: 'blur(16px)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      padding: '0.75rem 2rem',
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          {isDistrictPage && (
            <button
              onClick={() => navigate('/districts')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: '#f0fdf4',
                border: '1px solid #a7f3d0',
                color: '#065f46',
                padding: '6px 12px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.82rem',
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
              <ArrowLeft size={15} /> Directory
            </button>
          )}

          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(16, 185, 129, 0.35)'
            }}>
              <Droplets size={20} color="#ffffff" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.35rem', fontWeight: '800', letterSpacing: '-0.03em', color: '#064e3b' }}>
                  Jal<span style={{ color: '#059669' }}>Yukti</span>
                </span>
                <span style={{
                  fontSize: '0.62rem',
                  background: '#ecfdf5',
                  color: '#047857',
                  border: '1px solid #a7f3d0',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontWeight: '700',
                  letterSpacing: '0.04em'
                }}>
                  PUNJAB & HARYANA
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Center: Navigation Links */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: '#f8fafc',
          padding: '4px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0'
        }}>
          {navLinks.map(link => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 14px',
                  borderRadius: '8px',
                  fontSize: '0.82rem',
                  fontWeight: isActive ? '700' : '600',
                  color: isActive ? '#ffffff' : '#475569',
                  background: isActive ? 'linear-gradient(135deg, #059669, #047857)' : 'transparent',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                  boxShadow: isActive ? '0 2px 8px rgba(5, 150, 105, 0.25)' : 'none'
                }}
              >
                {link.icon}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: State Filter or Current District Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {isDistrictPage && currentDistrict ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className={`badge badge-${currentDistrict.stress.toLowerCase().replace(/\s+/g, '-')}`}>
                <ShieldAlert size={12} /> {currentDistrict.stress}
              </span>
              <span style={{ fontSize: '0.85rem', color: '#334155', fontWeight: '700' }}>
                {currentDistrict.name}, {currentDistrict.state}
              </span>
            </div>
          ) : (
            <button
              onClick={() => navigate('/map')}
              style={{
                background: '#059669',
                color: '#ffffff',
                border: 'none',
                padding: '7px 16px',
                borderRadius: '10px',
                fontSize: '0.82rem',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(5, 150, 105, 0.25)',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#047857'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#059669'}
            >
              Explore Map
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

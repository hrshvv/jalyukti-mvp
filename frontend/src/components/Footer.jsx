import React from 'react';
import { Link } from 'react-router-dom';
import { Droplets } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(16, 185, 129, 0.15)',
      background: '#ffffff',
      padding: '3rem 2rem 2rem 2rem',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1440px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '2.5rem',
        marginBottom: '2rem'
      }}>
        {/* Brand Column */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)'
            }}>
              <Droplets size={18} color="#ffffff" />
            </div>
            <span style={{ fontSize: '1.25rem', fontWeight: '800', color: '#064e3b' }}>
              Jal<span style={{ color: '#059669' }}>Yukti</span>
            </span>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.5, margin: '0 0 1rem 0' }}>
            AI-powered subsurface hydrogeology & crop diversification intelligence for Punjab and Haryana.
          </p>
          <span style={{
            fontSize: '0.72rem',
            background: '#ecfdf5',
            color: '#047857',
            border: '1px solid #a7f3d0',
            padding: '3px 8px',
            borderRadius: '6px',
            fontWeight: '700'
          }}>
            OPEN DATA DECISION SUPPORT
          </span>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ fontSize: '0.88rem', fontWeight: '800', color: '#064e3b', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.75rem' }}>
            Platform Navigation
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><Link to="/" style={{ color: '#475569', textDecoration: 'none' }}>Overview</Link></li>
            <li><Link to="/map" style={{ color: '#475569', textDecoration: 'none' }}>Regional Stress Map</Link></li>
            <li><Link to="/districts" style={{ color: '#475569', textDecoration: 'none' }}>District Directory (45)</Link></li>
            <li><Link to="/methodology" style={{ color: '#475569', textDecoration: 'none' }}>Methodology & Data</Link></li>
          </ul>
        </div>

        {/* Featured Districts */}
        <div>
          <h4 style={{ fontSize: '0.88rem', fontWeight: '800', color: '#064e3b', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.75rem' }}>
            High-Stress Districts
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><Link to="/district/sangrur" style={{ color: '#475569', textDecoration: 'none' }}>Sangrur (Punjab)</Link></li>
            <li><Link to="/district/kurukshetra" style={{ color: '#475569', textDecoration: 'none' }}>Kurukshetra (Haryana)</Link></li>
            <li><Link to="/district/bathinda" style={{ color: '#475569', textDecoration: 'none' }}>Bathinda (Punjab)</Link></li>
            <li><Link to="/district/sirsa" style={{ color: '#475569', textDecoration: 'none' }}>Sirsa (Haryana)</Link></li>
          </ul>
        </div>

        {/* Scientific Sources */}
        <div>
          <h4 style={{ fontSize: '0.88rem', fontWeight: '800', color: '#064e3b', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.75rem' }}>
            Data Partners
          </h4>
          <div style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.5 }}>
            <p style={{ margin: '0 0 6px 0' }}>• Central Ground Water Board (CGWB)</p>
            <p style={{ margin: '0 0 6px 0' }}>• NASA POWER Agroclimatology</p>
            <p style={{ margin: '0 0 6px 0' }}>• ISRIC SoilGrids 250m Global Grids</p>
            <p style={{ margin: 0 }}>• PAU Ludhiana & HAU Hisar</p>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: '1440px',
        margin: '0 auto',
        borderTop: '1px solid #f1f5f9',
        paddingTop: '1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        fontSize: '0.8rem',
        color: '#94a3b8'
      }}>
        <span>© {new Date().getFullYear()} JalYukti AI • Open Decision-Support Platform</span>
        <span>Built for Punjab & Haryana Groundwater Resilience</span>
      </div>
    </footer>
  );
}

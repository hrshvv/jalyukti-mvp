import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Database, ShieldCheck, Cpu } from 'lucide-react';

export default function MethodologyPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2.5rem 2rem', flex: 1, width: '100%' }}>
        {/* Top Header */}
        <div style={{ marginBottom: '2rem' }}>
          <span style={{
            background: '#ecfdf5',
            color: '#047857',
            border: '1px solid #a7f3d0',
            padding: '4px 10px',
            borderRadius: '6px',
            fontSize: '0.75rem',
            fontWeight: '800'
          }}>
            SCIENTIFIC TRANSPARENCY
          </span>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', color: '#064e3b', margin: '8px 0 6px 0' }}>
            Data Sources & Algorithmic Methodology
          </h1>
          <p style={{ fontSize: '0.95rem', color: '#64748b', margin: 0, maxWidth: '800px' }}>
            JalYukti is built upon publicly verified scientific datasets from Indian and global earth observation agencies.
          </p>
        </div>

        {/* 3 Main Pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {/* Pillar 1: Data Sources */}
          <div style={{
            background: '#ffffff',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            borderRadius: '16px',
            padding: '1.75rem',
            boxShadow: '0 4px 16px rgba(6, 78, 59, 0.03)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <div style={{ background: '#ecfdf5', padding: '10px', borderRadius: '10px', color: '#059669' }}>
                <Database size={22} />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
                Earth Observation & Well Data
              </h3>
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.88rem', color: '#475569', lineHeight: 1.6 }}>
              <li style={{ marginBottom: '8px' }}>
                <strong>Central Ground Water Board (CGWB):</strong> Dynamic Ground Water Resources Assessment 2024 records & NWIC National Water Portal (2010–2024).
              </li>
              <li style={{ marginBottom: '8px' }}>
                <strong>NASA SRTM DEM:</strong> 1 Arc-Second Digital Elevation Model for slope, drainage, and elevation contours.
              </li>
              <li style={{ marginBottom: '8px' }}>
                <strong>ISRIC SoilGrids 250m:</strong> Global Sand, Silt, and Clay texture maps to compute subsurface hydraulic conductivity.
              </li>
              <li>
                <strong>NASA POWER Climatology:</strong> 30-year historical precipitation, evapotranspiration, and temperature series.
              </li>
            </ul>
          </div>

          {/* Pillar 2: Government Policies & Subsidies */}
          <div style={{
            background: '#ffffff',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            borderRadius: '16px',
            padding: '1.75rem',
            boxShadow: '0 4px 16px rgba(6, 78, 59, 0.03)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <div style={{ background: '#ecfdf5', padding: '10px', borderRadius: '10px', color: '#059669' }}>
                <ShieldCheck size={22} />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
                State Subsidies & Policies
              </h3>
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.88rem', color: '#475569', lineHeight: 1.6 }}>
              <li style={{ marginBottom: '8px' }}>
                <strong>Haryana (<em>Mera Pani Meri Virasat</em>):</strong> ₹7,000/acre (₹17,500/ha) direct incentive for replacing Paddy with alternative Kharif crops (Maize, Pulses, Cotton, Horticulture).
              </li>
              <li style={{ marginBottom: '8px' }}>
                <strong>Punjab Direct Seeding of Rice (DSR):</strong> ₹1,500/acre financial incentive for direct seeding to cut irrigation demand by 20%.
              </li>
              <li>
                <strong>MSP 2024-25:</strong> Government of India Minimum Support Prices incorporated directly into net farmer profit modeling.
              </li>
            </ul>
          </div>
        </div>

        {/* Computational Model Overview */}
        <div style={{
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '16px',
          padding: '1.75rem',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
            <Cpu size={22} color="#059669" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
              Decision-Support Algorithms
            </h3>
          </div>
          <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, margin: '0 0 1rem 0' }}>
            JalYukti uses a multi-criteria weighted overlay algorithm:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', fontSize: '0.85rem' }}>
            <div style={{ background: '#ffffff', padding: '10px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <strong>Soil Permeability:</strong> 30% Weight
            </div>
            <div style={{ background: '#ffffff', padding: '10px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <strong>Slope Gradient:</strong> 25% Weight
            </div>
            <div style={{ background: '#ffffff', padding: '10px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <strong>Precipitation Index:</strong> 20% Weight
            </div>
            <div style={{ background: '#ffffff', padding: '10px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <strong>Elevation Contours:</strong> 15% Weight
            </div>
            <div style={{ background: '#ffffff', padding: '10px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <strong>Land Use Suitability:</strong> 10% Weight
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{
          background: '#f0fdf4',
          border: '1px solid #a7f3d0',
          borderRadius: '12px',
          padding: '1rem 1.25rem',
          fontSize: '0.85rem',
          color: '#065f46',
          lineHeight: 1.5
        }}>
          <strong>Scientific Disclaimer:</strong> JalYukti is designed as an AI decision-support platform for regional macro-level planning. Field-level ground implementation of artificial recharge structures requires site-specific geo-technical drilling and civil engineering validation.
        </div>
      </main>

      <Footer />
    </div>
  );
}

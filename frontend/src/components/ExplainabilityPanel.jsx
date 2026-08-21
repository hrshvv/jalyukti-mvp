import React, { useState } from 'react';
import { BookOpen, ShieldCheck, Database, ChevronDown, ChevronUp } from 'lucide-react';

export default function ExplainabilityPanel() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="glass-panel" style={{ padding: '1.4rem', marginBottom: '2rem', background: '#ffffff' }}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ background: '#ecfdf5', padding: '6px', borderRadius: '8px', color: '#059669' }}>
            <BookOpen size={18} />
          </div>
          <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
            Methodology, Scientific Sources & Assumptions
          </h4>
        </div>
        <div style={{ color: '#059669' }}>
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </div>

      {isOpen && (
        <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid #e2e8f0', fontSize: '0.85rem', color: '#475569', lineHeight: '1.6' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div>
              <h5 style={{ color: '#064e3b', fontSize: '0.9rem', fontWeight: '700', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Database size={15} color="#059669" /> Data Sources & Portals
              </h5>
              <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                <li><strong>Groundwater Levels:</strong> Central Ground Water Board (CGWB) & NWIC National Water Portal (2010–2024).</li>
                <li><strong>Terrain & Slope:</strong> NASA Shuttle Radar Topography Mission (SRTM) 1 Arc-Second DEM.</li>
                <li><strong>Soil Texture:</strong> ISRIC SoilGrids 250m Global Sand/Clay Grids.</li>
                <li><strong>Agro-Climatology:</strong> NASA POWER Precipitation API.</li>
                <li><strong>Crop Economics:</strong> Ministry of Agriculture MSP 2024-25, PAU Ludhiana & HAU Hisar bulletins.</li>
              </ul>
            </div>

            <div>
              <h5 style={{ color: '#064e3b', fontSize: '0.9rem', fontWeight: '700', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={15} color="#059669" /> State Subsidies & Policy Context
              </h5>
              <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                <li><strong>Haryana:</strong> <em>Mera Pani Meri Virasat</em> scheme provides ₹7,000/acre (₹17,500/ha) direct financial assistance for switching from Paddy to alternative crops.</li>
                <li><strong>Punjab:</strong> Direct Seeding of Rice (DSR) ₹1,500/acre incentive and ethanol procurement quotas for Maize.</li>
              </ul>
            </div>
          </div>

          <div style={{ marginTop: '1.25rem', padding: '10px 14px', background: '#f0fdf4', borderRadius: '10px', borderLeft: '4px solid #059669', color: '#065f46', fontSize: '0.82rem' }}>
            <strong>Scientific Disclaimer:</strong> JalYukti is an AI-powered computational decision-support tool. Structure recommendations and scenario forecasts are calculated approximations designed to guide regional policy and resource allocation. Actual ground interventions require on-site hydrogeological soil testing and civil engineering verification.
          </div>
        </div>
      )}
    </div>
  );
}

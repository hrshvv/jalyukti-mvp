import React, { useState } from 'react';
import { BookOpen, ShieldCheck, Database, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function ExplainabilityPanel() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="glass-panel" style={{ padding: '1.25rem', marginBottom: '2rem' }}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookOpen size={18} color="#38bdf8" />
          <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#ffffff', margin: 0 }}>
            Methodology, Scientific Sources & Assumptions
          </h4>
        </div>
        <div style={{ color: '#94a3b8' }}>
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </div>

      {isOpen && (
        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '0.8rem', color: '#94a3b8', lineHeight: '1.6' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            <div>
              <h5 style={{ color: '#ffffff', fontSize: '0.85rem', fontWeight: '600', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Database size={14} color="#38bdf8" /> Data Sources
              </h5>
              <ul style={{ margin: 0, paddingLeft: '1rem' }}>
                <li><strong>Groundwater Levels:</strong> Central Ground Water Board (CGWB) & NWIC National Water Portal (2010–2024).</li>
                <li><strong>Terrain & Slope:</strong> NASA Shuttle Radar Topography Mission (SRTM) 1 Arc-Second DEM.</li>
                <li><strong>Soil Texture:</strong> ISRIC SoilGrids 250m Global Sand/Clay Grids.</li>
                <li><strong>Agro-Climatology:</strong> NASA POWER Precipitation API.</li>
                <li><strong>Crop Economics:</strong> Ministry of Agriculture MSP 2024-25, PAU Ludhiana & HAU Hisar bulletins.</li>
              </ul>
            </div>

            <div>
              <h5 style={{ color: '#ffffff', fontSize: '0.85rem', fontWeight: '600', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={14} color="#10b981" /> State Subsidies & Policy Context
              </h5>
              <ul style={{ margin: 0, paddingLeft: '1rem' }}>
                <li><strong>Haryana:</strong> <em>Mera Pani Meri Virasat</em> scheme provides ₹7,000/acre (₹17,500/ha) direct financial assistance for switching from Paddy to alternative crops.</li>
                <li><strong>Punjab:</strong> Direct Seeding of Rice (DSR) ₹1,500/acre incentive and ethanol procurement quotas for Maize.</li>
              </ul>
            </div>
          </div>

          <div style={{ marginTop: '1rem', padding: '8px 12px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', borderLeft: '3px solid #38bdf8' }}>
            <strong>Scientific Disclaimer:</strong> JalYukti is an AI-powered computational decision-support tool. Structure recommendations and scenario forecasts are calculated approximations designed to guide regional policy and resource allocation. Actual ground interventions require on-site hydrogeological soil testing and civil engineering verification.
          </div>
        </div>
      )}
    </div>
  );
}

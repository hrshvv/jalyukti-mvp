import React, { useState, useEffect } from 'react';
import { fetchRegionalOverview } from '../utils/api';
import Header from '../components/Header';
import RegionalChoropleth from '../components/RegionalChoropleth';
import DistrictTable from '../components/DistrictTable';
import ExplainabilityPanel from '../components/ExplainabilityPanel';
import { ShieldAlert, Droplet, TrendingDown, Layers, Sparkles } from 'lucide-react';

export default function RegionalOverview() {
  const [selectedState, setSelectedState] = useState('all');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchRegionalOverview(selectedState)
      .then(res => {
        setData(res);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [selectedState]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header selectedState={selectedState} onStateChange={setSelectedState} />

      <main style={{ maxWidth: '1440px', margin: '0 auto', padding: '1.5rem 2rem', flex: 1, width: '100%' }}>
        {/* Hero Banner */}
        <div className="glass-panel" style={{
          padding: '1.5rem 2rem',
          marginBottom: '1.5rem',
          background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.7) 100%)',
          border: '1px solid rgba(56, 189, 248, 0.2)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span className="badge badge-over-exploited">
                  <ShieldAlert size={12} /> CRITICAL GROUNDWATER EMERGENCY
                </span>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>CGWB Assessment 2024</span>
              </div>
              <h1 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#ffffff', margin: 0 }}>
                Punjab & Haryana Subsurface Water Intelligence
              </h1>
              <p style={{ fontSize: '0.9rem', color: '#94a3b8', margin: '6px 0 0 0', maxWidth: '720px' }}>
                A multi-criteria decision-support platform designed to break the Rice-Wheat monoculture trap across 45 districts through data-driven crop diversification and optimized artificial aquifer recharge.
              </p>
            </div>

            {/* Quick Metrics Bar */}
            {data && (
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>Over-Exploited</span>
                  <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#f43f5e' }}>
                    {data.summary.over_exploited_count} / {data.summary.total_districts}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>Average Depth</span>
                  <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#38bdf8' }}>
                    {data.summary.avg_gw_depth_mbgl} m
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>Avg Rate of Fall</span>
                  <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#f59e0b' }}>
                    -{data.summary.avg_annual_decline_m} m/yr
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#38bdf8' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>Loading Regional Hydrogeological Datasets...</div>
          </div>
        ) : error ? (
          <div style={{ background: 'rgba(244, 63, 94, 0.15)', border: '1px solid #f43f5e', color: '#fca5a5', padding: '1rem', borderRadius: '12px' }}>
            Error loading regional data: {error}
          </div>
        ) : (
          <>
            {/* Interactive Choropleth Map */}
            <div style={{ marginBottom: '1.5rem' }}>
              <RegionalChoropleth geojson={data.geojson} />
            </div>

            {/* Searchable District Table */}
            <div style={{ marginBottom: '1.5rem' }}>
              <DistrictTable districts={data.districts} />
            </div>

            {/* Explainability & Data Sources */}
            <ExplainabilityPanel />
          </>
        )}
      </main>
    </div>
  );
}

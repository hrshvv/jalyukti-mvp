import React, { useState, useEffect } from 'react';
import { fetchRegionalOverview } from '../utils/api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import RegionalChoropleth from '../components/RegionalChoropleth';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorCard from '../components/ui/ErrorCard';

export default function MapPage() {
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
      <Header />

      <main style={{ maxWidth: '1440px', margin: '0 auto', padding: '2rem', flex: 1, width: '100%' }}>
        {/* Page Top Header with State Switcher */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.5rem'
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
                GIS SPATIAL EXPLORER
              </span>
              <h1 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
                Regional Groundwater Stress Map
              </h1>
            </div>
            <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '3px 0 0 0' }}>
              Click any district polygon to open its specific crop diversification recommendations and 500m recharge map.
            </p>
          </div>

          {/* State Filter Buttons */}
          <div style={{
            display: 'flex',
            backgroundColor: '#ffffff',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            borderRadius: '12px',
            padding: '4px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
          }}>
            {[
              { id: 'all', label: 'All (45)' },
              { id: 'Punjab', label: 'Punjab (23)' },
              { id: 'Haryana', label: 'Haryana (22)' }
            ].map(tab => {
              const isActive = selectedState === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedState(tab.id)}
                  style={{
                    background: isActive ? 'linear-gradient(135deg, #059669, #047857)' : 'transparent',
                    color: isActive ? '#ffffff' : '#475569',
                    border: 'none',
                    padding: '7px 16px',
                    borderRadius: '9px',
                    fontSize: '0.85rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: isActive ? '0 4px 12px rgba(5, 150, 105, 0.3)' : 'none'
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#059669' }}>
            <LoadingSpinner message="Loading Spatial Choropleth Polygons..." />
          </div>
        ) : error ? (
          <ErrorCard message={`Error loading map: ${error}`} />
        ) : (
          <RegionalChoropleth geojson={data?.geojson} />
        )}
      </main>

      <Footer />
    </div>
  );
}

import React, { useState } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import { Layers, Building2, Lightbulb } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

export default function RechargeMap({ data }) {
  const [selectedCell, setSelectedCell] = useState(null);

  if (!data) return null;

  const getCellColor = (score) => {
    if (score >= 72) return '#059669'; // Green (High)
    if (score >= 45) return '#d97706'; // Amber (Moderate)
    return '#e11d48';                  // Red (Low)
  };

  const styleGridCell = (feature) => {
    const isSelected = selectedCell && selectedCell.cell_id === feature.properties.cell_id;
    const score = feature.properties.suitability_score;
    const isMasked = feature.properties.metrics.land_use_score === 0;

    return {
      fillColor: isMasked ? '#94a3b8' : getCellColor(score),
      weight: isSelected ? 3 : 1,
      opacity: 0.9,
      color: isSelected ? '#064e3b' : '#ffffff',
      fillOpacity: isSelected ? 0.92 : 0.68
    };
  };

  const onEachCell = (feature, layer) => {
    layer.on({
      click: () => {
        setSelectedCell(feature.properties);
      }
    });
  };

  const districtCenter = [
    data.geojson?.features[0]?.geometry?.coordinates[0][0][1] || 30.24,
    data.geojson?.features[0]?.geometry?.coordinates[0][0][0] || 75.84
  ];

  return (
    <div className="glass-panel" style={{ padding: '1.75rem', marginBottom: '1.75rem', background: '#ffffff' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ background: '#ecfdf5', padding: '8px', borderRadius: '10px', color: '#059669' }}>
              <Layers size={22} />
            </div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
              GIS Artificial Recharge Site Planner
            </h3>
          </div>
          <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '4px 0 0 0' }}>
            Multi-layer weighted overlay (Soil Permeability 30%, Slope 25%, Rainfall 20%, Elevation 15%, Land Use 10%)
          </p>
        </div>

        {data.is_grid_available && data.summary && (
          <div style={{
            display: 'flex',
            gap: '10px',
            background: '#f8fafc',
            padding: '8px 16px',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
            fontSize: '0.8rem',
            alignItems: 'center'
          }}>
            <span style={{ color: '#059669', fontWeight: '800' }}>🟢 {data.summary.high_suitability_pct}% High</span>
            <span style={{ color: '#cbd5e1' }}>•</span>
            <span style={{ color: '#d97706', fontWeight: '800' }}>🟡 {data.summary.moderate_suitability_pct}% Mod</span>
            <span style={{ color: '#cbd5e1' }}>•</span>
            <span style={{ color: '#e11d48', fontWeight: '800' }}>🔴 {data.summary.low_suitability_pct}% Low</span>
          </div>
        )}
      </div>

      {/* Plain English Guide Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: '#ecfdf5',
        border: '1px solid #a7f3d0',
        borderRadius: '10px',
        padding: '8px 14px',
        marginBottom: '1.25rem',
        fontSize: '0.82rem',
        color: '#065f46',
        fontWeight: '600'
      }}>
        <Lightbulb size={16} color="#059669" />
        <span>
          <strong>How to use:</strong> {data.is_grid_available ? 'Click on any 500m grid cell on the map to inspect terrain suitability and see the exact engineering structure recommended to recharge the aquifer.' : 'Displays aggregate district suitability parameters calculated from satellite soil and slope datasets.'}
        </span>
      </div>

      {/* If Tier 1: Render Map */}
      {data.is_grid_available ? (
        <div style={{ display: 'grid', gridTemplateColumns: selectedCell ? '2fr 1fr' : '1fr', gap: '1.25rem' }}>
          {/* Leaflet Map Canvas */}
          <div style={{ height: '440px', borderRadius: '16px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
            <MapContainer
              center={districtCenter}
              zoom={11}
              scrollWheelZoom={false}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              />
              <GeoJSON
                data={data.geojson}
                style={styleGridCell}
                onEachFeature={onEachCell}
              />
            </MapContainer>
          </div>

          {/* Cell Inspector Side Panel */}
          {selectedCell ? (
            <div style={{
              background: '#f8fafc',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '16px',
              padding: '1.4rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 4px 14px rgba(6, 78, 59, 0.04)'
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '700' }}>{selectedCell.cell_id}</span>
                  <span style={{
                    background: selectedCell.suitability_score >= 72 ? '#dcfce7' : '#fef3c7',
                    color: selectedCell.suitability_score >= 72 ? '#047857' : '#b45309',
                    border: `1px solid ${selectedCell.suitability_score >= 72 ? '#a7f3d0' : '#fde68a'}`,
                    padding: '3px 9px',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    fontWeight: '800'
                  }}>
                    {selectedCell.suitability_score}/100
                  </span>
                </div>

                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#064e3b', marginBottom: '4px' }}>
                  {selectedCell.zone}
                </h4>
                <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '0 0 12px 0' }}>
                  {selectedCell.district_name} Alluvial Plain
                </p>

                {/* Metrics Breakdown */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '14px', fontSize: '0.8rem' }}>
                  <div style={{ background: '#ffffff', padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <span style={{ color: '#64748b', fontSize: '0.72rem', display: 'block' }}>Soil Permeability</span>
                    <div style={{ color: '#047857', fontWeight: '800' }}>{selectedCell.metrics.soil_score}/100</div>
                  </div>
                  <div style={{ background: '#ffffff', padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <span style={{ color: '#64748b', fontSize: '0.72rem', display: 'block' }}>Slope Flatness</span>
                    <div style={{ color: '#047857', fontWeight: '800' }}>{selectedCell.metrics.slope_score}/100</div>
                  </div>
                  <div style={{ background: '#ffffff', padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <span style={{ color: '#64748b', fontSize: '0.72rem', display: 'block' }}>Rainfall Index</span>
                    <div style={{ color: '#047857', fontWeight: '800' }}>{selectedCell.metrics.rainfall_score}/100</div>
                  </div>
                  <div style={{ background: '#ffffff', padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <span style={{ color: '#64748b', fontSize: '0.72rem', display: 'block' }}>Recharge Vol.</span>
                    <div style={{ color: '#0d9488', fontWeight: '800' }}>~{selectedCell.est_recharge_potential_m3_yr} m³/yr</div>
                  </div>
                </div>

                {/* Recommended Structure */}
                <div style={{
                  background: '#f0fdf4',
                  border: '1px solid #a7f3d0',
                  borderRadius: '10px',
                  padding: '12px',
                  marginBottom: '12px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#047857', fontSize: '0.75rem', fontWeight: '800', marginBottom: '4px' }}>
                    <Building2 size={15} /> SUGGESTED STRUCTURE
                  </div>
                  <div style={{ color: '#064e3b', fontSize: '0.92rem', fontWeight: '700' }}>
                    {selectedCell.recommended_structure}
                  </div>
                  <div style={{ color: '#475569', fontSize: '0.78rem', marginTop: '2px' }}>
                    Action: {selectedCell.action_type}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedCell(null)}
                style={{
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#64748b',
                  borderRadius: '8px',
                  padding: '8px',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Clear Selection
              </button>
            </div>
          ) : (
            <div style={{
              background: '#f8fafc',
              border: '2px dashed #cbd5e1',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
              textAlign: 'center',
              color: '#64748b',
              fontSize: '0.9rem'
            }}>
              Click any 500m cell polygon on the map to inspect terrain layers and recommended recharge structures.
            </div>
          )}
        </div>
      ) : (
        /* Tier 2 District Aggregate View */
        <div style={{
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '16px',
          padding: '1.5rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
                {data.district_name} Hydrogeological Suitability Summary
              </h4>
              <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '2px 0 0 0' }}>
                Aggregate district-level aquifer recharge profile
              </p>
            </div>
            <div style={{
              background: '#dcfce7',
              color: '#047857',
              border: '1px solid #a7f3d0',
              padding: '6px 14px',
              borderRadius: '10px',
              fontWeight: '800',
              fontSize: '0.92rem'
            }}>
              Score: {data.aggregate_metrics?.composite_suitability_score}/100 ({data.aggregate_metrics?.zone})
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
            <div style={{ background: '#ffffff', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>Soil Permeability</span>
              <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#064e3b' }}>{data.aggregate_metrics?.soil_permeability_score}/100</div>
            </div>
            <div style={{ background: '#ffffff', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>Slope Gradient</span>
              <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#064e3b' }}>{data.aggregate_metrics?.slope_gradient_score}/100</div>
            </div>
            <div style={{ background: '#ffffff', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>Rainfall Index</span>
              <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#064e3b' }}>{data.aggregate_metrics?.rainfall_score}/100</div>
            </div>
          </div>

          <div style={{ fontSize: '0.85rem', color: '#475569', fontStyle: 'italic' }}>
            💡 {data.note}
          </div>
        </div>
      )}
    </div>
  );
}

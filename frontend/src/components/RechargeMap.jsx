import React, { useState } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import { Layers, MapPin, CheckCircle2, AlertCircle, Sparkles, Building2 } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

export default function RechargeMap({ data }) {
  if (!data) return null;

  const [selectedCell, setSelectedCell] = useState(null);

  const getCellColor = (score) => {
    if (score >= 72) return '#10b981'; // Green (High)
    if (score >= 45) return '#f59e0b'; // Amber (Moderate)
    return '#f43f5e';                  // Red (Low)
  };

  const styleGridCell = (feature) => {
    const isSelected = selectedCell && selectedCell.cell_id === feature.properties.cell_id;
    const score = feature.properties.suitability_score;
    const isMasked = feature.properties.metrics.land_use_score === 0;

    return {
      fillColor: isMasked ? '#475569' : getCellColor(score),
      weight: isSelected ? 2.5 : 1,
      opacity: 0.8,
      color: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.2)',
      fillOpacity: isSelected ? 0.9 : 0.65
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
    <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1.25rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ background: 'rgba(6, 182, 212, 0.15)', padding: '6px', borderRadius: '8px', color: '#06b6d4' }}>
              <Layers size={20} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#ffffff', margin: 0 }}>
              GIS Artificial Recharge Site Planner
            </h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', margin: '4px 0 0 0' }}>
            Multi-layer weighted overlay (Soil Permeability 30%, Slope 25%, Rainfall 20%, Elevation 15%, Land Use 10%)
          </p>
        </div>

        {data.is_grid_available && data.summary && (
          <div style={{
            display: 'flex',
            gap: '8px',
            background: 'rgba(15, 23, 42, 0.8)',
            padding: '6px 14px',
            borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            fontSize: '0.75rem',
            alignItems: 'center'
          }}>
            <span style={{ color: '#10b981', fontWeight: '700' }}>🟢 {data.summary.high_suitability_pct}% High</span>
            <span style={{ color: '#94a3b8' }}>•</span>
            <span style={{ color: '#f59e0b', fontWeight: '700' }}>🟡 {data.summary.moderate_suitability_pct}% Mod</span>
            <span style={{ color: '#94a3b8' }}>•</span>
            <span style={{ color: '#f43f5e', fontWeight: '700' }}>🔴 {data.summary.low_suitability_pct}% Low</span>
          </div>
        )}
      </div>

      {/* If Tier 1: Render Map */}
      {data.is_grid_available ? (
        <div style={{ display: 'grid', gridTemplateColumns: selectedCell ? '2fr 1fr' : '1fr', gap: '1rem' }}>
          {/* Leaflet Map Canvas */}
          <div style={{ height: '420px', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <MapContainer
              center={districtCenter}
              zoom={11}
              scrollWheelZoom={false}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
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
              background: 'rgba(15, 23, 42, 0.95)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              borderRadius: '12px',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600' }}>{selectedCell.cell_id}</span>
                  <span style={{
                    background: selectedCell.suitability_score >= 72 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                    color: selectedCell.suitability_score >= 72 ? '#34d399' : '#fbbf24',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: '700'
                  }}>
                    {selectedCell.suitability_score}/100
                  </span>
                </div>

                <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#ffffff', marginBottom: '4px' }}>
                  {selectedCell.zone}
                </h4>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8', margin: '0 0 12px 0' }}>
                  {selectedCell.district_name} Alluvial Plain
                </p>

                {/* Metrics Breakdown */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px', fontSize: '0.75rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.04)', padding: '6px', borderRadius: '6px' }}>
                    <span style={{ color: '#94a3b8', fontSize: '0.7rem' }}>Soil Permeability</span>
                    <div style={{ color: '#38bdf8', fontWeight: '700' }}>{selectedCell.metrics.soil_score}/100</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.04)', padding: '6px', borderRadius: '6px' }}>
                    <span style={{ color: '#94a3b8', fontSize: '0.7rem' }}>Slope Flatness</span>
                    <div style={{ color: '#38bdf8', fontWeight: '700' }}>{selectedCell.metrics.slope_score}/100</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.04)', padding: '6px', borderRadius: '6px' }}>
                    <span style={{ color: '#94a3b8', fontSize: '0.7rem' }}>Rainfall Index</span>
                    <div style={{ color: '#38bdf8', fontWeight: '700' }}>{selectedCell.metrics.rainfall_score}/100</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.04)', padding: '6px', borderRadius: '6px' }}>
                    <span style={{ color: '#94a3b8', fontSize: '0.7rem' }}>Recharge Vol.</span>
                    <div style={{ color: '#10b981', fontWeight: '700' }}>~{selectedCell.est_recharge_potential_m3_yr} m³/yr</div>
                  </div>
                </div>

                {/* Recommended Structure */}
                <div style={{
                  background: 'rgba(56, 189, 248, 0.1)',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                  borderRadius: '8px',
                  padding: '10px',
                  marginBottom: '10px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#38bdf8', fontSize: '0.75rem', fontWeight: '700', marginBottom: '4px' }}>
                    <Building2 size={14} /> SUGGESTED STRUCTURE
                  </div>
                  <div style={{ color: '#ffffff', fontSize: '0.85rem', fontWeight: '600' }}>
                    {selectedCell.recommended_structure}
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginTop: '2px' }}>
                    Action: {selectedCell.action_type}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedCell(null)}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: '#94a3b8',
                  borderRadius: '6px',
                  padding: '6px',
                  fontSize: '0.75rem',
                  cursor: 'pointer'
                }}
              >
                Clear Selection
              </button>
            </div>
          ) : (
            <div style={{
              background: 'rgba(15, 23, 42, 0.4)',
              border: '1px dashed rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
              textAlign: 'center',
              color: '#94a3b8',
              fontSize: '0.85rem'
            }}>
              Click any 500m cell polygon on the map to inspect terrain layers and recommended recharge structures.
            </div>
          )}
        </div>
      ) : (
        /* Tier 2 District Aggregate View */
        <div style={{
          background: 'rgba(15, 23, 42, 0.8)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '12px',
          padding: '1.5rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#ffffff', margin: 0 }}>
                {data.district_name} Hydrogeological Suitability Summary
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: '2px 0 0 0' }}>
                Aggregate district-level aquifer recharge profile
              </p>
            </div>
            <div style={{
              background: 'rgba(56, 189, 248, 0.15)',
              color: '#38bdf8',
              padding: '4px 12px',
              borderRadius: '8px',
              fontWeight: '700',
              fontSize: '0.9rem'
            }}>
              Score: {data.aggregate_metrics?.composite_suitability_score}/100 ({data.aggregate_metrics?.zone})
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Soil Permeability</span>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#ffffff' }}>{data.aggregate_metrics?.soil_permeability_score}/100</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Slope Gradient</span>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#ffffff' }}>{data.aggregate_metrics?.slope_gradient_score}/100</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Rainfall Index</span>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#ffffff' }}>{data.aggregate_metrics?.rainfall_score}/100</div>
            </div>
          </div>

          <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontStyle: 'italic' }}>
            💡 {data.note}
          </div>
        </div>
      )}
    </div>
  );
}

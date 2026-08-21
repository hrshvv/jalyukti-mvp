import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, GeoJSON, Tooltip } from 'react-leaflet';
import { MapPin, Info, ArrowRight, ShieldAlert } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

export default function RegionalChoropleth({ geojson, onDistrictSelect }) {
  const navigate = useNavigate();
  const [hoveredDistrict, setHoveredDistrict] = useState(null);

  const getFillColor = (stress) => {
    switch (stress) {
      case 'Over-exploited': return '#f43f5e';
      case 'Critical': return '#f59e0b';
      case 'Semi-critical': return '#0ea5e9';
      case 'Safe': return '#10b981';
      default: return '#64748b';
    }
  };

  const styleFeature = (feature) => {
    const isHovered = hoveredDistrict && hoveredDistrict.id === feature.properties.id;
    return {
      fillColor: getFillColor(feature.properties.stress),
      weight: isHovered ? 3 : 1.5,
      opacity: 1,
      color: isHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.3)',
      dashArray: '',
      fillOpacity: isHovered ? 0.85 : 0.62
    };
  };

  const onEachFeature = (feature, layer) => {
    layer.on({
      mouseover: () => {
        setHoveredDistrict(feature.properties);
      },
      mouseout: () => {
        setHoveredDistrict(null);
      },
      click: () => {
        if (onDistrictSelect) {
          onDistrictSelect(feature.properties.id);
        } else {
          navigate(`/district/${feature.properties.id}`);
        }
      }
    });
  };

  return (
    <div className="glass-panel" style={{ padding: '1.25rem', position: 'relative', overflow: 'hidden' }}>
      {/* Header & Legend */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1rem'
      }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={20} color="#38bdf8" /> Punjab & Haryana Subsurface Stress Map
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: '2px 0 0 0' }}>
            Click any district polygon to inspect crop diversification and recharge analytics.
          </p>
        </div>

        {/* Legend */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          background: 'rgba(15, 23, 42, 0.8)',
          padding: '6px 14px',
          borderRadius: '8px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          fontSize: '0.75rem',
          flexWrap: 'wrap'
        }}>
          {[
            { label: 'Over-exploited (32)', color: '#f43f5e' },
            { label: 'Critical (6)', color: '#f59e0b' },
            { label: 'Semi-critical (5)', color: '#0ea5e9' },
            { label: 'Safe (2)', color: '#10b981' }
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item.color, display: 'inline-block' }} />
              <span style={{ color: '#cbd5e1', fontWeight: '500' }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Map Canvas */}
      <div style={{ height: '480px', width: '100%', borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
        <MapContainer
          center={[30.15, 75.85]}
          zoom={7.2}
          scrollWheelZoom={false}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {geojson && (
            <GeoJSON
              key={JSON.stringify(geojson.features.length)}
              data={geojson}
              style={styleFeature}
              onEachFeature={onEachFeature}
            />
          )}
        </MapContainer>

        {/* Hover Inspector Card Floating on Map */}
        {hoveredDistrict && (
          <div style={{
            position: 'absolute',
            bottom: '16px',
            right: '16px',
            background: 'rgba(15, 23, 42, 0.95)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(56, 189, 248, 0.4)',
            borderRadius: '12px',
            padding: '1rem',
            maxWidth: '300px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
            zIndex: 1000,
            pointerEvents: 'none'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#ffffff', margin: 0 }}>
                {hoveredDistrict.name}
              </h4>
              <span className={`badge badge-${hoveredDistrict.stress.toLowerCase().replace(/\s+/g, '-')}`}>
                {hoveredDistrict.stress}
              </span>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#94a3b8', margin: '0 0 8px 0' }}>
              {hoveredDistrict.state} • {hoveredDistrict.region}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.8rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.04)', padding: '6px', borderRadius: '6px' }}>
                <span style={{ color: '#94a3b8', fontSize: '0.7rem', display: 'block' }}>GW Depth</span>
                <strong style={{ color: '#38bdf8' }}>{hoveredDistrict.gw_level_mbgl} m</strong>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.04)', padding: '6px', borderRadius: '6px' }}>
                <span style={{ color: '#94a3b8', fontSize: '0.7rem', display: 'block' }}>Rate of Fall</span>
                <strong style={{ color: '#f43f5e' }}>{hoveredDistrict.annual_decline_m} m/yr</strong>
              </div>
            </div>
            <div style={{ marginTop: '8px', fontSize: '0.75rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>Primary Crop: <strong>{hoveredDistrict.dominant_kharif}</strong></span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

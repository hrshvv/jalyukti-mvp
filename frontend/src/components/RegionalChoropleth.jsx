import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import { MapPin, Lightbulb } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Component to dynamically fit map view to GeoJSON bounding box
function MapBoundsUpdater({ geojson }) {
  const map = useMap();
  useEffect(() => {
    if (geojson && geojson.features && geojson.features.length > 0) {
      try {
        const layer = L.geoJSON(geojson);
        const bounds = layer.getBounds();
        if (bounds.isValid()) {
          map.fitBounds(bounds, { padding: [25, 25], maxZoom: 8.5 });
        }
      } catch (e) {
        console.error('Error fitting bounds:', e);
      }
    }
  }, [geojson, map]);
  return null;
}

export default function RegionalChoropleth({ geojson, onDistrictSelect }) {
  const navigate = useNavigate();
  const [hoveredDistrict, setHoveredDistrict] = useState(null);

  const getFillColor = (stress) => {
    switch (stress) {
      case 'Over-exploited': return '#f43f5e';
      case 'Critical': return '#f59e0b';
      case 'Semi-critical': return '#0ea5e9';
      case 'Safe': return '#10b981';
      default: return '#94a3b8';
    }
  };

  const styleFeature = (feature) => {
    const isHovered = hoveredDistrict && hoveredDistrict.id === feature.properties.id;
    return {
      fillColor: getFillColor(feature.properties.stress),
      weight: isHovered ? 3 : 1.2,
      opacity: 1,
      color: isHovered ? '#064e3b' : '#ffffff',
      dashArray: '',
      fillOpacity: isHovered ? 0.92 : 0.72
    };
  };

  const onEachFeature = (feature, layer) => {
    if (feature.properties?.name) {
      layer.bindTooltip(
        `<div style="font-family: inherit; font-size: 12px; font-weight: 700; color: #064e3b; padding: 2px 4px;">
          <span>${feature.properties.name}</span>
          <div style="font-size: 10px; font-weight: 600; color: #64748b; margin-top: 1px;">
            ${feature.properties.stress} • ${feature.properties.state}
          </div>
        </div>`,
        {
          sticky: true,
          direction: 'top',
          opacity: 0.95
        }
      );
    }

    layer.on({
      mouseover: (e) => {
        setHoveredDistrict(feature.properties);
        const l = e.target;
        l.setStyle({
          weight: 3,
          color: '#064e3b',
          fillOpacity: 0.92
        });
        if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
          l.bringToFront();
        }
      },
      mouseout: (e) => {
        setHoveredDistrict(null);
        const l = e.target;
        l.setStyle(styleFeature(feature));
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
    <div className="glass-panel" style={{ padding: '1.75rem', position: 'relative', overflow: 'hidden', background: '#ffffff' }}>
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
          <h2 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#064e3b', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={22} color="#059669" /> Punjab & Haryana Subsurface Stress Map
          </h2>
          <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '3px 0 0 0' }}>
            Categorized by Central Ground Water Board (CGWB) aquifer exploitation levels.
          </p>
        </div>

        {/* Legend */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          background: '#f8fafc',
          padding: '8px 16px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          fontSize: '0.78rem',
          flexWrap: 'wrap',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.03)'
        }}>
          {[
            { label: 'Over-exploited (32)', color: '#f43f5e' },
            { label: 'Critical (6)', color: '#f59e0b' },
            { label: 'Semi-critical (5)', color: '#0ea5e9' },
            { label: 'Safe (2)', color: '#10b981' }
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item.color, display: 'inline-block' }} />
              <span style={{ color: '#334155', fontWeight: '700' }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Helpful Hint Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: '#ecfdf5',
        border: '1px solid #a7f3d0',
        borderRadius: '10px',
        padding: '8px 14px',
        marginBottom: '1rem',
        fontSize: '0.82rem',
        color: '#065f46',
        fontWeight: '600'
      }}>
        <Lightbulb size={16} color="#059669" />
        <span>
          <strong>How to use:</strong> Click on any district polygon on the map (or choose from the table below) to open its AI Crop Diversification & Recharge Site planner.
        </span>
      </div>

      {/* Map Canvas */}
      <div style={{ height: '500px', width: '100%', borderRadius: '16px', overflow: 'hidden', position: 'relative', border: '1px solid #e2e8f0' }}>
        <MapContainer
          center={[30.15, 75.85]}
          zoom={7.2}
          scrollWheelZoom={false}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          />
          <MapBoundsUpdater geojson={geojson} />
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
            bottom: '18px',
            right: '18px',
            background: 'rgba(255, 255, 255, 0.96)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            borderRadius: '14px',
            padding: '1.2rem',
            maxWidth: '320px',
            boxShadow: '0 12px 30px rgba(6, 78, 59, 0.15)',
            zIndex: 1000,
            pointerEvents: 'none'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
                {hoveredDistrict.name}
              </h4>
              <span className={`badge badge-${hoveredDistrict.stress.toLowerCase().replace(/\s+/g, '-')}`}>
                {hoveredDistrict.stress}
              </span>
            </div>
            <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '0 0 10px 0' }}>
              {hoveredDistrict.state} • {hoveredDistrict.region}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.82rem' }}>
              <div style={{ background: '#f0fdf4', padding: '8px', borderRadius: '8px', border: '1px solid #dcfce7' }}>
                <span style={{ color: '#64748b', fontSize: '0.72rem', display: 'block', fontWeight: '600' }}>GW Depth</span>
                <strong style={{ color: '#047857', fontSize: '0.95rem' }}>{hoveredDistrict.gw_level_mbgl} m</strong>
              </div>
              <div style={{ background: '#fff1f2', padding: '8px', borderRadius: '8px', border: '1px solid #ffe4e6' }}>
                <span style={{ color: '#64748b', fontSize: '0.72rem', display: 'block', fontWeight: '600' }}>Rate of Fall</span>
                <strong style={{ color: '#be123c', fontSize: '0.95rem' }}>{hoveredDistrict.annual_decline_m} m/yr</strong>
              </div>
            </div>
            <div style={{ marginTop: '10px', fontSize: '0.8rem', color: '#334155', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>Primary Kharif: <strong style={{ color: '#064e3b' }}>{hoveredDistrict.dominant_kharif}</strong></span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

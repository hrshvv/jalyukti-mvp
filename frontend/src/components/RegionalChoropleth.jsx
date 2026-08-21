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
    <div className="bg-white border border-emerald-500/20 rounded-2xl p-4 sm:p-6 mb-6 shadow-sm relative">
      {/* Header & Legend */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-emerald-950 flex items-center gap-2">
            <MapPin size={20} className="text-emerald-600" />
            <span>Punjab & Haryana Subsurface Stress Map</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Categorized by Central Ground Water Board (CGWB) aquifer exploitation levels.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2.5 sm:gap-3 bg-slate-50 p-2 sm:p-2.5 rounded-xl border border-slate-200 text-xs flex-wrap">
          {[
            { label: 'Over-exploited (32)', color: '#f43f5e' },
            { label: 'Critical (6)', color: '#f59e0b' },
            { label: 'Semi-critical (5)', color: '#0ea5e9' },
            { label: 'Safe (2)', color: '#10b981' }
          ].map(item => (
            <div key={item.label} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full inline-block shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-slate-700 font-bold text-[11px] sm:text-xs">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Helpful Hint Bar */}
      <div className="flex items-center gap-2 bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 mb-4 text-xs text-emerald-900 font-medium">
        <Lightbulb size={16} className="text-emerald-600 shrink-0" />
        <span>
          <strong>How to use:</strong> Click on any district polygon on the map (or choose from the directory) to open its AI Crop Diversification & Recharge Site planner.
        </span>
      </div>

      {/* Map Canvas */}
      <div className="h-[380px] sm:h-[480px] md:h-[540px] w-full rounded-2xl overflow-hidden relative border border-slate-200 z-0">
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
          <div className="absolute bottom-3 right-3 left-3 sm:left-auto sm:max-w-xs bg-white/95 backdrop-blur-md border border-emerald-500/40 rounded-xl p-3.5 shadow-xl z-[400] pointer-events-none">
            <div className="flex justify-between items-center mb-1.5">
              <h4 className="text-sm font-bold text-emerald-950">
                {hoveredDistrict.name}
              </h4>
              <span className={`badge badge-${hoveredDistrict.stress.toLowerCase().replace(/\s+/g, '-')}`}>
                {hoveredDistrict.stress}
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-2">
              {hoveredDistrict.state} • {hoveredDistrict.region}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-emerald-50 p-2 rounded-lg border border-emerald-100">
                <span className="text-[10px] text-slate-500 block font-medium">GW Depth</span>
                <strong className="text-emerald-800 text-xs">{hoveredDistrict.gw_level_mbgl} m</strong>
              </div>
              <div className="bg-rose-50 p-2 rounded-lg border border-rose-100">
                <span className="text-[10px] text-slate-500 block font-medium">Rate of Fall</span>
                <strong className="text-rose-600 text-xs">{hoveredDistrict.annual_decline_m} m/yr</strong>
              </div>
            </div>
            <div className="mt-2 text-xs text-slate-700">
              Primary Kharif: <strong className="text-emerald-900">{hoveredDistrict.dominant_kharif}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

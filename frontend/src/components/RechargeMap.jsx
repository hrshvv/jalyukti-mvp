import React, { useState } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import { Layers, Building2, Cpu } from 'lucide-react';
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
    <div className="bg-white border border-emerald-500/20 rounded-2xl p-4 sm:p-6 mb-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="bg-emerald-50 p-2 rounded-xl text-emerald-600">
              <Layers size={20} />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-emerald-950">
              AI GIS Artificial Recharge Site Planner
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            500m precision multi-layer weighted overlay model for aquifer recharge suitability.
          </p>
        </div>

        {data.is_grid_available && data.summary && (
          <div className="flex items-center gap-2 sm:gap-2.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold flex-wrap">
            <span className="text-emerald-700">🟢 {data.summary.high_suitability_pct}% High</span>
            <span className="text-slate-300">•</span>
            <span className="text-amber-700">🟡 {data.summary.moderate_suitability_pct}% Mod</span>
            <span className="text-slate-300">•</span>
            <span className="text-rose-600">🔴 {data.summary.low_suitability_pct}% Low</span>
          </div>
        )}
      </div>

      {/* AI Weighted Overlay Banner */}
      <div className="flex items-center gap-2 bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 mb-5 text-xs text-emerald-900 font-medium flex-wrap">
        <div className="flex items-center gap-1.5 text-emerald-700 font-extrabold shrink-0">
          <Cpu size={15} /> AI SPATIAL CRITERIA:
        </div>
        <span>Soil Permeability (30%) • Slope Flatness (25%) • Rainfall Index (20%) • Elevation (15%) • Land-Use (10%)</span>
      </div>

      {/* If Tier 1: Render Map */}
      {data.is_grid_available ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Leaflet Map Canvas */}
          <div className={`h-[320px] sm:h-[400px] md:h-[460px] rounded-2xl overflow-hidden border border-slate-200 relative z-0 ${selectedCell ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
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
            <div className="lg:col-span-1 bg-slate-50 border border-emerald-500/30 rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-500">{selectedCell.cell_id}</span>
                  <span className={`px-2.5 py-0.5 rounded-md text-xs font-extrabold border ${
                    selectedCell.suitability_score >= 72
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}>
                    {selectedCell.suitability_score}/100
                  </span>
                </div>

                <h4 className="text-base font-bold text-emerald-950 mb-0.5">
                  {selectedCell.zone}
                </h4>
                <p className="text-xs text-slate-500 mb-3">
                  {selectedCell.district_name} Alluvial Plain
                </p>

                {/* Metrics Breakdown */}
                <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <span className="text-[11px] text-slate-400 block font-medium">Soil Permeability</span>
                    <div className="text-emerald-800 font-extrabold mt-0.5">{selectedCell.metrics.soil_score}/100</div>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <span className="text-[11px] text-slate-400 block font-medium">Slope Flatness</span>
                    <div className="text-emerald-800 font-extrabold mt-0.5">{selectedCell.metrics.slope_score}/100</div>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <span className="text-[11px] text-slate-400 block font-medium">Rainfall Index</span>
                    <div className="text-emerald-800 font-extrabold mt-0.5">{selectedCell.metrics.rainfall_score}/100</div>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <span className="text-[11px] text-slate-400 block font-medium">Recharge Vol.</span>
                    <div className="text-teal-700 font-extrabold mt-0.5">~{selectedCell.est_recharge_potential_m3_yr} m³/yr</div>
                  </div>
                </div>

                {/* Recommended Structure */}
                <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-3 mb-3">
                  <div className="flex items-center gap-1.5 text-emerald-800 text-[11px] font-black uppercase mb-1">
                    <Building2 size={14} /> AI RECOMMENDED STRUCTURE
                  </div>
                  <div className="text-emerald-950 font-bold text-sm">
                    {selectedCell.recommended_structure}
                  </div>
                  <div className="text-slate-600 text-xs mt-0.5">
                    Action: {selectedCell.action_type}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedCell(null)}
                className="w-full bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 rounded-xl py-2 text-xs font-bold cursor-pointer transition-colors"
              >
                Clear Selection
              </button>
            </div>
          ) : (
            <div className="lg:col-span-3 bg-slate-50 border border-dashed border-slate-300 rounded-xl p-4 text-center text-slate-500 text-xs sm:text-sm">
              Click any 500m cell polygon on the map above to inspect terrain layers and recommended recharge structures.
            </div>
          )}
        </div>
      ) : (
        /* Tier 2 District Aggregate View */
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h4 className="text-base font-bold text-emerald-950">
                {data.district_name} Hydrogeological Suitability Summary
              </h4>
              <p className="text-xs text-slate-500">
                Aggregate district-level aquifer recharge profile
              </p>
            </div>
            <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-xl font-bold text-xs sm:text-sm w-fit">
              Score: {data.aggregate_metrics?.composite_suitability_score}/100 ({data.aggregate_metrics?.zone})
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <span className="text-xs text-slate-500 font-semibold block">Soil Permeability</span>
              <div className="text-lg font-black text-emerald-950 mt-0.5">{data.aggregate_metrics?.soil_permeability_score}/100</div>
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <span className="text-xs text-slate-500 font-semibold block">Slope Gradient</span>
              <div className="text-lg font-black text-emerald-950 mt-0.5">{data.aggregate_metrics?.slope_gradient_score}/100</div>
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <span className="text-xs text-slate-500 font-semibold block">Rainfall Index</span>
              <div className="text-lg font-black text-emerald-950 mt-0.5">{data.aggregate_metrics?.rainfall_score}/100</div>
            </div>
          </div>

          <div className="text-xs text-slate-600 italic">
            💡 {data.note}
          </div>
        </div>
      )}
    </div>
  );
}

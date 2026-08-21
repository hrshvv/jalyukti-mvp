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
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full flex-1">
        {/* Page Top Header with State Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-black uppercase">
                GIS SPATIAL EXPLORER
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-emerald-950">
                Regional Groundwater Stress Map
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Click any district polygon to open its specific crop diversification recommendations and 500m recharge map.
            </p>
          </div>

          {/* State Filter Buttons */}
          <div className="inline-flex bg-white border border-emerald-500/25 rounded-xl p-1 shadow-sm w-fit">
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
                  className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-sm shadow-emerald-700/30'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-16 text-emerald-600">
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

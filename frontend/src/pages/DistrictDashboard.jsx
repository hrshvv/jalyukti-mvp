import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  fetchDistrictDashboard,
  fetchCropRecommendation,
  fetchRechargeSites,
  fetchGroundwaterForecast,
  fetchDistricts
} from '../utils/api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import OverviewCards from '../components/OverviewCards';
import CropRecommendation from '../components/CropRecommendation';
import RechargeMap from '../components/RechargeMap';
import ForecastChart from '../components/ForecastChart';
import AIInferenceLoader from '../components/AIInferenceLoader';
import AIModelStatusBanner from '../components/AIModelStatusBanner';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorCard from '../components/ui/ErrorCard';
import { MapPin, ShieldAlert, Sparkles, Sprout, Layers, TrendingUp } from 'lucide-react';

export default function DistrictDashboard() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('crops');
  const [allDistricts, setAllDistricts] = useState([]);
  const [dashboardData, setDashboardData] = useState(null);
  const [cropData, setCropData] = useState(null);
  const [rechargeData, setRechargeData] = useState(null);
  const [forecastData, setForecastData] = useState(null);

  const [loading, setLoading] = useState(true);
  const [aiInferenceRunning, setAiInferenceRunning] = useState(true);
  const [error, setError] = useState(null);

  // Load district directory for switcher
  useEffect(() => {
    fetchDistricts().then(res => setAllDistricts(res.districts || []));
  }, []);

  // Load all district data
  const loadData = (districtId, currentCrop = null) => {
    setLoading(true);
    setAiInferenceRunning(true);
    setError(null);

    Promise.all([
      fetchDistrictDashboard(districtId),
      fetchCropRecommendation(districtId, currentCrop),
      fetchRechargeSites(districtId),
      fetchGroundwaterForecast(districtId)
    ])
      .then(([dash, crop, recharge, forecast]) => {
        setDashboardData(dash);
        setCropData(crop);
        setRechargeData(recharge);
        setForecastData(forecast);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
        setAiInferenceRunning(false);
      });
  };

  useEffect(() => {
    if (id) {
      loadData(id);
    }
  }, [id]);

  const handleCropChange = (newCropId) => {
    fetchCropRecommendation(id, newCropId)
      .then(res => setCropData(res))
      .catch(err => console.error(err));
  };

  const handleDistrictChange = (newDistrictId) => {
    navigate(`/district/${newDistrictId}`);
  };

  const handleRerunInference = () => {
    setAiInferenceRunning(true);
  };

  const tabs = [
    { id: 'crops', label: 'Crop Diversification', icon: <Sprout size={17} /> },
    { id: 'recharge', label: 'GIS Recharge Planner', icon: <Layers size={17} /> },
    { id: 'forecast', label: '10-Year Forecast', icon: <TrendingUp size={17} /> }
  ];

  const currentDistrictName = dashboardData?.district_name || (id ? id.charAt(0).toUpperCase() + id.slice(1) : 'District');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      <Header currentDistrict={dashboardData ? { name: dashboardData.district_name, state: dashboardData.state, stress: dashboardData.groundwater_stress } : null} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full flex-1">
        {/* District Title Bar & Switcher */}
        {dashboardData && (
          <div className="bg-white border border-emerald-500/20 rounded-2xl p-4 sm:p-6 mb-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-emerald-950">
                  {dashboardData.district_name} District
                </h1>
                <span className={`badge badge-${dashboardData.groundwater_stress.toLowerCase().replace(/\s+/g, '-')}`}>
                  <ShieldAlert size={12} /> {dashboardData.groundwater_stress}
                </span>
                {dashboardData.tier === 1 && (
                  <span className="text-[11px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md font-bold inline-flex items-center gap-1">
                    <Sparkles size={11} className="text-emerald-600" /> TIER 1 HIGH-RES MAP
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {dashboardData.state} State • {dashboardData.region} Region • Coordinates: {dashboardData.coordinates.lat}°N, {dashboardData.coordinates.lon}°E
              </p>
            </div>

            {/* Quick Switcher Dropdown */}
            <div className="flex items-center bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 gap-2 shadow-sm w-full md:w-auto">
              <MapPin size={16} className="text-emerald-600 shrink-0" />
              <span className="text-xs text-slate-500 font-semibold shrink-0">Switch District:</span>
              <select
                value={id}
                onChange={(e) => handleDistrictChange(e.target.value)}
                className="bg-transparent border-none outline-none text-slate-900 font-bold text-xs sm:text-sm cursor-pointer w-full md:w-auto"
              >
                {allDistricts.map(d => (
                  <option key={d.id} value={d.id} className="bg-white text-slate-900">
                    {d.name} ({d.state}) - {d.stress}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* AI INFERENCE PIPELINE SIMULATION */}
        {aiInferenceRunning ? (
          <AIInferenceLoader
            districtName={currentDistrictName}
            onComplete={() => setAiInferenceRunning(false)}
          />
        ) : loading ? (
          <div className="text-center py-16 text-emerald-600">
            <LoadingSpinner message="Fetching Synthesized Model Output..." />
          </div>
        ) : error ? (
          <ErrorCard message={`Error loading district data: ${error}`} />
        ) : (
          <>
            {/* 1. Live AI Model Status Banner */}
            <AIModelStatusBanner
              districtName={currentDistrictName}
              onRerun={handleRerunInference}
            />

            {/* 2. Overview Metric Cards */}
            <OverviewCards data={dashboardData} />

            {/* 3. Sub-Navigation Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-2 bg-slate-200/70 p-1.5 rounded-2xl mb-6 border border-slate-300/70">
              {tabs.map(tab => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-md shadow-emerald-700/25 font-extrabold'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-white/60'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* 4. Tab Content Rendering */}
            {activeTab === 'crops' && (
              <CropRecommendation data={cropData} onCropChange={handleCropChange} />
            )}

            {activeTab === 'recharge' && (
              <RechargeMap data={rechargeData} />
            )}

            {activeTab === 'forecast' && (
              <ForecastChart data={forecastData} />
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

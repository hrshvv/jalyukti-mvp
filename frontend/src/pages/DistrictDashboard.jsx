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
    { id: 'crops', label: 'Crop Diversification', icon: <Sprout size={18} /> },
    { id: 'recharge', label: 'GIS Recharge Planner', icon: <Layers size={18} /> },
    { id: 'forecast', label: '10-Year Forecast', icon: <TrendingUp size={18} /> }
  ];

  const currentDistrictName = dashboardData?.district_name || (id ? id.charAt(0).toUpperCase() + id.slice(1) : 'District');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header currentDistrict={dashboardData ? { name: dashboardData.district_name, state: dashboardData.state, stress: dashboardData.groundwater_stress } : null} />

      <main style={{ maxWidth: '1440px', margin: '0 auto', padding: '2rem', flex: 1, width: '100%' }}>
        {/* District Title Bar & Switcher */}
        {dashboardData && (
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1.25rem',
            background: '#ffffff',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            borderRadius: '20px',
            padding: '1.5rem 1.75rem',
            boxShadow: '0 4px 16px rgba(6, 78, 59, 0.04)'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '1.85rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
                  {dashboardData.district_name} District
                </h1>
                <span className={`badge badge-${dashboardData.groundwater_stress.toLowerCase().replace(/\s+/g, '-')}`}>
                  <ShieldAlert size={12} /> {dashboardData.groundwater_stress}
                </span>
                {dashboardData.tier === 1 && (
                  <span style={{
                    fontSize: '0.72rem',
                    background: '#ecfdf5',
                    color: '#047857',
                    border: '1px solid #a7f3d0',
                    padding: '3px 9px',
                    borderRadius: '8px',
                    fontWeight: '700',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <Sparkles size={12} /> TIER 1 HIGH-RES MAP
                  </span>
                )}
              </div>
              <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '6px 0 0 0' }}>
                {dashboardData.state} State • {dashboardData.region} Region • Coordinates: {dashboardData.coordinates.lat}°N, {dashboardData.coordinates.lon}°E
              </p>
            </div>

            {/* Quick Switcher Dropdown */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '12px',
              padding: '8px 14px',
              gap: '8px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)'
            }}>
              <MapPin size={16} color="#059669" />
              <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: '600' }}>Switch District:</span>
              <select
                value={id}
                onChange={(e) => handleDistrictChange(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#0f172a',
                  fontWeight: '700',
                  fontSize: '0.88rem',
                  cursor: 'pointer'
                }}
              >
                {allDistricts.map(d => (
                  <option key={d.id} value={d.id} style={{ background: '#ffffff', color: '#0f172a' }}>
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
          <div style={{ textAlign: 'center', padding: '4rem', color: '#059669' }}>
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
            <div style={{
              display: 'flex',
              gap: '8px',
              background: '#f1f5f9',
              padding: '6px',
              borderRadius: '14px',
              marginBottom: '1.5rem',
              border: '1px solid #e2e8f0',
              flexWrap: 'wrap'
            }}>
              {tabs.map(tab => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      flex: '1 1 200px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      borderRadius: '10px',
                      border: 'none',
                      fontSize: '0.9rem',
                      fontWeight: isActive ? '800' : '600',
                      color: isActive ? '#ffffff' : '#475569',
                      background: isActive ? 'linear-gradient(135deg, #059669, #047857)' : 'transparent',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      boxShadow: isActive ? '0 4px 12px rgba(5, 150, 105, 0.25)' : 'none'
                    }}
                  >
                    {tab.icon}
                    {tab.label}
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

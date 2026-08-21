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
import OverviewCards from '../components/OverviewCards';
import CropRecommendation from '../components/CropRecommendation';
import RechargeMap from '../components/RechargeMap';
import ForecastChart from '../components/ForecastChart';
import ExplainabilityPanel from '../components/ExplainabilityPanel';
import { ChevronDown, MapPin, Building, ShieldAlert } from 'lucide-react';

export default function DistrictDashboard() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [allDistricts, setAllDistricts] = useState([]);
  const [dashboardData, setDashboardData] = useState(null);
  const [cropData, setCropData] = useState(null);
  const [rechargeData, setRechargeData] = useState(null);
  const [forecastData, setForecastData] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load district directory for switcher
  useEffect(() => {
    fetchDistricts().then(res => setAllDistricts(res.districts || []));
  }, []);

  // Load all district data
  const loadData = (districtId, currentCrop = null) => {
    setLoading(true);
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

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header currentDistrict={dashboardData ? { name: dashboardData.district_name, state: dashboardData.state, stress: dashboardData.groundwater_stress } : null} />

      <main style={{ maxWidth: '1440px', margin: '0 auto', padding: '1.5rem 2rem', flex: 1, width: '100%' }}>
        {/* District Title Bar & Switcher */}
        {dashboardData && (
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
                <h1 style={{ fontSize: '1.85rem', fontWeight: '800', color: '#ffffff', margin: 0 }}>
                  {dashboardData.district_name} District
                </h1>
                <span className={`badge badge-${dashboardData.groundwater_stress.toLowerCase().replace(/\s+/g, '-')}`}>
                  <ShieldAlert size={12} /> {dashboardData.groundwater_stress}
                </span>
                {dashboardData.tier === 1 && (
                  <span style={{
                    fontSize: '0.7rem',
                    background: 'rgba(6, 182, 212, 0.2)',
                    color: '#38bdf8',
                    border: '1px solid rgba(6, 182, 212, 0.35)',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    fontWeight: '700'
                  }}>
                    TIER 1 HIGH-RES MAP
                  </span>
                )}
              </div>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8', margin: '4px 0 0 0' }}>
                {dashboardData.state} State • {dashboardData.region} Region • Coordinates: {dashboardData.coordinates.lat}°N, {dashboardData.coordinates.lon}°E
              </p>
            </div>

            {/* Quick Switcher Dropdown */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '10px',
              padding: '6px 14px',
              gap: '8px'
            }}>
              <MapPin size={16} color="#38bdf8" />
              <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Switch District:</span>
              <select
                value={id}
                onChange={(e) => handleDistrictChange(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#ffffff',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  cursor: 'pointer'
                }}
              >
                {allDistricts.map(d => (
                  <option key={d.id} value={d.id} style={{ background: '#0f172a' }}>
                    {d.name} ({d.state}) - {d.stress}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#38bdf8' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>Loading District Hydrological Intelligence...</div>
          </div>
        ) : error ? (
          <div style={{ background: 'rgba(244, 63, 94, 0.15)', border: '1px solid #f43f5e', color: '#fca5a5', padding: '1rem', borderRadius: '12px' }}>
            Error loading district data: {error}
          </div>
        ) : (
          <>
            {/* 1. Hero Overview Cards */}
            <OverviewCards data={dashboardData} />

            {/* 2. Crop Diversification Engine */}
            <CropRecommendation data={cropData} onCropChange={handleCropChange} />

            {/* 3. GIS Artificial Recharge Map */}
            <RechargeMap data={rechargeData} />

            {/* 4. 10-Year Forecast Chart */}
            <ForecastChart data={forecastData} />

            {/* 5. Explainability Footer */}
            <ExplainabilityPanel />
          </>
        )}
      </main>
    </div>
  );
}

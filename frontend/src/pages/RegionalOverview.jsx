import React, { useState, useEffect } from 'react';
import { fetchRegionalOverview } from '../utils/api';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import HowItWorks from '../components/HowItWorks';
import QuickStartDistricts from '../components/QuickStartDistricts';
import RegionalChoropleth from '../components/RegionalChoropleth';
import DistrictTable from '../components/DistrictTable';
import ExplainabilityPanel from '../components/ExplainabilityPanel';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorCard from '../components/ui/ErrorCard';

export default function RegionalOverview() {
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

  const handleExploreMap = () => {
    const el = document.getElementById('regional-map-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header selectedState={selectedState} onStateChange={setSelectedState} />

      <main style={{ maxWidth: '1440px', margin: '0 auto', padding: '2rem', flex: 1, width: '100%' }}>
        {/* 1. Hero Section */}
        <HeroSection
          selectedState={selectedState}
          onStateChange={setSelectedState}
          summaryData={data?.summary}
          onExploreMap={handleExploreMap}
        />

        {/* 2. How It Works (3-Step Visual Guide) */}
        <HowItWorks />

        {/* 3. Quick Start Featured Districts */}
        <QuickStartDistricts />

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#059669' }}>
            <LoadingSpinner message="Loading Regional Hydrogeological Datasets & Spatial Boundaries..." />
          </div>
        ) : error ? (
          <ErrorCard message={`Error loading regional data: ${error}`} />
        ) : (
          <>
            {/* 4. Interactive Choropleth Map */}
            <div id="regional-map-section" style={{ marginBottom: '2rem' }}>
              <RegionalChoropleth geojson={data.geojson} />
            </div>

            {/* 5. Searchable District Table */}
            <div style={{ marginBottom: '2rem' }}>
              <DistrictTable districts={data.districts} />
            </div>

            {/* 6. Explainability & Data Sources */}
            <ExplainabilityPanel />
          </>
        )}
      </main>
    </div>
  );
}

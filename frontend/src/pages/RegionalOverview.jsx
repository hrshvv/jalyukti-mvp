import React, { useState, useEffect } from 'react';
import { fetchRegionalOverview } from '../utils/api';
import Header from '../components/Header';
import Footer from '../components/Footer';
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
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      <Header selectedState={selectedState} onStateChange={setSelectedState} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full flex-1">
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
          <div className="text-center py-16 text-emerald-600">
            <LoadingSpinner message="Loading Regional Hydrogeological Datasets & Spatial Boundaries..." />
          </div>
        ) : error ? (
          <ErrorCard message={`Error loading regional data: ${error}`} />
        ) : (
          <>
            {/* 4. Interactive Choropleth Map */}
            <div id="regional-map-section" className="mb-6 sm:mb-8">
              <RegionalChoropleth geojson={data.geojson} />
            </div>

            {/* 5. Searchable District Table */}
            <div className="mb-6 sm:mb-8">
              <DistrictTable districts={data.districts} />
            </div>

            {/* 6. Explainability & Data Sources */}
            <ExplainabilityPanel />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

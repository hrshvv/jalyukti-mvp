import React, { useState, useEffect } from 'react';
import { fetchRegionalOverview } from '../utils/api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DistrictTable from '../components/DistrictTable';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorCard from '../components/ui/ErrorCard';

export default function DirectoryPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchRegionalOverview('all')
      .then(res => {
        setData(res);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <main style={{ maxWidth: '1440px', margin: '0 auto', padding: '2rem', flex: 1, width: '100%' }}>
        {/* Page Top Header */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              background: '#ecfdf5',
              color: '#047857',
              border: '1px solid #a7f3d0',
              padding: '3px 8px',
              borderRadius: '6px',
              fontSize: '0.72rem',
              fontWeight: '800'
            }}>
              DATA DIRECTORY
            </span>
            <h1 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
              All 45 Districts Directory
            </h1>
          </div>
          <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '3px 0 0 0' }}>
            Search, sort, and filter groundwater depth, annual rate of decline, dominant kharif crops, and AI recommendations.
          </p>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#059669' }}>
            <LoadingSpinner message="Loading 45 District Hydrogeological Records..." />
          </div>
        ) : error ? (
          <ErrorCard message={`Error loading directory: ${error}`} />
        ) : (
          <DistrictTable districts={data?.districts || []} />
        )}
      </main>

      <Footer />
    </div>
  );
}

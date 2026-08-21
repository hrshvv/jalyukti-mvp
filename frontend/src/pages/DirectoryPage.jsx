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
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full flex-1">
        {/* Page Top Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-black uppercase">
              DATA DIRECTORY
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-emerald-950">
              All 45 Districts Directory
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Search, sort, and filter groundwater depth, annual rate of decline, dominant kharif crops, and AI recommendations.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-16 text-emerald-600">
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

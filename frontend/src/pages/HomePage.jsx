import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchRegionalOverview, fetchDistricts } from '../utils/api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import QuickStartDistricts from '../components/QuickStartDistricts';
import {
  Map,
  Sprout,
  Layers,
  TrendingUp,
  ArrowRight,
  Search
} from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [districtList, setDistrictList] = useState([]);
  const [searchDistrict, setSearchDistrict] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    fetchRegionalOverview('all')
      .then(res => setData(res))
      .catch(err => console.error(err));

    fetchDistricts()
      .then(res => setDistrictList(res.districts || []))
      .catch(err => console.error(err));
  }, []);

  const filteredDistricts = useMemo(() => {
    if (!searchDistrict.trim()) return districtList.slice(0, 8);
    return districtList.filter(d =>
      d.name.toLowerCase().includes(searchDistrict.toLowerCase()) ||
      d.state.toLowerCase().includes(searchDistrict.toLowerCase())
    );
  }, [districtList, searchDistrict]);

  const handleSelectDistrict = (districtId) => {
    navigate(`/district/${districtId}`);
  };

  const features = [
    {
      title: 'Regional Stress Map',
      badge: 'GIS CHOROPLETH',
      description: 'Interactive map of all 45 districts in Punjab & Haryana categorized by CGWB groundwater exploitation levels.',
      icon: <Map size={22} className="text-emerald-600" />,
      link: '/map',
      linkText: 'Open Map Explorer'
    },
    {
      title: 'Crop Diversification AI',
      badge: 'AGRONOMIC AI',
      description: 'Break the Paddy-Wheat monoculture with high-yield, water-saving alternatives and policy subsidies up to ₹17,500/ha.',
      icon: <Sprout size={22} className="text-emerald-600" />,
      link: '/districts',
      linkText: 'Choose District'
    },
    {
      title: 'GIS Recharge Site Finder',
      badge: '500M PRECISION GIS',
      description: 'Multi-layer spatial analysis of soil permeability, slope, and rainfall to pinpoint optimal artificial recharge shafts.',
      icon: <Layers size={22} className="text-emerald-600" />,
      link: '/district/sangrur',
      linkText: 'View 500m GIS Map'
    },
    {
      title: '10-Year Aquifer Forecaster',
      badge: 'AI 10-YR PROJECTION',
      description: 'Scientific projection comparing baseline depletion vs. JalYukti intervention scenarios (2024–2034).',
      icon: <TrendingUp size={22} className="text-emerald-600" />,
      link: '/districts',
      linkText: 'Inspect Projections'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full flex-1">
        {/* Prominent Onboarding Hero Section */}
        <section className="relative rounded-3xl bg-gradient-to-br from-white via-emerald-50/50 to-teal-50/30 border border-emerald-500/20 p-6 sm:p-10 md:p-12 mb-8 sm:mb-10 shadow-lg shadow-emerald-950/5 overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 left-1/3 w-64 h-64 rounded-full bg-teal-400/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl">
            {/* Badges row */}
            <div className="flex items-center gap-2.5 mb-4 flex-wrap">
              <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1 rounded-full text-xs font-black tracking-wide flex items-center gap-1.5 shadow-sm">
                🌱 AI SUB-SURFACE HYDROGEOLOGY & CROP RESILIENCE
              </span>
              <span className="text-xs text-slate-500 font-semibold">
                Punjab & Haryana • 45 Districts
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-emerald-950 tracking-tight leading-[1.12] mb-4">
              Find Groundwater Solutions{' '}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 bg-clip-text text-transparent">
                Before Aquifers Run Dry.
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed mb-8 max-w-3xl font-medium">
              JalYukti is an open decision-support platform designed to break the rice-wheat monoculture trap, safeguard farm incomes with state subsidies up to <strong className="text-emerald-800">₹17,500/ha</strong>, and locate artificial recharge structures across 45 districts.
            </p>

            {/* FIRST TIME VISITOR "START HERE" DISTRICT SEARCH BOX */}
            <div className="bg-white border-2 border-emerald-500/30 rounded-2xl p-5 sm:p-6 shadow-xl shadow-emerald-950/5 mb-6 relative">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-emerald-100 text-emerald-800 text-[11px] font-black px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                  START HERE
                </span>
                <span className="text-xs sm:text-sm font-bold text-emerald-950">
                  Select or Search Your District to Get Started:
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 relative">
                <div className="flex-1 flex items-center bg-slate-50 hover:bg-white border border-slate-300 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-500/20 rounded-xl px-4 py-3 gap-3 transition-all">
                  <Search size={18} className="text-emerald-600 shrink-0" />
                  <input
                    type="text"
                    placeholder="Type district name (e.g. Sangrur, Kurukshetra, Bathinda...)"
                    value={searchDistrict}
                    onChange={(e) => {
                      setSearchDistrict(e.target.value);
                      setIsDropdownOpen(true);
                    }}
                    onFocus={() => setIsDropdownOpen(true)}
                    className="border-none outline-none bg-transparent w-full text-xs sm:text-sm text-slate-900 font-semibold placeholder:text-slate-400"
                  />
                </div>

                <button
                  onClick={() => {
                    if (filteredDistricts.length > 0) {
                      handleSelectDistrict(filteredDistricts[0].id);
                    } else {
                      navigate('/districts');
                    }
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-6 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-emerald-600/25 transition-all cursor-pointer shrink-0"
                >
                  <span>View District Analytics</span>
                  <ArrowRight size={16} />
                </button>
              </div>

              {/* Autocomplete Dropdown */}
              {isDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-2xl z-30 max-h-60 overflow-y-auto p-1.5 space-y-0.5">
                  {filteredDistricts.length > 0 ? (
                    filteredDistricts.map(d => (
                      <div
                        key={d.id}
                        onClick={() => {
                          handleSelectDistrict(d.id);
                          setIsDropdownOpen(false);
                        }}
                        className="px-3.5 py-2.5 rounded-lg cursor-pointer flex justify-between items-center text-xs sm:text-sm hover:bg-emerald-50 transition-colors"
                      >
                        <div>
                          <strong className="text-slate-900">{d.name}</strong>{' '}
                          <span className="text-slate-500">({d.state})</span>
                        </div>
                        <span className={`badge badge-${d.stress.toLowerCase().replace(/\s+/g, '-')}`}>
                          {d.stress}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-slate-400 text-xs sm:text-sm">
                      No matching district found. Try browsing the directory.
                    </div>
                  )}
                </div>
              )}

              {/* Quick Preset Chips */}
              <div className="flex items-center gap-2 mt-4 flex-wrap">
                <span className="text-[11px] sm:text-xs text-slate-500 font-bold">🔥 Popular Districts:</span>
                {[
                  { id: 'sangrur', label: 'Sangrur (Punjab)' },
                  { id: 'kurukshetra', label: 'Kurukshetra (Haryana)' },
                  { id: 'bathinda', label: 'Bathinda' },
                  { id: 'sirsa', label: 'Sirsa' },
                  { id: 'ludhiana', label: 'Ludhiana' }
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectDistrict(item.id)}
                    className="bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white border border-emerald-200 hover:border-emerald-600 px-3 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-2xs"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Alternative Action Links */}
            <div className="flex flex-wrap gap-3 items-center">
              <button
                onClick={() => navigate('/map')}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
              >
                <Map size={16} className="text-emerald-600" />
                <span>Explore Regional Map</span>
              </button>

              <button
                onClick={() => navigate('/districts')}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
              >
                <span>Browse All 45 Districts Directory</span>
                <ArrowRight size={14} className="text-slate-400" />
              </button>
            </div>
          </div>
        </section>

        {/* "Choose Your Goal" 2-Card Visual Path Finder */}
        <section className="mb-6 sm:mb-8">
          <div className="text-center max-w-xl mx-auto mb-4 sm:mb-6">
            <span className="text-xs font-black text-emerald-600 uppercase tracking-wider">
              GUIDED ONBOARDING
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-emerald-950 mt-1">
              What would you like to explore today?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Path 1: Farmer / Agronomist */}
            <div
              onClick={() => navigate('/districts')}
              className="bg-white border border-emerald-500/20 hover:border-emerald-500 rounded-2xl p-5 sm:p-6 cursor-pointer transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-emerald-50 p-2.5 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Sprout size={24} />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-emerald-600 block uppercase tracking-wide">
                      FOR FARMERS & AGRONOMISTS
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-emerald-950">
                      Crop Diversification & Subsidies
                    </h3>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Compare your current Paddy crop against water-saving alternatives (Maize, Cotton, Pulses). Check net profit and government subsidies up to <strong>₹17,500/ha</strong>.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-emerald-600">
                <span>Select District for Crop Advice</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Path 2: Policymaker / Researcher */}
            <div
              onClick={() => navigate('/map')}
              className="bg-white border border-emerald-500/20 hover:border-emerald-500 rounded-2xl p-5 sm:p-6 cursor-pointer transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-emerald-50 p-2.5 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Map size={24} />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-emerald-600 block uppercase tracking-wide">
                      FOR POLICYMAKERS & PLANNERS
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-emerald-950">
                      Groundwater Crisis & GIS Recharge
                    </h3>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Inspect regional depletion trends across 45 districts and 500m precision GIS terrain overlays for building check dams and recharge shafts.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-emerald-600">
                <span>Open GIS Spatial Map</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </section>

        {/* 4 Clean Visual Feature Cards */}
        <section className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-4 gap-2">
            <div>
              <span className="text-xs font-black text-emerald-600 uppercase tracking-wider">
                CORE CAPABILITIES
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-emerald-950 mt-1">
                What JalYukti Delivers
              </h2>
            </div>
            <Link to="/map" className="text-xs sm:text-sm font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
              Explore Map Platform <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {features.map((item, idx) => (
              <div
                key={idx}
                onClick={() => navigate(item.link)}
                className="bg-white border border-emerald-500/20 hover:border-emerald-500 rounded-2xl p-5 cursor-pointer transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-extrabold text-emerald-600 tracking-wider">
                    {item.badge}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-emerald-950 mt-1 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                  <span>{item.linkText}</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Live Hydrogeological Metrics Strip */}
        <section className="bg-white border border-emerald-500/20 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
            <h3 className="text-sm sm:text-base font-bold text-emerald-950">
              Punjab & Haryana Hydrogeological Snapshot (CGWB 2024)
            </h3>
            <span className="text-xs text-slate-500 font-semibold">
              45 Administrative Districts Monitored
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5">
              <span className="text-[11px] text-rose-700 font-bold uppercase tracking-wider block">Over-Exploited</span>
              <div className="text-xl sm:text-2xl font-black text-rose-600 mt-1">
                {data?.summary?.over_exploited_count ?? 32} <span className="text-xs text-slate-500 font-semibold">/ 45</span>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5">
              <span className="text-[11px] text-emerald-700 font-bold uppercase tracking-wider block">Avg Water Depth</span>
              <div className="text-xl sm:text-2xl font-black text-emerald-700 mt-1">
                {data?.summary?.avg_gw_depth_mbgl ?? 22.4} <span className="text-xs text-slate-500 font-semibold">m bgl</span>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5">
              <span className="text-[11px] text-amber-700 font-bold uppercase tracking-wider block">Avg Rate of Fall</span>
              <div className="text-xl sm:text-2xl font-black text-amber-700 mt-1">
                -{data?.summary?.avg_annual_decline_m ?? 0.62} <span className="text-xs text-slate-500 font-semibold">m / yr</span>
              </div>
            </div>

            <div className="bg-teal-50 border border-teal-200 rounded-xl p-3.5">
              <span className="text-[11px] text-teal-700 font-bold uppercase tracking-wider block">Max Water Saving</span>
              <div className="text-xl sm:text-2xl font-black text-teal-700 mt-1">
                Up to 65%
              </div>
            </div>
          </div>
        </section>

        {/* 1-Click Fast District Launcher */}
        <QuickStartDistricts />
      </main>

      <Footer />
    </div>
  );
}

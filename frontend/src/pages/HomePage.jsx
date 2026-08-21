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
      icon: <Map size={24} color="#059669" />,
      link: '/map',
      linkText: 'Open Map Explorer'
    },
    {
      title: 'Crop Diversification AI',
      badge: 'AGRONOMIC OPTIMIZER',
      description: 'Break the Paddy-Wheat monoculture with high-yield, water-saving alternatives and policy subsidies up to ₹17,500/ha.',
      icon: <Sprout size={24} color="#059669" />,
      link: '/districts',
      linkText: 'Choose District'
    },
    {
      title: 'GIS Recharge Site Finder',
      badge: '500M PRECISION GIS',
      description: 'Multi-layer spatial analysis of soil permeability, slope, and rainfall to pinpoint optimal artificial recharge shafts.',
      icon: <Layers size={24} color="#059669" />,
      link: '/district/sangrur',
      linkText: 'View 500m GIS Map'
    },
    {
      title: '10-Year Aquifer Forecaster',
      badge: 'OLS STATISTICAL MODEL',
      description: 'Scientific projection comparing baseline depletion vs. JalYukti intervention scenarios (2024–2034).',
      icon: <TrendingUp size={24} color="#059669" />,
      link: '/districts',
      linkText: 'Inspect Projections'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <main style={{ maxWidth: '1440px', margin: '0 auto', padding: '2rem', flex: 1, width: '100%' }}>
        {/* Prominent Onboarding Hero Section */}
        <section style={{
          borderRadius: '24px',
          background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 60%, #ecfdf5 100%)',
          border: '1px solid rgba(16, 185, 129, 0.25)',
          padding: '3rem 2.5rem',
          marginBottom: '2rem',
          boxShadow: '0 20px 40px -15px rgba(6, 78, 59, 0.06)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Subtle Ambient Blob */}
          <div style={{
            position: 'absolute',
            top: '-60px',
            right: '-60px',
            width: '280px',
            height: '280px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, transparent 70%)',
            pointerEvents: 'none'
          }} />

          <div style={{ maxWidth: '840px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span style={{
                background: '#ecfdf5',
                color: '#047857',
                border: '1px solid #a7f3d0',
                padding: '4px 12px',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: '800'
              }}>
                🌱 AI SUB-SURFACE HYDROGEOLOGY & CROP RESILIENCE
              </span>
              <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: '600' }}>
                Punjab & Haryana • 45 Districts
              </span>
            </div>

            <h1 style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              fontWeight: '900',
              lineHeight: 1.12,
              color: '#064e3b',
              letterSpacing: '-0.03em',
              marginBottom: '1rem'
            }}>
              Find Groundwater Solutions{' '}
              <span style={{
                background: 'linear-gradient(135deg, #059669 0%, #0d9488 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Before Aquifers Run Dry.
              </span>
            </h1>

            <p style={{
              fontSize: '1.05rem',
              color: '#334155',
              lineHeight: 1.55,
              margin: '0 0 1.75rem 0',
              maxWidth: '740px'
            }}>
              JalYukti is an open decision-support platform designed to break the rice-wheat monoculture trap, safeguard farm incomes with state subsidies up to <strong>₹17,500/ha</strong>, and locate artificial recharge structures across 45 districts.
            </p>

            {/* FIRST TIME VISITOR "START HERE" DISTRICT SEARCH BOX */}
            <div style={{
              background: '#ffffff',
              border: '2px solid #10b981',
              borderRadius: '16px',
              padding: '1.25rem',
              boxShadow: '0 8px 25px rgba(6, 78, 59, 0.08)',
              marginBottom: '1.25rem',
              position: 'relative'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{
                  background: '#dcfce7',
                  color: '#047857',
                  fontSize: '0.72rem',
                  fontWeight: '800',
                  padding: '2px 8px',
                  borderRadius: '6px'
                }}>
                  START HERE
                </span>
                <span style={{ fontSize: '0.88rem', fontWeight: '700', color: '#064e3b' }}>
                  Select or Search Your District to Get Started:
                </span>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', position: 'relative' }}>
                <div style={{
                  flex: '1 1 260px',
                  display: 'flex',
                  alignItems: 'center',
                  background: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  borderRadius: '10px',
                  padding: '8px 12px',
                  gap: '8px'
                }}>
                  <Search size={18} color="#059669" />
                  <input
                    type="text"
                    placeholder="Type district name (e.g. Sangrur, Kurukshetra, Bathinda...)"
                    value={searchDistrict}
                    onChange={(e) => {
                      setSearchDistrict(e.target.value);
                      setIsDropdownOpen(true);
                    }}
                    onFocus={() => setIsDropdownOpen(true)}
                    style={{
                      border: 'none',
                      outline: 'none',
                      background: 'transparent',
                      width: '100%',
                      fontSize: '0.92rem',
                      color: '#0f172a',
                      fontWeight: '600'
                    }}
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
                  style={{
                    background: '#059669',
                    color: '#ffffff',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '10px',
                    fontSize: '0.92rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: '0 2px 8px rgba(5, 150, 105, 0.25)',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#047857'}
                  onMouseLeave={(e) => e.currentTarget.style.background = '#059669'}
                >
                  View District Analytics <ArrowRight size={16} />
                </button>
              </div>

              {/* Autocomplete Dropdown */}
              {isDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    marginTop: '6px',
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                    zIndex: 100,
                    maxHeight: '220px',
                    overflowY: 'auto',
                    padding: '6px'
                  }}
                >
                  {filteredDistricts.length > 0 ? (
                    filteredDistricts.map(d => (
                      <div
                        key={d.id}
                        onClick={() => {
                          handleSelectDistrict(d.id);
                          setIsDropdownOpen(false);
                        }}
                        style={{
                          padding: '8px 12px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: '0.86rem',
                          color: '#0f172a',
                          transition: 'background 0.15s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#ecfdf5'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <div>
                          <strong>{d.name}</strong> <span style={{ color: '#64748b' }}>({d.state})</span>
                        </div>
                        <span className={`badge badge-${d.stress.toLowerCase().replace(/\s+/g, '-')}`} style={{ fontSize: '0.68rem', padding: '2px 6px' }}>
                          {d.stress}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div style={{ padding: '8px 12px', color: '#94a3b8', fontSize: '0.85rem' }}>
                      No matching district found. Try browsing the directory.
                    </div>
                  )}
                </div>
              )}

              {/* Quick Preset Chips */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>🔥 Popular Districts:</span>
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
                    style={{
                      background: '#f0fdf4',
                      border: '1px solid #a7f3d0',
                      color: '#065f46',
                      borderRadius: '6px',
                      padding: '3px 9px',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      transition: 'all 0.15s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#059669';
                      e.currentTarget.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#f0fdf4';
                      e.currentTarget.style.color = '#065f46';
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Alternative Action Links */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                onClick={() => navigate('/map')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#334155',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                <Map size={16} color="#059669" /> Explore Regional Map
              </button>

              <button
                onClick={() => navigate('/districts')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#334155',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                Browse All 45 Districts Directory
              </button>
            </div>
          </div>
        </section>

        {/* "Choose Your Goal" 2-Card Visual Path Finder */}
        <section style={{ marginBottom: '2.5rem' }}>
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 1.5rem auto' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#059669', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              GUIDED ONBOARDING
            </span>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#064e3b', margin: '2px 0 0 0' }}>
              What would you like to explore today?
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {/* Path 1: Farmer / Agronomist */}
            <div
              onClick={() => navigate('/districts')}
              style={{
                background: '#ffffff',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                borderRadius: '18px',
                padding: '1.75rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: '0 4px 14px rgba(6, 78, 59, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#059669';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 12px 25px rgba(5, 150, 105, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.25)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(6, 78, 59, 0.04)';
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                  <div style={{ background: '#ecfdf5', padding: '10px', borderRadius: '12px', color: '#059669' }}>
                    <Sprout size={24} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '800' }}>FOR FARMERS & AGRONOMISTS</span>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
                      Crop Diversification & Subsidies
                    </h3>
                  </div>
                </div>
                <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.55, margin: 0 }}>
                  Compare your current Paddy crop against water-saving alternatives (Maize, Cotton, Pulses). Check net profit and government subsidies up to <strong>₹17,500/ha</strong>.
                </p>
              </div>

              <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '6px', color: '#059669', fontWeight: '800', fontSize: '0.88rem' }}>
                <span>Select District for Crop Advice</span>
                <ArrowRight size={16} />
              </div>
            </div>

            {/* Path 2: Policymaker / Researcher */}
            <div
              onClick={() => navigate('/map')}
              style={{
                background: '#ffffff',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                borderRadius: '18px',
                padding: '1.75rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: '0 4px 14px rgba(6, 78, 59, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#059669';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 12px 25px rgba(5, 150, 105, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.25)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(6, 78, 59, 0.04)';
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                  <div style={{ background: '#ecfdf5', padding: '10px', borderRadius: '12px', color: '#059669' }}>
                    <Map size={24} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.72rem', color: '#059669', fontWeight: '800' }}>FOR POLICYMAKERS & PLANNERS</span>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
                      Groundwater Crisis & GIS Recharge
                    </h3>
                  </div>
                </div>
                <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.55, margin: 0 }}>
                  Inspect regional depletion trends across 45 districts and 500m precision GIS terrain overlays for building check dams and recharge shafts.
                </p>
              </div>

              <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '6px', color: '#059669', fontWeight: '800', fontSize: '0.88rem' }}>
                <span>Open GIS Spatial Map</span>
                <ArrowRight size={16} />
              </div>
            </div>
          </div>
        </section>

        {/* 4 Clean Visual Feature Cards */}
        <section style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#059669', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                CORE CAPABILITIES
              </span>
              <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#064e3b', margin: '2px 0 0 0' }}>
                What JalYukti Delivers
              </h2>
            </div>
            <Link to="/map" style={{ fontSize: '0.85rem', color: '#059669', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
              Explore Map Platform <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem'
          }}>
            {features.map((item, idx) => (
              <div
                key={idx}
                onClick={() => navigate(item.link)}
                style={{
                  background: '#ffffff',
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: '0 4px 12px rgba(6, 78, 59, 0.03)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#059669';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 12px 25px rgba(5, 150, 105, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.2)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(6, 78, 59, 0.03)';
                }}
              >
                <div>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: '#ecfdf5',
                    border: '1px solid #a7f3d0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1rem'
                  }}>
                    {item.icon}
                  </div>
                  <span style={{ fontSize: '0.68rem', fontWeight: '800', color: '#059669', letterSpacing: '0.04em' }}>
                    {item.badge}
                  </span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#064e3b', margin: '4px 0 8px 0' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                    {item.description}
                  </p>
                </div>

                <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '6px', color: '#047857', fontWeight: '700', fontSize: '0.82rem' }}>
                  <span>{item.linkText}</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Live Hydrogeological Metrics Strip */}
        <section style={{
          background: '#ffffff',
          border: '1px solid rgba(16, 185, 129, 0.2)',
          borderRadius: '20px',
          padding: '1.75rem',
          marginBottom: '2.5rem',
          boxShadow: '0 4px 16px rgba(6, 78, 59, 0.03)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '8px' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
              Punjab & Haryana Hydrogeological Snapshot (CGWB 2024)
            </h3>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>
              45 Administrative Districts Monitored
            </span>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem'
          }}>
            <div style={{ background: '#fff1f2', border: '1px solid #fecdd3', borderRadius: '12px', padding: '1rem' }}>
              <span style={{ fontSize: '0.72rem', color: '#be123c', fontWeight: '800', textTransform: 'uppercase' }}>Over-Exploited</span>
              <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#e11d48', marginTop: '2px' }}>
                {data?.summary?.over_exploited_count ?? 32} <span style={{ fontSize: '0.85rem', color: '#64748b' }}>/ 45</span>
              </div>
            </div>

            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '1rem' }}>
              <span style={{ fontSize: '0.72rem', color: '#047857', fontWeight: '800', textTransform: 'uppercase' }}>Avg Water Depth</span>
              <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#047857', marginTop: '2px' }}>
                {data?.summary?.avg_gw_depth_mbgl ?? 22.4} <span style={{ fontSize: '0.85rem', color: '#64748b' }}>m bgl</span>
              </div>
            </div>

            <div style={{ background: '#fef3c7', border: '1px solid #fde68a', borderRadius: '12px', padding: '1rem' }}>
              <span style={{ fontSize: '0.72rem', color: '#b45309', fontWeight: '800', textTransform: 'uppercase' }}>Avg Rate of Fall</span>
              <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#b45309', marginTop: '2px' }}>
                -{data?.summary?.avg_annual_decline_m ?? 0.62} <span style={{ fontSize: '0.85rem', color: '#64748b' }}>m / yr</span>
              </div>
            </div>

            <div style={{ background: '#f0fdfa', border: '1px solid #99f6e4', borderRadius: '12px', padding: '1rem' }}>
              <span style={{ fontSize: '0.72rem', color: '#0f766e', fontWeight: '800', textTransform: 'uppercase' }}>Max Water Saving</span>
              <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0f766e', marginTop: '2px' }}>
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

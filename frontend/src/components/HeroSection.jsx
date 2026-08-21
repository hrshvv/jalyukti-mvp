import React from 'react';
import {
  Sprout,
  Droplets,
  ShieldAlert,
  ArrowRight,
  TrendingDown,
  Award,
  CheckCircle2,
  MapPin
} from 'lucide-react';

export default function HeroSection({ selectedState, onStateChange, summaryData, onExploreMap }) {
  const overExploited = summaryData?.over_exploited_count ?? 32;
  const totalDistricts = summaryData?.total_districts ?? 45;
  const avgDepth = summaryData?.avg_gw_depth_mbgl ?? 22.4;
  const avgDecline = summaryData?.avg_annual_decline_m ?? 0.62;

  const scrollToMap = () => {
    if (onExploreMap) {
      onExploreMap();
    } else {
      const el = document.getElementById('regional-map-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section style={{
      position: 'relative',
      borderRadius: '24px',
      background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 50%, #ecfdf5 100%)',
      border: '1px solid rgba(16, 185, 129, 0.25)',
      boxShadow: '0 20px 40px -15px rgba(6, 78, 59, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.8) inset',
      padding: '2.5rem 2rem',
      marginBottom: '2rem',
      overflow: 'hidden'
    }}>
      {/* Background Glows */}
      <div style={{
        position: 'absolute',
        top: '-80px',
        right: '-80px',
        width: '320px',
        height: '320px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-60px',
        left: '20%',
        width: '240px',
        height: '240px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(13, 148, 136, 0.12) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{
        position: 'relative',
        zIndex: 1,
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '2rem'
      }}>
        {/* Top Tag & Header Row */}
        <div style={{ maxWidth: '920px' }}>
          {/* Top Pill Badges */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '1rem' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#ecfdf5',
              border: '1px solid #a7f3d0',
              color: '#047857',
              padding: '5px 12px',
              borderRadius: '9999px',
              fontSize: '0.78rem',
              fontWeight: '700',
              letterSpacing: '0.03em'
            }}>
              <Sprout size={15} color="#059669" />
              AI GROUNDWATER & CROP RESILIENCE PLATFORM
            </span>

            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#ffe4e6',
              border: '1px solid #fecdd3',
              color: '#be123c',
              padding: '5px 12px',
              borderRadius: '9999px',
              fontSize: '0.78rem',
              fontWeight: '700'
            }}>
              <ShieldAlert size={14} color="#e11d48" />
              32 CRITICAL DISTRICTS
            </span>

            <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '500' }}>
              CGWB 2024 • NASA POWER • SoilGrids 250m
            </span>
          </div>

          {/* Main Title */}
          <h1 style={{
            fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
            fontWeight: '900',
            lineHeight: 1.15,
            color: '#064e3b',
            letterSpacing: '-0.03em',
            marginBottom: '0.9rem'
          }}>
            Restoring Subsurface Aquifers.{' '}
            <span style={{
              background: 'linear-gradient(135deg, #059669 0%, #0d9488 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Breaking the Paddy-Wheat Monoculture.
            </span>
          </h1>

          {/* Conversational Explanation */}
          <p style={{
            fontSize: '1.05rem',
            lineHeight: 1.6,
            color: '#334155',
            margin: '0 0 1.25rem 0',
            maxWidth: '840px'
          }}>
            <strong>What is JalYukti?</strong> Groundwater in Punjab and Haryana is dropping by up to 1 meter per year due to water-intensive flood-irrigated Paddy. <strong>JalYukti is an AI platform</strong> that helps policymakers and farmers switch to high-profit alternative crops (Maize, Cotton, Pulses) with state subsidies up to <strong>₹17,500/ha</strong> and locate optimal <strong>artificial recharge structures</strong>.
          </p>

          {/* State Switcher & Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {onStateChange && (
              <div style={{
                display: 'inline-flex',
                background: '#ffffff',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                borderRadius: '12px',
                padding: '4px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
              }}>
                {[
                  { id: 'all', label: 'All Districts (45)' },
                  { id: 'Punjab', label: 'Punjab (23)' },
                  { id: 'Haryana', label: 'Haryana (22)' }
                ].map(tab => {
                  const isActive = selectedState === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => onStateChange(tab.id)}
                      style={{
                        background: isActive ? 'linear-gradient(135deg, #059669, #047857)' : 'transparent',
                        color: isActive ? '#ffffff' : '#475569',
                        border: 'none',
                        padding: '7px 16px',
                        borderRadius: '9px',
                        fontSize: '0.85rem',
                        fontWeight: '700',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        boxShadow: isActive ? '0 4px 12px rgba(5, 150, 105, 0.3)' : 'none'
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}

            <button
              onClick={scrollToMap}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: '#059669',
                border: '1px solid #047857',
                color: '#ffffff',
                padding: '9px 18px',
                borderRadius: '12px',
                fontSize: '0.88rem',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(5, 150, 105, 0.25)',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#047857';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#059669';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <MapPin size={16} color="#ffffff" />
              Explore Interactive Map <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Dynamic Metric Cards Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem'
        }}>
          {/* Stat 1: Over-Exploited */}
          <div style={{
            background: '#ffffff',
            border: '1px solid rgba(225, 29, 72, 0.2)',
            borderRadius: '16px',
            padding: '1.25rem',
            boxShadow: '0 4px 12px rgba(225, 29, 72, 0.04)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px'
          }}>
            <div style={{
              background: '#ffe4e6',
              padding: '10px',
              borderRadius: '12px',
              color: '#e11d48'
            }}>
              <ShieldAlert size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Over-Exploited Zones
              </span>
              <div style={{ fontSize: '1.65rem', fontWeight: '900', color: '#e11d48', marginTop: '2px', lineHeight: 1.1 }}>
                {overExploited} <span style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: '600' }}>/ {totalDistricts}</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: '#64748b', margin: '4px 0 0 0' }}>
                Extraction exceeds natural recharge
              </p>
            </div>
          </div>

          {/* Stat 2: Average Aquifer Depth */}
          <div style={{
            background: '#ffffff',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            borderRadius: '16px',
            padding: '1.25rem',
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.05)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px'
          }}>
            <div style={{
              background: '#ecfdf5',
              padding: '10px',
              borderRadius: '12px',
              color: '#059669'
            }}>
              <Droplets size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Avg Water Depth
              </span>
              <div style={{ fontSize: '1.65rem', fontWeight: '900', color: '#047857', marginTop: '2px', lineHeight: 1.1 }}>
                {avgDepth} <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>m bgl</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: '#64748b', margin: '4px 0 0 0' }}>
                Reaching critical bedrock depth
              </p>
            </div>
          </div>

          {/* Stat 3: Rate of Depletion */}
          <div style={{
            background: '#ffffff',
            border: '1px solid rgba(217, 119, 6, 0.2)',
            borderRadius: '16px',
            padding: '1.25rem',
            boxShadow: '0 4px 12px rgba(217, 119, 6, 0.04)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px'
          }}>
            <div style={{
              background: '#fef3c7',
              padding: '10px',
              borderRadius: '12px',
              color: '#d97706'
            }}>
              <TrendingDown size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Avg Depletion Rate
              </span>
              <div style={{ fontSize: '1.65rem', fontWeight: '900', color: '#b45309', marginTop: '2px', lineHeight: 1.1 }}>
                -{avgDecline} <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>m / yr</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: '#64748b', margin: '4px 0 0 0' }}>
                Annual water table drop
              </p>
            </div>
          </div>

          {/* Stat 4: Water Saving Potential */}
          <div style={{
            background: '#ffffff',
            border: '1px solid rgba(13, 148, 136, 0.25)',
            borderRadius: '16px',
            padding: '1.25rem',
            boxShadow: '0 4px 12px rgba(13, 148, 136, 0.05)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px'
          }}>
            <div style={{
              background: '#f0fdfa',
              padding: '10px',
              borderRadius: '12px',
              color: '#0d9488'
            }}>
              <Award size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Diversification Gain
              </span>
              <div style={{ fontSize: '1.65rem', fontWeight: '900', color: '#0f766e', marginTop: '2px', lineHeight: 1.1 }}>
                Up to 65%
              </div>
              <p style={{ fontSize: '0.75rem', color: '#64748b', margin: '4px 0 0 0' }}>
                Irrigation reduction + subsidies
              </p>
            </div>
          </div>
        </div>

        {/* Feature Highlights Ticker */}
        <div style={{
          borderTop: '1px solid rgba(16, 185, 129, 0.15)',
          paddingTop: '1.25rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.82rem',
          color: '#475569'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle2 size={16} color="#059669" />
            <span><strong>Multi-Layer GIS:</strong> 500m soil permeability, slope & runoff overlay</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle2 size={16} color="#059669" />
            <span><strong>Policy Subsidy Engine:</strong> <em>Mera Pani Meri Virasat</em> & PAU incentives</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle2 size={16} color="#059669" />
            <span><strong>10-Year OLS Forecaster:</strong> Baseline vs. JalYukti intervention scenarios</span>
          </div>
        </div>
      </div>
    </section>
  );
}

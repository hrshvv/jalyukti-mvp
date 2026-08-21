import { MapPin, Sprout, Layers } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      icon: <MapPin size={24} color="#059669" />,
      tag: 'ASSESS THE CRISIS',
      title: 'Groundwater Stress Mapping',
      description:
        'We track historical CGWB well levels (2010–2024) across 45 districts in Punjab & Haryana to pinpoint severely over-exploited aquifers dropping up to 1 meter/year.',
      highlight: '32 of 45 Districts in Critical Emergency',
      bgColor: '#ecfdf5',
      borderColor: '#a7f3d0'
    },
    {
      step: '02',
      icon: <Sprout size={24} color="#059669" />,
      tag: 'AI CROP OPTIMIZATION',
      title: 'Smart Crop Diversification',
      description:
        'Paddy consumes ~1,600mm of water. Our AI model recommends high-yield alternatives like Maize, Cotton, and Pulses that use 65% less water while safeguarding farmer profits.',
      highlight: 'Subsidies up to ₹17,500/ha included',
      bgColor: '#f0fdf4',
      borderColor: '#a7f3d0'
    },
    {
      step: '03',
      icon: <Layers size={24} color="#059669" />,
      tag: 'PRECISION TERRAIN GIS',
      title: 'Artificial Recharge Site Finder',
      description:
        'Using 500m satellite overlays of soil permeability, slope flatness, and rainfall, JalYukti pinpoints exact locations for recharge shafts and check dams to replenish water tables.',
      highlight: 'Actionable 500m Grid Spatial Recommendations',
      bgColor: '#ecfdf5',
      borderColor: '#a7f3d0'
    }
  ];

  return (
    <section style={{
      marginBottom: '2.25rem',
      background: '#ffffff',
      border: '1px solid rgba(16, 185, 129, 0.2)',
      borderRadius: '20px',
      padding: '2rem',
      boxShadow: '0 4px 20px rgba(6, 78, 59, 0.04)'
    }}>
      {/* Title & Header */}
      <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 2rem auto' }}>
        <span style={{
          display: 'inline-block',
          background: '#ecfdf5',
          color: '#047857',
          border: '1px solid #a7f3d0',
          padding: '4px 14px',
          borderRadius: '9999px',
          fontSize: '0.75rem',
          fontWeight: '800',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          marginBottom: '8px'
        }}>
          HOW JALYUKTI WORKS
        </span>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#064e3b', margin: '0 0 8px 0' }}>
          Three Steps to Subsurface Water Sustainability
        </h2>
        <p style={{ fontSize: '0.92rem', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
          An all-in-one AI platform connecting hydrological data, agricultural economics, and satellite GIS to solve the groundwater crisis in the Indo-Gangetic plains.
        </p>
      </div>

      {/* 3 Steps Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem'
      }}>
        {steps.map((item, idx) => (
          <div
            key={idx}
            style={{
              background: '#f8fafc',
              border: `1px solid #e2e8f0`,
              borderRadius: '16px',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              transition: 'all 0.2s',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#10b981';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(5, 150, 105, 0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e2e8f0';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.02)';
            }}
          >
            <div>
              {/* Step number and icon header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{
                  background: item.bgColor,
                  border: `1px solid ${item.borderColor}`,
                  padding: '10px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {item.icon}
                </div>
                <span style={{ fontSize: '1.4rem', fontWeight: '900', color: '#cbd5e1', letterSpacing: '-0.02em' }}>
                  {item.step}
                </span>
              </div>

              {/* Tag */}
              <span style={{ fontSize: '0.72rem', fontWeight: '800', color: '#059669', letterSpacing: '0.04em' }}>
                {item.tag}
              </span>

              {/* Title */}
              <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#064e3b', margin: '4px 0 10px 0' }}>
                {item.title}
              </h3>

              {/* Description */}
              <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.55, margin: 0 }}>
                {item.description}
              </p>
            </div>

            {/* Bottom Highlight Pill */}
            <div style={{
              marginTop: '1.25rem',
              padding: '8px 12px',
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '10px',
              fontSize: '0.78rem',
              fontWeight: '700',
              color: '#064e3b',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#059669' }} />
              {item.highlight}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

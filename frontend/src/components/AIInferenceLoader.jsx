import React, { useState, useEffect } from 'react';
import { Cpu, CheckCircle2, Loader2, Satellite, Waves, Sprout, Layers, BarChart2 } from 'lucide-react';

export default function AIInferenceLoader({ districtName, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(10);
  const [recordsCount, setRecordsCount] = useState(140);
  const [cellsCount, setCellsCount] = useState(480);

  const steps = [
    {
      title: 'Connecting to Earth Observation & Satellite Rasters',
      detail: `Fetching 30m Digital Elevation Models and 250m soil texture rasters for ${districtName || 'district'}...`,
      icon: <Satellite size={18} color="#059669" />
    },
    {
      title: 'Scanning Historical Groundwater Telemetry',
      detail: 'Analyzing 14 years of piezometric monitoring records (2010–2024) and seasonal monsoon water table fluctuations...',
      icon: <Waves size={18} color="#0284c7" />
    },
    {
      title: 'Evaluating Crop Diversification Scenarios',
      detail: 'Calculating crop evapotranspiration, irrigation demand, MSP profitability, and state subsidy incentives...',
      icon: <Sprout size={18} color="#10b981" />
    },
    {
      title: 'Mapping 500m Subsurface Recharge Feasibility',
      detail: 'Analyzing soil permeability, slope gradient, and local rainfall indices for optimal structure placement...',
      icon: <Layers size={18} color="#d97706" />
    },
    {
      title: 'Projecting 10-Year Aquifer Trajectory',
      detail: 'Simulating business-as-usual depletion vs. recommended water-saving interventions...',
      icon: <BarChart2 size={18} color="#6366f1" />
    },
    {
      title: 'AI Analysis Complete',
      detail: 'Actionable crop recommendations, recharge map, and impact forecast ready.',
      icon: <CheckCircle2 size={18} color="#059669" />
    }
  ];

  useEffect(() => {
    // Realistic live data counter increments
    const counterInterval = setInterval(() => {
      setRecordsCount(prev => (prev < 1420 ? prev + 180 : 1420));
      setCellsCount(prev => (prev < 4800 ? prev + 650 : 4800));
    }, 280);

    // Realistic multi-stage timing (~2.8s total)
    const t1 = setTimeout(() => { setCurrentStep(1); setProgress(28); }, 500);
    const t2 = setTimeout(() => { setCurrentStep(2); setProgress(48); }, 1050);
    const t3 = setTimeout(() => { setCurrentStep(3); setProgress(68); }, 1650);
    const t4 = setTimeout(() => { setCurrentStep(4); setProgress(88); }, 2250);
    const t5 = setTimeout(() => { setCurrentStep(5); setProgress(100); }, 2750);
    const t6 = setTimeout(() => {
      if (onComplete) onComplete();
    }, 3100);

    return () => {
      clearInterval(counterInterval);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
    };
  }, [districtName, onComplete]);

  return (
    <div style={{
      background: '#ffffff',
      border: '2px solid rgba(16, 185, 129, 0.3)',
      borderRadius: '24px',
      padding: '2.5rem 2rem',
      maxWidth: '720px',
      margin: '2.5rem auto',
      boxShadow: '0 20px 45px -10px rgba(6, 78, 59, 0.12)',
      textAlign: 'left'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #059669, #10b981)',
            padding: '10px',
            borderRadius: '12px',
            color: '#ffffff',
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.35)'
          }}>
            <Cpu size={24} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#064e3b' }}>
                AI Hydrogeological & Agronomic Intelligence
              </span>
              <span style={{
                background: '#ecfdf5',
                color: '#047857',
                border: '1px solid #a7f3d0',
                padding: '2px 8px',
                borderRadius: '6px',
                fontSize: '0.7rem',
                fontWeight: '800'
              }}>
                ACTIVE ANALYSIS
              </span>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '3px 0 0 0' }}>
              Synthesizing Satellite Imagery, Aquifer Records & Crop Economics
            </p>
          </div>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: '#f0fdf4',
          border: '1px solid #a7f3d0',
          padding: '5px 12px',
          borderRadius: '9999px',
          fontSize: '0.78rem',
          color: '#047857',
          fontWeight: '700'
        }}>
          <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />
          Analyzing {districtName || 'District'}...
        </div>
      </div>

      {/* Progress Bar & Telemetry Counters */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#64748b', marginBottom: '6px' }}>
          <span>Telemetry Processed: <strong>{recordsCount} well records</strong> • <strong>{cellsCount} GIS cells</strong></span>
          <span style={{ fontWeight: '800', color: '#059669' }}>{progress}%</span>
        </div>
        <div style={{
          height: '8px',
          width: '100%',
          background: '#e2e8f0',
          borderRadius: '9999px',
          overflow: 'hidden'
        }}>
          <div style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #059669, #10b981)',
            borderRadius: '9999px',
            transition: 'width 0.4s ease-in-out'
          }} />
        </div>
      </div>

      {/* Step Execution List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {steps.map((s, idx) => {
          const isDone = currentStep > idx;
          const isRunning = currentStep === idx;
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: '12px',
                background: isRunning ? '#f0fdf4' : isDone ? '#ffffff' : '#f8fafc',
                border: isRunning ? '1px solid #10b981' : '1px solid #e2e8f0',
                transition: 'all 0.25s',
                opacity: isRunning || isDone ? 1 : 0.4
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: isRunning ? '#dcfce7' : isDone ? '#f0fdf4' : '#f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {s.icon}
                </div>
                <div>
                  <div style={{ fontSize: '0.86rem', fontWeight: '800', color: isRunning ? '#064e3b' : isDone ? '#334155' : '#94a3b8' }}>
                    {s.title}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                    {s.detail}
                  </div>
                </div>
              </div>

              <div>
                {isDone ? (
                  <CheckCircle2 size={18} color="#059669" />
                ) : isRunning ? (
                  <Loader2 size={16} color="#059669" style={{ animation: 'spin 1s linear infinite' }} />
                ) : (
                  <span style={{ fontSize: '0.72rem', color: '#cbd5e1', fontWeight: '700' }}>QUEUED</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

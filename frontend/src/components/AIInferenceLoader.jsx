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
      icon: <Satellite size={17} className="text-emerald-600" />
    },
    {
      title: 'Scanning Historical Groundwater Telemetry',
      detail: 'Analyzing 14 years of piezometric monitoring records (2010–2024) and seasonal monsoon water table fluctuations...',
      icon: <Waves size={17} className="text-sky-600" />
    },
    {
      title: 'Evaluating Crop Diversification Scenarios',
      detail: 'Calculating crop evapotranspiration, irrigation demand, MSP profitability, and state subsidy incentives...',
      icon: <Sprout size={17} className="text-emerald-600" />
    },
    {
      title: 'Mapping 500m Subsurface Recharge Feasibility',
      detail: 'Analyzing soil permeability, slope gradient, and local rainfall indices for optimal structure placement...',
      icon: <Layers size={17} className="text-amber-600" />
    },
    {
      title: 'Projecting 10-Year Aquifer Trajectory',
      detail: 'Simulating business-as-usual depletion vs. recommended water-saving interventions...',
      icon: <BarChart2 size={17} className="text-indigo-600" />
    },
    {
      title: 'AI Analysis Complete',
      detail: 'Actionable crop recommendations, recharge map, and impact forecast ready.',
      icon: <CheckCircle2 size={17} className="text-emerald-600" />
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
    <div className="bg-white border-2 border-emerald-500/30 rounded-3xl p-4 sm:p-8 max-w-2xl mx-auto my-6 sm:my-10 shadow-xl shadow-emerald-950/5 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-emerald-600 to-emerald-500 p-2.5 rounded-xl text-white shadow-md shadow-emerald-600/30 shrink-0">
            <Cpu size={22} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-base sm:text-lg font-bold text-emerald-950">
                AI Hydrogeological Intelligence
              </span>
              <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md text-[10px] font-black">
                ACTIVE
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Synthesizing Satellite Imagery, Aquifer Records & Crop Economics
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full text-xs text-emerald-800 font-bold w-fit">
          <Loader2 size={13} className="animate-spin text-emerald-600" />
          <span>Analyzing {districtName || 'District'}...</span>
        </div>
      </div>

      {/* Progress Bar & Telemetry Counters */}
      <div className="mb-5">
        <div className="flex justify-between text-xs text-slate-500 mb-1.5">
          <span>Telemetry: <strong className="text-slate-700">{recordsCount} wells</strong> • <strong className="text-slate-700">{cellsCount} GIS cells</strong></span>
          <strong className="text-emerald-600 font-black">{progress}%</strong>
        </div>
        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step Execution List */}
      <div className="space-y-2">
        {steps.map((s, idx) => {
          const isDone = currentStep > idx;
          const isRunning = currentStep === idx;
          return (
            <div
              key={idx}
              className={`flex items-center justify-between p-2.5 sm:p-3 rounded-xl transition-all ${
                isRunning
                  ? 'bg-emerald-50/80 border border-emerald-500/40'
                  : isDone
                  ? 'bg-white border border-slate-200'
                  : 'bg-slate-50/60 border border-slate-200/60 opacity-40'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0 pr-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  isRunning ? 'bg-emerald-100/80' : isDone ? 'bg-emerald-50' : 'bg-slate-100'
                }`}>
                  {s.icon}
                </div>
                <div className="min-w-0">
                  <div className={`text-xs sm:text-sm font-bold truncate ${
                    isRunning ? 'text-emerald-950' : isDone ? 'text-slate-800' : 'text-slate-400'
                  }`}>
                    {s.title}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate hidden sm:block">
                    {s.detail}
                  </div>
                </div>
              </div>

              <div className="shrink-0">
                {isDone ? (
                  <CheckCircle2 size={17} className="text-emerald-600" />
                ) : isRunning ? (
                  <Loader2 size={15} className="animate-spin text-emerald-600" />
                ) : (
                  <span className="text-[10px] text-slate-300 font-bold">QUEUED</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

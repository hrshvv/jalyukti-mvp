import React from 'react';
import { MapPin, Sprout, Layers } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      icon: <MapPin size={22} className="text-emerald-600" />,
      tag: 'ASSESS THE CRISIS',
      title: 'Groundwater Stress Mapping',
      description:
        'We track historical CGWB well levels (2010–2024) across 45 districts in Punjab & Haryana to pinpoint severely over-exploited aquifers dropping up to 1 meter/year.',
      highlight: '32 of 45 Districts in Critical Emergency',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200'
    },
    {
      step: '02',
      icon: <Sprout size={22} className="text-emerald-600" />,
      tag: 'AI CROP OPTIMIZATION',
      title: 'Smart Crop Diversification',
      description:
        'Paddy consumes ~1,600mm of water. Our AI model recommends high-yield alternatives like Maize, Cotton, and Pulses that use 65% less water while safeguarding farmer profits.',
      highlight: 'Subsidies up to ₹17,500/ha included',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200'
    },
    {
      step: '03',
      icon: <Layers size={22} className="text-emerald-600" />,
      tag: 'PRECISION TERRAIN GIS',
      title: 'Artificial Recharge Site Finder',
      description:
        'Using 500m satellite overlays of soil permeability, slope flatness, and rainfall, JalYukti pinpoints exact locations for recharge shafts and check dams to replenish water tables.',
      highlight: 'Actionable 500m Grid Spatial Recommendations',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200'
    }
  ];

  return (
    <section className="bg-white border border-emerald-500/20 rounded-2xl p-5 sm:p-8 mb-6 sm:mb-8 shadow-sm">
      {/* Title & Header */}
      <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
        <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-2">
          HOW JALYUKTI WORKS
        </span>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-emerald-950 mb-2">
          Three Steps to Subsurface Water Sustainability
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          An all-in-one AI platform connecting hydrological data, agricultural economics, and satellite GIS to solve the groundwater crisis in the Indo-Gangetic plains.
        </p>
      </div>

      {/* 3 Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {steps.map((item, idx) => (
          <div
            key={idx}
            className="bg-slate-50 border border-slate-200 hover:border-emerald-500/50 rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all shadow-sm hover:shadow hover:-translate-y-0.5 group"
          >
            <div>
              {/* Step number and icon header */}
              <div className="flex justify-between items-center mb-3 sm:mb-4">
                <div className={`${item.bgColor} border ${item.borderColor} p-2.5 rounded-xl flex items-center justify-center`}>
                  {item.icon}
                </div>
                <span className="text-xl sm:text-2xl font-black text-slate-300">
                  {item.step}
                </span>
              </div>

              {/* Tag */}
              <span className="text-[10px] font-extrabold text-emerald-600 tracking-wider">
                {item.tag}
              </span>

              {/* Title */}
              <h3 className="text-base sm:text-lg font-bold text-emerald-950 mt-1 mb-2">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Bottom Highlight Pill */}
            <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center gap-2 text-xs font-bold text-emerald-900">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
              <span>{item.highlight}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

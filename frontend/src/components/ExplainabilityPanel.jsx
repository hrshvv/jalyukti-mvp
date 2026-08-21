import React, { useState } from 'react';
import { BookOpen, ShieldCheck, Database, ChevronDown, ChevronUp } from 'lucide-react';

export default function ExplainabilityPanel() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white border border-emerald-500/20 rounded-2xl p-4 sm:p-5 mb-6 shadow-sm">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center cursor-pointer text-left bg-transparent border-none p-0"
      >
        <div className="flex items-center gap-2.5">
          <div className="bg-emerald-50 p-2 rounded-xl text-emerald-600">
            <BookOpen size={18} />
          </div>
          <h4 className="text-sm sm:text-base font-bold text-emerald-950">
            Methodology, Scientific Sources & Assumptions
          </h4>
        </div>
        <div className="text-emerald-600">
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      {isOpen && (
        <div className="mt-4 pt-4 border-t border-slate-200 text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <h5 className="text-emerald-950 font-bold text-xs sm:text-sm mb-2 flex items-center gap-1.5">
                <Database size={15} className="text-emerald-600" /> Data Sources & Portals
              </h5>
              <ul className="space-y-1.5 pl-5 list-disc text-slate-600">
                <li><strong>Groundwater Levels:</strong> Central Ground Water Board (CGWB) & NWIC National Water Portal (2010–2024).</li>
                <li><strong>Terrain & Slope:</strong> NASA Shuttle Radar Topography Mission (SRTM) 1 Arc-Second DEM.</li>
                <li><strong>Soil Texture:</strong> ISRIC SoilGrids 250m Global Sand/Clay Grids.</li>
                <li><strong>Agro-Climatology:</strong> NASA POWER Precipitation API.</li>
                <li><strong>Crop Economics:</strong> Ministry of Agriculture MSP 2024-25, PAU Ludhiana & HAU Hisar bulletins.</li>
              </ul>
            </div>

            <div>
              <h5 className="text-emerald-950 font-bold text-xs sm:text-sm mb-2 flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-emerald-600" /> State Subsidies & Policy Context
              </h5>
              <ul className="space-y-1.5 pl-5 list-disc text-slate-600">
                <li><strong>Haryana:</strong> <em>Mera Pani Meri Virasat</em> scheme provides ₹7,000/acre (₹17,500/ha) direct financial assistance for switching from Paddy to alternative crops.</li>
                <li><strong>Punjab:</strong> Direct Seeding of Rice (DSR) ₹1,500/acre incentive and ethanol procurement quotas for Maize.</li>
              </ul>
            </div>
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border-l-4 border-emerald-600 text-emerald-900 text-xs leading-relaxed">
            <strong>Scientific Disclaimer:</strong> JalYukti is an AI-powered computational decision-support tool. Structure recommendations and scenario forecasts are calculated approximations designed to guide regional policy and resource allocation. Actual ground interventions require on-site hydrogeological soil testing and civil engineering verification.
          </div>
        </div>
      )}
    </div>
  );
}

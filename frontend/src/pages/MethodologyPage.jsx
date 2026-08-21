import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Database, ShieldCheck, Cpu } from 'lucide-react';

export default function MethodologyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 w-full flex-1">
        {/* Top Header */}
        <div className="mb-6 sm:mb-8">
          <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-black uppercase">
            SCIENTIFIC TRANSPARENCY
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-emerald-950 mt-2 mb-1.5">
            Data Sources & Algorithmic Methodology
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
            JalYukti is built upon publicly verified scientific datasets from Indian and global earth observation agencies.
          </p>
        </div>

        {/* 2 Main Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Pillar 1: Data Sources */}
          <div className="bg-white border border-emerald-500/20 rounded-2xl p-5 sm:p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-emerald-50 p-2.5 rounded-xl text-emerald-600">
                <Database size={22} />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-emerald-950">
                Earth Observation & Well Data
              </h3>
            </div>
            <ul className="space-y-2.5 pl-5 list-disc text-xs sm:text-sm text-slate-600 leading-relaxed">
              <li>
                <strong>Central Ground Water Board (CGWB):</strong> Dynamic Ground Water Resources Assessment 2024 records & NWIC National Water Portal (2010–2024).
              </li>
              <li>
                <strong>NASA SRTM DEM:</strong> 1 Arc-Second Digital Elevation Model for slope, drainage, and elevation contours.
              </li>
              <li>
                <strong>ISRIC SoilGrids 250m:</strong> Global Sand, Silt, and Clay texture maps to compute subsurface hydraulic conductivity.
              </li>
              <li>
                <strong>NASA POWER Climatology:</strong> 30-year historical precipitation, evapotranspiration, and temperature series.
              </li>
            </ul>
          </div>

          {/* Pillar 2: Government Policies & Subsidies */}
          <div className="bg-white border border-emerald-500/20 rounded-2xl p-5 sm:p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-emerald-50 p-2.5 rounded-xl text-emerald-600">
                <ShieldCheck size={22} />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-emerald-950">
                State Subsidies & Policies
              </h3>
            </div>
            <ul className="space-y-2.5 pl-5 list-disc text-xs sm:text-sm text-slate-600 leading-relaxed">
              <li>
                <strong>Haryana (<em>Mera Pani Meri Virasat</em>):</strong> ₹7,000/acre (₹17,500/ha) direct incentive for replacing Paddy with alternative Kharif crops (Maize, Pulses, Cotton, Horticulture).
              </li>
              <li>
                <strong>Punjab Direct Seeding of Rice (DSR):</strong> ₹1,500/acre financial incentive for direct seeding to cut irrigation demand by 20%.
              </li>
              <li>
                <strong>MSP 2024-25:</strong> Government of India Minimum Support Prices incorporated directly into net farmer profit modeling.
              </li>
            </ul>
          </div>
        </div>

        {/* Computational Model Overview */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 mb-6 shadow-sm">
          <div className="flex items-center gap-2.5 mb-2">
            <Cpu size={22} className="text-emerald-600" />
            <h3 className="text-base sm:text-lg font-bold text-emerald-950">
              Decision-Support Algorithms
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
            JalYukti uses a multi-criteria weighted overlay algorithm:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 text-xs">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center sm:text-left">
              <strong className="text-emerald-950 block">Soil Permeability:</strong>
              <span className="text-emerald-700 font-bold">30% Weight</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center sm:text-left">
              <strong className="text-emerald-950 block">Slope Gradient:</strong>
              <span className="text-emerald-700 font-bold">25% Weight</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center sm:text-left">
              <strong className="text-emerald-950 block">Precipitation:</strong>
              <span className="text-emerald-700 font-bold">20% Weight</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center sm:text-left">
              <strong className="text-emerald-950 block">Elevation:</strong>
              <span className="text-emerald-700 font-bold">15% Weight</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center sm:text-left col-span-2 sm:col-span-1">
              <strong className="text-emerald-950 block">Land Use:</strong>
              <span className="text-emerald-700 font-bold">10% Weight</span>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 text-xs sm:text-sm text-emerald-900 leading-relaxed">
          <strong>Scientific Disclaimer:</strong> JalYukti is designed as an AI decision-support platform for regional macro-level planning. Field-level ground implementation of artificial recharge structures requires site-specific geo-technical drilling and civil engineering validation.
        </div>
      </main>

      <Footer />
    </div>
  );
}

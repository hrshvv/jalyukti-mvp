import React from 'react';
import { Link } from 'react-router-dom';
import { Droplets } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-emerald-500/15 bg-white mt-auto pt-10 sm:pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-400 flex items-center justify-center shadow-md shadow-emerald-500/20">
                <Droplets size={18} className="text-white" />
              </div>
              <span className="text-xl font-black text-emerald-950">
                Jal<span className="text-emerald-600">Yukti</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              AI-powered subsurface hydrogeology & crop diversification intelligence for Punjab and Haryana.
            </p>
            <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
              OPEN DATA DECISION SUPPORT
            </span>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider mb-3">
              Platform Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li><Link to="/" className="hover:text-emerald-600 transition-colors">Overview</Link></li>
              <li><Link to="/map" className="hover:text-emerald-600 transition-colors">Regional Stress Map</Link></li>
              <li><Link to="/districts" className="hover:text-emerald-600 transition-colors">District Directory (45)</Link></li>
              <li><Link to="/methodology" className="hover:text-emerald-600 transition-colors">Methodology & Data</Link></li>
            </ul>
          </div>

          {/* Featured Districts */}
          <div>
            <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider mb-3">
              High-Stress Districts
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li><Link to="/district/sangrur" className="hover:text-emerald-600 transition-colors">Sangrur (Punjab)</Link></li>
              <li><Link to="/district/kurukshetra" className="hover:text-emerald-600 transition-colors">Kurukshetra (Haryana)</Link></li>
              <li><Link to="/district/bathinda" className="hover:text-emerald-600 transition-colors">Bathinda (Punjab)</Link></li>
              <li><Link to="/district/sirsa" className="hover:text-emerald-600 transition-colors">Sirsa (Haryana)</Link></li>
            </ul>
          </div>

          {/* Scientific Sources */}
          <div>
            <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider mb-3">
              Data Partners
            </h4>
            <div className="space-y-1.5 text-xs text-slate-600">
              <p>• Central Ground Water Board (CGWB)</p>
              <p>• NASA POWER Agroclimatology</p>
              <p>• ISRIC SoilGrids 250m Global Grids</p>
              <p>• PAU Ludhiana & HAU Hisar</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400 text-center sm:text-left">
          <span>© {new Date().getFullYear()} JalYukti AI • Open Decision-Support Platform</span>
          <span>Built for Punjab & Haryana Groundwater Resilience</span>
        </div>
      </div>
    </footer>
  );
}

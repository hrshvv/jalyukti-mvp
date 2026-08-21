import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Droplets, ShieldAlert, ArrowLeft, Map, Table, BookOpen, Home, Menu, X } from 'lucide-react';

export default function Header({ selectedState, onStateChange, currentDistrict }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDistrictPage = location.pathname.startsWith('/district/');

  const navLinks = [
    { path: '/', label: 'Overview', icon: <Home size={15} /> },
    { path: '/map', label: 'Map Explorer', icon: <Map size={15} /> },
    { path: '/districts', label: 'All Districts (45)', icon: <Table size={15} /> },
    { path: '/methodology', label: 'Methodology', icon: <BookOpen size={15} /> }
  ];

  return (
    <header className="sticky top-0 z-[2000] bg-white/95 backdrop-blur-md border-b border-emerald-500/15 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Left: Branding & District Back Button */}
        <div className="flex items-center gap-3 sm:gap-4">
          {isDistrictPage && (
            <button
              onClick={() => navigate('/districts')}
              className="flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span className="hidden xs:inline">Directory</span>
            </button>
          )}

          <Link to="/" className="flex items-center gap-2.5 text-decoration-none group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-500 flex items-center justify-center shadow-md shadow-emerald-600/25 group-hover:scale-105 transition-transform">
              <Droplets size={19} className="text-white" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-emerald-950">
                Jal<span className="text-emerald-600">Yukti</span>
              </span>
              <span className="hidden sm:inline-block text-[10px] font-extrabold tracking-wider px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                PUNJAB & HARYANA
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200/80">
          {navLinks.map(link => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-sm shadow-emerald-700/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Desktop Action / District Status & Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {isDistrictPage && currentDistrict ? (
            <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
              <span className={`badge badge-${currentDistrict.stress.toLowerCase().replace(/\s+/g, '-')}`}>
                <ShieldAlert size={12} /> {currentDistrict.stress}
              </span>
              <span className="text-xs font-bold text-slate-700 truncate max-w-[130px] md:max-w-none">
                {currentDistrict.name}
              </span>
            </div>
          ) : (
            <button
              onClick={() => navigate('/map')}
              className="hidden sm:inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm shadow-emerald-600/25 transition-all active:scale-95 cursor-pointer"
            >
              <Map size={14} />
              <span>Explore Map</span>
            </button>
          )}

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-emerald-500/15 bg-white px-4 pt-3 pb-4 space-y-2 shadow-lg animate-in slide-in-from-top-2 duration-200">
          {/* Mobile District Status if on district page */}
          {isDistrictPage && currentDistrict && (
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 mb-2">
              <span className="text-xs font-bold text-slate-800">
                {currentDistrict.name}, {currentDistrict.state}
              </span>
              <span className={`badge badge-${currentDistrict.stress.toLowerCase().replace(/\s+/g, '-')}`}>
                <ShieldAlert size={12} /> {currentDistrict.stress}
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            {navLinks.map(link => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-emerald-600 text-white font-bold shadow-sm'
                      : 'bg-slate-50 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
                  }`}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 flex gap-2">
            <button
              onClick={() => {
                navigate('/map');
                setMobileMenuOpen(false);
              }}
              className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 text-white py-2 rounded-xl text-xs font-bold shadow-sm"
            >
              <Map size={14} /> Open GIS Map
            </button>
            <button
              onClick={() => {
                navigate('/districts');
                setMobileMenuOpen(false);
              }}
              className="flex-1 flex items-center justify-center gap-2 bg-slate-100 text-slate-700 py-2 rounded-xl text-xs font-bold border border-slate-200"
            >
              <Table size={14} /> All 45 Districts
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

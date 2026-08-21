import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ArrowUpRight } from 'lucide-react';

export default function DistrictTable({ districts = [] }) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStress, setSelectedStress] = useState('all');
  const [sortBy, setSortBy] = useState('gw_level_mbgl');
  const [sortOrder, setSortOrder] = useState('desc');

  const filteredDistricts = useMemo(() => {
    return districts
      .filter(d => {
        const matchesSearch = 
          d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.dominant_kharif.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStress = selectedStress === 'all' || d.stress.toLowerCase() === selectedStress.toLowerCase();
        return matchesSearch && matchesStress;
      })
      .sort((a, b) => {
        let valA = a[sortBy];
        let valB = b[sortBy];
        if (typeof valA === 'string') {
          return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }
        return sortOrder === 'asc' ? valA - valB : valB - valA;
      });
  }, [districts, searchTerm, selectedStress, sortBy, sortOrder]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  return (
    <div className="bg-white border border-emerald-500/20 rounded-2xl p-4 sm:p-6 shadow-sm">
      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-emerald-950">
            District Hydrogeological Directory
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Showing {filteredDistricts.length} of {districts.length} districts in Punjab & Haryana
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          {/* Search Input */}
          <div className="flex items-center bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 gap-2 shadow-sm focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition-all">
            <Search size={16} className="text-emerald-600 shrink-0" />
            <input
              type="text"
              placeholder="Search district, crop, region..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent border-none outline-none text-slate-900 text-xs sm:text-sm font-semibold placeholder:text-slate-400 w-full sm:w-52"
            />
          </div>

          {/* Stress Filter */}
          <div className="flex items-center bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 gap-2 shadow-sm">
            <Filter size={15} className="text-emerald-600 shrink-0" />
            <select
              value={selectedStress}
              onChange={(e) => setSelectedStress(e.target.value)}
              className="bg-transparent border-none outline-none text-slate-700 text-xs sm:text-sm font-bold cursor-pointer w-full"
            >
              <option value="all" className="bg-white text-slate-900">All Stress Levels</option>
              <option value="over-exploited" className="bg-white text-slate-900">Over-exploited</option>
              <option value="critical" className="bg-white text-slate-900">Critical</option>
              <option value="semi-critical" className="bg-white text-slate-900">Semi-critical</option>
              <option value="safe" className="bg-white text-slate-900">Safe</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table with responsive horizontal overflow */}
      <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
        <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[640px]">
          <thead>
            <tr className="border-b-2 border-slate-200 text-slate-500 font-extrabold text-[11px] uppercase tracking-wider">
              <th onClick={() => handleSort('name')} className="py-3 px-3.5 cursor-pointer hover:text-emerald-700">
                District {sortBy === 'name' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th onClick={() => handleSort('state')} className="py-3 px-3.5 cursor-pointer hover:text-emerald-700">
                State {sortBy === 'state' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th onClick={() => handleSort('stress')} className="py-3 px-3.5 cursor-pointer hover:text-emerald-700">
                CGWB Status
              </th>
              <th onClick={() => handleSort('gw_level_mbgl')} className="py-3 px-3.5 text-right cursor-pointer hover:text-emerald-700">
                Depth (mbgl) {sortBy === 'gw_level_mbgl' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th onClick={() => handleSort('annual_decline_m')} className="py-3 px-3.5 text-right cursor-pointer hover:text-emerald-700">
                Rate of Fall {sortBy === 'annual_decline_m' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th className="py-3 px-3.5">Dominant Kharif</th>
              <th className="py-3 px-3.5 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredDistricts.map((d, index) => (
              <tr
                key={d.id}
                onClick={() => navigate(`/district/${d.id}`)}
                className={`cursor-pointer transition-colors hover:bg-emerald-50/70 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'}`}
              >
                <td className="py-3 px-3.5 font-bold text-emerald-950">
                  <span>{d.name}</span>
                  {d.tier === 1 && (
                    <span className="ml-2 text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-1.5 py-0.5 rounded-md font-bold">
                      Tier 1 Map
                    </span>
                  )}
                </td>
                <td className="py-3 px-3.5 text-slate-600">{d.state} ({d.region})</td>
                <td className="py-3 px-3.5">
                  <span className={`badge badge-${d.stress.toLowerCase().replace(/\s+/g, '-')}`}>
                    {d.stress}
                  </span>
                </td>
                <td className="py-3 px-3.5 text-right font-bold text-emerald-800">
                  {d.gw_level_mbgl} m
                </td>
                <td className="py-3 px-3.5 text-right font-bold text-rose-600">
                  {d.annual_decline_m} m/yr
                </td>
                <td className="py-3 px-3.5 text-slate-700 font-medium">{d.dominant_kharif}</td>
                <td className="py-3 px-3.5 text-center">
                  <button
                    className="bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white border border-emerald-200 rounded-lg px-2.5 py-1 text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    Inspect <ArrowUpRight size={13} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

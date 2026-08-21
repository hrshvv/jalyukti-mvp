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
    <div className="glass-panel" style={{ padding: '1.75rem', background: '#ffffff' }}>
      {/* Controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1.5rem'
      }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#064e3b', margin: 0 }}>
            District Hydrogeological Directory
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '3px 0 0 0' }}>
            Showing {filteredDistricts.length} of {districts.length} districts in Punjab & Haryana
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          {/* Search Input */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '10px',
            padding: '7px 14px',
            gap: '8px',
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)'
          }}>
            <Search size={16} color="#059669" />
            <input
              type="text"
              placeholder="Search district, crop, region..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#0f172a',
                fontSize: '0.88rem',
                fontWeight: '500',
                width: '210px'
              }}
            />
          </div>

          {/* Stress Filter */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '10px',
            padding: '7px 12px',
            gap: '6px',
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)'
          }}>
            <Filter size={15} color="#059669" />
            <select
              value={selectedStress}
              onChange={(e) => setSelectedStress(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#334155',
                fontSize: '0.85rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              <option value="all" style={{ background: '#ffffff', color: '#0f172a' }}>All Stress Levels</option>
              <option value="over-exploited" style={{ background: '#ffffff', color: '#0f172a' }}>Over-exploited</option>
              <option value="critical" style={{ background: '#ffffff', color: '#0f172a' }}>Critical</option>
              <option value="semi-critical" style={{ background: '#ffffff', color: '#0f172a' }}>Semi-critical</option>
              <option value="safe" style={{ background: '#ffffff', color: '#0f172a' }}>Safe</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#64748b', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.04em' }}>
              <th onClick={() => handleSort('name')} style={{ padding: '12px 14px', cursor: 'pointer' }}>
                District {sortBy === 'name' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th onClick={() => handleSort('state')} style={{ padding: '12px 14px', cursor: 'pointer' }}>
                State {sortBy === 'state' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th onClick={() => handleSort('stress')} style={{ padding: '12px 14px', cursor: 'pointer' }}>
                CGWB Status
              </th>
              <th onClick={() => handleSort('gw_level_mbgl')} style={{ padding: '12px 14px', cursor: 'pointer', textAlign: 'right' }}>
                Depth (mbgl) {sortBy === 'gw_level_mbgl' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th onClick={() => handleSort('annual_decline_m')} style={{ padding: '12px 14px', cursor: 'pointer', textAlign: 'right' }}>
                Rate of Fall {sortBy === 'annual_decline_m' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th style={{ padding: '12px 14px' }}>Dominant Kharif</th>
              <th style={{ padding: '12px 14px', textAlign: 'center' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredDistricts.map((d, index) => (
              <tr
                key={d.id}
                onClick={() => navigate(`/district/${d.id}`)}
                style={{
                  borderBottom: '1px solid #f1f5f9',
                  backgroundColor: index % 2 === 0 ? '#fcfdfd' : '#ffffff',
                  cursor: 'pointer',
                  transition: 'background 0.15s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#ecfdf5'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#fcfdfd' : '#ffffff'}
              >
                <td style={{ padding: '14px', fontWeight: '700', color: '#064e3b' }}>
                  {d.name}
                  {d.tier === 1 && (
                    <span style={{
                      marginLeft: '8px',
                      fontSize: '0.68rem',
                      background: '#ecfdf5',
                      color: '#047857',
                      border: '1px solid #a7f3d0',
                      padding: '2px 6px',
                      borderRadius: '6px',
                      fontWeight: '700'
                    }}>
                      Tier 1 Map
                    </span>
                  )}
                </td>
                <td style={{ padding: '14px', color: '#475569' }}>{d.state} ({d.region})</td>
                <td style={{ padding: '14px' }}>
                  <span className={`badge badge-${d.stress.toLowerCase().replace(/\s+/g, '-')}`}>
                    {d.stress}
                  </span>
                </td>
                <td style={{ padding: '14px', textAlign: 'right', fontWeight: '700', color: '#047857' }}>
                  {d.gw_level_mbgl} m
                </td>
                <td style={{ padding: '14px', textAlign: 'right', fontWeight: '700', color: '#e11d48' }}>
                  {d.annual_decline_m} m/yr
                </td>
                <td style={{ padding: '14px', color: '#334155', fontWeight: '500' }}>{d.dominant_kharif}</td>
                <td style={{ padding: '14px', textAlign: 'center' }}>
                  <button
                    style={{
                      background: '#f0fdf4',
                      border: '1px solid #a7f3d0',
                      color: '#047857',
                      borderRadius: '8px',
                      padding: '5px 10px',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.8rem',
                      fontWeight: '700',
                      transition: 'all 0.15s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#059669';
                      e.currentTarget.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#f0fdf4';
                      e.currentTarget.style.color = '#047857';
                    }}
                  >
                    Inspect <ArrowUpRight size={14} />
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

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ArrowUpRight, ShieldAlert, CheckCircle2 } from 'lucide-react';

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
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
      {/* Controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1.25rem'
      }}>
        <div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#ffffff', margin: 0 }}>
            District Hydrogeological Directory
          </h3>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: '2px 0 0 0' }}>
            Showing {filteredDistricts.length} of {districts.length} districts in Punjab & Haryana
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          {/* Search Input */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '8px',
            padding: '6px 12px',
            gap: '8px'
          }}>
            <Search size={16} color="#94a3b8" />
            <input
              type="text"
              placeholder="Search district, crop, region..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#ffffff',
                fontSize: '0.85rem',
                width: '200px'
              }}
            />
          </div>

          {/* Stress Filter */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '8px',
            padding: '6px 10px',
            gap: '6px'
          }}>
            <Filter size={14} color="#94a3b8" />
            <select
              value={selectedStress}
              onChange={(e) => setSelectedStress(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#cbd5e1',
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              <option value="all" style={{ background: '#0f172a' }}>All Stress Levels</option>
              <option value="over-exploited" style={{ background: '#0f172a' }}>Over-exploited</option>
              <option value="critical" style={{ background: '#0f172a' }}>Critical</option>
              <option value="semi-critical" style={{ background: '#0f172a' }}>Semi-critical</option>
              <option value="safe" style={{ background: '#0f172a' }}>Safe</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#94a3b8' }}>
              <th onClick={() => handleSort('name')} style={{ padding: '10px 14px', cursor: 'pointer' }}>
                District {sortBy === 'name' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th onClick={() => handleSort('state')} style={{ padding: '10px 14px', cursor: 'pointer' }}>
                State {sortBy === 'state' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th onClick={() => handleSort('stress')} style={{ padding: '10px 14px', cursor: 'pointer' }}>
                CGWB Status
              </th>
              <th onClick={() => handleSort('gw_level_mbgl')} style={{ padding: '10px 14px', cursor: 'pointer', textAlign: 'right' }}>
                Depth (mbgl) {sortBy === 'gw_level_mbgl' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th onClick={() => handleSort('annual_decline_m')} style={{ padding: '10px 14px', cursor: 'pointer', textAlign: 'right' }}>
                Rate of Fall {sortBy === 'annual_decline_m' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th style={{ padding: '10px 14px' }}>Dominant Kharif</th>
              <th style={{ padding: '10px 14px', textAlign: 'center' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredDistricts.map((d, index) => (
              <tr
                key={d.id}
                onClick={() => navigate(`/district/${d.id}`)}
                style={{
                  borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
                  backgroundColor: index % 2 === 0 ? 'rgba(255, 255, 255, 0.015)' : 'transparent',
                  cursor: 'pointer',
                  transition: 'background 0.15s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(56, 189, 248, 0.08)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'rgba(255, 255, 255, 0.015)' : 'transparent'}
              >
                <td style={{ padding: '12px 14px', fontWeight: '600', color: '#ffffff' }}>
                  {d.name}
                  {d.tier === 1 && (
                    <span style={{
                      marginLeft: '8px',
                      fontSize: '0.65rem',
                      background: 'rgba(6, 182, 212, 0.2)',
                      color: '#38bdf8',
                      padding: '2px 5px',
                      borderRadius: '4px'
                    }}>
                      Tier 1 Map
                    </span>
                  )}
                </td>
                <td style={{ padding: '12px 14px', color: '#cbd5e1' }}>{d.state} ({d.region})</td>
                <td style={{ padding: '12px 14px' }}>
                  <span className={`badge badge-${d.stress.toLowerCase().replace(/\s+/g, '-')}`}>
                    {d.stress}
                  </span>
                </td>
                <td style={{ padding: '12px 14px', textAlign: 'right', fontWeight: '600', color: '#38bdf8' }}>
                  {d.gw_level_mbgl} m
                </td>
                <td style={{ padding: '12px 14px', textAlign: 'right', fontWeight: '600', color: '#f43f5e' }}>
                  {d.annual_decline_m} m/yr
                </td>
                <td style={{ padding: '12px 14px', color: '#e2e8f0' }}>{d.dominant_kharif}</td>
                <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                  <button
                    style={{
                      background: 'rgba(56, 189, 248, 0.15)',
                      border: '1px solid rgba(56, 189, 248, 0.3)',
                      color: '#38bdf8',
                      borderRadius: '6px',
                      padding: '4px 8px',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.75rem'
                    }}
                  >
                    View <ArrowUpRight size={14} />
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

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RegionalOverview from './pages/RegionalOverview';
import DistrictDashboard from './pages/DistrictDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RegionalOverview />} />
        <Route path="/district/:id" element={<DistrictDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

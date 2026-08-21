import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import MapPage from './pages/MapPage';
import DirectoryPage from './pages/DirectoryPage';
import DistrictDashboard from './pages/DistrictDashboard';
import MethodologyPage from './pages/MethodologyPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/districts" element={<DirectoryPage />} />
        <Route path="/district/:id" element={<DistrictDashboard />} />
        <Route path="/methodology" element={<MethodologyPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

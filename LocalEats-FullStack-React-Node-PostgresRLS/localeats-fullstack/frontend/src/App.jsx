import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import AppLayout from './components/AppLayout';
import DashboardHome from './pages/DashboardHome';
import MapViewPage from './pages/MapViewPage';
import AddPlacePage from './pages/AddPlacePage';
import PlaceDetailsPage from './pages/PlaceDetailsPage';
import SharePlacePage from './pages/SharePlacePage';
import MyPlacesPage from './pages/MyPlacesPage';
import SharedWithMePage from './pages/SharedWithMePage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Navigate to="/app/home" replace />} />
        <Route path="home" element={<DashboardHome />} />
        <Route path="places" element={<MyPlacesPage />} />
        <Route path="places/new" element={<AddPlacePage />} />
        <Route path="places/:id" element={<PlaceDetailsPage />} />
        <Route path="places/:id/share" element={<SharePlacePage />} />
        <Route path="map" element={<MapViewPage />} />
        <Route path="shared" element={<SharedWithMePage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Home, MapPin, Map, Users, Settings, LogOut } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useApp } from '../context/AppContext';

export default function Sidebar() {
  const { logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isMapFlow =
    location.pathname.startsWith('/app/map') ||
    location.pathname === '/app/places/new' ||
    (location.pathname.startsWith('/app/places/') && location.state?.from === 'map');

  const isMyPlacesFlow =
    location.pathname === '/app/places' ||
    (location.pathname.startsWith('/app/places/') &&
      location.pathname !== '/app/places/new' &&
      location.state?.from !== 'map');

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="sidebar-logo-wrap">
          <NavLink to="/app/home">
            <BrandLogo />
          </NavLink>
        </div>

        <nav className="sidebar-nav" aria-label="Main Navigation">
          <NavLink
            to="/app/home"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Home size={20} />
            <span className="nav-label">Home</span>
          </NavLink>

          <NavLink
            to="/app/places"
            className={() => `sidebar-link ${isMyPlacesFlow ? 'active' : ''}`}
          >
            <MapPin size={20} />
            <span className="nav-label">My Places</span>
          </NavLink>

          <NavLink
            to="/app/map"
            className={() => `sidebar-link ${isMapFlow ? 'active' : ''}`}
          >
            <Map size={20} />
            <span className="nav-label">Map View</span>
          </NavLink>

          <NavLink
            to="/app/shared"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Users size={20} />
            <span className="nav-label">Shared With Me</span>
          </NavLink>

          <NavLink
            to="/app/settings"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Settings size={20} />
            <span className="nav-label">Settings</span>
          </NavLink>
        </nav>
      </div>

      <button type="button" className="sidebar-logout" onClick={handleLogout}>
        <LogOut size={20} />
        <span className="nav-label">Log Out</span>
      </button>
    </aside>
  );
}

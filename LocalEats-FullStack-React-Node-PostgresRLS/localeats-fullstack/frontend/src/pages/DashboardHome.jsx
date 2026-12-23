import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, Search, Utensils, Share2, Star, Clock, ArrowRight, Heart, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './DashboardHome.css';

export default function DashboardHome() {
  const { user, places, stats, toggleFavorite, showToast, backendConnected } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const filteredPlaces = places.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.cuisine.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      (p.privateNote && p.privateNote.toLowerCase().includes(q))
    );
  });

  const recentlyAdded = filteredPlaces.slice(0, 3);

  return (
    <div className="dashboard-home">
      <header className="dash-header">
        <div>
          <h1 className="dash-greeting">
            <span role="img" aria-label="wave">👋</span> Good Afternoon {user?.name || 'Ayesha'}
          </h1>
          <p className="dash-subtext">
            Here are your saved places.{' '}
            <span style={{ fontSize: '0.78rem', color: backendConnected ? '#059669' : '#D97706', fontWeight: 600 }}>
              ({backendConnected ? 'PostgreSQL + RLS Connected' : 'Offline Preview Mode'})
            </span>
          </p>
        </div>

        <div className="dash-header-actions">
          <button
            type="button"
            className="notif-btn"
            aria-label="Notifications"
            onClick={() => showToast('All saved places are protected by PostgreSQL RLS.')}
          >
            <Bell size={21} />
          </button>
          <Link to="/app/settings" title="Account Settings">
            <img src={user?.avatar} alt={user?.name || 'User'} className="header-avatar" />
          </Link>
        </div>
      </header>

      <div className="dash-search-wrap">
        <Search size={19} className="dash-search-icon" />
        <input
          type="text"
          className="dash-search-input"
          placeholder="Search restaurants, cuisine, or notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <section className="stats-grid" aria-label="Collection Summary">
        <div className="stat-card" onClick={() => navigate('/app/places')} role="button" tabIndex={0}>
          <div className="stat-icon-circle bg-red-soft"><Utensils size={22} color="#E02424" /></div>
          <div>
            <div className="stat-value">{stats.savedCount}</div>
            <div className="stat-label">Saved Places</div>
          </div>
        </div>

        <div className="stat-card" onClick={() => navigate('/app/shared')} role="button" tabIndex={0}>
          <div className="stat-icon-circle bg-green-soft"><Share2 size={22} color="#16A34A" /></div>
          <div>
            <div className="stat-value">{stats.sharedCount}</div>
            <div className="stat-label">Shared Places</div>
          </div>
        </div>

        <div className="stat-card" onClick={() => navigate('/app/places?tab=favorites')} role="button" tabIndex={0}>
          <div className="stat-icon-circle bg-amber-soft"><Star size={22} color="#F59E0B" fill="#F59E0B" /></div>
          <div>
            <div className="stat-value">{stats.favoritesCount}</div>
            <div className="stat-label">Favorites</div>
          </div>
        </div>

        <div className="stat-card" onClick={() => navigate('/app/places?tab=plan')} role="button" tabIndex={0}>
          <div className="stat-icon-circle bg-purple-soft"><Clock size={22} color="#9333EA" /></div>
          <div>
            <div className="stat-value">{stats.planToVisitCount}</div>
            <div className="stat-label">Plan to Visit</div>
          </div>
        </div>
      </section>

      <section className="recent-section">
        <div className="section-header-row">
          <h2>Recently Added</h2>
          <Link to="/app/places" className="view-all-link">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {recentlyAdded.length === 0 ? (
          <div className="empty-state-box">No saved places matched &ldquo;{searchQuery}&rdquo;.</div>
        ) : (
          <div className="recent-cards-grid">
            {recentlyAdded.map((place) => (
              <article key={place.id} className="place-preview-card">
                <div
                  className="place-card-media"
                  onClick={() => navigate(`/app/places/${place.id}`, { state: { from: 'home' } })}
                >
                  <img src={place.image} alt={place.name} />
                  <button
                    type="button"
                    className={`card-heart-btn ${place.isFavorite ? 'is-fav' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(place.id);
                    }}
                  >
                    <Heart
                      size={17}
                      color={place.isFavorite ? '#E02424' : '#FFFFFF'}
                      fill={place.isFavorite ? '#E02424' : 'none'}
                    />
                  </button>
                </div>

                <div
                  className="place-card-body"
                  onClick={() => navigate(`/app/places/${place.id}`, { state: { from: 'home' } })}
                >
                  <h3>{place.name}</h3>
                  <div className="place-card-loc">
                    <MapPin size={15} color="#E02424" />
                    <span>{place.city}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

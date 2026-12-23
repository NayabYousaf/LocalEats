import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Star, Heart, MoreVertical, MapPin, Utensils, Plus, Share2, Trash2, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './MyPlacesPage.css';

export default function MyPlacesPage() {
  const { places, stats, toggleFavorite, deletePlace } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [activeFilter, setActiveFilter] = useState(searchParams.get('tab') || 'all');
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [showCityFilter, setShowCityFilter] = useState(false);
  const [openMenuId, setOpenMenuId] = useState(null);

  const cities = ['All', ...Array.from(new Set(places.map((p) => p.city)))];

  const displayedPlaces = places.filter((place) => {
    if (activeFilter === 'favorites' && !place.isFavorite) return false;
    if (activeFilter === 'plan' && !place.planToVisit) return false;
    if (selectedCity !== 'All' && place.city !== selectedCity) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return place.name.toLowerCase().includes(q) || place.cuisine.toLowerCase().includes(q) || place.city.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="my-places-page">
      <div className="my-places-card">
        <div className="my-places-header">
          <h1>My Places</h1>
          <div className="my-places-tools">
            <button type="button" className="btn-primary add-compact-btn" onClick={() => navigate('/app/places/new', { state: { from: 'places' } })}>
              <Plus size={17} /> Add Place
            </button>
            <button type="button" className="tool-square-btn" onClick={() => setShowSearchBar((s) => !s)}><Search size={19} /></button>
            <button type="button" className="tool-square-btn" onClick={() => setShowCityFilter((f) => !f)}><SlidersHorizontal size={19} /></button>
          </div>
        </div>

        {(showSearchBar || showCityFilter) && (
          <div className="filter-drawer-row">
            {showSearchBar && <input type="text" className="form-input" placeholder="Filter by restaurant name or cuisine..." value={query} onChange={(e) => setQuery(e.target.value)} />}
            {showCityFilter && (
              <select className="form-input" style={{ maxWidth: 200 }} value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                {cities.map((c) => <option key={c} value={c}>{c === 'All' ? 'All Cities' : c}</option>)}
              </select>
            )}
          </div>
        )}

        <div className="filter-pills-row">
          <button type="button" className={`filter-pill ${activeFilter === 'all' ? 'active' : ''}`} onClick={() => setActiveFilter('all')}>
            All ({stats.savedCount})
          </button>
          <button type="button" className={`filter-pill ${activeFilter === 'favorites' ? 'active' : ''}`} onClick={() => setActiveFilter('favorites')}>
            Favorites ({stats.favoritesCount})
          </button>
          <button type="button" className={`filter-pill ${activeFilter === 'plan' ? 'active' : ''}`} onClick={() => setActiveFilter('plan')}>
            Plan to Visit ({stats.planToVisitCount})
          </button>
        </div>

        <div className="places-row-list">
          {displayedPlaces.length === 0 ? (
            <div className="empty-state-box">No places match this filter.</div>
          ) : (
            displayedPlaces.map((place) => (
              <div key={place.id} className="place-list-item" onClick={() => navigate(`/app/places/${place.id}`, { state: { from: 'places' } })}>
                <img src={place.image} alt={place.name} className="place-list-thumb" />
                <div className="place-list-meta">
                  <h3>{place.name}</h3>
                  <div className="place-list-sub"><Utensils size={14} color="#E02424" /><span>{place.cuisine}</span></div>
                  <div className="place-list-sub"><MapPin size={14} color="#6B7280" /><span>{place.city}</span></div>
                </div>
                <div className="place-list-right" onClick={(e) => e.stopPropagation()}>
                  <div className="list-rating-pill"><Star size={16} color="#F59E0B" fill="#F59E0B" /><span>{place.rating.toFixed(1)}</span></div>
                  <button type="button" className="list-heart-btn" onClick={() => toggleFavorite(place.id)}>
                    <Heart size={20} color={place.isFavorite ? '#E02424' : '#4B5563'} fill={place.isFavorite ? '#E02424' : 'none'} />
                  </button>
                  <div className="more-menu-wrap">
                    <button type="button" className="more-dots-btn" onClick={() => setOpenMenuId((prev) => (prev === place.id ? null : place.id))}>
                      <MoreVertical size={18} />
                    </button>
                    {openMenuId === place.id && (
                      <div className="dropdown-popover">
                        <button type="button" className="dropdown-item" onClick={() => navigate(`/app/places/${place.id}`, { state: { from: 'places' } })}>
                          <Eye size={15} /> View Details
                        </button>
                        <button type="button" className="dropdown-item" onClick={() => navigate(`/app/places/${place.id}/share`, { state: { from: 'places' } })}>
                          <Share2 size={15} /> Share Place
                        </button>
                        <button type="button" className="dropdown-item danger" onClick={() => { setOpenMenuId(null); deletePlace(place.id); }}>
                          <Trash2 size={15} /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

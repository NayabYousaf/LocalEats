import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Plus, Minus, LocateFixed, PlusCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './MapViewPage.css';

export default function MapViewPage() {
  const { places, showToast } = useApp();
  const navigate = useNavigate();
  const validPlaces = places.filter((p) => p.coordinates && typeof p.coordinates.mapX === 'number');
  const [selectedId, setSelectedId] = useState(validPlaces[0]?.id || null);
  const [zoom, setZoom] = useState(1);

  const selectedPlace = validPlaces.find((p) => p.id === selectedId) || validPlaces[0] || null;

  return (
    <div className="map-view-page">
      <div className="map-page-header">
        <div>
          <h1>Map View</h1>
          <p>See all your saved restaurants on the map.</p>
        </div>
        <button
          type="button"
          className="btn-primary"
          onClick={() => navigate('/app/places/new', { state: { from: 'map' } })}
        >
          <PlusCircle size={18} /> Add New Place
        </button>
      </div>

      <div className="map-canvas-container">
        <div className="map-vector-surface" style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}>
          <svg viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" className="dubai-map-svg">
            <rect width="1000" height="620" fill="#A5D8FF" />
            <path d="M220,620 C245,510 310,430 375,365 C430,310 475,245 535,190 C595,135 665,70 740,0 L1000,0 L1000,620 Z" fill="#F4F3EE" />
            <path d="M655,80 C680,145 725,195 795,220 C845,238 890,220 935,195" fill="none" stroke="#A5D8FF" strokeWidth="22" strokeLinecap="round" />
            <polygon points="480,310 535,280 565,330 510,360" fill="#D8F3DC" />
            <polygon points="730,340 810,320 830,390 745,410" fill="#D8F3DC" />
            <g stroke="#E2E0D8" strokeWidth="4">
              <line x1="280" y1="560" x2="880" y2="120" />
              <line x1="330" y1="600" x2="940" y2="170" />
              <line x1="410" y1="610" x2="980" y2="250" />
              <line x1="540" y1="180" x2="920" y2="520" />
            </g>
            <g stroke="#FCD34D" strokeWidth="7" fill="none">
              <path d="M250,615 Q490,390 890,30" />
              <path d="M370,615 Q610,430 985,140" />
            </g>
            <text x="680" y="185" fill="#4B5563" fontSize="14" fontWeight="600">Al Satwa</text>
            <text x="415" y="340" fill="#2563EB" fontSize="14" fontWeight="700">Burj Khalifa</text>
            <text x="355" y="455" fill="#4B5563" fontSize="15" fontWeight="600">Jumeirah</text>
            <text x="530" y="515" fill="#1F2937" fontSize="28" fontWeight="800">Dubai</text>
          </svg>

          {validPlaces.map((place) => {
            const isSelected = selectedPlace?.id === place.id;
            return (
              <button
                key={place.id}
                type="button"
                className={`map-pin-marker ${isSelected ? 'selected' : ''}`}
                style={{ left: `${place.coordinates.mapX}%`, top: `${place.coordinates.mapY}%` }}
                onClick={() => setSelectedId(place.id)}
                title={place.name}
              >
                <svg viewBox="0 0 36 44" fill="none">
                  <path d="M18 0C8.05887 0 0 8.05887 0 18C0 29.75 18 44 18 44C18 44 36 29.75 36 18C36 8.05887 27.9411 0 18 0Z" fill="#E02424" />
                  <path d="M14.2 10.5V16.2C14.2 17.5 15.1 18.6 16.4 18.9V26.5C16.4 27.2 17 27.8 17.7 27.8H18.3C19 27.8 19.6 27.2 19.6 26.5V18.9C20.9 18.6 21.8 17.5 21.8 16.2V10.5H20.3V15.3H18.8V10.5H17.2V15.3H15.7V10.5H14.2Z" fill="#FFFFFF" />
                </svg>
              </button>
            );
          })}
        </div>

        {selectedPlace && (
          <div className="map-floating-card">
            <img src={selectedPlace.previewThumb || selectedPlace.image} alt={selectedPlace.name} className="map-card-thumb" />
            <div className="map-card-info">
              <h3>{selectedPlace.name}</h3>
              <div className="map-card-rating">
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <strong>{selectedPlace.rating.toFixed(1)}</strong>
                <span>({selectedPlace.reviewsCount >= 1000 ? `${(selectedPlace.reviewsCount / 1000).toFixed(1)}K` : selectedPlace.reviewsCount})</span>
              </div>
              <p className="map-card-cuisine">{selectedPlace.cuisine}</p>
              <button
                type="button"
                className="btn-primary map-details-btn"
                onClick={() => navigate(`/app/places/${selectedPlace.id}`, { state: { from: 'map' } })}
              >
                View Details
              </button>
            </div>
          </div>
        )}

        <div className="map-controls-stack">
          <button type="button" className="map-ctrl-btn" onClick={() => setZoom((z) => Math.min(1.35, +(z + 0.1).toFixed(2)))}><Plus size={19} /></button>
          <button type="button" className="map-ctrl-btn" onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.1).toFixed(2)))}><Minus size={19} /></button>
          <button type="button" className="map-ctrl-btn" onClick={() => { setZoom(1); showToast('Centered map.'); }}><LocateFixed size={19} /></button>
        </div>
      </div>
    </div>
  );
}

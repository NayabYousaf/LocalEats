import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Utensils, Star, Lock, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SharedWithMePage() {
  const { sharedWithMe } = useApp();
  const navigate = useNavigate();

  return (
    <div className="my-places-card">
      <div className="my-places-header" style={{ marginBottom: 8 }}>
        <div>
          <h1>Shared With Me</h1>
          <p style={{ color: '#6B7280', fontSize: '0.94rem', marginTop: 4 }}>
            Places explicitly shared with you by other LocalEats members.
          </p>
        </div>
      </div>

      <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 12, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.86rem', color: '#334155', marginBottom: 22 }}>
        <Lock size={16} color="#D92323" />
        <span>
          <strong>PostgreSQL RLS Enforced:</strong> Recipients can view permitted place details only while a share is active. Owner private notes and edit/delete actions are blocked at the database layer.
        </span>
      </div>

      <div className="places-row-list">
        {sharedWithMe.length === 0 ? (
          <div className="empty-state-box">No places have been shared with you yet.</div>
        ) : (
          sharedWithMe.map((place) => (
            <div key={place.id} className="place-list-item" onClick={() => navigate(`/app/places/${place.id}`)}>
              <img src={place.image} alt={place.name} className="place-list-thumb" />
              <div className="place-list-meta">
                <h3>{place.name}</h3>
                <div className="place-list-sub"><Utensils size={14} color="#E02424" /><span>{place.cuisine}</span></div>
                <div className="place-list-sub"><MapPin size={14} color="#6B7280" /><span>{place.city}</span></div>
                <div style={{ marginTop: 6, display: 'inline-flex', fontSize: '0.8rem', color: '#1D4ED8', background: '#EFF6FF', padding: '3px 10px', borderRadius: 999, fontWeight: 600 }}>
                  Shared by {place.sharedBy?.name}
                </div>
              </div>
              <div className="place-list-right">
                <div className="list-rating-pill"><Star size={16} color="#F59E0B" fill="#F59E0B" /><span>{place.rating.toFixed(1)}</span></div>
                <button type="button" className="btn-outline"><Eye size={16} /> View</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

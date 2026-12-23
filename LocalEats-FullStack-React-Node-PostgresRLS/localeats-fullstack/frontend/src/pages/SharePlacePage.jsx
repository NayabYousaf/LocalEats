import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Search, X, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './SharePlacePage.css';

export default function SharePlacePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { places, registeredUsers, fetchActiveSharesForPlace, sharePlaceWithUsers } = useApp();

  const place = places.find((p) => p.id === id);
  const [selectedRecipients, setSelectedRecipients] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetchActiveSharesForPlace(id).then((shares) => {
      if (active) {
        setSelectedRecipients(
          shares.map((s) => ({
            recipient: s.recipient,
            permission: s.permission || 'Can View'
          }))
        );
      }
    });
    return () => {
      active = false;
    };
  }, [id]);

  if (!place) {
    return <div className="share-card"><p>Place not found.</p></div>;
  }

  const matchingUsers = registeredUsers.filter((u) => {
    if (selectedRecipients.some((s) => s.recipient.id === u.id)) return false;
    if (!searchQuery.trim()) return false;
    const q = searchQuery.toLowerCase();
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
  });

  const handleAddRecipient = (userObj) => {
    setSelectedRecipients((prev) => [...prev, { recipient: userObj, permission: 'Can View' }]);
    setSearchQuery('');
  };

  const handleRemoveRecipient = (userId) => {
    setSelectedRecipients((prev) => prev.filter((item) => item.recipient.id !== userId));
  };

  const handleConfirmShare = async () => {
    setSaving(true);
    const res = await sharePlaceWithUsers(place.id, selectedRecipients);
    setSaving(false);
    if (res.success) navigate(`/app/places/${place.id}`);
  };

  return (
    <div className="share-place-page">
      <div className="share-card">
        <div className="subpage-header" style={{ marginBottom: 6 }}>
          <button type="button" className="back-icon-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={22} />
          </button>
          <h1>Share Place</h1>
        </div>
        <p className="share-subtitle">Share this place with a registered LocalEats user.</p>

        <div className="share-place-banner">
          <img src={place.previewThumb || place.image} alt={place.name} className="share-place-thumb" />
          <div>
            <h3>{place.name}</h3>
            <div className="share-place-city"><MapPin size={15} color="#E02424" /><span>{place.city}</span></div>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="share-search">Share with</label>
          <div className="input-wrapper">
            <span className="input-icon-left"><Search size={18} /></span>
            <input
              id="share-search"
              type="text"
              className="form-input has-left-icon"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {matchingUsers.length > 0 && (
            <div className="user-search-results">
              {matchingUsers.map((u) => (
                <button key={u.id} type="button" className="user-search-item" onClick={() => handleAddRecipient(u)}>
                  <img src={u.avatar} alt={u.name} />
                  <div className="user-search-meta">
                    <strong>{u.name}</strong>
                    <span>{u.email}</span>
                  </div>
                  <span className="add-user-pill"><UserPlus size={14} /> Add</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="people-share-section">
          <h2 className="people-heading">People to Share With</h2>
          {selectedRecipients.length === 0 ? (
            <div className="empty-recipients-note">
              No active recipients selected. Saving will revoke active shares and keep this place private.
            </div>
          ) : (
            <div>
              {selectedRecipients.map(({ recipient, permission }) => (
                <div key={recipient.id} className="recipient-row">
                  <div className="recipient-info">
                    <div className="recipient-avatar-wrap">
                      <img src={recipient.avatar} alt={recipient.name} />
                      <span className="recipient-dot" style={{ backgroundColor: recipient.badgeColor || '#2563EB' }} />
                    </div>
                    <div>
                      <div className="recipient-name">{recipient.name}</div>
                      <div className="recipient-email">{recipient.email}</div>
                    </div>
                  </div>
                  <div className="recipient-controls">
                    <select className="permission-select" value={permission} readOnly>
                      <option value="Can View">Can View</option>
                    </select>
                    <button type="button" className="revoke-x-btn" onClick={() => handleRemoveRecipient(recipient.id)}>
                      <X size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="privacy-reminder-text">
          PostgreSQL RLS Policy: Private notes remain strictly owner-only and are never exposed to recipients.
        </p>

        <div className="form-actions-right">
          <button type="button" className="btn-outline action-btn-wide" onClick={() => navigate(-1)}>Cancel</button>
          <button type="button" className="btn-primary action-btn-wide" onClick={handleConfirmShare} disabled={saving}>
            {saving ? 'Updating...' : 'Share'}
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Pencil, Share2, MoreVertical, Star, MapPin, FileText, Trash2, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './PlaceDetailsPage.css';

export default function PlaceDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, places, sharedWithMe, toggleFavorite, updatePlace, updatePrivateNote, deletePlace } = useApp();

  const ownedPlace = places.find((p) => p.id === id);
  const sharedPlace = sharedWithMe.find((p) => p.id === id);
  const place = ownedPlace || sharedPlace;
  const isOwner = Boolean(ownedPlace && place?.ownerId === user?.id);

  const [activeTab, setActiveTab] = useState(isOwner ? 'note' : 'location');
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState(place?.privateNote || '');
  const [isEditingPlace, setIsEditingPlace] = useState(false);
  const [editName, setEditName] = useState(place?.name || '');
  const [editCuisine, setEditCuisine] = useState(place?.cuisine || '');
  const [editAddress, setEditAddress] = useState(place?.address || '');
  const [menuOpen, setMenuOpen] = useState(false);

  if (!place) {
    return (
      <div className="details-card">
        <p>Place not found or access has been revoked.</p>
        <button type="button" className="btn-primary" style={{ marginTop: 14 }} onClick={() => navigate('/app/places')}>
          Back to My Places
        </button>
      </div>
    );
  }

  const handleSaveNote = async () => {
    await updatePrivateNote(place.id, noteDraft);
    setIsEditingNote(false);
  };

  const handleSavePlaceEdit = async (e) => {
    e.preventDefault();
    if (!editName.trim() || !editAddress.trim()) return;
    await updatePlace(place.id, { name: editName.trim(), cuisine: editCuisine.trim(), address: editAddress.trim() });
    setIsEditingPlace(false);
  };

  const handleDelete = async () => {
    const res = await deletePlace(place.id);
    if (res.success) navigate('/app/places');
  };

  return (
    <div className="place-details-page">
      <div className="details-card">
        <div className="subpage-header">
          <button type="button" className="back-icon-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={22} />
          </button>
          <h1>Place Details</h1>
          {!isOwner && (
            <span className="shared-badge-pill">Shared by {place.sharedBy?.name} (Read-Only)</span>
          )}
        </div>

        <div className="details-hero-banner">
          <img src={place.image} alt={place.name} />
          {isOwner && (
            <button type="button" className="details-fav-circle" onClick={() => toggleFavorite(place.id)}>
              <Heart size={20} color="#E02424" fill={place.isFavorite ? '#E02424' : 'none'} />
            </button>
          )}
        </div>

        {isEditingPlace ? (
          <form className="inline-edit-place-form" onSubmit={handleSavePlaceEdit}>
            <div className="inline-edit-grid">
              <input type="text" className="form-input" value={editName} onChange={(e) => setEditName(e.target.value)} required />
              <input type="text" className="form-input" value={editCuisine} onChange={(e) => setEditCuisine(e.target.value)} />
              <input type="text" className="form-input" value={editAddress} onChange={(e) => setEditAddress(e.target.value)} required />
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <button type="submit" className="btn-primary">Save Changes</button>
              <button type="button" className="btn-outline" onClick={() => setIsEditingPlace(false)}>Cancel</button>
            </div>
          </form>
        ) : (
          <div className="details-title-row">
            <div>
              <h2>{place.name}</h2>
              <p className="details-cuisine">{place.cuisine}</p>
              <div className="details-rating">
                <Star size={17} color="#F59E0B" fill="#F59E0B" />
                <strong>{place.rating.toFixed(1)}</strong>
                <span>({place.reviewsCount.toLocaleString()} reviews)</span>
              </div>
            </div>

            {isOwner && (
              <div className="details-action-btns">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    setEditName(place.name);
                    setEditCuisine(place.cuisine);
                    setEditAddress(place.address);
                    setIsEditingPlace(true);
                  }}
                >
                  <Pencil size={16} /> Edit
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => navigate(`/app/places/${place.id}/share`, { state: { from: location.state?.from || 'map' } })}
                >
                  <Share2 size={16} /> Share
                </button>
                <div className="more-menu-wrap">
                  <button type="button" className="more-dots-btn" onClick={() => setMenuOpen((o) => !o)}>
                    <MoreVertical size={18} />
                  </button>
                  {menuOpen && (
                    <div className="dropdown-popover">
                      <button type="button" className="dropdown-item danger" onClick={handleDelete}>
                        <Trash2 size={15} /> Delete Place
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="details-tabs">
          {isOwner && (
            <button type="button" className={`details-tab ${activeTab === 'note' ? 'active' : ''}`} onClick={() => setActiveTab('note')}>
              My Note
            </button>
          )}
          <button type="button" className={`details-tab ${activeTab === 'location' ? 'active' : ''}`} onClick={() => setActiveTab('location')}>
            Location
          </button>
          <button type="button" className={`details-tab ${activeTab === 'photos' ? 'active' : ''}`} onClick={() => setActiveTab('photos')}>
            Photos
          </button>
        </div>

        <div className="details-tab-panel">
          {activeTab === 'note' && isOwner && (
            isEditingNote ? (
              <div>
                <textarea className="form-textarea" value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)} />
                <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                  <button type="button" className="btn-primary" onClick={handleSaveNote}>Save Note</button>
                  <button type="button" className="btn-outline" onClick={() => setIsEditingNote(false)}>Cancel</button>
                </div>
              </div>
            ) : (
              <div className="my-note-banner">
                <div className="note-banner-left">
                  <div className="note-icon-circle"><FileText size={20} color="#B45309" /></div>
                  <div>
                    <p className="note-text">{place.privateNote || 'No private note added yet.'}</p>
                    <span className="note-privacy-hint"><Lock size={12} /> Owner-only private note (enforced by PostgreSQL RLS)</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => { setNoteDraft(place.privateNote || ''); setIsEditingNote(true); }}
                >
                  <Pencil size={15} /> Edit Note
                </button>
              </div>
            )
          )}

          {activeTab === 'location' && (
            <div className="location-tab-box">
              <div className="location-address-row">
                <MapPin size={20} color="#E02424" />
                <div>
                  <strong>{place.city}</strong>
                  <p>{place.address}</p>
                </div>
              </div>
              <button type="button" className="btn-primary" onClick={() => navigate('/app/map')}>Open in Map View</button>
            </div>
          )}

          {activeTab === 'photos' && (
            <div className="photos-tab-grid">
              {(place.photos?.length ? place.photos : [place.image]).map((src, idx) => (
                <img key={idx} src={src} alt={`${place.name} ${idx + 1}`} className="detail-gallery-img" />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

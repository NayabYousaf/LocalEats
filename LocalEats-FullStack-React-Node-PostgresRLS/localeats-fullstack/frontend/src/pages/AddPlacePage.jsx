import React, { useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, MapPin, AlertCircle } from 'lucide-react';
import { CUISINE_OPTIONS } from '../data/mockData';
import { useApp } from '../context/AppContext';
import './AddPlacePage.css';

export default function AddPlacePage() {
  const { addPlace } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [privateNote, setPrivateNote] = useState('');
  const [photoPreview, setPhotoPreview] = useState(
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80'
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPhotoPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    const res = await addPlace({
      name,
      location: address,
      cuisine: cuisine || 'Pakistani • BBQ',
      privateNote,
      image: photoPreview
    });
    setSaving(false);
    if (!res.success) {
      setError(res.error);
      return;
    }
    navigate(`/app/places/${res.place.id}`, {
      state: { from: location.state?.from || 'places' }
    });
  };

  return (
    <div className="add-place-page">
      <div className="add-place-card">
        <div className="subpage-header">
          <button type="button" className="back-icon-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={22} />
          </button>
          <h1>Add New Place</h1>
        </div>

        {error && (
          <div className="alert-error" role="alert">
            <AlertCircle size={16} /><span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="add-place-top-grid">
            <div className="photo-upload-box" onClick={() => fileInputRef.current?.click()}>
              <img src={photoPreview} alt="Restaurant preview" />
              <div className="photo-upload-overlay">
                <Camera size={32} color="#FFFFFF" />
                <span>Add Photo</span>
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={handlePhotoChange} />
            </div>

            <div>
              <div className="form-group">
                <label className="form-label" htmlFor="restaurant-name">
                  Restaurant Name <span className="required">*</span>
                </label>
                <input
                  id="restaurant-name"
                  type="text"
                  className="form-input"
                  placeholder="e.g., Bundu Khan Restaurant"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="restaurant-location">
                  Location <span className="required">*</span>
                </label>
                <div className="input-wrapper">
                  <span className="input-icon-left"><MapPin size={18} color="#E02424" /></span>
                  <input
                    id="restaurant-location"
                    type="text"
                    className="form-input has-left-icon"
                    placeholder="Search or enter address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="cuisine-type">Cuisine Type</label>
                <select id="cuisine-type" className="form-input" value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
                  <option value="">Select cuisine</option>
                  {CUISINE_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="form-group" style={{ marginTop: 22 }}>
            <label className="form-label" htmlFor="private-note">Private Note (Only for you)</label>
            <textarea
              id="private-note"
              className="form-textarea"
              placeholder="e.g., Try the chicken karahi, good for family dinner."
              value={privateNote}
              onChange={(e) => setPrivateNote(e.target.value)}
            />
          </div>

          <div className="form-actions-right">
            <button type="button" className="btn-outline action-btn-wide" onClick={() => navigate(-1)}>Cancel</button>
            <button type="submit" className="btn-primary action-btn-wide" disabled={saving}>
              {saving ? 'Saving...' : 'Save Place'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import React from 'react';
import { ShieldCheck, Download, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SettingsPage() {
  const { user, places, backendConnected, showToast } = useApp();

  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify({ user, places }, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', 'localeats-collection-export.json');
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
    showToast('Exported your LocalEats collection as JSON.');
  };

  return (
    <div className="details-card">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: 6 }}>Account &amp; Privacy Settings</h1>
      <p style={{ color: '#6B7280', marginBottom: 24 }}>Manage your profile, PostgreSQL RLS security status, and collection export.</p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 18, border: '1px solid #E5E7EB', borderRadius: 14, marginBottom: 22 }}>
        <img src={user?.avatar} alt={user?.name} style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover' }} />
        <div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>{user?.fullName || 'Ayesha Khan'}</h3>
          <p style={{ color: '#6B7280', fontSize: '0.92rem' }}>{user?.email}</p>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 6, fontSize: '0.8rem', fontWeight: 600, color: '#065F46', backgroundColor: '#ECFDF5', padding: '3px 10px', borderRadius: 999 }}>
            <UserCheck size={14} /> {backendConnected ? 'Connected to Node.js + PostgreSQL RLS' : 'Local Preview Session'}
          </span>
        </div>
      </div>

      <div style={{ padding: 18, border: '1px solid #E5E7EB', borderRadius: 14, marginBottom: 22, backgroundColor: '#FAFAFA' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 10 }}>
          <ShieldCheck size={20} color="#D92323" />
          <span>Active PostgreSQL Row-Level Security (RLS) Policies</span>
        </div>
        <ul style={{ paddingLeft: 20, color: '#4B5563', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <li><code>places_select_owner_or_active_recipient</code>: Only owners and unrevoked recipients can read a place.</li>
          <li><code>place_notes_owner_all</code>: Private notes are strictly owner-only at the database level.</li>
          <li><code>place_shares_update_owner_only</code>: Revoking a share immediately blocks future recipient queries.</li>
        </ul>
      </div>

      <button type="button" className="btn-outline" onClick={handleExportJson}>
        <Download size={17} /> Export My Places Data (JSON)
      </button>
    </div>
  );
}

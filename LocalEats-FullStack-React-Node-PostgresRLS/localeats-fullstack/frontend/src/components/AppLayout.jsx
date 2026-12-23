import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useApp } from '../context/AppContext';
import { CheckCircle2 } from 'lucide-react';

export default function AppLayout() {
  const { toast } = useApp();

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-main">
        <Outlet />
      </main>
      {toast && (
        <div className="toast-banner" role="status">
          <CheckCircle2 size={18} color="#34D399" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

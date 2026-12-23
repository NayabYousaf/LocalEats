import React, { createContext, useContext, useEffect, useState } from 'react';
import { api, setToken } from '../services/api';
import {
  CURRENT_USER,
  INITIAL_PLACES,
  REGISTERED_USERS,
  SHARED_WITH_ME_PLACES
} from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [places, setPlaces] = useState([]);
  const [sharedWithMe, setSharedWithMe] = useState([]);
  const [registeredUsers, setRegisteredUsers] = useState(REGISTERED_USERS);
  const [backendConnected, setBackendConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const loadAuthenticatedWorkspace = async () => {
    try {
      const [meRes, placesRes, sharedRes, usersRes] = await Promise.all([
        api.me(),
        api.getPlaces(),
        api.getSharedWithMe(),
        api.searchUsers('')
      ]);
      setUser(meRes.user);
      setPlaces(placesRes.places || []);
      setSharedWithMe(sharedRes.places || []);
      if (usersRes.users?.length) setRegisteredUsers(usersRes.users);
      setBackendConnected(true);
    } catch (err) {
      if (err.status === 401) {
        setToken(null);
        setUser(null);
      }
      throw err;
    }
  };

  useEffect(() => {
    let mounted = true;
    async function init() {
      const existingToken = localStorage.getItem('localeats_token');
      if (existingToken) {
        try {
          await loadAuthenticatedWorkspace();
          if (mounted) setLoading(false);
          return;
        } catch {
          // Token expired or backend unreachable; continue to auto-demo bootstrap
        }
      }

      // Attempt automatic demo session against Node.js + PostgreSQL backend
      try {
        const res = await api.login({
          email: 'ayesha@example.com',
          password: 'password123'
        });
        setToken(res.token);
        if (mounted) {
          setUser(res.user);
          await loadAuthenticatedWorkspace();
          setLoading(false);
        }
      } catch {
        // Offline preview fallback if backend server isn't started yet
        if (mounted) {
          setBackendConnected(false);
          setUser(CURRENT_USER);
          setPlaces(INITIAL_PLACES);
          setSharedWithMe(SHARED_WITH_ME_PLACES);
          setLoading(false);
        }
      }
    }
    init();
    return () => {
      mounted = false;
    };
  }, []);

  const login = async ({ email, password }) => {
    if (!email || !email.trim()) {
      return { success: false, error: 'Please enter your email address.' };
    }
    if (!password || !password.trim()) {
      return { success: false, error: 'Please enter your password.' };
    }

    try {
      const res = await api.login({ email, password });
      setToken(res.token);
      setUser(res.user);
      await loadAuthenticatedWorkspace();
      return { success: true };
    } catch (err) {
      if (err.status === 401 || err.status === 400) {
        return { success: false, error: err.message };
      }
      // Fallback if Node backend is not running
      setBackendConnected(false);
      setUser(CURRENT_USER);
      setPlaces(INITIAL_PLACES);
      setSharedWithMe(SHARED_WITH_ME_PLACES);
      return { success: true };
    }
  };

  const signup = async ({ fullName, email, password, confirmPassword }) => {
    if (!fullName || !fullName.trim()) {
      return { success: false, error: 'Full Name is required.' };
    }
    if (!email || !email.trim()) {
      return { success: false, error: 'Email Address is required.' };
    }
    if (!password || password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters.' };
    }
    if (password !== confirmPassword) {
      return { success: false, error: 'Passwords do not match.' };
    }

    try {
      const res = await api.signup({ fullName, email, password, confirmPassword });
      setToken(res.token);
      setUser(res.user);
      await loadAuthenticatedWorkspace();
      return { success: true };
    } catch (err) {
      if (err.status === 400 || err.status === 409) {
        return { success: false, error: err.message };
      }
      return { success: false, error: err.message || 'Signup failed.' };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setPlaces([]);
    setSharedWithMe([]);
  };

  const addPlace = async ({ name, location, cuisine, privateNote, image, planToVisit = false }) => {
    if (!name || !name.trim()) {
      return { success: false, error: 'Restaurant Name is required.' };
    }
    if (!location || !location.trim()) {
      return { success: false, error: 'Location is required.' };
    }

    try {
      const res = await api.createPlace({
        name,
        location,
        cuisine,
        privateNote,
        image,
        planToVisit
      });
      setPlaces((prev) => [res.place, ...prev]);
      showToast(`Saved "${res.place.name}" privately to PostgreSQL.`);
      return { success: true, place: res.place };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const updatePlace = async (placeId, updates) => {
    try {
      const res = await api.updatePlace(placeId, updates);
      setPlaces((prev) => prev.map((p) => (p.id === placeId ? res.place : p)));
      showToast('Place updated.');
      return { success: true };
    } catch (err) {
      showToast(err.message);
      return { success: false, error: err.message };
    }
  };

  const deletePlace = async (placeId) => {
    try {
      await api.deletePlace(placeId);
      setPlaces((prev) => prev.filter((p) => p.id !== placeId));
      showToast('Place deleted.');
      return { success: true };
    } catch (err) {
      showToast(err.message);
      return { success: false, error: err.message };
    }
  };

  const toggleFavorite = async (placeId) => {
    const existing = places.find((p) => p.id === placeId);
    if (!existing) return;
    const nextFav = !existing.isFavorite;
    await updatePlace(placeId, { isFavorite: nextFav });
  };

  const updatePrivateNote = async (placeId, noteText) => {
    try {
      const res = await api.updateNote(placeId, noteText);
      setPlaces((prev) =>
        prev.map((p) =>
          p.id === placeId ? { ...p, privateNote: res.privateNote } : p
        )
      );
      showToast('Private note saved (Owner-only RLS).');
      return { success: true };
    } catch (err) {
      showToast(err.message);
      return { success: false, error: err.message };
    }
  };

  const fetchActiveSharesForPlace = async (placeId) => {
    try {
      const res = await api.getPlaceShares(placeId);
      return res.shares || [];
    } catch {
      return [];
    }
  };

  const sharePlaceWithUsers = async (placeId, recipientList) => {
    try {
      const payload = recipientList.map((item) => ({
        recipientId: item.recipient.id,
        permission: item.permission || 'Can View'
      }));
      await api.syncPlaceShares(placeId, payload);
      showToast(
        recipientList.length > 0
          ? `Updated active shares (${recipientList.length} recipient${
              recipientList.length > 1 ? 's' : ''
            }).`
          : 'All shares revoked. Place is private again.'
      );
      return { success: true };
    } catch (err) {
      showToast(err.message);
      return { success: false, error: err.message };
    }
  };

  const stats = {
    savedCount: places.length,
    sharedCount: sharedWithMe.length,
    favoritesCount: places.filter((p) => p.isFavorite).length,
    planToVisitCount: places.filter((p) => p.planToVisit).length
  };

  return (
    <AppContext.Provider
      value={{
        user,
        places,
        sharedWithMe,
        registeredUsers,
        backendConnected,
        loading,
        stats,
        toast,
        showToast,
        login,
        signup,
        logout,
        addPlace,
        updatePlace,
        deletePlace,
        toggleFavorite,
        updatePrivateNote,
        fetchActiveSharesForPlace,
        sharePlaceWithUsers
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

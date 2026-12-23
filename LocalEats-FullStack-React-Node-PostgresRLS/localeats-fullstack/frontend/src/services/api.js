const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function getToken() {
  return localStorage.getItem('localeats_token');
}

export function setToken(token) {
  if (token) {
    localStorage.setItem('localeats_token', token);
  } else {
    localStorage.removeItem('localeats_token');
  }
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return data;
}

export const api = {
  health: () => request('/health'),
  signup: (payload) =>
    request('/auth/signup', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => request('/auth/me'),
  searchUsers: (q = '') => request(`/auth/users?q=${encodeURIComponent(q)}`),

  getPlaces: () => request('/places'),
  getSharedWithMe: () => request('/places/shared-with-me'),
  getPlaceById: (id) => request(`/places/${id}`),
  createPlace: (payload) =>
    request('/places', { method: 'POST', body: JSON.stringify(payload) }),
  updatePlace: (id, payload) =>
    request(`/places/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  updateNote: (id, noteText) =>
    request(`/places/${id}/note`, {
      method: 'PUT',
      body: JSON.stringify({ noteText })
    }),
  deletePlace: (id) => request(`/places/${id}`, { method: 'DELETE' }),

  getPlaceShares: (id) => request(`/places/${id}/shares`),
  syncPlaceShares: (id, recipients) =>
    request(`/places/${id}/shares`, {
      method: 'PUT',
      body: JSON.stringify({ recipients })
    })
};

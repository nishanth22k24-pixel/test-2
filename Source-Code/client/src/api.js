const devPorts = ['5173', '5174', '5175'];
const isDev = devPorts.includes(window.location.port);
const candidates = isDev
  ? ['http://localhost:3001', 'http://localhost:5000']
  : [''];

let activeBase = import.meta.env.VITE_API_URL || null;

async function tryRequest(base, path, options) {
  const response = await fetch(`${base}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || 'Request failed. Please try again.');
  }
  return data;
}

async function request(path, options = {}) {
  if (activeBase !== null) return tryRequest(activeBase, path, options);

  let lastError;
  for (const base of candidates) {
    try {
      const data = await tryRequest(base, path, options);
      activeBase = base;
      return data;
    } catch (err) {
      // Only fall back to another port when the server is unreachable,
      // not when the API returned a validation error.
      if (err.message && err.message !== 'Request failed. Please try again.') throw err;
      lastError = err;
    }
  }
  throw lastError || new Error('Unable to reach the SeatRight API.');
}

export const getContent = () => request('/api/content');
export const getRecommendation = (child) =>
  request('/api/recommend', { method: 'POST', body: JSON.stringify(child) });
export const getProfiles = () => request('/api/profiles');
export const saveProfile = (profile) =>
  request('/api/profiles', { method: 'POST', body: JSON.stringify(profile) });
export const deleteProfile = (id) => request(`/api/profiles/${id}`, { method: 'DELETE' });

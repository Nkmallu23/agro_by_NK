/**
 * Environment-aware API URL helper for AgroGuide frontend.
 * In production, set VITE_API_BASE_URL (or leave empty for same-origin / reverse-proxy deployment).
 * Hardcoded localhost fallback is strictly restricted to local development (import.meta.env.DEV).
 */
const RAW_API_BASE = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '');

export function apiUrl(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return RAW_API_BASE ? `${RAW_API_BASE}${normalized}` : normalized;
}

export async function apiFetch(path, options) {
  const target = apiUrl(path);
  try {
    return await fetch(target, options);
  } catch (err) {
    if (import.meta.env.DEV && !RAW_API_BASE) {
      const normalized = path.startsWith('/') ? path : `/${path}`;
      return fetch(`http://127.0.0.1:5000${normalized}`, options);
    }
    throw err;
  }
}

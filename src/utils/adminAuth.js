const TOKEN_KEY = 'medglobe_admin_token';

export function getApiBase() {
  return import.meta.env.VITE_API_URL || '';
}

export function getAdminToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function setAdminToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

export function clearAdminToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function adminFetch(path, options = {}) {
  const token = getAdminToken();
  const headers = new Headers(options.headers || {});
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  const response = await fetch(`${getApiBase()}/api/medglobe/admin${path}`, {
    ...options,
    headers,
  });
  return response;
}

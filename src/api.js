// Small fetch wrapper for the ClaudeApi backend.
// In development, requests to /api are proxied by Vite (see vite.config.js).
// In production, set VITE_API_BASE_URL (for example https://api.example.com).
const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const TOKEN_KEY = 'shop_token';

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (auth && tokenStore.get()) headers.Authorization = `Bearer ${tokenStore.get()}`;

  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('Unable to reach the server. Check that the API is running.', 0);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    // The API returns { message } for 401/409/423 and ProblemDetails for 400.
    const validation = data?.errors && Object.values(data.errors).flat()[0];
    throw new ApiError(data?.message || validation || data?.title || 'Request failed.', res.status);
  }
  return data;
}

export const authApi = {
  login: (userNameOrEmail, password) =>
    request('/api/auth/login', { method: 'POST', body: { userNameOrEmail, password } }),
  register: (data) => request('/api/auth/register', { method: 'POST', body: data }),
  me: () => request('/api/auth/me', { auth: true }),
};

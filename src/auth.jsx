import { createContext, useContext, useState } from 'react';
import { authApi, tokenStore } from './api.js';

const AuthContext = createContext(null);
const SESSION_KEY = 'shop_session';

function loadSession() {
  const session = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  // Drop sessions whose API token has expired.
  if (session?.expiresUtc && new Date(session.expiresUtc) <= new Date()) {
    localStorage.removeItem(SESSION_KEY);
    tokenStore.clear();
    return null;
  }
  return session;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadSession);

  const saveSession = (session) => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
  };

  // Signs in through ClaudeApi: POST /api/auth/login
  const login = async (userNameOrEmail, password) => {
    const res = await authApi.login(userNameOrEmail, password);
    tokenStore.set(res.token);
    const u = res.user;
    saveSession({
      id: u.id,
      userName: u.userName,
      email: u.email,
      name: [u.firstName, u.lastName].filter(Boolean).join(' ') || u.userName,
      expiresUtc: res.expiresUtc,
    });
  };

  // Creates the account through ClaudeApi (POST /api/auth/register), then signs in.
  // The register endpoint returns the user but no token, so a login call follows.
  const register = async (data) => {
    await authApi.register(data);
    await login(data.userName, data.password);
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    tokenStore.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

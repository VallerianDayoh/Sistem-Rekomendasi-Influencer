// auth.js — autentikasi & session
import { appStorage } from './storage.js';

const SESSION_KEY = 'app_influencer_session';

export const Auth = {
  login(email, password, remember) {
    let role = null;
    if (email === 'admin@influencer.id' && password === 'admin123') {
      role = 'admin';
    } else if (email === 'umkm@influencer.id' && password === 'umkm123') {
      role = 'umkm';
    }

    if (role) {
      const user = { email, role };
      if (remember) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      } else {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
      }
      appStorage.logActivity('people', `${role.toUpperCase()} logged in`);
      return { success: true, role };
    }
    return { success: false, message: 'Email atau password salah' };
  },

  logout() {
    const user = this.getCurrentUser();
    if (user) {
      appStorage.logActivity('logout', `${user.role.toUpperCase()} logged out`);
    }
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    window.location.href = '../login.html';
  },

  getCurrentUser() {
    const local = localStorage.getItem(SESSION_KEY);
    const session = sessionStorage.getItem(SESSION_KEY);
    const data = local || session;
    return data ? JSON.parse(data) : null;
  },

  requireAuth(expectedRole = null) {
    const user = this.getCurrentUser();
    if (!user) {
      window.location.href = '../login.html';
      return null;
    }
    if (expectedRole && user.role !== expectedRole) {
      window.location.href = user.role === 'admin' ? '../admin/dashboard.html' : '../umkm/dashboard.html';
      return null;
    }
    return user;
  }
};

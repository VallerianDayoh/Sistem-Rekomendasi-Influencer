// dashboard.js — modul dashboard
import { appStorage } from './storage.js';
import { Auth } from './auth.js';
import { Icons, formatNumber, el } from './utils.js';

export const DashboardModule = {
  role: 'admin',

  init() {
    const user = Auth.getCurrentUser();
    if (user) this.role = user.role;

    if (this.role === 'admin') {
      this.initAdmin();
    } else {
      this.initUmkm();
    }
  },

  initAdmin() {
    const influencers = appStorage.getAll('influencers');
    const criteria = appStorage.getAll('criteria');
    const history = appStorage.getAll('history');
    
    // Stats — statistik
    this.setCount('stat-influencers', influencers.length);
    this.setCount('stat-criteria', criteria.length);
    this.setCount('stat-calculations', history.length);

    // Top Influencer — influencer top
    let topName = '-';
    let topFollowers = '-';
    let avatar = '../assets/images/placeholder.svg';
    if (history.length > 0 && history[0].topResult) {
      topName = history[0].topResult.name;
      topFollowers = formatNumber(history[0].topResult.followers) + ' Followers';
      const inf = influencers.find(i => i.id === history[0].topResult.id);
      if (inf) avatar = inf.picture;
    }
    const topEl = document.getElementById('stat-top-name');
    if (topEl) topEl.textContent = topName;
    const topAvatar = document.getElementById('stat-top-avatar');
    if (topAvatar) topAvatar.src = avatar;
    const topFoll = document.getElementById('stat-top-followers');
    if (topFoll) topFoll.textContent = topFollowers;

    // Activity Feed — feed aktivitas
    this.renderActivity();
  },

  initUmkm() {
    const influencers = appStorage.getAll('influencers');
    const history = appStorage.getAll('history').filter(h => h.role === 'umkm');
    
    this.setCount('stat-influencers', influencers.length);
    this.setCount('stat-calculations', history.length);

    // Top Recommendation Hero Card dihandle sama inline script di umkm/dashboard.html

    // History List — list riwayat
    this.renderHistoryList(history);
  },

  setCount(id, value) {
    const el = document.getElementById(id);
    if (!el) return;
    
    // Animasi counter sederhana
    let start = 0;
    const duration = 1000;
    const step = timestamp => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      el.textContent = Math.floor(progress * value);
      if (progress < 1) window.requestAnimationFrame(step);
      else el.textContent = value;
    };
    window.requestAnimationFrame(step);
  },

  renderActivity() {
    const list = document.getElementById('activity-list');
    if (!list) return;

    const activities = appStorage.getAll('activity').slice(0, 5); // top 5
    list.innerHTML = '';
    
    if (activities.length === 0) {
      list.innerHTML = '<div class="text-muted">No recent activity</div>';
      return;
    }

    activities.forEach(a => {
      const date = new Date(a.time);
      const timeStr = date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      
      const item = el('div', 'activity-item');
      item.innerHTML = `
        <div class="activity-icon">${Icons[a.icon] || Icons.dashboard}</div>
        <div class="activity-content">
          <div class="t-body" style="font-size:14px">${a.text}</div>
          <div class="activity-time">${timeStr}</div>
        </div>
      `;
      list.appendChild(item);
    });
  },

  renderHistoryList(history) {
    const list = document.getElementById('history-list');
    if (!list) return;
    list.innerHTML = '';

    if (history.length === 0) {
      list.innerHTML = '<div class="text-muted">Belum ada riwayat</div>';
      return;
    }

    history.slice(0, 5).forEach((h, idx) => {
      const date = new Date(h.time).toLocaleDateString('id-ID');
      const item = el('div', 'activity-item');
      item.innerHTML = `
        <div class="activity-icon">${Icons.calculator}</div>
        <div class="activity-content flex-1">
          <div class="t-body" style="font-size:14px">Top: ${h.topResult.name}</div>
          <div class="activity-time">${date}</div>
        </div>
        <div>
          <a href="detail.html?idx=${idx}" class="text-link t-caption">Detail</a>
        </div>
      `;
      list.appendChild(item);
    });
  }
};

// ranking.js — modul ranking & kalkulasi
import { appStorage } from './storage.js';
import { App } from './main.js';
import { Icons, formatNumber, el, sanitizeHTML } from './utils.js';
import { SAW } from './saw.js';

export const RankingModule = {
  result: null,
  role: 'admin',

  init(autoCalculate = false, role = 'admin') {
    this.role = role;
    if (autoCalculate) {
      this.result = SAW.calculate(this.role);
      this.renderTable();
    } else {
      // Load kalkulasi terbaru buat role ini dari history
      const history = appStorage.getAll('history').filter(h => h.role === role);
      if (history.length > 0) {
        this.result = history[0].steps;
        this.renderTable();
      } else {
        this.showEmptyState();
      }
    }
  },

  showEmptyState() {
    const tbody = document.getElementById('table-body');
    if (tbody) {
      tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted" style="padding: 48px;">Belum ada hasil ranking. Silakan jalankan perhitungan terlebih dahulu di halaman <a href="calculation.html" class="text-link">Perhitungan</a>.</td></tr>`;
    }
  },

  renderTable() {
    const tbody = document.getElementById('table-body');
    if (!tbody || !this.result || !this.result.ranking) return;

    tbody.innerHTML = '';
    const influencers = appStorage.getAll('influencers');

    this.result.ranking.forEach(item => {
      const inf = influencers.find(i => i.id === item.id);
      if (!inf) return;

      const badgeClass = item.status === 'Recommended' ? 'badge-recommended' :
        (item.status === 'Good' ? 'badge-good' : 'badge-average');

      const tr = el('tr');
      tr.innerHTML = `
        <td style="font-weight:600">#${item.rank}</td>
        <td class="td-avatar">
          <img src="${sanitizeHTML(inf.picture)}" alt="${sanitizeHTML(item.name)}">
          <div>
            <div style="font-weight:600">${sanitizeHTML(item.name)}</div>
            <div class="text-muted" style="font-size:12px">${sanitizeHTML(inf.username)}</div>
          </div>
        </td>
        <td>${sanitizeHTML(item.platform)}</td>
        <td>${formatNumber(item.followers)}</td>
        <td style="font-weight:600">${sanitizeHTML(item.score)}</td>
        <td><span class="badge ${badgeClass}">${sanitizeHTML(item.status)}</span></td>
        <td>
          <a href="#" class="btn btn-utility" onclick="alert('Membuka profil dummy'); return false;">Detail</a>
        </td>
      `;
      tbody.appendChild(tr);
    });
  },

  // Dipake di calculation.html
  runCalculation() {
    App.showLoading();
    setTimeout(() => {
      this.result = SAW.calculate('admin');

      // Render steps — langkah-langkah
      this.renderStepMatrix('matrix-decision', this.result.decisionMatrix);
      this.renderStepMatrix('matrix-normalization', this.result.normalizationMatrix);
      this.renderStepMatrix('matrix-weighted', this.result.weightedMatrix);

      // Render ranking final
      this.renderTable();

      document.getElementById('calculation-results').style.display = 'block';
      App.hideLoading();
      App.showToast('Perhitungan SAW selesai');
    }, 800);
  },

  renderStepMatrix(id, matrix) {
    const container = document.getElementById(id);
    if (!container || !matrix.length) return;

    const criteria = appStorage.getAll('criteria');

    let html = `
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Influencer</th>
              ${criteria.map(c => `<th>${c.code}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
    `;

    matrix.forEach(row => {
      html += `<tr>
        <td>${row.id}</td>
        <td style="font-weight:600">${row.name}</td>
        ${criteria.map(c => `<td>${(row.values[c.code] || 0).toFixed(4)}</td>`).join('')}
      </tr>`;
    });

    html += `</tbody></table></div>`;
    container.innerHTML = html;
  },

  // UMKM Detail View — tampilan detail UMKM
  loadDetailView(historyIndex) {
    // Filter history by role biar UMKM detail cuma tampil kalkulasi UMKM
    const history = appStorage.getAll('history').filter(h => h.role === this.role);
    if (!history[historyIndex]) {
      App.showToast('Data tidak ditemukan', 'error');
      const emptyMsg = `<div class="text-center text-muted" style="padding: 24px;">Belum ada data perhitungan. Silakan buat rekomendasi terlebih dahulu.</div>`;
      ['matrix-decision', 'matrix-normalization', 'matrix-weighted', 'matrix-preference'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = emptyMsg;
      });
      return;
    }

    this.result = SAW.sortStepsByRanking({ ...history[historyIndex].steps });

    this.renderStepMatrix('matrix-decision', this.result.decisionMatrix);
    this.renderStepMatrix('matrix-normalization', this.result.normalizationMatrix);
    this.renderStepMatrix('matrix-weighted', this.result.weightedMatrix);

    // Preference values — nilai preferensi
    const prefContainer = document.getElementById('matrix-preference');
    if (prefContainer) {
      let html = `<div class="table-container"><table><thead><tr><th>Influencer</th><th>Vi (Total)</th></tr></thead><tbody>`;
      this.result.preferenceValue.forEach(r => {
        html += `<tr><td>${r.name}</td><td style="font-weight:600">${r.score.toFixed(4)}</td></tr>`;
      });
      html += `</tbody></table></div>`;
      prefContainer.innerHTML = html;
    }
  },

  printResult() {
    window.print();
  }
};

window.rankingModule = RankingModule;

// value.js — edit nilai alternatif
import { appStorage } from './storage.js';
import { App } from './main.js';
import { el } from './utils.js';

export const ValueModule = {
  influencers: [],
  criteria: [],
  values: {},

  init() {
    this.influencers = appStorage.getAll('influencers');
    this.criteria = appStorage.getAll('criteria');
    this.values = appStorage.get('values') || {};
    
    this.renderTable();
  },

  renderTable() {
    const thead = document.getElementById('table-header-row');
    const tbody = document.getElementById('table-body');
    if (!thead || !tbody) return;

    // Render Headers — header tabel
    thead.innerHTML = `<th>ID</th><th>Influencer</th>`;
    this.criteria.forEach(c => {
      thead.innerHTML += `<th title="${c.name}">${c.code}</th>`;
    });

    // Render Body — body tabel
    tbody.innerHTML = '';
    this.influencers.forEach(inf => {
      const tr = el('tr');
      let html = `
        <td>${inf.id}</td>
        <td style="font-weight:600">${inf.name}</td>
      `;
      
      this.criteria.forEach(c => {
        const val = (this.values[inf.id] && this.values[inf.id][c.code]) ? this.values[inf.id][c.code] : 0;
        html += `<td class="editable">
          <input type="number" step="0.1" value="${val}" data-inf="${inf.id}" data-cri="${c.code}">
        </td>`;
      });
      
      tr.innerHTML = html;
      tbody.appendChild(tr);
    });

    // Attach event Blur buat auto-save
    tbody.querySelectorAll('input').forEach(input => {
      input.addEventListener('blur', (e) => this.saveValue(e.target));
    });
  },

  saveValue(input) {
    const infId = input.dataset.inf;
    const criCode = input.dataset.cri;
    const val = parseFloat(input.value) || 0;

    if (!this.values[infId]) this.values[infId] = {};
    this.values[infId][criCode] = val;

    appStorage.set('values', this.values);

    // Sinkron balik ke record influencer buat mapping criteria-to-field
    const fieldMap = {
      'C1': 'engagement',
      'C2': 'targetAudience',
      'C3': 'followers',
      'C4': 'contentCategory',
      'C5': 'postingFreq',
      'C6': 'history'
    };
    if (fieldMap[criCode]) {
      const inf = appStorage.getById('influencers', infId);
      if (inf) {
        inf[fieldMap[criCode]] = val;
        appStorage.update('influencers', infId, inf);
      }
    }

    App.showToast(`Saved ${criCode} for ${infId}`);
  }
};

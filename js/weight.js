// weight.js — Kontrol bobot dengan auto-balance, presets & lock
import { appStorage } from './storage.js';
import { Auth } from './auth.js';
import { App } from './main.js';
import { Icons, el } from './utils.js';

export const WeightModule = {
  criteria: [],
  weights: {},
  locked: {},
  autoBalance: true,
  role: 'admin',

  // Template preset (di-map by criteria code)
  PRESETS: {
    engagement: { C1: 40, C2: 20, C3: 10, C4: 15, C5: 5, C6: 10 },
    audience: { C1: 20, C2: 35, C3: 10, C4: 20, C5: 5, C6: 10 },
    balanced: { C1: 25, C2: 20, C3: 15, C4: 15, C5: 10, C6: 15 },
  },

  PRESET_LABELS: {
    equal: 'Distribusi Merata',
    engagement: 'Fokus Engagement',
    audience: 'Fokus Audiens',
    balanced: 'Seimbang',
  },

  // Map goal value → nama preset
  GOAL_PRESET_MAP: {
    'Awareness':  'audience',    // Fokus Audiens — jangkauan follower gede
    'Engagement': 'engagement',  // Fokus Engagement — interaksi tinggi
    'Conversion': 'balanced',    // Seimbang — kombinasi engagement + konten
    'Launching':  'audience',    // Fokus Audiens — jangkauan maks pas launch
  },

  init() {
    const user = Auth.getCurrentUser();
    if (user) this.role = user.role;

    this.criteria = appStorage.getAll('criteria');
    const allWeights = appStorage.get('weights');
    this.weights = allWeights[this.role] || {};

    // Pastiin semua kriteria punya weight & lock entry
    this.criteria.forEach(c => {
      if (this.weights[c.code] === undefined) this.weights[c.code] = 0;
      if (this.locked[c.code] === undefined) this.locked[c.code] = false;
    });

    this.renderForm();
    this.bindEvents();
    this.updateTotal();

    // Populate kategori brief secara dinamis berdasarkan influencer
    const catSelect = document.getElementById('brief-product');
    if (catSelect) {
      const cats = [...new Set(appStorage.getAll('influencers').map(i => i.category))].sort();
      catSelect.innerHTML = '<option value="">— Pilih kategori —</option>' +
        cats.map(c => `<option value="${c}">${c}</option>`).join('');
    }

    // Auto-apply preset berdasarkan brief goal yang udah disimpen (silent — ga ada toast)
    const brief = appStorage.getBrief(this.role);
    if (brief && brief.goal) {
      this.applyBriefPreset(brief.goal, /* silent */ true);
    }
  },

  bindEvents() {
    const saveBtn = document.getElementById('btn-save');
    if (saveBtn) saveBtn.addEventListener('click', () => this.saveWeights());

    const genBtn = document.getElementById('btn-generate');
    if (genBtn) genBtn.addEventListener('click', () => {
      this.saveWeights();
      // Flag biar recommendation.html tau ada fresh calculation
      sessionStorage.setItem('freshCalculation', this.role);
      window.location.href = 'recommendation.html';
    });

    // Tombol preset
    document.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => this.applyPreset(btn.dataset.preset));
    });

    // Toggle auto-balance
    const abToggle = document.getElementById('auto-balance');
    if (abToggle) abToggle.addEventListener('change', (e) => {
      this.autoBalance = e.target.checked;
    });

    // Tombol normalize
    const normBtn = document.getElementById('btn-normalize');
    if (normBtn) normBtn.addEventListener('click', () => this.normalizeToHundred());
  },

  // ── Brief-driven preset — preset dari brief ──
  // Dipanggil dari weights.html pas user ganti dropdown Tujuan Kampanye.
  // silent=true suppress toast sukses (dipake pas init biar ga berisik).
  applyBriefPreset(goal, silent = false) {
    const presetName = this.GOAL_PRESET_MAP[goal];
    if (!presetName) return;
    // Apply preset, terus optionally suppress toast-nya
    // sama swap fungsi toast sementara.
    if (silent) {
      const originalToast = App.showToast.bind(App);
      App.showToast = () => {};
      this.applyPreset(presetName);
      App.showToast = originalToast;
    } else {
      this.applyPreset(presetName);
      App.showToast(
        `Bobot otomatis disesuaikan untuk tujuan "${goal}"`,
        'info'
      );
    }
  },

  // ── Presets — template preset ──
  applyPreset(name) {
    let presetWeights;

    if (name === 'equal') {
      // Distribusi 100% rata ke semua kriteria
      const n = this.criteria.length;
      const base = Math.floor(100 / n);
      const remainder = 100 - base * n;
      presetWeights = {};
      this.criteria.forEach((c, i) => {
        presetWeights[c.code] = base + (i < remainder ? 1 : 0);
      });
    } else {
      presetWeights = { ...this.PRESETS[name] };
    }

    // Apply nilai preset; track kriteria mana yang GA ke-cover preset
    const unmatchedCodes = [];
    let presetSum = 0;
    this.criteria.forEach(c => {
      if (presetWeights[c.code] !== undefined) {
        this.weights[c.code] = presetWeights[c.code];
        presetSum += presetWeights[c.code];
      } else {
        unmatchedCodes.push(c.code);
        this.weights[c.code] = 0;
      }
    });

    // Kalo total bukan 100, distribusi sisa biar preset selalu usable
    if (presetSum !== 100) {
      const remaining = 100 - presetSum;
      if (unmatchedCodes.length > 0) {
        // Ada kriteria tambahan dari user — distribusi sisa ke mereka
        const target = Math.max(0, remaining);
        const each = Math.floor(target / unmatchedCodes.length);
        const rem = target - each * unmatchedCodes.length;
        unmatchedCodes.forEach((code, i) => {
          this.weights[code] = each + (i < rem ? 1 : 0);
        });
      } else if (presetSum > 0) {
        // Ga ada kriteria yang unmatched (e.g. kriteria kehapus) — scale proporsional
        const ratio = 100 / presetSum;
        this.criteria.forEach(c => {
          this.weights[c.code] = Math.round(this.weights[c.code] * ratio);
        });
        // Fix rounding error di kriteria pertama
        const actualSum = this.criteria.reduce((s, c) => s + this.weights[c.code], 0);
        const diff = 100 - actualSum;
        if (diff !== 0 && this.criteria.length > 0) {
          this.weights[this.criteria[0].code] = Math.max(0, this.weights[this.criteria[0].code] + diff);
        }
      }
    }

    // Unlock semua pas apply preset
    this.criteria.forEach(c => { this.locked[c.code] = false; });

    this.renderForm();
    this.updateTotal();
    App.showToast(`Preset "${this.PRESET_LABELS[name]}" diterapkan`, 'success');
  },

  // ── Render — render form ──
  renderForm() {
    const container = document.getElementById('weights-container');
    if (!container) return;
    container.innerHTML = '';

    this.criteria.forEach(c => {
      const value = this.weights[c.code] || 0;
      const isLocked = this.locked[c.code];

      const card = el('div', 'weight-card');
      card.dataset.code = c.code;
      if (isLocked) card.classList.add('locked');

      card.innerHTML = `
        <div class="weight-card-header">
          <div class="weight-card-info">
            <div class="weight-card-title">${c.code} &mdash; ${c.name}</div>
            <div class="weight-card-desc">${c.description}</div>
          </div>
          <div class="weight-card-controls">
            <button class="lock-btn ${isLocked ? 'locked' : ''}" data-code="${c.code}"
                    aria-label="${isLocked ? 'Unlock' : 'Lock'} ${c.name}"
                    title="${isLocked ? 'Buka kunci' : 'Kunci'} kriteria ini">
              ${isLocked ? Icons.lock : Icons.unlock}
            </button>
            <span class="weight-value" id="val-${c.code}">${value}%</span>
          </div>
        </div>
        <div class="weight-slider-row">
          <input type="range" min="0" max="100" value="${value}"
                 class="weight-slider" id="slider-${c.code}"
                 ${isLocked ? 'disabled' : ''}>
          <input type="number" min="0" max="100" value="${value}"
                 class="weight-num form-control" id="num-${c.code}"
                 ${isLocked ? 'disabled' : ''}>
        </div>
        <div class="weight-priority-bar">
          <div class="weight-priority-fill" id="bar-${c.code}" style="width:${value}%"></div>
        </div>
      `;

      container.appendChild(card);

      // Bind event slider & number
      const slider = card.querySelector(`#slider-${c.code}`);
      const numInput = card.querySelector(`#num-${c.code}`);

      slider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        numInput.value = val;
        this.handleWeightChange(c.code, val);
      });

      numInput.addEventListener('input', (e) => {
        let val = parseInt(e.target.value, 10);
        if (isNaN(val)) val = 0;
        if (val > 100) val = 100;
        if (val < 0) val = 0;
        slider.value = val;
        this.handleWeightChange(c.code, val);
      });

      // Toggle lock
      const lockBtn = card.querySelector('.lock-btn');
      lockBtn.addEventListener('click', () => this.toggleLock(c.code));
    });
  },

  // ── Weight change handler — handler perubahan bobot ──
  handleWeightChange(code, newValue) {
    const oldValue = this.weights[code];

    if (this.autoBalance && !this.locked[code]) {
      this.weights[code] = newValue;
      this.balanceOthers(code, oldValue, newValue);
    } else {
      this.weights[code] = newValue;
    }

    this.updateUI();
    this.updateTotal();
  },

  // ── Auto-balance algorithm — algoritma auto-balance ──
  balanceOthers(changedCode, oldVal, newVal) {
    if (oldVal === newVal) return;

    const delta = newVal - oldVal;
    const otherCodes = this.criteria
      .map(c => c.code)
      .filter(code => code !== changedCode && !this.locked[code]);

    if (otherCodes.length === 0) return;

    const otherSum = otherCodes.reduce((sum, code) => sum + this.weights[code], 0);
    const targetOtherSum = otherSum - delta;

    if (targetOtherSum <= 0) {
      // Ga cukup room — clamp yang lain ke 0, cap nilai yang diubah
      otherCodes.forEach(code => { this.weights[code] = 0; });
      const lockedSum = this.criteria
        .filter(c => this.locked[c.code])
        .reduce((sum, c) => sum + this.weights[c.code], 0);
      this.weights[changedCode] = Math.min(100 - lockedSum, newVal);
    } else if (otherSum === 0) {
      // Yang lain semua 0 — distribusi rata
      const each = Math.floor(targetOtherSum / otherCodes.length);
      const remainder = targetOtherSum - each * otherCodes.length;
      otherCodes.forEach((code, i) => {
        this.weights[code] = each + (i < remainder ? 1 : 0);
      });
    } else {
      // Scale proporsional
      const ratio = targetOtherSum / otherSum;
      otherCodes.forEach(code => {
        this.weights[code] = Math.round(this.weights[code] * ratio);
      });
      // Fix rounding error di unlocked other pertama
      const actualSum = otherCodes.reduce((s, code) => s + this.weights[code], 0);
      const diff = targetOtherSum - actualSum;
      if (diff !== 0) {
        this.weights[otherCodes[0]] = Math.max(0, this.weights[otherCodes[0]] + diff);
      }
    }
  },

  // ── Normalize ke 100% ──
  normalizeToHundred() {
    const unlockedCodes = this.criteria
      .filter(c => !this.locked[c.code])
      .map(c => c.code);

    if (unlockedCodes.length === 0) {
      App.showToast('Buka kunci minimal satu kriteria untuk menormalisasi', 'error');
      return;
    }

    const lockedSum = this.criteria
      .filter(c => this.locked[c.code])
      .reduce((s, c) => s + this.weights[c.code], 0);

    const target = 100 - lockedSum;
    const currentSum = unlockedCodes.reduce((s, code) => s + this.weights[code], 0);

    if (currentSum === 0) {
      // Semua nol — distribusi rata
      const each = Math.floor(target / unlockedCodes.length);
      const remainder = target - each * unlockedCodes.length;
      unlockedCodes.forEach((code, i) => {
        this.weights[code] = each + (i < remainder ? 1 : 0);
      });
    } else {
      const ratio = target / currentSum;
      unlockedCodes.forEach(code => {
        this.weights[code] = Math.round(this.weights[code] * ratio);
      });
      // Fix rounding
      const actualSum = unlockedCodes.reduce((s, code) => s + this.weights[code], 0);
      const diff = target - actualSum;
      if (diff !== 0) {
        this.weights[unlockedCodes[0]] = Math.max(0, this.weights[unlockedCodes[0]] + diff);
      }
    }

    this.updateUI();
    this.updateTotal();
    App.showToast('Bobot disamakan ke 100%', 'success');
  },

  // ── Lock toggle — toggle kunci ──
  toggleLock(code) {
    this.locked[code] = !this.locked[code];
    this.renderForm();
    this.updateTotal();
  },

  // ── UI sync — sinkronisasi UI ──
  updateUI() {
    this.criteria.forEach(c => {
      const val = this.weights[c.code] || 0;
      const valEl = document.getElementById(`val-${c.code}`);
      const sliderEl = document.getElementById(`slider-${c.code}`);
      const numEl = document.getElementById(`num-${c.code}`);
      const barEl = document.getElementById(`bar-${c.code}`);

      if (valEl) valEl.textContent = `${val}%`;
      if (sliderEl) sliderEl.value = val;
      if (numEl) numEl.value = val;
      if (barEl) barEl.style.width = `${val}%`;
    });
  },

  // ── Total & status — total sama status ──
  updateTotal() {
    const total = Object.values(this.weights).reduce((a, b) => a + b, 0);
    const totalEl = document.getElementById('total-weight');
    const barEl = document.getElementById('total-bar');
    const statusEl = document.getElementById('total-status');
    const saveBtn = document.getElementById('btn-save');
    const genBtn = document.getElementById('btn-generate');
    const normRow = document.getElementById('normalize-row');

    if (totalEl) totalEl.textContent = `${total}%`;

    if (barEl) {
      barEl.style.width = `${Math.min(total, 100)}%`;
      barEl.className = 'weight-bar-fill';
      if (total === 100) barEl.classList.add('success');
      else if (total > 100) barEl.classList.add('error');
    }

    if (statusEl) {
      if (total === 100) {
        statusEl.innerHTML = `${Icons['check-circle']} <span>Siap untuk disimpan / digenerate</span>`;
        statusEl.className = 't-caption weight-status-success flex items-center gap-xs';
      } else if (total < 100) {
        statusEl.innerHTML = `${Icons['alert-circle']} <span>Kurang ${100 - total}% lagi</span>`;
        statusEl.className = 't-caption weight-status-warning flex items-center gap-xs';
      } else {
        statusEl.innerHTML = `${Icons['alert-circle']} <span>Lebih ${total - 100}% dari batas</span>`;
        statusEl.className = 't-caption weight-status-error flex items-center gap-xs';
      }
    }

    if (normRow) normRow.style.display = (total !== 100) ? 'flex' : 'none';

    if (saveBtn) saveBtn.disabled = (total !== 100);
    if (genBtn) genBtn.disabled = (total !== 100);
  },

  // ── Save — simpan bobot ──
  saveWeights() {
    const total = Object.values(this.weights).reduce((a, b) => a + b, 0);
    if (total !== 100) {
      App.showToast('Total bobot harus 100%', 'error');
      return;
    }

    const allWeights = appStorage.get('weights');
    allWeights[this.role] = this.weights;
    appStorage.set('weights', allWeights);
    App.showToast('Bobot berhasil disimpan');
    appStorage.logActivity('sliders', `Updated criteria weights`);
  }
};

// criteria.js — CRUD kriteria
import { appStorage } from './storage.js';
import { App } from './main.js';
import { Icons, el } from './utils.js';

export const CriteriaModule = {
  data: [],

  init() {
    this.data = appStorage.getAll('criteria');
    this.renderTable();
    this.setupListeners();
  },

  setupListeners() {
    const addBtn = document.getElementById('btn-add');
    if (addBtn) addBtn.addEventListener('click', () => this.openModal());

    document.querySelectorAll('.modal-close, .btn-cancel').forEach(btn => {
      btn.addEventListener('click', () => this.closeModal());
    });

    const form = document.getElementById('criteria-form');
    if (form) form.addEventListener('submit', (e) => this.saveCriteria(e));
  },

  renderTable() {
    const tbody = document.getElementById('table-body');
    if (!tbody) return;

    tbody.innerHTML = '';
    this.data.forEach(c => {
      const tr = el('tr');
      tr.innerHTML = `
        <td>${c.code}</td>
        <td style="font-weight:600">${c.name}</td>
        <td>${c.description}</td>
        <td><span class="badge ${c.type === 'Benefit' ? 'badge-recommended' : 'badge-average'}">${c.type}</span></td>
        <td>
          <div style="display:flex;gap:4px">
            <button class="btn btn-icon" onclick="window.criteriaModule.edit('${c.code}')" title="Edit">${Icons.edit}</button>
            <button class="btn btn-icon" onclick="window.criteriaModule.delete('${c.code}')" title="Delete">${Icons.delete}</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
  },

  openModal(code = null) {
    const modal = document.getElementById('modal-form');
    const title = document.getElementById('modal-title');
    const form = document.getElementById('criteria-form');
    
    if (code) {
      const c = this.data.find(i => i.code === code);
      if (c) {
        title.textContent = 'Edit Kriteria';
        form.code.value = c.code;
        form.code.readOnly = true; // Biar ga bisa ubah code
        form.criteriaName.value = c.name;
        form.description.value = c.description;
        form.type.value = c.type;
      }
    } else {
      title.textContent = 'Tambah Kriteria';
      form.reset();
      form.code.readOnly = false;
      // Cari nomor code tertinggi biar ga duplikat setelah ada delete
      const maxNum = this.data.reduce((max, c) => {
        const num = parseInt(c.code.replace(/\D/g, ''), 10);
        return Math.max(max, isNaN(num) ? 0 : num);
      }, 0);
      form.code.value = 'C' + (maxNum + 1);
    }
    
    modal.classList.add('active');
  },

  closeModal() {
    document.getElementById('modal-form').classList.remove('active');
  },

  saveCriteria(e) {
    e.preventDefault();
    const form = e.target;
    const isNew = !this.data.find(i => i.code === form.code.value);
    
    const item = {
      code: form.code.value,
      name: form.criteriaName.value,
      description: form.description.value,
      type: form.type.value
    };

    if (isNew) {
      appStorage.create('criteria', item);
      
      // Tambahin bobot default 0
      let weights = appStorage.get('weights');
      weights.admin[item.code] = 0;
      weights.umkm[item.code] = 0;
      appStorage.set('weights', weights);
      
      App.showToast('Criteria added');
    } else {
      appStorage.update('criteria', item.code, item, 'code');
      App.showToast('Criteria updated');
    }

    this.closeModal();
    this.init();
  },
  
  edit(code) { this.openModal(code); },

  delete(code) {
    const c = this.data.find(i => i.code === code);
    if (!c) return;
    if (!confirm(`Hapus kriteria "${c.name}" (${code})? Data bobot & nilai terkait akan dihapus.`)) return;

    // Hapus dari list kriteria
    appStorage.delete('criteria', code, 'code');

    // Hapus dari weights (admin & umkm)
    const weights = appStorage.get('weights') || {};
    if (weights.admin) delete weights.admin[code];
    if (weights.umkm)  delete weights.umkm[code];
    appStorage.set('weights', weights);

    // Hapus dari values matrix buat semua influencer
    const values = appStorage.get('values') || {};
    Object.keys(values).forEach(infId => {
      if (values[infId] && values[infId][code] !== undefined) {
        delete values[infId][code];
      }
    });
    appStorage.set('values', values);

    App.showToast(`Kriteria "${c.name}" dihapus`, 'success');
    appStorage.logActivity('delete', `Deleted criteria ${code}`);
    this.init();
  }
};

window.criteriaModule = CriteriaModule;

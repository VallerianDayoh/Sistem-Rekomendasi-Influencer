// influencer.js — CRUD data influencer
import { appStorage } from './storage.js';
import { App } from './main.js';
import { Icons, formatNumber, formatPercent, el, sanitizeHTML } from './utils.js';

export const InfluencerModule = {
  data: [],
  filteredData: [],
  currentPage: 1,
  itemsPerPage: 10,
  currentSort: { field: 'id', dir: 'asc' },

  init() {
    this.data = appStorage.getAll('influencers');
    this.filteredData = [...this.data];
    this.renderTable();
    this.setupListeners();
  },

  setupListeners() {
    const search = document.getElementById('search-input');
    const filter = document.getElementById('filter-platform');
    const filterCat = document.getElementById('filter-category');
    const addBtn = document.getElementById('btn-add');

    if (search) {
      search.addEventListener('input', (e) => this.handleSearch(e.target.value));
    }
    if (filter) {
      filter.addEventListener('change', () => this.handleFilter());
    }
    if (filterCat) {
      filterCat.addEventListener('change', () => this.handleFilter());
    }
    if (addBtn) {
      addBtn.addEventListener('click', () => this.openModal());
    }

    // Tutup modal
    document.querySelectorAll('.modal-close, .btn-cancel').forEach(btn => {
      btn.addEventListener('click', () => this.closeModal());
    });

    // Submit form
    const form = document.getElementById('influencer-form');
    if (form) {
      form.addEventListener('submit', (e) => this.saveInfluencer(e));
    }
  },

  handleSearch(term) {
    term = term.toLowerCase();
    const platform = document.getElementById('filter-platform')?.value || 'all';
    const category = document.getElementById('filter-category')?.value || 'all';
    this.applyFilters(term, platform, category);
  },

  handleFilter() {
    const term = (document.getElementById('search-input')?.value || '').toLowerCase();
    const platform = document.getElementById('filter-platform')?.value || 'all';
    const category = document.getElementById('filter-category')?.value || 'all';
    this.applyFilters(term, platform, category);
  },

  applyFilters(term, platform, category = 'all') {
    this.filteredData = this.data.filter(inf => {
      const matchSearch = inf.name.toLowerCase().includes(term) || inf.username.toLowerCase().includes(term);
      const matchPlatform = platform === 'all' || inf.platform === platform;
      const matchCategory = category === 'all' || inf.category.toLowerCase() === category.toLowerCase();
      return matchSearch && matchPlatform && matchCategory;
    });
    this.currentPage = 1;
    this.sortData();
    this.renderTable();
  },

  sortData() {
    const { field, dir } = this.currentSort;
    this.filteredData.sort((a, b) => {
      let valA = a[field];
      let valB = b[field];
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();
      
      if (valA < valB) return dir === 'asc' ? -1 : 1;
      if (valA > valB) return dir === 'asc' ? 1 : -1;
      return 0;
    });
  },

  handleSort(field) {
    if (this.currentSort.field === field) {
      this.currentSort.dir = this.currentSort.dir === 'asc' ? 'desc' : 'asc';
    } else {
      this.currentSort = { field, dir: 'asc' };
    }
    this.sortData();
    this.renderTable();
  },

  renderTable() {
    const tbody = document.getElementById('table-body');
    const thead = document.getElementById('table-header');
    if (!tbody || !thead) return;

    // Update header buat sort icons
    thead.querySelectorAll('th.sortable').forEach(th => {
      const field = th.dataset.sort;
      th.classList.remove('active');
      let icon = Icons['sort-asc'];
      if (this.currentSort.field === field) {
        th.classList.add('active');
        icon = this.currentSort.dir === 'asc' ? Icons['sort-asc'] : Icons['sort-desc'];
      }
      th.querySelector('.sort-icon').innerHTML = icon;
      // Attach event sekali aja (handled via attribute check atau inline onclick di HTML, tapi biar clean)
      th.onclick = () => this.handleSort(field);
    });

    // Logika pagination
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const paginated = this.filteredData.slice(start, start + this.itemsPerPage);

    tbody.innerHTML = '';
    paginated.forEach(inf => {
      const tr = el('tr');
      tr.innerHTML = `
        <td>${sanitizeHTML(inf.id)}</td>
        <td class="td-avatar">
          <img src="${sanitizeHTML(inf.picture)}" alt="${sanitizeHTML(inf.name)}" onerror="this.outerHTML='<div class=\\'avatar-placeholder\\'>${sanitizeHTML(inf.name.substring(0,2).toUpperCase())}</div>'">
          <div>
            <div style="font-weight:600">${sanitizeHTML(inf.name)}</div>
            <div class="text-muted" style="font-size:12px">${sanitizeHTML(inf.username)}</div>
          </div>
        </td>
        <td>${sanitizeHTML(inf.platform)}</td>
        <td>${formatNumber(inf.followers)}</td>
        <td>${sanitizeHTML(inf.category)}</td>
        <td>
          <div style="display:flex;gap:4px">
            <button class="btn btn-icon" onclick="window.influencerModule.edit('${sanitizeHTML(inf.id)}')" title="Edit">${Icons.edit}</button>
            <button class="btn btn-icon" onclick="window.influencerModule.delete('${sanitizeHTML(inf.id)}')" title="Delete">${Icons.delete}</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });

    this.renderPagination();
  },

  renderPagination() {
    const info = document.getElementById('page-info');
    const prev = document.getElementById('btn-prev');
    const next = document.getElementById('btn-next');
    if (!info || !prev || !next) return;

    const totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage) || 1;
    info.textContent = `Page ${this.currentPage} of ${totalPages}`;

    prev.disabled = this.currentPage === 1;
    next.disabled = this.currentPage === totalPages;

    prev.onclick = () => { if(this.currentPage > 1) { this.currentPage--; this.renderTable(); } };
    next.onclick = () => { if(this.currentPage < totalPages) { this.currentPage++; this.renderTable(); } };
  },

  openModal(id = null) {
    const modal = document.getElementById('modal-form');
    const title = document.getElementById('modal-title');
    const form = document.getElementById('influencer-form');
    
    if (id) {
      const inf = this.data.find(i => i.id === id);
      if (inf) {
        title.textContent = 'Edit Influencer';
        form.infId.value = inf.id;
        form.infName.value = inf.name;
        form.username.value = inf.username;
        form.platform.value = inf.platform;
        form.followers.value = inf.followers;
        form.category.value = inf.category;
      }
    } else {
      title.textContent = 'Tambah Influencer';
      form.reset();
      // Cari nomor ID tertinggi biar ga duplikat setelah ada delete
      const maxNum = this.data.reduce((max, inf) => {
        const num = parseInt(inf.id.replace(/\D/g, ''), 10);
        return Math.max(max, isNaN(num) ? 0 : num);
      }, 0);
      form.infId.value = 'I' + String(maxNum + 1).padStart(2, '0');
    }
    
    modal.classList.add('active');
  },

  closeModal() {
    document.getElementById('modal-form').classList.remove('active');
  },

  saveInfluencer(e) {
    e.preventDefault();
    const form = e.target;
    const isNew = !this.data.find(i => i.id === form.infId.value);
    
    const item = {
      id: form.infId.value,
      name: form.infName.value,
      username: form.username.value,
      platform: form.platform.value,
      followers: parseInt(form.followers.value, 10),
      category: form.category.value,
      // Keep nilai existing atau set default
      engagement: isNew ? 5.0 : this.data.find(i => i.id === form.infId.value).engagement,
      targetAudience: isNew ? 7 : this.data.find(i => i.id === form.infId.value).targetAudience,
      postingFreq: isNew ? 5 : this.data.find(i => i.id === form.infId.value).postingFreq,
      history: isNew ? 5 : this.data.find(i => i.id === form.infId.value).history,
      contentCategory: isNew ? 7 : this.data.find(i => i.id === form.infId.value).contentCategory,
      picture: '../assets/images/placeholder.svg'
    };

    if (isNew) {
      appStorage.create('influencers', item);
      
      // Initialize values matrix buat SAW
      const values = appStorage.get('values') || {};
      values[item.id] = {};
      const criteria = appStorage.getAll('criteria');
      criteria.forEach(c => {
        let val = 0;
        if (c.code === 'C1') val = item.engagement;
        else if (c.code === 'C2') val = item.targetAudience;
        else if (c.code === 'C3') val = item.followers;
        else if (c.code === 'C4') val = item.contentCategory ?? 7;
        else if (c.code === 'C5') val = item.postingFreq;
        else if (c.code === 'C6') val = item.history;
        values[item.id][c.code] = val;
      });
      appStorage.set('values', values);

      App.showToast('Influencer added successfully');
      appStorage.logActivity('add', `Added influencer ${item.name}`);
    } else {
      appStorage.update('influencers', item.id, item);
      
      // Update C3 (followers) di values matrix kalo followers berubah
      const values = appStorage.get('values') || {};
      if (values[item.id]) {
        values[item.id]['C3'] = item.followers;
        appStorage.set('values', values);
      }

      App.showToast('Influencer updated successfully');
      appStorage.logActivity('edit', `Updated influencer ${item.name}`);
    }

    this.closeModal();
    this.init(); // Refresh data
  },

  delete(id) {
    if (confirm('Yakin ingin menghapus influencer ini?')) {
      appStorage.delete('influencers', id);
      
      // Hapus juga dari values matrix
      let values = appStorage.get('values');
      if (values[id]) {
        delete values[id];
        appStorage.set('values', values);
      }

      App.showToast('Influencer deleted');
      appStorage.logActivity('delete', `Deleted influencer ID ${id}`);
      this.init();
    }
  },
  
  edit(id) {
    this.openModal(id);
  }
};

// Export buat inline event handlers
window.influencerModule = InfluencerModule;

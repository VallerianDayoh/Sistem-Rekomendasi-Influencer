// storage.js
const PREFIX = 'app_influencer_spk_';

// Bump this version whenever DUMMY_* data changes to force a localStorage re-seed
const DATA_VERSION = 'v2.0';

// Dummy Initial Data (exported for landing page preview & re-initialization)
export const DUMMY_INFLUENCERS = [
  { id: 'I01', name: 'Raffi Ahmad', username: '@raffinagita1717', platform: 'Instagram', followers: 7500000, engagement: 5.5, targetAudience: 9, category: 'Lifestyle', postingFreq: 14, history: 10, picture: '../assets/images/placeholder.svg' },
  { id: 'I02', name: 'David GadgetIn', username: '@gadgetins', platform: 'YouTube', followers: 66666666, engagement: 8.2, targetAudience: 8, category: 'Tech', postingFreq: 3, history: 9, picture: '../assets/images/placeholder.svg' },
  { id: 'I03', name: 'Atta Halilintar', username: '@attahalilintar', platform: 'YouTube', followers: 31000000, engagement: 4.5, targetAudience: 8, category: 'Entertainment', postingFreq: 5, history: 8, picture: '../assets/images/placeholder.svg' },
  { id: 'I04', name: 'Deddy Corbuzier', username: '@mastercorbuzier', platform: 'YouTube', followers: 11111111, engagement: 6.8, targetAudience: 9, category: 'Entertainment', postingFreq: 4, history: 10, picture: '../assets/images/placeholder.svg' },
  { id: 'I05', name: 'Tasya Farasya', username: '@tasyafarasya', platform: 'TikTok', followers: 6400000, engagement: 10.1, targetAudience: 9, category: 'Beauty', postingFreq: 10, history: 9, picture: '../assets/images/placeholder.svg' },
  { id: 'I06', name: 'Jess No Limit', username: '@jessnolimit', platform: 'YouTube', followers: 46000000, engagement: 5.4, targetAudience: 8, category: 'Gaming', postingFreq: 5, history: 10, picture: '../assets/images/placeholder.svg' },
  { id: 'I07', name: 'Anya Geraldine', username: '@anyageraldine', platform: 'Instagram', followers: 11000000, engagement: 4.8, targetAudience: 7, category: 'Lifestyle', postingFreq: 5, history: 6, picture: '../assets/images/placeholder.svg' },
  { id: 'I08', name: 'Fadil Jaidi', username: '@fadiljaidi', platform: 'Instagram', followers: 1100000, engagement: 13.5, targetAudience: 9, category: 'Entertainment', postingFreq: 7, history: 7, picture: '../assets/images/placeholder.svg' },
  { id: 'I09', name: 'Ria Ricis', username: '@riaricis1795', platform: 'YouTube', followers: 43000000, engagement: 5.1, targetAudience: 8, category: 'Entertainment', postingFreq: 7, history: 8, picture: '../assets/images/placeholder.svg' },
  { id: 'I10', name: 'Raditya Dika', username: '@raditya_dika', platform: 'YouTube', followers: 10300000, engagement: 11.2, targetAudience: 9, category: 'Entertainment', postingFreq: 15, history: 8, picture: '../assets/images/placeholder.svg' },
  { id: 'I11', name: 'Jerome Polin', username: '@jeromepolin', platform: 'Instagram', followers: 7500000, engagement: 8.9, targetAudience: 7, category: 'Education', postingFreq: 5, history: 7, picture: '../assets/images/placeholder.svg' },
  { id: 'I12', name: 'Rachel Vennya', username: '@rachelvennya', platform: 'Instagram', followers: 7700000, engagement: 6.5, targetAudience: 8, category: 'Lifestyle', postingFreq: 6, history: 6, picture: '../assets/images/placeholder.svg' },
  { id: 'I13', name: 'Reza Arap', username: '@ybrap', platform: 'Instagram', followers: 5800000, engagement: 7.2, targetAudience: 7, category: 'Gaming', postingFreq: 3, history: 9, picture: '../assets/images/placeholder.svg' },
  { id: 'I14', name: 'Baim Wong', username: '@baimwong', platform: 'YouTube', followers: 21000000, engagement: 4.1, targetAudience: 8, category: 'Entertainment', postingFreq: 5, history: 8, picture: '../assets/images/placeholder.svg' },
  { id: 'I15', name: 'Nex Carlos', username: '@nexcarlos', platform: 'YouTube', followers: 4900000, engagement: 8.5, targetAudience: 9, category: 'Food', postingFreq: 2, history: 7, picture: '../assets/images/placeholder.svg' },
  { id: 'I16', name: 'Keanu Agl', username: '@keanuagl', platform: 'Instagram', followers: 5200000, engagement: 10.4, targetAudience: 8, category: 'Entertainment', postingFreq: 4, history: 5, picture: '../assets/images/placeholder.svg' },
  { id: 'I17', name: 'Boy William', username: '@boywilliam17', platform: 'YouTube', followers: 6500000, engagement: 5.7, targetAudience: 8, category: 'Entertainment', postingFreq: 2, history: 6, picture: '../assets/images/placeholder.svg' },
  { id: 'I18', name: 'Karin Novilda', username: '@narinkovilda', platform: 'Instagram', followers: 8100000, engagement: 4.5, targetAudience: 8, category: 'Lifestyle', postingFreq: 7, history: 9, picture: '../assets/images/placeholder.svg' },
  { id: 'I19', name: 'Mak Beti', username: '@arifmuhammaddd_', platform: 'YouTube', followers: 15000000, engagement: 7.6, targetAudience: 8, category: 'Entertainment', postingFreq: 1, history: 8, picture: '../assets/images/placeholder.svg' },
  { id: 'I20', name: 'Willie Salim', username: '@willie27_', platform: 'TikTok', followers: 25000000, engagement: 9.2, targetAudience: 8, category: 'Entertainment', postingFreq: 10, history: 5, picture: '../assets/images/placeholder.svg' }
];

export const DUMMY_CRITERIA = [
  { code: 'C1', name: 'Engagement Rate', description: 'Tingkat interaksi audiens (%)', type: 'Benefit' },
  { code: 'C2', name: 'Target Audience', description: 'Kesesuaian dengan pasar (1-10)', type: 'Benefit' },
  { code: 'C3', name: 'Followers', description: 'Jumlah pengikut', type: 'Benefit' },
  { code: 'C4', name: 'Content Category', description: 'Kesesuaian kategori (1-10)', type: 'Benefit' },
  { code: 'C5', name: 'Posting Frequency', description: 'Frekuensi post per minggu', type: 'Benefit' },
  { code: 'C6', name: 'Collaboration History', description: 'Riwayat kerjasama (1-10)', type: 'Benefit' }
];

// Default weights aligned with Tabel 2.3 in sistem brief.md
// C1=35, C2=25, C3=15, C4=10, C5=10, C6=5 (total = 100)
export const DUMMY_WEIGHTS = {
  admin: { 'C1': 35, 'C2': 25, 'C3': 15, 'C4': 10, 'C5': 10, 'C6': 5 },
  umkm: { 'C1': 35, 'C2': 25, 'C3': 15, 'C4': 10, 'C5': 10, 'C6': 5 }
};

class Storage {
  constructor() {
    this.initData();
  }

  _getKey(key) { return PREFIX + key; }

  // Re-derive the SAW values matrix from the current dummy influencer list
  _seedValues() {
    const values = {};
    DUMMY_INFLUENCERS.forEach(inf => {
      values[inf.id] = {
        'C1': inf.engagement,
        'C2': inf.targetAudience,
        'C3': inf.followers,
        'C4': 8, // Derived default
        'C5': inf.postingFreq,
        'C6': inf.history
      };
    });
    this.set('values', values);
  }

  initData() {
    const storedVersion = localStorage.getItem(this._getKey('dataVersion'));

    // Force a full re-seed whenever the code-side DATA_VERSION changes so that
    // updates to DUMMY_INFLUENCERS / DUMMY_CRITERIA / DUMMY_WEIGHTS are reflected
    // in the UI instead of being masked by stale localStorage.
    if (storedVersion !== DATA_VERSION) {
      this.set('influencers', DUMMY_INFLUENCERS);
      this.set('criteria', DUMMY_CRITERIA);
      this.set('weights', DUMMY_WEIGHTS);
      this._seedValues();
      this.set('dataVersion', DATA_VERSION);
    }

    // Non-destructive: only seed these if they have never been created
    if (!localStorage.getItem(this._getKey('activity'))) {
      this.set('activity', [
        { time: new Date().toISOString(), icon: 'grid', text: 'System initialized' }
      ]);
    }
    if (!localStorage.getItem(this._getKey('history'))) {
      this.set('history', []); // SAW calculation history
    }
  }

  get(key) {
    const data = localStorage.getItem(this._getKey(key));
    return data ? JSON.parse(data) : null;
  }

  set(key, value) {
    localStorage.setItem(this._getKey(key), JSON.stringify(value));
  }

  // --- CRUD for lists ---
  getAll(key) { return this.get(key) || []; }

  getById(key, id, idField = 'id') {
    const list = this.getAll(key);
    return list.find(item => item[idField] === id);
  }

  create(key, item) {
    const list = this.getAll(key);
    list.push(item);
    this.set(key, list);
  }

  update(key, id, updatedItem, idField = 'id') {
    const list = this.getAll(key);
    const index = list.findIndex(item => item[idField] === id);
    if (index !== -1) {
      list[index] = { ...list[index], ...updatedItem };
      this.set(key, list);
    }
  }

  delete(key, id, idField = 'id') {
    let list = this.getAll(key);
    list = list.filter(item => item[idField] !== id);
    this.set(key, list);
  }

  // --- Activity Log ---
  logActivity(icon, text) {
    const activity = this.getAll('activity');
    activity.unshift({ time: new Date().toISOString(), icon, text });
    if (activity.length > 20) activity.pop(); // Keep last 20
    this.set('activity', activity);
  }

  // --- Campaign Brief (PBI-04) ---
  // Stored as a single object keyed by 'brief' with optional role scoping.
  saveBrief(role, briefData) {
    const all = this.get('briefs') || {};
    all[role] = { ...briefData, updatedAt: new Date().toISOString() };
    this.set('briefs', all);
    this.logActivity('file-text', `Brief kampanye disimpan (${role})`);
  }

  getBrief(role) {
    const all = this.get('briefs') || {};
    return all[role] || null;
  }
}

export const appStorage = new Storage();

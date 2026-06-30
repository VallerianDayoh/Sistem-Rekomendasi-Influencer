// saw.js
import { appStorage } from './storage.js';

export const SAW = {
  calculate(role = 'admin') {
    const influencers = appStorage.getAll('influencers');
    const criteria = appStorage.getAll('criteria');
    const allWeights = appStorage.get('weights');
    const weights = allWeights[role]; // e.g., { 'C1': 25, 'C2': 20, ... }
    const values = appStorage.get('values'); // { 'I01': { 'C1': 4.5, ... }, ... }

    if (!influencers.length || !criteria.length || !weights || !values) {
      return null;
    }

    const steps = {
      originalData: [],
      decisionMatrix: [],
      normalizationMatrix: [],
      weightedMatrix: [],
      preferenceValue: [],
      ranking: []
    };

    // 1. Original Data & Decision Matrix (Xij)
    influencers.forEach(inf => {
      const row = { id: inf.id, name: inf.name, platform: inf.platform, followers: inf.followers, values: {} };
      criteria.forEach(c => {
        // Fallback to 0 if no value exists
        row.values[c.code] = (values[inf.id] && values[inf.id][c.code]) ? parseFloat(values[inf.id][c.code]) : 0;
      });
      steps.originalData.push(row);
      steps.decisionMatrix.push(row);
    });

    // 2. Normalization Matrix (Rij)
    // Find Max/Min for each criterion
    const extrems = {};
    criteria.forEach(c => {
      let vals = steps.decisionMatrix.map(row => row.values[c.code]);
      extrems[c.code] = {
        max: Math.max(...vals),
        min: Math.min(...vals)
      };
      // Prevent division by zero
      if (extrems[c.code].max === 0) extrems[c.code].max = 1;
    });

    steps.decisionMatrix.forEach(row => {
      const normRow = { id: row.id, name: row.name, values: {} };
      criteria.forEach(c => {
        const val = row.values[c.code];
        if (c.type === 'Benefit') {
          normRow.values[c.code] = val / extrems[c.code].max;
        } else {
          // Cost criteria (if any): Min / Xij
          normRow.values[c.code] = extrems[c.code].min / (val === 0 ? 1 : val);
        }
      });
      steps.normalizationMatrix.push(normRow);
    });

    // 3. Weighted Matrix
    steps.normalizationMatrix.forEach(row => {
      const weightRow = { id: row.id, name: row.name, values: {} };
      criteria.forEach(c => {
        // Convert weight % to decimal (e.g. 25 -> 0.25)
        const w = (weights[c.code] || 0) / 100;
        weightRow.values[c.code] = row.values[c.code] * w;
      });
      steps.weightedMatrix.push(weightRow);
    });

    // 4. Preference Value (Vi)
    steps.weightedMatrix.forEach(row => {
      let total = 0;
      criteria.forEach(c => {
        total += row.values[c.code];
      });
      steps.preferenceValue.push({
        id: row.id,
        name: row.name,
        score: total
      });
    });

    // 5. Ranking
    // Sort descending by score
    const sorted = [...steps.preferenceValue].sort((a, b) => b.score - a.score);
    
    // Assign Rank and Status
    const totalCount = sorted.length;
    steps.ranking = sorted.map((item, index) => {
      const rank = index + 1;
      const inf = influencers.find(i => i.id === item.id);
      
      let status = 'Average';
      if (rank <= Math.ceil(totalCount * 0.3)) status = 'Recommended';
      else if (rank <= Math.ceil(totalCount * 0.7)) status = 'Good';

      return {
        rank,
        id: item.id,
        name: item.name,
        score: item.score.toFixed(4),
        platform: inf.platform,
        followers: inf.followers,
        status
      };
    });

    SAW.sortStepsByRanking(steps);

    // Save to history only if explicitly triggered or history is empty
    const history = appStorage.getAll('history');
    const isFresh = sessionStorage.getItem('freshCalculation') === role;
    
    if (isFresh || history.length === 0) {
      history.unshift({
        time: new Date().toISOString(),
        role,
        topResult: steps.ranking[0],
        steps
      });
      if (history.length > 20) history.length = 20;
      appStorage.set('history', history);
      sessionStorage.removeItem('freshCalculation');
    }

    return steps;
  },

  /** Urutkan semua matriks langkah SAW dari skor tertinggi ke terendah. */
  sortStepsByRanking(steps) {
    if (!steps) return steps;

    let order;
    if (steps.ranking?.length) {
      order = steps.ranking.map(r => r.id);
    } else if (steps.preferenceValue?.length) {
      steps.preferenceValue = [...steps.preferenceValue].sort((a, b) => b.score - a.score);
      order = steps.preferenceValue.map(p => p.id);
    } else {
      return steps;
    }

    const reorder = (rows) => {
      if (!rows?.length) return rows;
      const byId = new Map(rows.map(row => [row.id, row]));
      return order.map(id => byId.get(id)).filter(Boolean);
    };

    steps.decisionMatrix = reorder(steps.decisionMatrix);
    steps.normalizationMatrix = reorder(steps.normalizationMatrix);
    steps.weightedMatrix = reorder(steps.weightedMatrix);
    steps.preferenceValue = reorder(steps.preferenceValue);

    return steps;
  }
};

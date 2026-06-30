# Audit Sistem Rekomendasi — Daftar Error & Masalah Integrasi

Saya sudah membaca seluruh **12 file JS**, **12 file HTML**, dan **6 file CSS**. Berikut temuan saya, diurutkan dari yang paling kritis.

---

## 🔴 ERROR KRITIS (Sistem Pasti Gagal)

### 1. `storage.js` mengimport `formatDate` tapi tidak menggunakannya
**File:** [storage.js](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/js/storage.js#L2)

```js
import { formatDate } from './utils.js'; // baris 2 — TIDAK dipakai di file ini
```

**Dampak:** Bukan crash, tapi dead import. Ringan.

---

### 2. `influencer.html` (admin) — Form input hidden `id="id"` menimpa `HTMLFormElement.id`
**File:** [influencer.html](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/admin/influencer.html#L88)

```html
<input type="hidden" id="id">  <!-- baris 88 -->
```

Lalu di [influencer.js](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/js/influencer.js#L177):
```js
form.id.value = inf.id;  // baris 177
```

**Masalah:** `form.id` pada HTMLFormElement merujuk ke string ID form itu sendiri (`"influencer-form"`), bukan ke input element dengan `name="id"`. Input element diakses melalui `form.elements.id` atau `form.elements["id"]` ketika `name="id"` di-set, ATAU melalui `form.id` jika input punya `name="id"`.

**Kunci:** Input ini **tidak punya atribut `name`**, hanya `id="id"`. Tanpa `name` attribute, `form.id` akan merujuk ke `HTMLFormElement.id` property (string `"influencer-form"`), bukan input element. Akibatnya `form.id.value = inf.id` akan meng-assign `.value` ke sebuah string, yang diam-diam gagal (no-op), lalu `form.id.value` mengembalikan `undefined`.

**Dampak:** Semua operasi **edit** dan **save** influencer gagal. ID influencer baru selalu jadi `undefined`. Data rusak.

**Fix:** Tambahkan `name="id"` pada input:
```html
<input type="hidden" name="id" id="inf-id">
```

> [!CAUTION]
> Ini juga berlaku di [criteria.html](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/admin/criteria.html#L64) untuk `form.code`, `form.name`, `form.description`, `form.type`. Semua input di sana punya `id` tapi **tidak punya `name`** attribute. `form.code` hanya berfungsi jika input punya `name="code"`.

---

### 3. `criteria.html` — Semua form input tanpa `name` attribute
**File:** [criteria.html](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/admin/criteria.html#L61-L80)

```html
<input type="text" id="code" class="form-control" required>        <!-- tanpa name -->
<input type="text" id="name" class="form-control" required>        <!-- tanpa name -->
<input type="text" id="description" class="form-control" required>  <!-- tanpa name -->
<select id="type" class="form-control" required>                    <!-- tanpa name -->
```

Lalu di [criteria.js](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/js/criteria.js#L81-L88):
```js
form.code.value       // baris 82
form.name.value       // baris 86
form.description.value // baris 87
form.type.value       // baris 88
```

**Masalah:** `form.name` tanpa `name="name"` attribute mengembalikan `HTMLFormElement.name` (empty string), bukan input element. `form.code` akan `undefined` karena tidak ada property bawaan `code` di HTMLFormElement.

**Dampak:** Criteria form **crash** saat submit. TypeError: `Cannot read properties of undefined (reading 'value')`.

**Fix:** Tambahkan `name` attribute ke semua input di criteria form.

---

### 4. `influencer.html` — Form input lainnya juga tanpa `name`
**File:** [influencer.html](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/admin/influencer.html#L89-L113)

Semua input (`name`, `username`, `platform`, `followers`, `category`) hanya punya `id`, tanpa attribute `name`.

Di [influencer.js](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/js/influencer.js#L178-L182):
```js
form.name.value     // form.name = form's name attribute (empty string)
form.username.value // form.username = undefined → crash
form.platform.value // form.platform = undefined → crash
```

**Dampak:** Edit & save influencer juga crash: `TypeError: Cannot read properties of undefined`.

**Fix:** Tambahkan `name` attribute ke setiap input/select di influencer form.

---

## 🟡 BUG LOGIKA (Hasil Salah/Tidak Sesuai Harapan)

### 5. `influencer.js` — ID generation berpotensi duplikat
**File:** [influencer.js](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/js/influencer.js#L187)

```js
form.id.value = 'I' + String(this.data.length + 1).padStart(2, '0');
```

Jika user menghapus influencer lalu menambah lagi, `this.data.length + 1` bisa menghasilkan ID yang sudah ada (misal: hapus I20, length jadi 19, tambah baru = I20 lagi, padahal I20 sudah ada di values/history).

**Fix:** Cari ID tertinggi yang sudah ada, lalu increment dari situ.

---

### 6. `criteria.js` — ID generation `C + (length + 1)` juga bisa duplikat
**File:** [criteria.js](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/js/criteria.js#L69)

```js
form.code.value = 'C' + (this.data.length + 1);
```

Masalah yang sama dengan poin 5.

---

### 7. `custom-dropdown.js` — Dimuat sebagai non-module script, berjalan lebih awal dari module scripts
**File:** Contoh di [influencer.html](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/admin/influencer.html#L129):

```html
<script type="module">
  // ... InfluencerModule.init() — render table, termasuk select elements
</script>
<script src="../js/custom-dropdown.js"></script>  <!-- non-module, sinkron -->
```

**Masalah:** `custom-dropdown.js` menggunakan `DOMContentLoaded` listener. Module scripts di-defer secara default, sehingga module init berjalan setelah DOMContentLoaded. Tapi `custom-dropdown.js` juga menunggu `DOMContentLoaded`. Urutan eksekusi:

1. `DOMContentLoaded` fires
2. `custom-dropdown.js` DOMContentLoaded handler runs (converts existing `select.form-control` to custom dropdowns)
3. Module scripts run (InfluencerModule.init() yang mungkin men-render select elements baru)

Select elements yang di-render oleh module scripts **tidak dikonversi** ke custom dropdown karena `custom-dropdown.js` sudah selesai menjalankan initnya.

**Dampak:** Filter select di halaman influencer/criteria mungkin tetap jadi native select, bukan custom dropdown. Tergantung timing.

**Fix:** `custom-dropdown.js` harus menggunakan MutationObserver atau dipanggil ulang setelah module init.

---

### 8. `weight.js` — PRESETS tidak mencakup kriteria yang ditambahkan user
**File:** [weight.js](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/js/weight.js#L16-L18)

```js
PRESETS: {
  engagement: { C1: 40, C2: 20, C3: 10, C4: 15, C5: 5, C6: 10 },
  audience:   { C1: 20, C2: 35, C3: 10, C4: 20, C5: 5, C6: 10 },
  balanced:   { C1: 25, C2: 20, C3: 15, C4: 15, C5: 10, C6: 15 },
},
```

Jika admin menambah kriteria baru (misal C7), preset `engagement`/`audience`/`balanced` memberikan 0 untuk C7 (line 92: `presetWeights[c.code] || 0`). Total jadi < 100% karena preset dijumlahkan cuma 100 untuk 6 kriteria lama. Ini memaksa user normalize manual.

**Dampak:** Fungsional tapi UX membingungkan. Preset "equal" sudah handle ini (line 77-85).

---

### 9. SAW calculate — Seluruh history disimpan tanpa batas
**File:** [saw.js](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/js/saw.js#L113-L120)

```js
const history = appStorage.getAll('history');
history.unshift({ time, role, topResult, steps });
appStorage.set('history', history);
```

Setiap kali calculate dipanggil, seluruh `steps` (berisi 5 matriks besar × 20 influencer × 6 kriteria) ditambahkan ke localStorage. Setelah beberapa kali run, localStorage bisa penuh (5MB limit) dan crash.

**Fix:** Batasi history, misal 10-20 entry. Activity log sudah dibatasi 20 (storage.js line 139), tapi history belum.

---

### 10. UMKM `recommendation.html` — Selalu menjalankan SAW.calculate() saat halaman dibuka
**File:** [recommendation.html](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/umkm/recommendation.html#L115)

```js
RankingModule.init(true, 'umkm');  // autoCalculate = true
```

Setiap kali user buka halaman recommendation, SAW.calculate dipanggil dan entry baru ditambahkan ke history. Jika user refresh 10 kali, ada 10 entry history identik.

**Dampak:** History membengkak, dashboard stat "Riwayat Rekomendasi" naik terus tanpa user melakukan aksi, localStorage bisa overflow.

**Fix:** Hanya calculate jika user secara eksplisit minta, atau cek apakah bobot berubah sejak perhitungan terakhir.

---

## 🟠 MASALAH INTEGRASI ANTAR FITUR

### 11. Admin edit nilai alternatif (values.html) vs influencer field yang terikat
**File:** [value.js](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/js/value.js)

Admin bisa edit nilai C1 (engagement) di values.html, tapi `influencer.js` meng-update `values[id]['C3']` saat influencer di-edit (line 244). Tidak ada sinkronisasi balik dari values ke influencer record.

Contoh: Admin ubah engagement rate influencer I01 di values.html dari 5.5 ke 8.0. Lalu edit influencer I01 (nama). Saat save, `influencer.js` tidak reset C1 ke `inf.engagement` (5.5), tapi juga **tidak membaca** dari values matrix. Ini benar karena hanya C3 di-update. Tapi masalahnya: field `engagement`, `targetAudience`, `postingFreq`, `history` di influencer record TIDAK diupdate ketika admin ubah nilainya di values.html. Kedua sumber data bisa out-of-sync.

**Dampak:** Jika system di-reset (DATA_VERSION bump), perubahan di values.html hilang karena `_seedValues()` re-derive dari influencer fields.

---

### 12. Admin criteria delete — Weight presets jadi rusak
Jika admin hapus kriteria C3, lalu apply preset "engagement":
```js
// Preset engagement: { C1: 40, C2: 20, C3: 10, C4: 15, C5: 5, C6: 10 }
```
C3 key tetap ada di preset tapi C3 sudah dihapus dari criteria list. Line 91-93 mencegah crash (hanya apply weights untuk existing criteria), tapi total hanya jadi 90% (karena C3's 10% dilewati). User harus normalize manual.

---

### 13. UMKM Dashboard — `latest-recommendation` element tidak ada di HTML
**File:** [dashboard.js](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/js/dashboard.js#L59)

```js
const highlight = document.getElementById('latest-recommendation');
```

Di [umkm/dashboard.html](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/umkm/dashboard.html) tidak ada element dengan `id="latest-recommendation"`. UMKM dashboard punya `top-rec-card`, `top-rec-name`, `top-rec-meta` — yang dihandle oleh inline script (baris 124-134). DashboardModule.initUmkm() mencari `latest-recommendation` yang tidak ada.

**Dampak:** Code di dashboard.js line 60-74 jadi dead code. Tidak crash (null check), tapi DashboardModule.initUmkm() gagal mengisi section yang dimaksud. Untungnya, inline script di umkm/dashboard.html mencover ini secara terpisah.

---

## 🔵 MINOR / UX ISSUES

### 14. UMKM `detail.html` — Menampilkan history semua role, bukan hanya UMKM
**File:** [ranking.js](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/js/ranking.js#L123-L133)

```js
loadDetailView(historyIndex) {
  const history = appStorage.getAll('history');
  if (!history[historyIndex]) { ... }
```

History mencampur admin & UMKM. `idx=0` bisa menunjuk ke perhitungan admin, bukan UMKM. Dashboard UMKM memfilter history per role, tapi detail page tidak.

**Fix:** Filter history by role `'umkm'` sebelum access by index.

---

### 15. `btn-save` tidak ada di UMKM weights page
**File:** [umkm/weights.html](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/umkm/weights.html#L26)

UMKM weights page hanya punya `btn-generate`, tidak ada `btn-save`. Tapi [weight.js](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/js/weight.js#L48-L49) mencari `btn-save`:

```js
const saveBtn = document.getElementById('btn-save');
if (saveBtn) saveBtn.addEventListener('click', ...);
```

Ini tidak crash (null check), tapi UMKM tidak bisa save bobot tanpa generate. Ketika `btn-generate` diklik, ia memanggil `saveWeights()` lalu redirect. Ini **berfungsi** tapi UMKM tidak punya opsi save tanpa langsung generate.

**Dampak:** Minor UX. Bobot UMKM hilang jika user keluar tanpa klik Generate.

---

### 16. Landing page `index.html` — Hero ranking card hanya mengambil top 4
Di [index.html](file:///d:/Summer%202026/Advertising/Sistem%20Rekomendasi/index.html#L1087), `topItems = ranking.slice(0, 4)` tapi animation delays punya 5 entries (`.rank-row:nth-child(5)`). Bukan error, tapi CSS rule yang tidak terpakai.

---

## Ringkasan Prioritas Fix

| # | Severity | File | Masalah |
|---|----------|------|---------|
| 2 | 🔴 Kritis | influencer.html + influencer.js | Form inputs tanpa `name` → form field access gagal |
| 3 | 🔴 Kritis | criteria.html + criteria.js | Form inputs tanpa `name` → crash saat submit |
| 4 | 🔴 Kritis | influencer.html | Semua form fields tanpa `name` attribute |
| 10 | 🟡 Bug | recommendation.html | Auto-calculate setiap page load membanjiri history |
| 9 | 🟡 Bug | saw.js | History tidak dibatasi, localStorage bisa overflow |
| 7 | 🟡 Bug | custom-dropdown.js | Timing issue: dropdown init sebelum module render |
| 14 | 🟠 Integrasi | detail.html + ranking.js | UMKM detail bisa menampilkan data admin |
| 5-6 | 🟡 Bug | influencer.js, criteria.js | ID generation bisa duplikat |
| 13 | 🟠 Integrasi | dashboard.js | Element `latest-recommendation` tidak ada di UMKM dashboard HTML |
| 1 | 🔵 Minor | storage.js | Dead import `formatDate` |

> [!IMPORTANT]
> Fix paling urgent: **Tambahkan `name` attribute ke semua form inputs** di `criteria.html` dan `influencer.html`. Tanpa ini, form submit pasti gagal (crash atau data undefined).

Mau saya langsung perbaiki semua error ini?

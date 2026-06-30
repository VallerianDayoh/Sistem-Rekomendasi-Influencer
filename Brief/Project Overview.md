Bangun sebuah aplikasi web bernama Influencer Recommendation System yang merupakan Sistem Pendukung Keputusan (SPK) untuk membantu pelaku UMKM memilih influencer marketing menggunakan metode Simple Additive Weighting (SAW).

Gunakan:

HTML5
CSS3
Vanilla JavaScript (ES6)

Jangan menggunakan framework JavaScript maupun CSS seperti React, Vue, Angular, Bootstrap, Tailwind CSS, jQuery, dan sejenisnya.

Gunakan struktur kode yang modular, mudah dipelihara, dan mudah dikembangkan.

Seluruh aspek visual seperti warna, typography, spacing, layout, icon, komponen UI, dan gaya desain akan mengikuti instruksi pada file design.md. Jangan membuat keputusan desain sendiri apabila sudah dijelaskan pada file tersebut.

Project Structure
project/

index.html

login.html

admin/
│
├── dashboard.html
├── influencer.html
├── criteria.html
├── weights.html
├── values.html
├── calculation.html
└── ranking.html

umkm/
│
├── dashboard.html
├── influencers.html
├── weights.html
├── recommendation.html
└── detail.html

css/
│
├── global.css
├── layout.css
├── dashboard.css
├── table.css
├── form.css
└── animation.css

js/
│
├── main.js
├── auth.js
├── storage.js
├── influencer.js
├── criteria.js
├── weight.js
├── value.js
├── saw.js
├── ranking.js
├── dashboard.js
└── utils.js

assets/
│
├── images/
└── icons/
User Roles

Terdapat dua role.

Admin

Hak akses:

Login
Dashboard
Kelola Data Influencer
Kelola Data Kriteria
Kelola Bobot Kriteria
Kelola Nilai Kriteria
Menjalankan Perhitungan SAW
Melihat Ranking
Logout
UMKM

Hak akses:

Login
Dashboard
Melihat Data Influencer
Mengatur Bobot Kriteria
Generate Recommendation
Melihat Detail Perhitungan
Logout
Login

Buat halaman login dengan fitur:

Email
Password
Remember Me
Forgot Password (Dummy)
Validasi Form

Gunakan LocalStorage untuk simulasi autentikasi.

Admin Module
Dashboard

Dashboard menampilkan ringkasan data sistem.

Informasi yang ditampilkan:

Total Influencer
Total Kriteria
Total Perhitungan
Influencer Terbaik
Aktivitas Terakhir
Data Influencer

CRUD lengkap.

Field:

ID
Nama
Username
Platform
Followers
Engagement Rate
Target Audience
Content Category
Posting Frequency
Collaboration History
Profile Picture

Fitur:

Search
Filter Platform
Sorting
Pagination
Tambah Data
Edit Data
Hapus Data

Gunakan LocalStorage sebagai penyimpanan.

Data Kriteria

CRUD.

Data awal:

Kode	Nama	Jenis
C1	Engagement Rate	Benefit
C2	Target Audience	Benefit
C3	Followers	Benefit
C4	Content Category	Benefit
C5	Posting Frequency	Benefit
C6	Collaboration History	Benefit

Setiap kriteria memiliki:

Kode
Nama
Deskripsi
Jenis
Bobot Kriteria

Gunakan input berbentuk slider atau number input.

Aturan:

Nilai 0–100
Total bobot wajib 100%
Perbarui total secara real-time
Jika total bukan 100%, tombol simpan dinonaktifkan
Nilai Kriteria

Admin memberikan nilai setiap influencer.

Contoh:

Kriteria	Nilai
Engagement Rate	8.5
Target Audience	5
Followers	150000
Content Category	5
Posting Frequency	6
Collaboration History	4

Gunakan tabel yang dapat diedit.

Perhitungan SAW

Implementasikan algoritma SAW secara lengkap.

Tahapan yang harus ditampilkan kepada pengguna.

1. Decision Matrix

Menampilkan seluruh data awal.

2. Normalization

Gunakan rumus Benefit.

Rij = Xij / Max(Xj)
3. Weighted Matrix

Kalikan hasil normalisasi dengan bobot.

4. Preference Value
Vi = Σ(Wj × Rij)
5. Ranking

Urutkan berdasarkan nilai terbesar.

Seluruh proses harus dapat dilihat pengguna.

Jangan hanya menampilkan hasil akhir.

Ranking

Menampilkan:

Ranking
Nama Influencer
Nilai SAW
Platform
Followers
Status
Tombol Detail

Status:

Recommended
Good
Average
UMKM Module
Dashboard

Menampilkan:

Ringkasan
Rekomendasi Terbaru
Riwayat Perhitungan
Data Influencer

Readonly.

Fitur:

Search
Filter Platform
Filter Category
Input Bobot

UMKM dapat mengubah prioritas setiap kriteria.

Aturan:

Total bobot wajib 100%
Perhitungan dilakukan secara real-time
Tombol Generate Recommendation aktif hanya jika total bobot = 100%
Recommendation

Saat tombol Generate Recommendation ditekan.

Sistem harus:

Mengambil seluruh data influencer.
Mengambil bobot yang dipilih.
Menjalankan algoritma SAW.
Menghasilkan ranking.
Menampilkan influencer terbaik.
Menampilkan seluruh ranking.
Detail Calculation

Halaman detail harus memperlihatkan seluruh proses.

Urutan:

Original Data
Decision Matrix
Normalization Matrix
Weighted Matrix
Preference Value
Ranking Result

Tambahkan penjelasan singkat pada setiap tahap.

Dummy Data

Gunakan minimal 20 data influencer.

Setiap influencer memiliki:

Nama
Username
Platform
Followers
Engagement Rate
Target Audience
Content Category
Posting Frequency
Collaboration History
Profile Picture

Gunakan variasi data yang realistis agar proses SAW menghasilkan ranking yang berbeda.

JavaScript Modules

Pisahkan seluruh logika aplikasi.

auth.js
Autentikasi pengguna

storage.js
Manajemen LocalStorage

dashboard.js
Statistik dashboard

influencer.js
CRUD influencer

criteria.js
CRUD kriteria

weight.js
Logika bobot

value.js
Nilai setiap kriteria

saw.js
Implementasi algoritma SAW

ranking.js
Pengurutan ranking

utils.js
Reusable helper function
Additional Functionalities

Implementasikan:

Search
Filter
Pagination
Sorting
Toast Notification
Loading State
Print Result (Dummy)
Export PDF (Dummy)
Code Requirements
Gunakan Semantic HTML.
Gunakan ES6 Modules.
Pisahkan logika berdasarkan tanggung jawab masing-masing file.
Hindari kode yang berulang.
Buat fungsi reusable.
Gunakan nama variabel dan fungsi yang konsisten.
Berikan komentar hanya pada bagian yang kompleks.
Pastikan struktur folder tetap rapi.
Final Output

Bangun aplikasi lengkap sesuai struktur folder yang telah ditentukan.

Seluruh halaman harus saling terhubung.

Seluruh data menggunakan LocalStorage.

Implementasikan algoritma SAW secara matematis dengan benar dan tampilkan seluruh tahapan perhitungannya secara transparan.

Seluruh tampilan visual harus mengikuti spesifikasi yang terdapat pada file design.md. Jangan membuat atau mengubah gaya visual di luar instruksi pada file tersebut.
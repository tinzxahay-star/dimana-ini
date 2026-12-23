# 🌍 Dimana ini?

Game tebak negara di peta dunia oleh **TINZX**. Bendera sebuah negara ditampilkan, lalu kamu mencari negaranya di peta dan mengklik wilayahnya. Benar dapat poin penuh, salah langsung ketahuan.

Satu halaman HTML, tanpa build. Bisa dipasang sebagai app (PWA) di HP maupun Windows, dan bisa dibuka offline setelah pertama kali dimuat.

**Download / install app:** https://tinzxahay-star.github.io/dimana-ini/

**Repo GitHub:** https://github.com/tinzxahay-star/dimana-ini

> Link lama (`dimana-negara-ini`) sudah diganti dengan alamat baru di atas.
>
> Situs ini sekarang berupa **halaman download** bergaya landing page: game baru bisa dimainkan setelah app di-install ke HP/Windows (atau dibuka dari file yang sudah diunduh). Tidak bisa langsung main dari browser.

---

## 📲 Download & Install (HP / Windows)

Buka situs di atas. Yang muncul pertama adalah **layar download** dengan hero biru laut, tombol install besar, dan panduan per perangkat; lobby game belum bisa dibuka dari browser. Tekan tombol **⬇️ Download sekarang** (atau **Download & install** kalau browser mendukung), lalu install:

| Perangkat | Cara install |
| --- | --- |
| **Android** (Chrome) | Buka situs → tombol **⬇️ DOWNLOAD** → **Install** (atau menu **⋮** → **Install app / Add to Home screen**) |
| **iPhone / iPad** (Safari) | Buka situs → tombol **Share** (⬆️) → **Add to Home Screen** |
| **Windows** (Chrome / Edge) | Buka situs → tombol **⬇️ DOWNLOAD** (atau ikon **install** di address bar) → **Install** → centang **Create desktop shortcut** |

Setelah dipasang, buka app-nya dari layar utama / Start Menu. Di Windows, centang **“Create desktop shortcut”** saat install supaya ikonnya muncul di Desktop (bukan hanya di Start Menu / pencarian Windows). Kalau terlanjur install tanpa centang: buka Start Menu → klik kanan app → **Open file location** → salin shortcut ke Desktop, atau pin ke taskbar. Di dalam app (mode standalone) game langsung terbuka. Ini yang dimaksud “download dulu, baru main”. Kalau ikonnya belum muncul di layar utama, tunggu beberapa detik lalu cek daftar aplikasi (app drawer) atau cari “Dimana ini?”.

> **Muncul peringatan “Izin sensitif terdeteksi: Notifikasi” saat install di Android?** Itu dialog bawaan Android untuk paket app yang dipasang lewat browser (WebAPK buatan Chrome memang mendeklarasikan izin notifikasi), bukan karena game memintanya. Game ini tidak pernah memakai notifikasi. Centang “Saya mengetahui risikonya…”, lalu lanjutkan install. Izin notifikasi app bisa dimatikan kapan saja di **Settings → Apps → Dimana ini? → Notifikasi**.

> **Offline:** app, bendera, dan Leaflet di-cache otomatis. Tile peta disimpan saat dilihat, jadi area yang sudah pernah kamu buka tetap tampil tanpa internet. Area baru butuh koneksi.

## ✨ Fitur

- **Gerbang download**: layar awal bergaya landing page (hero biru laut, tombol install, panduan Android/iPhone/Windows, dan daftar fitur); lobby hanya terbuka setelah app di-install (mode standalone) atau file dibuka langsung dari perangkat — ditambah **demo 3 ronde langsung di browser** tanpa install (skor tidak disimpan)
- **Bonus ronde**: jawaban benar = 1000 poin dasar + bonus kecepatan (sisa detik × 10) + bonus streak; tombol **💡 Hint zoom** memotong 200 poin bila benar. Salah / waktu habis tetap 0 poin karena konsepnya **klik negara yang benar**, bukan pin
- **3 gaya soal**: Klik Peta + Bendera, Nama Saja (tanpa bendera), dan Pilihan Ganda Bendera (latar gambar dunia `bg-pilihan.jpg` menutup peta selama soal agar tidak bisa diklik; panel bendera, petunjuk, tombol pilihan, dan kartu hasil sejajar dalam satu kolom; dijawab dengan klik tombol atau tombol angka `1–4`, peta dibuka lagi setelah jawaban tampil)
- **📅 Tantangan Harian**: 5 negara yang sama untuk semua pemain pada tanggal yang sama, rekor harian tersimpan terpisah
- **📚 Kemajuan belajar**: negara yang pernah ditemui dan pernah benar tercatat (localStorage) dan tampil di lobby; nama Indonesia ditampilkan mendampingi nama Inggris
- **📤 Bagikan hasil**: tombol share di layar akhir (Web Share API, fallback salin teks)
- **👤 Akun pemain (login sebelum lobby)**: buat username + password sekali untuk akun permanen (`/api/leaderboard` aksi register/login, password di-hash scrypt di server); tombol **🚪 Keluar akun** di lobby untuk ganti akun. Sesi tersimpan di perangkat. Jika storage server belum aktif, akun lokal di perangkat dipakai dulu sebagai cadangan.
- **♾️ Mode Endless + papan skor online**: main terus sampai 1× salah/waktu habis langsung selesai; hasilnya **terkirim otomatis** begitu run selesai (tanpa tombol upload) dan server menyimpan **skor terbaik tiap akun** — misalnya benar 3 tercatat 3, main lagi benar 4 naik menjadi 4. Nama di papan skor diambil dari akun yang sedang masuk, dan papan skornya bisa dilihat siapa saja (`/api/leaderboard` di Vercel). Papan skor + akun server butuh storage Vercel KV (Upstash): di dashboard Vercel pilih Storage → Create Database → KV/Redis, env `KV_REST_API_*`/`UPSTASH_REDIS_REST_*` terisi otomatis, lalu redeploy. Tanpa itu papan menampilkan "belum diaktifkan".
- **🔊 Efek suara/getar/confetti**: benar/salah, tick 3 detik terakhir, dan fanfare akhir permainan (WebAudio, tanpa file eksternal; bisa dimatikan dari tombol 🔊 di HUD)
- **Lobby** untuk memilih wilayah: **Seluruh Dunia** atau satu benua (**Asia, Eropa, Amerika, Afrika, Oceania**) — jumlah negaranya ditampilkan di tiap pilihan
- **198 negara** lengkap dengan bendera (tidak ada yang mengulang dalam satu permainan); nama negara tampil dalam **bahasa Inggris** agar cocok dengan peta dunia
- **Rekor per mode** tersimpan di perangkat (localStorage) dan tampil di kartu lobby
- **5 ronde**, masing-masing **30 detik**; timer berhenti saat tab tidak aktif dan tidak melar saat browser lambat
- Jawab dengan **mengklik wilayah negara** di peta (bukan menaruh pin): benar = **1000 poin**, salah / waktu habis = **0 poin**
- Batas wilayah negara digambar dari data Natural Earth; negara kepulauan kecil (Singapura, Malta, Nauru, dll.) punya **titik klik** khusus
- Setelah menjawab, negara yang benar ditandai **hijau** dan tebakan yang salah **merah**, jadi langsung kelihatan bedanya. Kalau salah, lokasi jawaban diberi label dan garis putus-putus ke tebakanmu beserta jaraknya (km) supaya bisa belajar
- **Bisa dimainkan tanpa mouse**: tekan `SPASI` untuk memilih negara di tengah peta, geser peta dengan tombol panah, tekan `SPASI` lagi untuk menjawab
- Tombol **🏠 Lobby** (atau `Esc`) untuk keluar dari permainan kapan saja, plus **Kembali ke Lobby** di layar akhir
- Mendukung **zoom 2 jari** di HP dan tata letak responsif (lobby bisa di-scroll di layar kecil)
- **Update ringan**: kalau ada versi baru, lobby menampilkan tombol **Muat ulang**; pengecekan hanya mengunduh file service worker kecil (± 4 KB) dan cache versi lama dihapus otomatis
- Peta fallback otomatis (Esri World Street Map → OpenStreetMap) kalau tile gagal dimuat
- Hasil akhir berisi skor total, jumlah jawaban benar, akurasi, pangkat/rank, dan riwayat tiap ronde
- Bendera non-persegi (mis. Nepal) tampil utuh, tidak terpotong

## 🛡️ Keamanan & Privasi

App ini murni HTML, CSS, dan JavaScript yang bisa dibaca (tanpa obfuscation, tanpa `eval`, tanpa kode tersembunyi). Tidak ada akun, iklan, pelacakan, atau pengiriman data pribadi: rekor hanya disimpan di perangkatmu sendiri.

Yang sudah diterapkan supaya aman dan tidak mudah salah dituduh berbahaya:

- **Subresource Integrity (SRI)** untuk Leaflet dari CDN — file yang dimuat harus persis sama dengan yang diterbitkan Leaflet.
- **Content Security Policy (CSP)** yang membatasi sumber script, style, gambar, dan koneksi hanya ke domain yang memang dipakai.
- **Service worker hanya di http/https**, tanpa akses ke file lokal atau data pribadi.
- Tidak meminta izin sensitif (kamera, mikrofon, kontak, lokasi, dsb.).
- Kode sumber terbuka dan bisa diperiksa siapa saja di repo GitHub.

> Catatan: ini **aplikasi web (PWA)**, bukan APK. Sensor antivirus di HP umumnya memindai file APK; untuk app web, pastikan dibuka dari alamat resmi di atas. Tidak ada yang bisa menjamin hasil semua merek antivirus, tetapi kode bersih, terbuka, dan tanpa izin sensitif membuat salah deteksi jauh lebih kecil.

## 🚀 Cara Menjalankan

Tidak perlu server atau npm. Buka `index.html`:

- Lewat **http/https** (GitHub Pages / server lokal) → muncul **layar download**; install app dulu untuk main.
- Lewat **file://** (file yang sudah diunduh) → game langsung bisa dimainkan.

Di FluxCode: buka `index.html` lalu tekan **Ctrl+K V** untuk melihat preview HTML (preview akan menampilkan layar download).

> Butuh koneksi internet karena Leaflet, tile peta, dan bendera dimuat dari CDN. Untuk fitur **install app** dan **offline**, buka lewat http/https (mis. GitHub Pages atau server lokal), karena service worker tidak jalan di `file://`.

## 🎮 Cara Main

> Buka app yang sudah di-install (bukan dari tab browser biasa), lalu ikuti langkah berikut.

1. Di **lobby**, pilih **Seluruh Dunia** atau benua yang mau dimainkan.
2. Tekan **MULAI MAIN**.
3. Lihat bendera + nama negara di panel atas.
4. Klik wilayah negara yang menurutmu benar.
5. Tekan **KUNCI JAWABAN** (atau `SPASI`) untuk menjawab.
6. Negara yang benar ditandai **hijau** (tebakan yang salah ditandai **merah**); kalau salah, ada garis jarak ke jawaban, lalu skor ronde muncul.
7. Tekan **RONDE BERIKUTNYA** (atau `SPASI`) untuk lanjut.
8. Setelah 5 ronde: **MAIN LAGI** (mode sama) atau **KEMBALI KE LOBBY** (ganti benua).

### Kontrol Keyboard

| Tombol | Aksi |
| --- | --- |
| `SPASI` | Pilih negara di tengah peta → geser peta → `SPASI` lagi untuk mengunci jawaban → `SPASI` lagi untuk ronde berikutnya |
| `Panah` | Geser peta setelah negara di tengah peta dipilih lewat `SPASI` |
| `+` / `-` | Zoom peta (kontrol bawaan Leaflet) |
| `Esc` | Keluar ke lobby (dengan konfirmasi) |

## 🏆 Penilaian

Tiap ronde dinilai benar atau salah berdasarkan negara yang kamu klik:

| Hasil | Poin |
| --- | --- |
| Negara yang diklik benar | 1000 dasar + bonus kecepatan (sisa detik × 10) + bonus streak (maks. +200), dikurangi 200 bila memakai hint |
| Salah negara | 0 |
| Waktu habis / tidak menjawab | 0 |

Skor dasar 5 ronde adalah **5000**, dan bisa lebih besar karena bonus kecepatan/streak. Pangkat akhir berdasarkan skor total:

| Skor | Pangkat |
| --- | --- |
| ≥ 4000 | Master Peta 🗺️🏆 |
| ≥ 3000 | Penjelajah Hebat ✈️ |
| ≥ 2000 | Tukang Jalan-Jalan 🧳 |
| ≥ 1000 | Butuh Jalan-Jalan 😅 |
| < 1000 | Tukang Nyasar 😵‍💫 |

## 🔄 Update Terbaru

- **Notifikasi update hemat ruang**: kalau ada versi baru, layar awal menampilkan tombol “🔄 Versi baru tersedia · MUAT ULANG”. Pengecekan hanya mengunduh `sw.js` (± 4 KB); aset baru diambil saat update memang ada, dan cache versi lama dihapus otomatis setelah versi baru aktif. **Service worker v18**.
- **Belajar dari kesalahan**: kalau jawaban salah, lokasi negara yang benar diberi label hijau dan garis putus-putus dari tebakanmu, lengkap dengan jarak dalam km. Peta juga menampilkan tebakan dan jawaban sekaligus. Titik negara kecil tidak lagi tampil hijau di peta (tetap bisa diklik). **Service worker v17**.
- **Jawab dengan klik negara** (bukan pin lagi): wilayah negara di peta bisa diklik; jawaban benar = **1000 poin**, salah = 0. Negara yang benar ditandai hijau dan tebakan salah ditandai merah. Batas negara memakai data Natural Earth (disimpan di `countries.js`), dan 30 negara kecil yang tidak punya polygon diberi titik klik. Rekor direset karena aturan skor berubah (kunci `dimana-ini-best-v3-`). **Service worker v16**.
- **Shortcut Desktop di Windows**: panduan install sekarang menjelaskan centang **“Create desktop shortcut”** saat install, plus cara menyalin shortcut dari Start Menu ke Desktop kalau terlanjur belum dibuat. Ikon app di HP tetap seperti biasa.
- **5 ronde per game** (sebelumnya 15), **nama negara dalam bahasa Inggris** agar cocok dengan label peta dunia, dan **pin target acak** di wilayah negara (bukan selalu ibu kota) dengan poin yang turun mulus mengikuti jarak ke pin itu.
- **Gameplay lebih halus**: pin tebakan tidak berkedip saat dipasang ulang, ada animasi pin & kartu hasil, bendera ronde berikutnya dimuat lebih dulu, dan animasi peta tidak saling tabrak.
- **Rekor direset** karena format permainan berubah (kunci localStorage baru `dimana-ini-best-v2-`).
- **Service worker v9** agar perubahan langsung terpakai.
- **Panduan install Android diperjelas**: dialog “Izin sensitif terdeteksi: Notifikasi” dari Android dijelaskan sebagai peringatan bawaan paket WebAPK (bukan permintaan dari game), plus cara melanjutkan install dan mematikan izin notifikasi app.
- **Perbaikan install**: setelah menekan Install, game tidak lagi terbuka otomatis di tab browser. Muncul pesan “App sudah terpasang” + panduan mencari ikonnya (layar utama, atau daftar aplikasi kalau belum terlihat). Game tetap hanya terbuka dari app yang sudah di-install (standalone).
- **Service worker v7** agar versi terbaru langsung terpakai.
- **Tampilan download dirombak** mengikuti gaya landing page: hero biru laut dengan gelombang, judul besar, tombol install putih, tombol panduan install, menu ☰, lalu bagian putih berisi fitur game dan panduan per perangkat.
- **Background foto baru** di hero download: foto peta dunia TINZX (versi landscape untuk desktop, crop portrait untuk HP) dengan lapisan gelap agar teks tetap terbaca.
- **Service worker v6** agar tampilan dan background baru langsung terpakai.
- **Layar download sebelumnya**: game tidak lagi langsung bisa dimainkan dari browser. Install app (PWA) dulu lewat tombol download, lalu buka dari layar utama / Start Menu.
- **Kredit TINZX** tampil di layar download dan lobby.
- README dan tautan GitHub diperbarui.
- **Nama app: “Dimana ini?”** (judul, manifest, service worker, dan README).
- **Kredit TINZX** ditambahkan di lobby.
- **Alamat baru**: https://tinzxahay-star.github.io/dimana-ini/ (repo: `dimana-ini`).
- **Pengerasan keamanan**: SRI untuk Leaflet, CSP, tanpa izin sensitif, dan tetap tanpa pelacakan.
- Rekor lama dari nama sebelumnya tetap terbaca, lalu disimpan dengan kunci baru.
- Cache service worker dinaikkan ke `v3` dan cache nama lama dibersihkan otomatis.
- Lobby bisa dipilih per benua, rekor per mode, timer yang akurat, dan tombol keluar ke lobby.

## 📁 Struktur File

```
web gabut/
├── index.html              # game utama (single page)
├── countries.js            # batas wilayah negara (Natural Earth) untuk diklik di peta
├── manifest.webmanifest    # metadata app (nama, ikon, warna) untuk install PWA
├── sw.js                   # service worker: cache offline
├── vercel.json             # konfigurasi deploy Vercel (cache sw.js, tipe manifest)
├── bg-download.jpg         # background hero download (landscape / desktop)
├── bg-download-mobile.jpg  # crop portrait background untuk HP
├── icons/                  # ikon app (192, 512, maskable, apple-touch)
├── _test.html              # varian uji lama (lokal, tidak dipakai)
└── README.md
```

File yang perlu di-deploy ke hosting: `index.html`, `countries.js`, `manifest.webmanifest`, `sw.js`, `bg-download.jpg`, `bg-download-mobile.jpg`, `bg-pilihan.jpg`, dan folder `icons/`.

## 🗂️ Data Negara

Semua data ada di dalam file HTML sebagai array JavaScript:

```js
{ name:"Indonesia", flag:"🇮🇩", code:"id", benua:"asia",
  lat:-2.5, lng:118,
  points:[[-6.2,106.8],[3.6,98.7], ...] }
```

- `code` → kode negara 2 huruf untuk gambar bendera (flagcdn.com) dan nama Inggris
- `name` → nama di data (dipakai sebagai fallback kalau nama Inggris tidak tersedia)
- `lat`/`lng` → titik pusat; dipakai untuk memusatkan peta dan menaruh titik klik negara kecil
- `points` → daftar titik referensi di dalam wilayah negara (data cadangan; tidak lagi dipakai untuk skor karena jawaban dinilai dari negara yang diklik)
- `benua` → filter mode (`asia`, `eropa`, `amerika`, `afrika`, `oceania`)

Menambah negara cukup menambahkan objek baru ke array `COUNTRIES` atau `EXTRA_COUNTRIES`.

## 🛠️ Teknologi

- HTML, CSS, dan JavaScript murni (tanpa framework)
- [Leaflet 1.9.4](https://leafletjs.com/) untuk peta interaktif
- Tile peta: Esri World Street Map (fallback: OpenStreetMap)
- Batas wilayah negara: [Natural Earth](https://www.naturalearthdata.com/) (public domain)
- Bendera: [flagcdn.com](https://flagcdn.com/)
- PWA (Web App Manifest + Service Worker) untuk install di HP/Windows dan caching offline

---

Dibuat oleh **TINZX** ✨

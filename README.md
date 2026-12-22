# 🌍 Dimana ini?

Game tebak lokasi negara di peta dunia oleh **TINZX**. Bendera sebuah negara ditampilkan, lalu kamu menebak letaknya dengan menaruh pin di peta. Makin dekat tebakanmu, makin besar skormu.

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
| **Windows** (Chrome / Edge) | Buka situs → tombol **⬇️ DOWNLOAD** (atau ikon **install** di address bar) → **Install** |

Setelah dipasang, buka app-nya dari layar utama / Start Menu. Di dalam app (mode standalone) game langsung terbuka. Ini yang dimaksud “download dulu, baru main”. Kalau ikonnya belum muncul di layar utama, tunggu beberapa detik lalu cek daftar aplikasi (app drawer) atau cari “Dimana ini?”.

> **Muncul peringatan “Izin sensitif terdeteksi: Notifikasi” saat install di Android?** Itu dialog bawaan Android untuk paket app yang dipasang lewat browser (WebAPK buatan Chrome memang mendeklarasikan izin notifikasi), bukan karena game memintanya. Game ini tidak pernah memakai notifikasi. Centang “Saya mengetahui risikonya…”, lalu lanjutkan install. Izin notifikasi app bisa dimatikan kapan saja di **Settings → Apps → Dimana ini? → Notifikasi**.

> **Offline:** app, bendera, dan Leaflet di-cache otomatis. Tile peta disimpan saat dilihat, jadi area yang sudah pernah kamu buka tetap tampil tanpa internet. Area baru butuh koneksi.

## ✨ Fitur

- **Gerbang download**: layar awal bergaya landing page (hero biru laut, tombol install, panduan Android/iPhone/Windows, dan daftar fitur); lobby hanya terbuka setelah app di-install (mode standalone) atau file dibuka langsung dari perangkat
- **Lobby** untuk memilih wilayah: **Seluruh Dunia** atau satu benua (**Asia, Eropa, Amerika, Afrika, Oceania**) — jumlah negaranya ditampilkan di tiap pilihan
- **198 negara** lengkap dengan bendera (tidak ada yang mengulang dalam satu permainan)
- **Rekor per mode** tersimpan di perangkat (localStorage) dan tampil di kartu lobby
- **15 ronde**, masing-masing **30 detik**; timer berhenti saat tab tidak aktif dan tidak melar saat browser lambat
- Skor berbasis **jarak** (dihitung dengan rumus haversine)
- Mendukung **negara kepulauan / negara luas**: jarak dihitung ke titik terdekat di dalam wilayah negara, jadi klik di pulau mana pun di Indonesia tetap dinilai dekat
- **Bisa dimainkan tanpa mouse**: tekan `SPASI` untuk menaruh pin di tengah peta, geser peta dengan tombol panah, tekan `SPASI` lagi untuk menjawab
- Tombol **🏠 Lobby** (atau `Esc`) untuk keluar dari permainan kapan saja, plus **Kembali ke Lobby** di layar akhir
- Mendukung **zoom 2 jari** di HP dan tata letak responsif (lobby bisa di-scroll di layar kecil)
- Peta fallback otomatis (Esri World Street Map → OpenStreetMap) kalau tile gagal dimuat
- Hasil akhir berisi skor total, rata-rata jarak, tebakan terdekat, pangkat/rank, dan riwayat tiap ronde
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
4. Klik peta untuk menaruh pin tebakan.
5. Tekan **KUNCI JAWABAN** (atau `SPASI`) untuk menjawab.
6. Pin jawaban asli muncul, dihubungkan garis oranye sepanjang selisih tebakanmu.
7. Tekan **RONDE BERIKUTNYA** (atau `SPASI`) untuk lanjut.
8. Setelah 15 ronde: **MAIN LAGI** (mode sama) atau **KEMBALI KE LOBBY** (ganti benua).

### Kontrol Keyboard

| Tombol | Aksi |
| --- | --- |
| `SPASI` | Taruh pin di tengah peta → atur posisi → `SPASI` lagi untuk mengunci jawaban → `SPASI` lagi untuk ronde berikutnya |
| `Panah` | Geser peta saat pin dipasang lewat `SPASI` |
| `+` / `-` | Zoom peta (kontrol bawaan Leaflet) |
| `Esc` | Keluar ke lobby (dengan konfirmasi) |

## 🏆 Penilaian

Skor tiap ronde berdasarkan jarak tebakan ke negara yang benar:

| Jarak | Poin | Label |
| --- | --- | --- |
| < 100 km | 1000 | SEMPURNA! 🎉 |
| < 500 km | 800 | KEREN BANGET! 🔥 |
| < 1500 km | 500 | BAGUS! 👍 |
| < 3000 km | 250 | LUMAYAN 😅 |
| ≥ 3000 km | 100 | JAUH BANGET 😵 |

Tidak menjawab / waktu habis = **0 poin**.

Pangkat akhir berdasarkan skor total:

| Skor | Pangkat |
| --- | --- |
| ≥ 12000 | Master Peta 🗺️🏆 |
| ≥ 8000 | Penjelajah Hebat ✈️ |
| ≥ 5000 | Tukang Jalan-Jalan 🧳 |
| ≥ 2500 | Butuh Jalan-Jalan 😅 |
| < 2500 | Tukang Nyasar 😵‍💫 |

## 🔄 Update Terbaru

- **Panduan install Android diperjelas**: dialog “Izin sensitif terdeteksi: Notifikasi” dari Android dijelaskan sebagai peringatan bawaan paket WebAPK (bukan permintaan dari game), plus cara melanjutkan install dan mematikan izin notifikasi app.
- **Service worker v8** agar panduan terbaru langsung terpakai.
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
├── manifest.webmanifest    # metadata app (nama, ikon, warna) untuk install PWA
├── sw.js                   # service worker: cache offline
├── bg-download.jpg         # background hero download (landscape / desktop)
├── bg-download-mobile.jpg  # crop portrait background untuk HP
├── icons/                  # ikon app (192, 512, maskable, apple-touch)
├── _test.html              # varian uji lama (lokal, tidak dipakai)
└── README.md
```

File yang perlu di-deploy ke hosting: `index.html`, `manifest.webmanifest`, `sw.js`, `bg-download.jpg`, `bg-download-mobile.jpg`, dan folder `icons/`.

## 🗂️ Data Negara

Semua data ada di dalam file HTML sebagai array JavaScript:

```js
{ name:"Indonesia", flag:"🇮🇩", code:"id", benua:"asia",
  lat:-2.5, lng:118,
  points:[[-6.2,106.8],[3.6,98.7], ...] }
```

- `code` → kode negara 2 huruf untuk gambar bendera (flagcdn.com)
- `lat`/`lng` → titik pusat, dipakai untuk pin jawaban saat waktu habis
- `points` → daftar titik di dalam wilayah negara; jarak tebakan diukur ke titik **terdekat**
- `benua` → filter mode (`asia`, `eropa`, `amerika`, `afrika`, `oceania`)

Menambah negara cukup menambahkan objek baru ke array `COUNTRIES` atau `EXTRA_COUNTRIES`.

## 🛠️ Teknologi

- HTML, CSS, dan JavaScript murni (tanpa framework)
- [Leaflet 1.9.4](https://leafletjs.com/) untuk peta interaktif
- Tile peta: Esri World Street Map (fallback: OpenStreetMap)
- Bendera: [flagcdn.com](https://flagcdn.com/)
- PWA (Web App Manifest + Service Worker) untuk install di HP/Windows dan caching offline

---

Dibuat oleh **TINZX** ✨

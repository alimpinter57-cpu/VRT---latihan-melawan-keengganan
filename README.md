# VRT — PWA Offline

## Analisis singkat
- Aplikasi adalah satu halaman HTML dengan CSS dan JavaScript tertanam.
- Data kebiasaan, log, dan catatan disimpan menggunakan `localStorage` dengan key `vrt-data-v1`.
- Tidak ditemukan backend/API untuk sinkronisasi akun. Data bersifat lokal pada browser/perangkat yang sama.
- Dependensi jaringan yang tampak pada versi asal adalah Google Fonts; versi PWA menghapus ketergantungan itu agar tampilan inti tidak menunggu internet.
- Fitur utama (Hari Ini, Statistik, Catatan, Rekap, ekspor PDF) berjalan di sisi browser. Ekspor PDF dibuat lokal oleh JavaScript.

## Yang ditambahkan
- `manifest.webmanifest` untuk instalasi PWA.
- `service-worker.js` untuk precache app shell dan fallback navigasi saat offline.
- Ikon 192px, 512px, maskable, dan SVG.
- Registrasi Service Worker, indikator online/offline, serta tombol instalasi jika browser mendukungnya.

## Cara menjalankan
1. Upload seluruh isi folder ini ke root hosting HTTPS (misalnya GitHub Pages, Netlify, atau Vercel).
2. Pastikan `index.html`, `manifest.webmanifest`, `service-worker.js`, dan folder `icons/` berada pada tingkat direktori yang sama.
3. Buka situs sekali saat online dan tunggu Service Worker selesai terpasang.
4. Muat ulang sekali. Setelah app shell tersimpan, buka kembali dalam keadaan offline.
5. Di Android Chrome, gunakan menu browser → **Tambahkan ke layar utama / Install app** (atau tombol Pasang aplikasi jika muncul).

## Catatan penting tentang offline
- Aplikasi dan data yang sudah tersimpan dapat digunakan offline pada browser/perangkat yang sama.
- Data `localStorage` tidak otomatis tersinkron ke perangkat lain dan dapat hilang jika data situs/browser dibersihkan. Buat ekspor cadangan secara berkala.
- PWA tidak dapat melakukan sinkronisasi cloud ketika offline; sinkronisasi cloud memerlukan backend dan strategi antrean sinkronisasi terpisah.
- Service Worker memerlukan HTTPS, kecuali saat pengembangan di `localhost`.

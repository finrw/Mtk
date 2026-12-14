# Petualangan Matematika v1.4

## Perubahan v1.4
- Beranda hanya berisi profil (bagian "Petualangan kelas 3 & 4" dihapus).
- Tombol **Batal** dan **×** pada dialog profil sekarang berfungsi. Sebelumnya terblokir validasi "nama wajib diisi" karena tombolnya bertipe submit.
- **Bimbingan Orang Tua** menjadi kolom ketiga, sejajar dengan Total bintang dan Latihan selesai.
- Materi muncul **tepat di bawah** kelas yang diklik (Kelas 3 atau Kelas 4). Klik lagi untuk menutup.
- Profil tidak hilang saat data browser dibersihkan: profil, bintang, dan riwayat disinkronkan ke Google Sheets lewat Apps Script. Setiap profil punya **kode profil** (contoh `K7QM-3XPD`) untuk memulihkan data.
- Service worker v1.4: update otomatis aktif, dan permintaan ke Apps Script tidak ikut di-cache.

## Pemasangan
1. **GitHub Pages**: unggah `index.html`, `app.js`, `styles.css`, `sw.js` (timpa file lama).
2. **Apps Script**: ganti isi `Code.gs` dengan versi baru, lalu jalankan `setupDatabase()` sekali.
   Deploy > Kelola deployment > Edit > Versi baru. Web app: *Execute as: Me*, *Who has access: Anyone*.
3. Salin URL Web App (berakhiran `/exec`) ke `const API_URL = ""` di bagian atas `app.js`, lalu unggah ulang `app.js`.

Tanpa `API_URL`, aplikasi tetap jalan seperti sebelumnya (data hanya di perangkat).

## Catatan data
- Sheet `PROFIL`: satu baris per profil. Sheet `RIWAYAT`: satu baris per latihan, lengkap dengan rincian jawaban.
- Kode profil bersifat rahasia keluarga: siapa pun yang tahu kodenya dapat memulihkan profil itu.
- Foto profil diperkecil ke 240 px agar muat di sel Google Sheets.

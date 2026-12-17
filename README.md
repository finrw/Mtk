# Petualangan Belajar v2.0

(sebelumnya "Petualangan Matematika")

## Perubahan v2.0
- **Ganti nama** menjadi Petualangan Belajar. Profil, bintang, dan riwayat lama tetap aman (kunci penyimpanan tidak diubah).
- **Tiga tingkat kesulitan** di setiap materi: 🌱 Mudah, 🔥 Sedang, 🚀 Sangat Sulit. Bintang terbaik tiap tingkat tampil di tombolnya.
- **Bahasa Arab** (di bawah Matematika pada setiap kelas): kosakata, kata tunjuk, jamak dan lawan kata, serta percakapan. Teks Arab tampil kanan-ke-kiri, lengkap dengan cara baca latin dan emoji untuk tingkat Mudah.
- Matematika kelas 3: Operasi Hitung, Berat dan Panjang, Tantangan Gabungan. Kelas 4: Bilangan Besar, Pecahan, Faktor dan Kelipatan, Pengukuran, Logika Aritmatika, Tantangan Gabungan.
- Berkas soal dipisah: `soal.js` (matematika), `arab.js` (Bahasa Arab), `app.js` (tampilan).
- `Code.gs`: riwayat menyimpan kode materi dan tingkat. Deploy ulang sebagai versi baru.

## Cara memasang
1. Unggah ke GitHub Pages (timpa yang lama): `index.html`, `app.js`, `soal.js`, `arab.js`, `styles.css`, `sw.js`, `manifest.webmanifest`.
2. Jika memakai penyimpanan cloud: ganti isi `Code.gs`, lalu Deploy > Kelola deployment > Edit > Versi baru. `API_URL` di `app.js` tidak berubah.
3. Buka aplikasi, tutup, lalu buka lagi sekali agar versi baru aktif.

## Menambah kosakata Arab
Buka `arab.js`, tambahkan satu baris pada kategori di daftar `V`. Format: `arab|latin|arti;arti lain|emoji` (emoji boleh kosong). Contoh: `"قلم|qalam|pena;pensil|✏️"`.
Isian memakai arti pertama sebagai jawaban utama, arti lain sebagai jawaban yang juga diterima.

## Perubahan v1.7 (20 soal, isian, materi baru)
- Setiap latihan kini **20 soal**: 10 pilihan ganda, lalu 10 isian (anak mengetik jawaban).
- Kelas 3: **Operasi Hitung** (tambah, kurang, kali, bagi, hitung campuran, soal cerita, pola, pembulatan), **Berat dan Panjang** (kg, ons, gram, m, cm, harga, waktu), dan **Tantangan Gabungan**.
- Kelas 4: Bilangan Besar (termasuk angka Romawi), Pecahan, Faktor dan Kelipatan, Pengukuran, **Logika Aritmatika** (baru), dan **Tantangan Gabungan**.
- Soal dibuat otomatis dengan angka acak. Aplikasi mengingat 500 soal terakhir tiap profil dan menghindari soal yang sama.
- Bintang: 18 benar atau lebih = 3 bintang, 12 benar atau lebih = 2 bintang, 1 benar atau lebih = 1 bintang.
- Jawaban isian boleh diketik dengan titik ribuan ("1.250") atau tanpa ("1250"), dan boleh diikuti satuan ("200 cm"). Pecahan ditulis "3/4".
- Riwayat Bimbingan Orang Tua menampilkan jawaban isian anak dan jawaban benarnya.
- Unggah ulang `index.html`, `app.js`, `styles.css`, dan `sw.js`. `Code.gs` tidak berubah.

## Perubahan v1.6 (soal bervariasi)
- Setiap latihan kini membuat 5 soal baru dengan angka acak, jadi soal tidak lagi sama berulang.
- Berlaku untuk semua materi: Penjumlahan, Pengurangan, Perkalian, Pembagian (kelas 3); Bilangan Besar, Pecahan, Faktor dan Kelipatan, Pengukuran (kelas 4).
- Pilihan jawaban dan pembahasan ikut dibuat otomatis. Soal lama tetap tersimpan sebagai cadangan jika pembuat soal gagal.
- Cukup unggah ulang `app.js` dan `sw.js`.

## Perubahan v1.5 (ikon & manifest)
- Ikon aplikasi memakai maskot burung hantu: `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (Android), `apple-touch-icon.png` (iPhone/iPad).
- Manifest dirapikan: ikon PNG dengan `purpose` terpisah (any dan maskable), `id`, `lang`, `categories`. Ikon lama `icon.svg` tidak dipakai lagi dan boleh dihapus dari repositori.
- Unggah juga empat file PNG ke repositori. Cache service worker naik ke v1.5.

## Perubahan v1.4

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

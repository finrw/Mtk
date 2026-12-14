# Petualangan Matematika v1.3

Pembaruan berdasarkan kode aplikasi Mtk yang dikirim pengguna.

## Perubahan v1.3
- Tombol tambah profil disederhanakan menjadi satu kartu: “Buat Profile untuk memulai”.
- Ruang Orang Tua tersedia di halaman belajar, tepat di bawah pilihan Kelas 3/Kelas 4 dan sebelum daftar materi.
- Riwayat latihan menyimpan rincian setiap soal: jawaban anak, jawaban benar, status, dan pembahasan.
- Orang tua dapat membuka kembali riwayat koreksi untuk profil yang sedang dipilih.
- Cache service worker dinaikkan ke v1.3 agar pembaruan aset lebih mudah diterapkan.

## Pemasangan
Unggah isi folder `Mtk-main` ke repositori GitHub Pages, dengan menimpa file lama. Tidak ada perubahan Google Apps Script atau Google Sheets.

## Catatan data
Aplikasi tetap menggunakan localStorage pada perangkat. Riwayat lama yang hanya menyimpan ringkasan nilai tidak dapat menampilkan jawaban per soal; rincian koreksi tersimpan untuk latihan yang diselesaikan setelah v1.3 dipasang. Profil dan riwayat tidak tersinkron otomatis antarperangkat.

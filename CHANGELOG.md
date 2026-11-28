# Riwayat Versi

Format versi: `utama.fitur.perbaikan-TahunBulanTanggal`, misalnya `1.0.0-20261126`.

- **utama** naik bila ada perubahan besar yang membuat tombol lama tidak bisa dipakai lagi.
- **fitur** naik bila ada kemampuan baru, dan cara pakai lama tetap jalan.
- **perbaikan** naik untuk perbaikan kecil (salah ketik, bug kecil).
- Bila angka yang lebih kiri naik, angka di kanannya kembali ke 0. Bagian tanggal selalu tanggal rilis.

## 1.0.2-20261128

- Cara pakai (halaman alat dan README): langkah `Ctrl`+`Shift`+`B` kini bersyarat. Tombol pintas itu cukup ditekan
  bila bar Favorit/Bookmark belum tampil; bila sudah tampil, langkah ini dilewati, karena menekannya lagi akan menyembunyikan bar Favorit/Bookmark.
- Kotak "Tombol Anda sudah siap" dan video tutorial disesuaikan.
- Cara kerja tombol tidak berubah.
- Status: sudah diuji di situs SSCASN asli per 28 November 2026.

## 1.0.1-20261126

- Cara pakai (halaman alat dan README): tambah langkah klik **Ubah Biodata Diri** untuk masuk mode ubah,
  dengan catatan bahwa tombol favorit/bookmark akan masuk mode ubah otomatis bila langkah itu terlewat.
- Login SSCASN dianjurkan di tab baru, supaya halaman alat dan petunjuknya tetap terbuka.
- Bagian "Opsional" di akhir Cara pakai, di kotak hasil, dan di README: tips menolak tawaran browser
  menyimpan isian form, serta penjelasan tombol **Atur Ulang**.
- Istilah "Favorit" menjadi "Favorit/Bookmark" (Edge memakai "Favorit", Chrome memakai "Bookmark"),
  termasuk pesan di panel tombol.
- Judul kotak hasil menjadi "Tombol Anda sudah siap".
- Video tutorial di halaman alat, di bawah Cara pakai (file `tutorial.mp4` dan gambar sampulnya `tutorial.jpg`).
- Kata "sendiri" di halaman alat, README, dan komentar kode diganti dengan kata yang lebih jelas
  (misalnya "secara manual" atau "di browser Anda").
- Cara kerja tombol tidak berubah.
- Status: sudah diuji di situs SSCASN asli per 26 November 2026.

## 1.0.0-20261126

- Rilis pertama.
- Halaman pembuat tombol dengan susunan sama seperti Form Perubahan Biodata SSCASN.
- Tombol mengisi gelar, jenis disabilitas (Non Disabilitas), agama, status perkawinan, no. telepon,
  no. ponsel (opsional), alamat KTP (kecamatan & kelurahan), dan alamat domisili dalam negeri.
- Pilihan "Sama dengan alamat KTP" untuk domisili.
- Kecamatan/kelurahan yang tidak ada di daftar SSCASN diisi di kolom manual.
- Panel menampilkan jawaban server SSCASN saat Simpan Biodata ditekan.
- Ketentuan penggunaan dan penafian, dengan kotak centang persetujuan sebelum tombol dibuat.
- Nama tombol di bar Favorit: "Bantu Ubah Biodata Diri".
- Status: sudah diuji di situs SSCASN asli per 26 November 2026.

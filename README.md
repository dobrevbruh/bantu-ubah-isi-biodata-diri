# Alat Bantu Ubah/Isi Biodata Diri (tidak resmi)

Alat bantu untuk mengisi **Form Perubahan Biodata** di halaman Profile
[SSCASN](https://daftar-sscasn.bkn.go.id) dengan satu klik.

> **Alat ini tidak resmi dan tidak berafiliasi dengan BKN.**
> Untuk masalah akun atau pendaftaran, hubungi helpdesk resmi SSCASN di helpdesk-sscasn.bkn.go.id.

**Buka alatnya di sini:** https://dobrevbruh.github.io/bantu-ubah-isi-biodata-diri/

Alat ini hanya diterbitkan di tautan tersebut. Jangan memakai salinan file yang diteruskan orang lain.

---

## Latar belakang

Pesan **"Sesi Habis"** kerap muncul saat Simpan Biodata ditekan di SSCASN, sehingga isian hilang
dan form harus diisi ulang. Pengisian berulang juga rawan salah kolom akibat autofill browser.

Kode halaman SSCASN menunjukkan bahwa pesan tersebut muncul setiap kali server menolak
penyimpanan, bukan hanya saat sesi berakhir. Penyebab sebenarnya pun tidak terlihat oleh pelamar.

Alat ini dibuat untuk mengisi form dalam hitungan detik tanpa salah kolom, serta menampilkan
jawaban asli server agar penyebab kegagalan dapat diketahui dan dilaporkan ke helpdesk SSCASN.
Alat ini tidak menjamin masalah "Sesi Habis" teratasi.

## Cara pakai

**Yang dibutuhkan:** laptop/PC dengan Edge atau Chrome, dan akun SSCASN yang sudah bisa login.
Tidak ada yang perlu diunduh atau dipasang.

Video tutorial (sekitar 1,5 menit, tanpa suara): [tonton di halaman alat](https://dobrevbruh.github.io/bantu-ubah-isi-biodata-diri/#video)
atau [buka file videonya](https://dobrevbruh.github.io/bantu-ubah-isi-biodata-diri/tutorial.mp4).

### A. Membuat tombol (cukup sekali)

1. Buka https://dobrevbruh.github.io/bantu-ubah-isi-biodata-diri/ di Edge atau Chrome.
2. Isi form sesuai data Anda. Susunannya sama dengan form di SSCASN.
3. Centang persetujuan *Ketentuan penggunaan dan penafian*, klik **Buat Tombol**, lalu periksa tabel "Data yang akan diisi".
4. Pastikan bar Favorit/Bookmark tampil di bawah kolom alamat. Kalau belum tampil, tekan `Ctrl`+`Shift`+`B`.
   Kalau sudah tampil, lewati langkah ini, karena menekannya lagi akan menyembunyikan bar Favorit/Bookmark.
5. Seret tombol hijau **Bantu Ubah Biodata Diri** ke bar Favorit/Bookmark. Kalau tidak bisa diseret, klik **Salin**,
   tekan `Ctrl`+`Shift`+`O`, tambahkan favorit/bookmark baru, lalu tempel hasil salinan di kolom URL.

### B. Mengisi biodata di SSCASN

6. **Buka tab baru**, lalu buka daftar-sscasn.bkn.go.id dan login seperti biasa (NIK, password, CAPTCHA, kode MFA).
7. Buka menu **Profile**, tab **Biodata Diri**, lalu klik **Ubah Biodata Diri** untuk masuk mode ubah.
   Pastikan SSCASN hanya terbuka di satu tab dan satu perangkat. Kalau langkah ini terlewat, tombol favorit/bookmark akan masuk mode ubah otomatis.
8. Klik **Bantu Ubah Biodata Diri** di bar Favorit/Bookmark. Tunggu sampai panel di kanan bawah menulis "Semua kolom terisi".
9. Periksa isiannya, lalu klik **Simpan Biodata** secara manual.
10. Baca panel. Jika tertulis "BERHASIL", selesai. Jika gagal, lihat bagian *Arti pesan di panel*
    di halaman alat, dan simpan screenshot panelnya.

### C. Setelah selesai

11. Hapus tombol (klik kanan di bar Favorit/Bookmark "Bantu Ubah Biodata Diri" → Hapus), karena berisi data pribadi Anda.
12. Isi **Riwayat Pendidikan** secara manual. Alat ini tidak mengisi bagian tersebut.

### D. Opsional

- Saat mengisi form, kalau browser menawarkan untuk menyimpan alamat atau isian form, pilih **Jangan/Tidak**, supaya data tidak tersimpan di browser.
- Setelah tombol masuk ke bar Favorit/Bookmark, klik **Atur Ulang** untuk mengosongkan form di halaman alat.
  Kotak "Tombol Anda sudah siap" akan ikut hilang, tetapi tombol di bar Favorit/Bookmark tidak ikut terhapus dan tetap bisa dipakai,
  karena data Anda sudah tersimpan di dalam tombol itu sejak **Buat Tombol** diklik.

## Keamanan

- Alat ini **tidak pernah** meminta NIK, password, CAPTCHA, atau kode MFA/OTP.
  Jika Anda menemukan versi yang meminta itu, jangan dipakai.
- Halaman alat tidak punya server, tidak memakai analitik, dan tidak memuat apa pun dari situs lain.
  Data Anda tidak dikirim ke pembuat alat ini atau ke pihak mana pun, dan tidak disimpan di server mana pun.
- Data hanya tersimpan di dalam tombol favorit/bookmark di browser Anda. Jika sinkronisasi Edge/Chrome aktif
  (login akun Microsoft/Google di browser), favorit/bookmark ikut tersalin ke akun tersebut. Hapus tombol setelah selesai.
- Tombol **tidak menekan** Simpan Biodata. Tombol hanya mengisi kolom form.
- Tombol hanya berjalan di `daftar-sscasn.bkn.go.id`. Di situs lain tombol hanya menampilkan pesan dan berhenti.

### Cara memeriksa keamanannya

- **Uji tanpa internet:** buka halaman alat, matikan Wi-Fi/data, isi form, lalu klik *Buat Tombol*.
  Kalau tombol tetap jadi, berarti data memang tidak dikirim ke mana pun.
- **Baca kodenya:** [`isi-biodata.js`](isi-biodata.js) adalah isi tombol, lengkap dengan keterangan berbahasa Indonesia.
  `index.html` memakai teks kode yang sama persis (bisa dilihat di bagian *Lihat isi tombol* di halaman alat);
  yang diganti hanya baris `var D = __DATA__;` dengan data yang Anda ketik.
- **Riwayat perubahan** semua berkas bisa dilihat di tab *Commits* repo ini.

## Sebaiknya isi manual saja bila Anda…

- memakai HP atau tablet (tombol favorit/bookmark hanya berjalan di Edge/Chrome di laptop/PC);
- penyandang disabilitas (ada isian tambahan yang harus diisi langsung di SSCASN);
- berdomisili di luar negeri;
- memakai komputer warnet atau komputer bersama.

## Yang diisi dan yang tidak diubah

| Diisi oleh tombol | Tidak diubah |
|---|---|
| Gelar depan & belakang ijazah | Nama, tempat & tanggal lahir |
| Jenis disabilitas (Non Disabilitas) | Jenis kelamin, email |
| Agama, status perkawinan | Pasfoto |
| No. telepon, no. ponsel (opsional) | Provinsi & kab/kota KTP (dikunci Dukcapil) |
| Alamat KTP: alamat, kecamatan, kelurahan | Riwayat pendidikan |
| Alamat domisili: alamat, provinsi, kab/kota, kecamatan, kelurahan | |

## Batasan

- Bila BKN mengubah halaman Profile, tombol bisa berhenti bekerja. Panel akan menulis langkah mana yang gagal; sisanya bisa diisi manual.
- Kebijakan BKN tentang alat bantu seperti ini tidak diketahui. Tombol hanya mengisi kolom yang sama dengan yang biasa Anda isi manual, tetapi tidak ada jaminan. Keputusan memakainya ada di tangan Anda.
- Alat ini disediakan apa adanya tanpa jaminan apa pun (lihat [LICENSE](LICENSE)).

## Ketentuan penggunaan dan penafian

- Alat ini disediakan apa adanya, tanpa jaminan apa pun, termasuk jaminan bahwa alat berfungsi,
  bebas kesalahan, atau sesuai dengan ketentuan SSCASN.
- Seluruh risiko penggunaan ditanggung pengguna. Pengguna wajib memeriksa setiap isian sebelum
  menekan Simpan Biodata; kebenaran data yang tersimpan di SSCASN sepenuhnya tanggung jawab pengguna.
- Pembuat tidak bertanggung jawab atas kerugian apa pun yang timbul dari penggunaan alat ini,
  termasuk data yang salah tersimpan, kegagalan pendaftaran, maupun tindakan penyelenggara seleksi
  terhadap akun pengguna.
- Alat ini hanya boleh dipakai untuk mengisi data pribadi milik penggunanya. Dilarang memakainya untuk
  mengisi data orang lain tanpa persetujuan, untuk jasa berbayar atau joki pendaftaran, atau untuk
  mengakali sistem keamanan SSCASN.
- Salinan atau versi ubahan yang beredar di luar tautan yang diterbitkan pembuat bukan tanggung jawab pembuat.
- Pembuat dapat mengubah atau menghentikan alat ini kapan saja, termasuk atas permintaan BKN.
- Dengan membuat tombol, pengguna dianggap telah membaca dan menyetujui ketentuan ini.

## Catatan pembuatan

Kode dan halaman ini ditulis dengan bantuan AI (Claude dari Anthropic), lalu diuji pada tiruan
halaman SSCASN. Hasil uji di situs SSCASN asli dicatat pada bagian *Status* di bawah.

## Melaporkan masalah

Gunakan tab [Issues](https://github.com/dobrevbruh/bantu-ubah-isi-biodata-diri/issues).
Laporan di sana bisa dilihat publik, jadi **jangan** sertakan NIK, alamat, nomor HP,
atau screenshot yang memperlihatkan data pribadi. Cukup tuliskan versi alat, langkah yang dilakukan,
dan pesan yang muncul di panel.

## Status

| Versi | Tanggal | Terakhir dicoba berhasil di SSCASN asli |
|---|---|---|
| 1.0.2-20261128 | 28 November 2026 | 28 November 2026 |
| 1.0.1-20261126 | 26 November 2026 | 26 November 2026 |
| 1.0.0-20261126 | 26 November 2026 | 26 November 2026 |

Format versi: `utama.fitur.perbaikan-TahunBulanTanggal`, misalnya `1.0.0-20261126`.
Lihat [CHANGELOG.md](CHANGELOG.md) untuk aturan naik versi dan riwayat perubahannya.

---

Dibuat oleh [dobrevbruh](https://github.com/dobrevbruh) · Lisensi MIT

/*
 * Alat Bantu Ubah/Isi Biodata Diri — kode tombol favorit/bookmark untuk SSCASN
 * Versi 1.0.1-20261126 · dibuat oleh dobrevbruh · lisensi MIT
 * Diterbitkan di: https://dobrevbruh.github.io/bantu-ubah-isi-biodata-diri/
 *
 * Alat bantu TIDAK RESMI, tidak berafiliasi dengan BKN.
 *
 * Kode ini adalah isi tombol "Bantu Ubah Biodata Diri". Halaman index.html
 * memakai teks kode ini apa adanya; satu-satunya yang diganti adalah
 * tulisan __DATA__ di bawah, yang diganti dengan data yang Anda ketik
 * di halaman itu.
 *
 * Yang dilakukan kode ini, hanya di halaman Profile daftar-sscasn.bkn.go.id:
 *   1. Membuka "Form Perubahan Biodata" bila belum terbuka.
 *   2. Mengisi kolom-kolom form dengan data Anda.
 *   3. Memilih provinsi, kab/kota, kecamatan, kelurahan satu per satu
 *      (daftarnya dimuat langsung oleh SSCASN, sama seperti saat Anda
 *      memilih dropdown secara manual).
 *   4. Menampilkan panel kecil di kanan bawah berisi hasilnya.
 *   5. Saat ANDA menekan "Simpan Biodata", menampilkan jawaban server
 *      SSCASN di panel itu.
 *
 * Yang TIDAK dilakukan kode ini:
 *   - Tidak menekan tombol Simpan Biodata.
 *   - Tidak meminta atau membaca NIK, password, CAPTCHA, atau kode MFA.
 *   - Tidak mengirim data ke mana pun selain form SSCASN di layar Anda.
 *   - Tidak menyimpan apa pun setelah halaman ditutup.
 */
(async function () {
  var VERSI = "1.0.1-20261126";
  var D = __DATA__; /* data Anda, diisi oleh halaman pembuat tombol */

  /* ---------- Panel info di kanan bawah ---------- */
  var panel = document.getElementById("isiSscasnPanel");
  if (!panel) {
    panel = document.createElement("div");
    panel.id = "isiSscasnPanel";
    panel.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:2147483647;width:380px;max-height:60vh;overflow:auto;" +
      "background:#fff;border:2px solid #1f6fa8;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.25);" +
      "font:13px/1.45 Segoe UI,Arial,sans-serif;color:#222;padding:12px 14px;white-space:pre-wrap;";
    var tutup = document.createElement("button");
    tutup.textContent = "✕";
    tutup.title = "Tutup";
    tutup.style.cssText = "float:right;border:0;background:none;font-size:16px;cursor:pointer;color:#555;";
    tutup.onclick = function () { panel.remove(); };
    panel.appendChild(tutup);
    var isi = document.createElement("div");
    isi.id = "isiSscasnLog";
    panel.appendChild(isi);
    document.body.appendChild(panel);
  }
  var logEl = document.getElementById("isiSscasnLog");
  /* t boleh berupa teks biasa, atau daftar potongan: teks biasa dan {b: "teks tebal"} */
  function log(t, warna) {
    var p = document.createElement("div");
    (Array.isArray(t) ? t : [t]).forEach(function (bag) {
      if (bag && typeof bag === "object") { var b = document.createElement("b"); b.textContent = bag.b; p.appendChild(b); }
      else p.appendChild(document.createTextNode(bag));
    });
    if (warna) p.style.color = warna;
    logEl.appendChild(p);
    panel.scrollTop = panel.scrollHeight;
  }
  /* Pengingat menghapus tombol favorit/bookmark karena isinya data pribadi */
  function logHapus() {
    log(["\u26A0 Hapus favorit/bookmark ", { b: "\"Bantu Ubah Biodata Diri\"" }, " (klik kanan di bar Favorit/Bookmark ",
         { b: "\"Bantu Ubah Biodata Diri\"" }, " \u2192 ", { b: "Hapus" }, ") apabila data sudah benar dan disimpan."], "#a04000");
  }
  logEl.textContent = "";
  log("Alat Bantu Ubah/Isi Biodata Diri v" + VERSI + " (tidak resmi dan tidak berafiliasi dengan BKN)", "#1f6fa8");
  log("Sumber: dobrevbruh.github.io/bantu-ubah-isi-biodata-diri", "#777");

  /* ---------- Pastikan ini halaman Profile SSCASN ---------- */
  if (location.host !== "daftar-sscasn.bkn.go.id" && !window.__ujiSscasn) {
    log("Buka halaman Profile di daftar-sscasn.bkn.go.id dulu, lalu klik lagi.", "#c0392b");
    return;
  }
  var el = document.querySelector('[ng-controller="profileController"]');
  if (!window.angular || !el) {
    log("Halaman Profile belum termuat penuh. Tunggu sebentar lalu klik lagi.", "#c0392b");
    return;
  }
  /* Form SSCASN dibuat dengan AngularJS; "s" adalah data form di halaman itu */
  var s = angular.element(el).scope();
  if (!s || !s.data || s.loadingBiodata) {
    log("Data profil belum termuat. Tunggu sebentar lalu klik lagi.", "#c0392b");
    return;
  }

  /* ---------- Alat bantu ---------- */
  /* Mengubah isian form lalu meminta halaman memperbarui tampilannya */
  function terapkan(fn) {
    if (s.$root.$$phase) { fn(); } else { s.$apply(fn); }
  }
  function jeda(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  /* Menunggu daftar wilayah selesai dimuat oleh SSCASN (maks. 20 detik) */
  async function tunggu(cek, nama, batasMs) {
    var mulai = Date.now();
    batasMs = batasMs || 20000;
    while (Date.now() - mulai < batasMs) {
      try { if (cek()) return true; } catch (e) {}
      await jeda(150);
    }
    throw new Error("Terlalu lama menunggu daftar " + nama + " dimuat.");
  }
  function ada(x) { return x != null && String(x).trim() !== ""; }
  function norm(x) { return String(x == null ? "" : x).toUpperCase().replace(/\s+/g, " ").trim(); }
  function dasar(x) { return norm(x).replace(/\s*\(.*?\)\s*/g, " ").replace(/^(KABUPATEN|KAB\.?|KOTA)\s+/, "").trim(); }
  function namaItem(it) {
    if (it == null) return "";
    if (typeof it !== "object") return it;
    return it.nama != null ? it.nama : (it.name != null ? it.name : (it.label != null ? it.label : ""));
  }
  /* Mencari nama di daftar SSCASN: cocok persis dulu, lalu cocok tanpa "(KAB)"/"(KOTA)" bila hanya ada satu */
  function cari(daftar, target) {
    daftar = daftar || [];
    var t = norm(target), b = dasar(target), i, kandidat = [];
    for (i = 0; i < daftar.length; i++) if (norm(namaItem(daftar[i])) === t) return { item: daftar[i] };
    for (i = 0; i < daftar.length; i++) if (dasar(namaItem(daftar[i])) === b) kandidat.push(daftar[i]);
    if (kandidat.length === 1) return { item: kandidat[0] };
    if (kandidat.length > 1) {
      var jenis = /KOTA/.test(t) ? "KOTA" : (/KAB/.test(t) ? "KAB" : "");
      var saring = kandidat.filter(function (x) { return jenis && norm(namaItem(x)).indexOf(jenis) >= 0; });
      if (saring.length === 1) return { item: saring[0] };
      return { ganda: kandidat.map(namaItem) };
    }
    return {};
  }
  function pilihWajib(daftar, target, nama) {
    var h = cari(daftar, target);
    if (h.item) return h.item;
    if (h.ganda) throw new Error("\"" + target + "\" cocok dengan beberapa pilihan " + nama + ": " + h.ganda.join(", ") + ". Buat ulang tombolnya.");
    throw new Error("\"" + target + "\" tidak ditemukan di daftar " + nama + ".");
  }

  /* Memilih kecamatan & kelurahan; bila tidak ada di daftar, diisi di kolom manual */
  async function isiKecKel(jenis, kec, kel) {
    var K = jenis === "Ktp" ? { kecL: "kecamatanKtps", kelL: "kelurahanKtps", kecLoad: "kecamatanKtp", kelLoad: "kelurahanKtp",
                                kecId: "alamatKtpKecamatanId", kelId: "alamatKtpKelurahanId", kecTx: "alamatKtpKecamatan", kelTx: "alamatKtpKelurahan", label: "KTP" }
                            : { kecL: "kecamatanDomisilis", kelL: "kelurahanDomisilis", kecLoad: "kecamatanDomisili", kelLoad: "kelurahanDomisili",
                                kecId: "alamatDomisiliKecamatanId", kelId: "alamatDomisiliKelurahanId", kecTx: "alamatDomisiliKecamatan", kelTx: "alamatDomisiliKelurahan", label: "domisili" };
    if (!ada(kec)) return "";
    await tunggu(function () { return !s.loading[K.kecLoad]; }, "kecamatan " + K.label);
    var hk = cari(s[K.kecL], kec);
    if (!hk.item) {
      terapkan(function () { s.data[K.kecId] = null; });
      terapkan(function () { s.data[K.kecTx] = norm(kec); if (ada(kel)) s.data[K.kelTx] = norm(kel); });
      return norm(kec) + " / " + (ada(kel) ? norm(kel) : "-") + " (tidak ada di daftar, diisi manual)";
    }
    terapkan(function () { s.data[K.kecId] = null; });
    terapkan(function () { s.data[K.kecId] = hk.item; });
    terapkan(function () { s.data[K.kecTx] = namaItem(hk.item); });
    if (!ada(kel)) return namaItem(hk.item);
    await tunggu(function () { return !s.loading[K.kelLoad]; }, "kelurahan " + K.label);
    var hl = cari(s[K.kelL], kel);
    if (!hl.item) {
      terapkan(function () { s.data[K.kelId] = null; s.data[K.kelTx] = norm(kel); });
      return namaItem(hk.item) + " / " + norm(kel) + " (kelurahan tidak ada di daftar, diisi manual)";
    }
    terapkan(function () { s.data[K.kelId] = hl.item; s.data[K.kelTx] = namaItem(hl.item); });
    return namaItem(hk.item) + " / " + namaItem(hl.item);
  }

  var LABEL = { namaIjazah: "Nama Sesuai Ijazah", gelarDepan: "Gelar Depan", gelarBelakang: "Gelar Belakang", tempatLahirIjazah: "Tempat Lahir Ijazah",
    tempatLahirKTP: "Tempat Lahir KTP", jenisDisabilitas: "Jenis Disabilitas", linkDisabilitas: "Link Video Disabilitas", agama: "Agama",
    statusPerkawinan: "Status Perkawinan", jenisKelamin: "Jenis Kelamin", noTelp: "No. Telepon", noHp: "No. Ponsel", email: "Email",
    alamatKtp: "Alamat KTP", alamatKtpProvinsi: "Provinsi KTP", alamatKtpKabupaten: "Kab/Kota KTP", alamatDomisili: "Alamat Domisili",
    alamatDomisiliProvinsi: "Provinsi Domisili", alamatDomisiliKabupaten: "Kab/Kota Domisili" };

  try {
    /* 1. Buka form ubah biodata bila belum terbuka */
    if (s.biodataMode !== "edit") {
      terapkan(function () { s.ubahBiodata(); });
      log("• Form Ubah Biodata dibuka");
    }

    /* 2. Isian biasa; yang dikosongkan di halaman pembuat dibiarkan apa adanya */
    var disab = null;
    if (ada(D.jenisDisabilitas)) {
      disab = cari(s.jenisDisabilitases, D.jenisDisabilitas).item || null;
      if (!disab && /^NON/i.test(D.jenisDisabilitas)) (s.jenisDisabilitases || []).forEach(function (x) { if (x && String(x.id) === "0") disab = x; });
      if (!disab) log("Jenis disabilitas \"" + D.jenisDisabilitas + "\" tidak ditemukan, pilih manual.", "#c0392b");
    }
    terapkan(function () {
      if (ada(D.gelarDepan)) s.data.gelarDepan = D.gelarDepan;
      if (ada(D.gelarBelakang)) s.data.gelarBelakang = D.gelarBelakang;
      if (disab) s.data.jenisDisabilitas = disab;
      if (ada(D.agama)) s.data.agama = String(D.agama);
      if (ada(D.statusPerkawinan)) s.data.statusPerkawinan = String(D.statusPerkawinan);
      if (ada(D.noTelp)) s.data.noTelp = D.noTelp;
      if (ada(D.noHp)) s.data.noHp = D.noHp;
      if (ada(D.alamatKtp)) s.data.alamatKtp = D.alamatKtp;
      if (D.samaKtp && ada(D.alamatKtp)) s.data.alamatDomisili = D.alamatKtp;
      else if (ada(D.alamatDomisili)) s.data.alamatDomisili = D.alamatDomisili;
    });
    log("• Isian umum terisi");

    /* 3. Alamat KTP: provinsi & kab/kota sudah dikunci Dukcapil, jadi hanya kecamatan & kelurahan */
    if (ada(D.ktpKecamatan)) {
      if (!s.data.alamatKtpKabupaten) {
        log("Kab/Kota KTP di akun masih kosong, kecamatan & kelurahan KTP diisi manual.", "#c0392b");
      } else {
        log("• Alamat KTP: " + (await isiKecKel("Ktp", D.ktpKecamatan, D.ktpKelurahan)));
      }
    }

    /* 4. Alamat domisili: negara -> provinsi -> kab/kota -> kecamatan -> kelurahan */
    var dom = D.samaKtp ? {
      provinsi: namaItem(s.data.alamatKtpProvinsi), kabupaten: namaItem(s.data.alamatKtpKabupaten),
      kecamatan: D.ktpKecamatan, kelurahan: D.ktpKelurahan
    } : { provinsi: D.domProvinsi, kabupaten: D.domKabupaten, kecamatan: D.domKecamatan, kelurahan: D.domKelurahan };
    if (ada(dom.provinsi)) {
      terapkan(function () { s.negaraDomisili = null; });
      terapkan(function () { s.negaraDomisili = "P"; });
      await tunggu(function () { return !s.loading.provinsi && s.provinsis && s.provinsis.length; }, "provinsi domisili");
      var pv = pilihWajib(s.provinsis, dom.provinsi, "provinsi domisili");
      terapkan(function () { s.data.alamatDomisiliProvinsi = pv; });
      var ket = namaItem(pv);
      if (ada(dom.kabupaten)) {
        await tunggu(function () { return !s.loading.kabupaten && s.kabupatens && s.kabupatens.length; }, "kab/kota domisili");
        await jeda(200);
        await tunggu(function () { return !s.loading.kabupaten; }, "kab/kota domisili");
        var kb = pilihWajib(s.kabupatens, dom.kabupaten, "kab/kota domisili");
        terapkan(function () { s.data.alamatDomisiliKabupaten = kb; });
        ket += " / " + namaItem(kb);
        if (ada(dom.kecamatan)) ket += " / " + (await isiKecKel("Domisili", dom.kecamatan, dom.kelurahan));
      }
      log("• Alamat domisili: " + ket);
    }

    /* 5. Periksa kolom wajib yang masih kosong */
    await jeda(300);
    terapkan(function () {});
    var f = s.biodataForm, kosong = [];
    if (f && f.$error && f.$error.required) {
      f.$error.required.forEach(function (x) { if (x && x.$name) kosong.push(LABEL[x.$name] || x.$name); });
    }
    if (kosong.length) {
      log("Masih kosong: " + kosong.join(", ") + ". Isi manual sebelum menyimpan.", "#c0392b");
    } else {
      log(["Semua kolom terisi. Periksa sebentar, lalu klik ", { b: "Simpan Biodata" }, " manual."], "#1e8449");
      logHapus();
    }
    var btn = document.querySelector('[ng-click="simpanBiodata()"]');
    if (btn) btn.scrollIntoView({ behavior: "smooth", block: "center" });
  } catch (err) {
    log("Berhenti: " + (err && err.message ? err.message : err), "#c0392b");
    log("Isi sisanya secara manual, atau klik tombol favorit/bookmark ini sekali lagi.");
  }

  /* ---------- Pemantau: saat ANDA menekan Simpan Biodata, tampilkan jawaban server di panel ----------
   * Hanya membaca jawaban SSCASN untuk permintaan simpan biodata, lalu menuliskannya di panel.
   * Tidak mengirim apa pun ke mana pun. Hilang begitu halaman ditutup atau dimuat ulang. */
  if (!window.__sscasnPantau) {
    window.__sscasnPantau = true;
    var asliOpen = XMLHttpRequest.prototype.open, asliSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (m, u) { this.__m = m; this.__u = String(u || ""); return asliOpen.apply(this, arguments); };
    XMLHttpRequest.prototype.send = function () {
      var x = this;
      if (/post/i.test(x.__m || "") && /profile\/biodata(\?|$)/.test(x.__u)) {
        var t0 = Date.now();
        x.addEventListener("loadend", function () {
          var st = x.status, url = x.responseURL || "", tipe = "", teks = "";
          try { tipe = x.getResponseHeader("content-type") || ""; } catch (e) {}
          try { teks = String(x.responseText || ""); } catch (e) {}
          var json = null;
          try { json = JSON.parse(teks); } catch (e) {}
          var potong = teks.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ")
            .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 300);
          var jam = new Date().toLocaleTimeString("id-ID");
          log("— Hasil Simpan (" + jam + ", " + (Date.now() - t0) + " ms) —", "#1f6fa8");
          log("Status HTTP: " + st + (tipe ? " | " + tipe.split(";")[0] : ""));
          if (url) log("Alamat akhir: " + url.replace(/^https?:\/\/[^/]+/, ""));
          if (json && json.success) {
            log("BERHASIL: biodata tersimpan.", "#1e8449");
            logHapus();
          } else if (json) {
            log("Ditolak dengan pesan: " + (json.message || JSON.stringify(json).slice(0, 200)), "#c0392b");
          } else if (st === 0) {
            log("Tidak ada jawaban server (koneksi putus / waktu habis).", "#c0392b");
          } else if (st === 401 || st === 403) {
            log("Server menolak (" + st + "). Penyebabnya bisa sesi, token keamanan, atau firewall.", "#c0392b");
          } else if (/\/login/.test(url)) {
            log("Server mengalihkan ke halaman login: server tidak mengenali sesi Anda.", "#c0392b");
          } else {
            log("Server mengirim halaman, bukan data. Kemungkinan diblokir firewall situs.", "#c0392b");
          }
          if (!json && potong) log("Isi jawaban: " + potong);
          if (!(json && json.success)) log("Simpan screenshot panel ini. Berguna saat melapor ke helpdesk SSCASN.");
        });
      }
      return asliSend.apply(this, arguments);
    };
  }
  log("(Pemantau Simpan aktif: hasil Simpan Biodata akan muncul di panel ini.)", "#777");
})();

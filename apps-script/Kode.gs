/* Pusat Pengajaran SMKS Sentosa — server (Google Apps Script + Google Sheets).
   Cara pasang ada di PANDUAN.md.
   JANGAN menaruh sandi, kunci, atau data siswa di file ini (repo bersifat publik).
   Semua rahasia disimpan di Script Properties dan dibuat otomatis oleh pasang(). */

const VERSI = '2';
const LEMBAR = {
  Kelas: ['id', 'nama', 'tingkat', 'mapel', 'hadiahMpi'],
  Siswa: ['id', 'nama', 'login', 'kelas', 'garam', 'hash', 'aktif', 'karakter', 'dibuat', 'terakhir', 'pakai'],
  Sesi: ['token', 'peran', 'pengguna', 'dibuat', 'kadaluarsa'],
  Buka: ['kelas', 'mpi', 'waktu'],
  Kemajuan: ['siswa', 'mpi', 'waktu'],
  Box: ['id', 'siswa', 'kat', 'tingkat', 'alasan', 'sumber', 'dibuat', 'dibuka', 'item']
};
/* Jumlah bentuk item per kategori per tingkat (tiap bentuk punya 3 varian warna).
   Saat ada item baru di folder item/, naikkan angkanya di sini. */
const ITEM_JUMLAH = {
  kostum: { P: 20, S: 20, E: 20 },
  aksesoris: { P: 20, S: 20, E: 20 },
  pet: { P: 20, S: 20, E: 20 }
};
const ITEM_VARIAN = 3;
const KATEGORI = ['kostum', 'aksesoris', 'pet'];
const TINGKAT = ['P', 'S', 'E'];
const KELAS_AWAL = [
  ['x-far', 'X FAR', 'X', 'kka-x'],
  ['x-kep', 'X KEP', 'X', 'kka-x'],
  ['x-pplg', 'X PPLG', 'X', 'pplg-x-pbo,pplg-x-dunia-kerja,pplg-x-proses-bisnis'],
  ['xi-far', 'XI FAR', 'XI', 'ti-xi'],
  ['xi-kep', 'XI KEP', 'XI', 'ti-xi'],
  ['xii-far', 'XII FAR', 'XII', 'ti-xii'],
  ['xii-kep', 'XII KEP', 'XII', 'ti-xii']
];
const UMUR_SESI_HARI = 180;
const BATAS_KARAKTER = { kulit: 5, rambut: 11, warnaRambut: 7, ekspresi: 7, baju: 5, warnaBaju: 9, bawah: 5 };

/* ================= Jalankan dari editor ================= */

/** Jalankan SEKALI setelah menempel kode: membuat lembar, kelas, dan kode pasang guru (lihat Log eksekusi). */
function pasang() {
  const p = PropertiesService.getScriptProperties();
  let ss = null;
  try { ss = buku(); } catch (e) { ss = null; }
  if (!ss) {
    // Proyek Apps Script berdiri sendiri: buat Google Sheet data baru di Drive guru.
    ss = SpreadsheetApp.create('Pusat Pengajaran - Data');
    p.setProperty('SHEET_ID', ss.getId());
    ss.getSheets()[0].setName(Object.keys(LEMBAR)[0]);
    Logger.log('Google Sheet data dibuat: ' + ss.getUrl() + '  (JANGAN dibagikan ke siapa pun)');
  }
  _buku = ss;
  siapkanData();
  if (!p.getProperty('RAHASIA')) p.setProperty('RAHASIA', acak(48));
  if (!p.getProperty('GURU_HASH')) {
    const kode = acakKode(8);
    p.setProperty('KODE_PASANG', kode);
    Logger.log('KODE PASANG GURU: ' + kode + '  → pakai sekali di web (Masuk sebagai Guru → Pertama kali) untuk membuat sandi guru.');
  } else {
    Logger.log('Sudah terpasang. Sandi guru sudah ada. Sheet data: ' + ss.getUrl());
  }
}

/** Jalankan bila guru lupa sandi: sandi lama dihapus, kode pasang baru muncul di Log. */
function lupaSandiGuru() {
  const p = PropertiesService.getScriptProperties();
  p.deleteProperty('GURU_HASH');
  p.deleteProperty('GURU_GARAM');
  const kode = acakKode(8);
  p.setProperty('KODE_PASANG', kode);
  hapusSesiPengguna('guru');
  Logger.log('KODE PASANG GURU BARU: ' + kode);
}

/* ================= Pintu masuk web ================= */

function doGet() {
  return ContentService.createTextOutput('Server Pusat Pengajaran aktif (versi ' + VERSI + ').');
}

function doPost(e) {
  let hasil;
  try {
    const q = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (PropertiesService.getScriptProperties().getProperty('VERSI_DATA') !== VERSI) kunci(siapkanData);
    const a = AKSI[q.aksi];
    if (!a) throw galat('Aksi tidak dikenal.');
    const sesi = a.peran === 'umum' ? null : cekSesi(q.token, a.peran);
    hasil = Object.assign({ ok: true }, a.jalan(q.data || {}, sesi, q.token) || {});
  } catch (err) {
    hasil = { ok: false, pesan: err.pengguna ? err.message : 'Terjadi kesalahan di server. Coba lagi.', kode: err.kode || '' };
    if (!err.pengguna) console.error(err && err.stack || err);
  }
  return ContentService.createTextOutput(JSON.stringify(hasil)).setMimeType(ContentService.MimeType.JSON);
}

/* ================= Aksi ================= */

const AKSI = {
  /* ---- umum (belum masuk) ---- */
  cekNama: { peran: 'umum', jalan: function (d) {
    const login = normalNama(d.nama);
    if (!login) throw galat('Tulis nama lengkapmu.');
    const s = cariSiswaLogin(login);
    if (!s) return { status: 'tidak_ada' };
    return { status: aktif(s) ? 'aktif' : 'baru', nama: s.nama };
  } },

  aktifkan: { peran: 'umum', jalan: function (d) {
    const login = normalNama(d.nama);
    cekSandiBaru(d.sandi);
    return kunci(function () {
      const s = cariSiswaLogin(login);
      if (!s) throw galat('Nama tidak ditemukan. Periksa ejaan atau tanya guru.');
      if (aktif(s)) throw galat('Akun ini sudah punya sandi. Masuk dengan sandimu, atau minta guru mengatur ulang.', 'sudah_aktif');
      s.garam = acak(16);
      s.hash = hashSandi(d.sandi, s.garam);
      s.aktif = true;
      s.terakhir = Date.now();
      tulisBaris('Siswa', s);
      return { token: buatSesi('siswa', s.id) };
    });
  } },

  masuk: { peran: 'umum', jalan: function (d) {
    const login = normalNama(d.nama);
    cekBatas('s:' + login);
    const s = cariSiswaLogin(login);
    if (!s) throw galat('Nama tidak ditemukan. Periksa ejaan atau tanya guru.');
    if (!aktif(s)) throw galat('Kamu belum membuat sandi.', 'belum_aktif');
    if (!samaAman(hashSandi(String(d.sandi || ''), s.garam), s.hash)) {
      catatGagal('s:' + login);
      throw galat('Sandi salah. Coba lagi.');
    }
    return { token: buatSesi('siswa', s.id) };
  } },

  masukGuru: { peran: 'umum', jalan: function (d) {
    cekBatas('guru');
    const p = PropertiesService.getScriptProperties();
    const h = p.getProperty('GURU_HASH');
    if (!h) throw galat('Sandi guru belum dibuat. Pilih "Pertama kali".', 'perlu_pasang');
    if (!samaAman(hashSandi(String(d.sandi || ''), p.getProperty('GURU_GARAM')), h)) {
      catatGagal('guru');
      throw galat('Sandi guru salah.');
    }
    return { token: buatSesi('guru', 'guru') };
  } },

  pasangGuru: { peran: 'umum', jalan: function (d) {
    cekBatas('pasang');
    cekSandiBaru(d.sandi, 8);
    const p = PropertiesService.getScriptProperties();
    if (p.getProperty('GURU_HASH')) throw galat('Sandi guru sudah dibuat. Silakan masuk.');
    const kode = p.getProperty('KODE_PASANG');
    if (!kode || String(d.kode || '').trim().toUpperCase() !== kode) {
      catatGagal('pasang');
      throw galat('Kode pasang salah. Lihat Log eksekusi fungsi pasang() di Apps Script.');
    }
    const garam = acak(16);
    p.setProperty('GURU_GARAM', garam);
    p.setProperty('GURU_HASH', hashSandi(d.sandi, garam));
    p.deleteProperty('KODE_PASANG');
    return { token: buatSesi('guru', 'guru') };
  } },

  /* ---- siapa pun yang sudah masuk ---- */
  keluar: { peran: 'semua', jalan: function (d, sesi, token) {
    kunci(function () {
      const r = baca('Sesi').filter(function (x) { return x.token === token; });
      r.reverse().forEach(function (x) { lembar('Sesi').deleteRow(x._baris); });
    });
    CacheService.getScriptCache().remove('sesi:' + token);
    return {};
  } },

  saya: { peran: 'semua', jalan: function (d, sesi) {
    const kelas = baca('Kelas').map(kelasPublik);
    if (sesi.peran === 'guru') return { peran: 'guru', nama: 'Guru', kelas: kelas };
    const s = siswaSesi(sesi);
    const ids = daftarKelas(s);
    return {
      peran: 'siswa', id: s.id, nama: s.nama,
      kelas: kelas.filter(function (k) { return ids.indexOf(k.id) >= 0; }),
      karakter: s.karakter ? JSON.parse(s.karakter) : null,
      pakai: bacaPakai(s)
    };
  } },

  /* ---- siswa ---- */
  simpanKarakter: { peran: 'siswa', jalan: function (d, sesi) {
    const k = {};
    Object.keys(BATAS_KARAKTER).forEach(function (n) {
      const v = Math.floor(Number(d[n]));
      if (!(v >= 0 && v <= BATAS_KARAKTER[n])) throw galat('Pilihan karakter tidak valid.');
      k[n] = v;
    });
    return kunci(function () {
      const s = siswaSesi(sesi);
      s.karakter = JSON.stringify(k);
      tulisBaris('Siswa', s);
      return { karakter: k };
    });
  } },

  belajar: { peran: 'siswa', jalan: function (d, sesi) {
    const s = siswaSesi(sesi);
    const ids = daftarKelas(s);
    const buka = {};
    baca('Buka').forEach(function (b) {
      if (ids.indexOf(b.kelas) >= 0) buka[b.mpi] = Math.max(buka[b.mpi] || 0, Number(b.waktu) || 0);
    });
    const selesai = baca('Kemajuan').filter(function (x) { return x.siswa === s.id; }).map(function (x) { return x.mpi; });
    const boxBaru = baca('Box').filter(function (b) { return b.siswa === s.id && !b.dibuka; }).length;
    return { buka: buka, selesai: selesai, boxBaru: boxBaru };
  } },

  mpiSelesai: { peran: 'siswa', jalan: function (d, sesi) {
    const mpi = String(d.mpi || '');
    return kunci(function () {
      const s = siswaSesi(sesi);
      const ids = daftarKelas(s);
      const dibuka = baca('Buka').filter(function (b) { return b.mpi === mpi && ids.indexOf(b.kelas) >= 0; })[0];
      if (!dibuka) throw galat('MPI ini belum dibuka guru untuk kelasmu.');
      const ada = baca('Kemajuan').some(function (x) { return x.siswa === s.id && x.mpi === mpi; });
      if (ada) return { tersimpan: true, box: null };
      tambahBaris('Kemajuan', { siswa: s.id, mpi: mpi, waktu: Date.now() });
      /* MPI selesai pertama kali = 1 box, jenisnya sesuai pengaturan guru untuk kelas itu */
      const k = cariKelas(baca('Kelas'), dibuka.kelas);
      const h = aturanHadiah(k);
      const b = buatBox(s.id, h.kat, h.tingkat, 'MPI selesai: Pertemuan ' + Number(mpi.split('/p')[1]), 'mpi:' + mpi);
      tambahBaris('Box', b);
      return { tersimpan: true, box: { kat: b.kat, tingkat: b.tingkat } };
    });
  } },

  hadiah: { peran: 'siswa', jalan: function (d, sesi) {
    const s = siswaSesi(sesi);
    const box = baca('Box').filter(function (b) { return b.siswa === s.id; });
    return {
      box: box.filter(function (b) { return !b.dibuka; }).map(function (b) {
        return { id: b.id, kat: b.kat, tingkat: b.tingkat, alasan: b.alasan, dibuat: Number(b.dibuat) || 0 };
      }).sort(function (a, b) { return b.dibuat - a.dibuat; }),
      koleksi: box.filter(function (b) { return b.dibuka && b.item; }).map(function (b) { return String(b.item); }),
      pakai: bacaPakai(s)
    };
  } },

  bukaBox: { peran: 'siswa', jalan: function (d, sesi) {
    return kunci(function () {
      const s = siswaSesi(sesi);
      const semua = baca('Box').filter(function (b) { return b.siswa === s.id; });
      const b = semua.filter(function (x) { return x.id === d.id; })[0];
      if (!b) throw galat('Box tidak ditemukan.');
      if (b.dibuka) return { item: b.item ? String(b.item) : null, sudah: true };
      const punya = {};
      semua.forEach(function (x) { if (x.item) punya[String(x.item)] = 1; });
      const calon = daftarItem(b.kat, b.tingkat).filter(function (x) { return !punya[x]; });
      /* semua item di box ini sudah dimiliki: box disimpan sampai ada item baru */
      if (!calon.length) return { habis: true };
      b.item = calon[Math.floor(Math.random() * calon.length)];
      b.dibuka = Date.now();
      tulisBaris('Box', b);
      return { item: b.item };
    });
  } },

  simpanPakai: { peran: 'siswa', jalan: function (d, sesi) {
    return kunci(function () {
      const s = siswaSesi(sesi);
      const punya = {};
      baca('Box').forEach(function (b) { if (b.siswa === s.id && b.item) punya[String(b.item)] = 1; });
      const cek = function (x, kat) {
        if (x === null || x === undefined || x === '') return null;
        x = String(x);
        if (!punya[x] || x.charAt(0) !== kat.charAt(0)) throw galat('Ada item yang belum kamu miliki.');
        return x;
      };
      const aks = [];
      (Array.isArray(d.aksesoris) ? d.aksesoris : []).slice(0, 3).forEach(function (x) {
        x = cek(x, 'aksesoris');
        if (x && aks.indexOf(x) < 0) aks.push(x);
      });
      const pk = { kostum: cek(d.kostum, 'kostum'), aksesoris: aks, pet: cek(d.pet, 'pet') };
      s.pakai = JSON.stringify(pk);
      tulisBaris('Siswa', s);
      return { pakai: pk };
    });
  } },

  /* ---- guru ---- */
  ringkasan: { peran: 'guru', jalan: function () {
    const siswa = baca('Siswa'), buka = baca('Buka');
    return { kelas: baca('Kelas').map(function (k) {
      const anggota = siswa.filter(function (s) { return daftarKelas(s).indexOf(k.id) >= 0; });
      return Object.assign(kelasPublik(k), {
        jumlah: anggota.length,
        aktif: anggota.filter(aktif).length,
        dibuka: buka.filter(function (b) { return b.kelas === k.id; }).length
      });
    }) };
  } },

  daftarSiswa: { peran: 'guru', jalan: function (d) {
    const kelas = baca('Kelas'), k = cariKelas(kelas, d.kelas);
    const nama = {}; kelas.forEach(function (x) { nama[x.id] = x.nama; });
    const siswa = baca('Siswa').filter(function (s) { return daftarKelas(s).indexOf(k.id) >= 0; })
      .map(function (s) {
        return { id: s.id, nama: s.nama, aktif: aktif(s),
          kelasLain: daftarKelas(s).filter(function (x) { return x !== k.id; }).map(function (x) { return nama[x] || x; }) };
      })
      .sort(function (a, b) { return a.nama < b.nama ? -1 : 1; });
    return { siswa: siswa };
  } },

  cekImpor: { peran: 'guru', jalan: function (d) {
    const kelas = baca('Kelas'), k = cariKelas(kelas, d.kelas);
    const namaKelas = {}; kelas.forEach(function (x) { namaKelas[x.id] = x.nama; });
    const siswa = baca('Siswa'), lihat = {};
    const hasil = [];
    (d.nama || []).forEach(function (n) {
      const login = normalNama(n);
      if (!login || lihat[login]) return;
      lihat[login] = 1;
      const ada = siswa.filter(function (s) { return s.login === login; });
      hasil.push({
        nama: login,
        diKelas: ada.some(function (s) { return daftarKelas(s).indexOf(k.id) >= 0; }),
        ada: ada.map(function (s) { return { id: s.id, kelas: daftarKelas(s).map(function (x) { return namaKelas[x] || x; }) }; })
      });
    });
    if (hasil.length > 200) throw galat('Paling banyak 200 nama sekali tambah.');
    return { hasil: hasil };
  } },

  imporSiswa: { peran: 'guru', jalan: function (d) {
    return kunci(function () {
      const k = cariKelas(baca('Kelas'), d.kelas);
      const siswa = baca('Siswa');
      let baru = 0, gabung = 0;
      (d.data || []).slice(0, 200).forEach(function (x) {
        if (x.mode === 'sama') {
          const s = siswa.filter(function (y) { return y.id === x.id; })[0];
          if (!s) return;
          const ks = daftarKelas(s);
          if (ks.indexOf(k.id) < 0) { ks.push(k.id); s.kelas = ks.join(','); tulisBaris('Siswa', s); gabung++; }
          return;
        }
        let login = normalNama(x.nama);
        if (!login) return;
        if (siswa.some(function (y) { return y.login === login; })) {
          let i = 2;
          while (siswa.some(function (y) { return y.login === login + ' ' + i; })) i++;
          login = login + ' ' + i;
        }
        const s = { id: 's' + acak(10), nama: login, login: login, kelas: k.id, garam: '', hash: '', aktif: false, karakter: '', dibuat: Date.now(), terakhir: '' };
        tambahBaris('Siswa', s);
        siswa.push(s);
        baru++;
      });
      return { baru: baru, gabung: gabung };
    });
  } },

  aturUlang: { peran: 'guru', jalan: function (d) {
    return kunci(function () {
      const s = baca('Siswa').filter(function (x) { return x.id === d.id; })[0];
      if (!s) throw galat('Siswa tidak ditemukan.');
      s.garam = ''; s.hash = ''; s.aktif = false;
      tulisBaris('Siswa', s);
      hapusSesiPengguna(s.id);
      return { nama: s.nama };
    });
  } },

  hapusSiswa: { peran: 'guru', jalan: function (d) {
    return kunci(function () {
      const s = baca('Siswa').filter(function (x) { return x.id === d.id; })[0];
      if (!s) throw galat('Siswa tidak ditemukan.');
      const ks = daftarKelas(s).filter(function (x) { return x !== d.kelas; });
      if (ks.length) { s.kelas = ks.join(','); tulisBaris('Siswa', s); return { dihapus: false }; }
      lembar('Siswa').deleteRow(s._baris);
      hapusSesiPengguna(s.id);
      return { dihapus: true };
    });
  } },

  daftarBuka: { peran: 'guru', jalan: function (d) {
    const k = cariKelas(baca('Kelas'), d.kelas);
    const anggota = baca('Siswa').filter(function (s) { return daftarKelas(s).indexOf(k.id) >= 0; }).map(function (s) { return s.id; });
    const selesai = {};
    baca('Kemajuan').forEach(function (x) { if (anggota.indexOf(x.siswa) >= 0) selesai[x.mpi] = (selesai[x.mpi] || 0) + 1; });
    const buka = {};
    baca('Buka').forEach(function (b) { if (b.kelas === k.id) buka[b.mpi] = Number(b.waktu) || 0; });
    return { buka: buka, selesai: selesai, jumlah: anggota.length, hadiah: aturanHadiah(k) };
  } },

  bukaMpi: { peran: 'guru', jalan: function (d) {
    const mpi = String(d.mpi || '');
    if (!/^[a-z0-9-]+\/p\d{2}$/.test(mpi)) throw galat('Kode MPI tidak valid.');
    return kunci(function () {
      const k = cariKelas(baca('Kelas'), d.kelas);
      if (kelasPublik(k).mapel.indexOf(mpi.split('/')[0]) < 0) throw galat('MPI ini bukan mapel kelas ' + k.nama + '.');
      const rows = baca('Buka').filter(function (b) { return b.kelas === k.id && b.mpi === mpi; });
      if (d.buka && !rows.length) tambahBaris('Buka', { kelas: k.id, mpi: mpi, waktu: Date.now() });
      if (!d.buka) rows.reverse().forEach(function (b) { lembar('Buka').deleteRow(b._baris); });
      return { buka: !!d.buka };
    });
  } },

  /* ---- guru: hadiah (misteri box) ---- */
  daftarHadiah: { peran: 'guru', jalan: function (d) {
    const k = cariKelas(baca('Kelas'), d.kelas);
    const anggota = baca('Siswa').filter(function (s) { return daftarKelas(s).indexOf(k.id) >= 0; });
    const ids = {}; anggota.forEach(function (s) { ids[s.id] = 1; });
    const box = baca('Box').filter(function (b) { return ids[b.siswa]; });
    const siswa = anggota.map(function (s) {
      const milik = box.filter(function (b) { return b.siswa === s.id; });
      return { id: s.id, nama: s.nama, aktif: aktif(s),
        belum: milik.filter(function (b) { return !b.dibuka; }).length,
        item: milik.filter(function (b) { return b.item; }).length };
    }).sort(function (a, b) { return a.nama < b.nama ? -1 : 1; });
    const grup = {};
    box.filter(function (b) { return b.sumber === 'guru'; }).forEach(function (b) {
      const kunciG = [b.dibuat, b.kat, b.tingkat, b.alasan].join('|');
      if (!grup[kunciG]) grup[kunciG] = { waktu: Number(b.dibuat) || 0, kat: b.kat, tingkat: b.tingkat, alasan: b.alasan, jumlah: 0 };
      grup[kunciG].jumlah++;
    });
    const riwayat = Object.keys(grup).map(function (x) { return grup[x]; })
      .sort(function (a, b) { return b.waktu - a.waktu; }).slice(0, 10);
    return { siswa: siswa, riwayat: riwayat, hadiahMpi: aturanHadiah(k) };
  } },

  beriBox: { peran: 'guru', jalan: function (d) {
    const kat = String(d.kat || ''), tingkat = String(d.tingkat || '');
    if (KATEGORI.indexOf(kat) < 0 && kat !== 'acak') throw galat('Pilih kategori box.');
    if (TINGKAT.indexOf(tingkat) < 0) throw galat('Pilih tingkat box.');
    const alasan = bersihTeks(d.alasan, 80);
    if (!alasan) throw galat('Tulis alasan singkat (dilihat siswa).');
    const minta = (Array.isArray(d.siswa) ? d.siswa : []).map(String);
    if (!minta.length) throw galat('Pilih minimal satu siswa.');
    if (minta.length > 300) throw galat('Paling banyak 300 siswa sekali kirim.');
    return kunci(function () {
      const ada = {}; baca('Siswa').forEach(function (s) { ada[s.id] = 1; });
      const now = Date.now(), list = [], lihat = {};
      minta.forEach(function (id) {
        if (!ada[id] || lihat[id]) return;
        lihat[id] = 1;
        const b = buatBox(id, kat, tingkat, alasan, 'guru');
        b.dibuat = now;
        list.push(b);
      });
      tambahBanyak('Box', list);
      return { jumlah: list.length };
    });
  } },

  aturHadiahMpi: { peran: 'guru', jalan: function (d) {
    const kat = String(d.kat || ''), tingkat = String(d.tingkat || '');
    if (KATEGORI.indexOf(kat) < 0 && kat !== 'acak') throw galat('Kategori tidak valid.');
    if (TINGKAT.indexOf(tingkat) < 0) throw galat('Tingkat tidak valid.');
    return kunci(function () {
      const k = cariKelas(baca('Kelas'), d.kelas);
      k.hadiahMpi = kat + ':' + tingkat;
      tulisBaris('Kelas', k);
      return { hadiahMpi: aturanHadiah(k) };
    });
  } }
};

/* ================= Bantuan ================= */

/* Membuat/menambah lembar dan kolom yang belum ada (dipanggil pasang() dan otomatis saat versi kode berubah). */
function siapkanData() {
  const ss = buku();
  if (!ss) throw galat('Data belum dipasang. Jalankan fungsi pasang() di Apps Script.');
  Object.keys(LEMBAR).forEach(function (n) {
    let sh = ss.getSheetByName(n);
    if (!sh) sh = ss.insertSheet(n);
    const h = LEMBAR[n];
    const lama = sh.getLastRow() ? sh.getRange(1, 1, 1, h.length).getValues()[0] : [];
    if (lama.join('|') !== h.join('|')) {
      sh.getRange(1, 1, 1, h.length).setValues([h]);
      sh.setFrozenRows(1);
    }
  });
  const kl = ss.getSheetByName('Kelas');
  if (kl.getLastRow() < 2) kl.getRange(2, 1, KELAS_AWAL.length, 4).setValues(KELAS_AWAL);
  PropertiesService.getScriptProperties().setProperty('VERSI_DATA', VERSI);
}

function galat(pesan, kode) { const e = new Error(pesan); e.pengguna = true; e.kode = kode || ''; return e; }

let _buku = null;
/** Sheet data: dari SHEET_ID (proyek berdiri sendiri) atau Sheet tempat skrip ditempel (Ekstensi). */
function buku() {
  if (_buku) return _buku;
  const id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  _buku = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  return _buku;
}
function lembar(n) {
  const ss = buku();
  if (!ss) throw galat('Data belum dipasang. Jalankan fungsi pasang() di Apps Script.');
  const sh = ss.getSheetByName(n);
  if (!sh) throw galat('Lembar "' + n + '" belum ada. Jalankan fungsi pasang() di Apps Script.');
  return sh;
}
function baca(n) {
  const v = lembar(n).getDataRange().getValues();
  const h = v.shift() || [];
  return v.map(function (r, i) { const o = { _baris: i + 2 }; h.forEach(function (k, j) { o[k] = r[j]; }); return o; });
}
function tulisBaris(n, o) {
  const h = LEMBAR[n];
  lembar(n).getRange(o._baris, 1, 1, h.length).setValues([h.map(function (k) { return o[k] === undefined ? '' : o[k]; })]);
}
function tambahBaris(n, o) {
  lembar(n).appendRow(LEMBAR[n].map(function (k) { return o[k] === undefined ? '' : o[k]; }));
}
function kunci(f) {
  const l = LockService.getScriptLock();
  l.waitLock(20000);
  try { return f(); } finally { l.releaseLock(); }
}

function tambahBanyak(n, list) {
  if (!list.length) return;
  const sh = lembar(n), h = LEMBAR[n];
  sh.getRange(sh.getLastRow() + 1, 1, list.length, h.length)
    .setValues(list.map(function (o) { return h.map(function (k) { return o[k] === undefined ? '' : o[k]; }); }));
}
/** Teks bebas dari pengguna: tanpa karakter kontrol, tidak diawali tanda rumus Sheets. */
function bersihTeks(t, max) {
  return String(t || '').replace(/[\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^[=+\-@]+/, '').trim().slice(0, max || 80);
}
function aturanHadiah(k) {
  const a = String(k.hadiahMpi || '').split(':');
  return { kat: KATEGORI.indexOf(a[0]) >= 0 || a[0] === 'acak' ? a[0] : 'acak', tingkat: TINGKAT.indexOf(a[1]) >= 0 ? a[1] : 'P' };
}
function buatBox(siswa, kat, tingkat, alasan, sumber) {
  if (kat === 'acak') kat = KATEGORI[Math.floor(Math.random() * KATEGORI.length)];
  return { id: 'b' + acak(12), siswa: siswa, kat: kat, tingkat: tingkat, alasan: bersihTeks(alasan, 80), sumber: sumber, dibuat: Date.now(), dibuka: '', item: '' };
}
/** Semua item satu kategori & tingkat, bentuk "k-p-01:0" (huruf kategori, tingkat, nomor bentuk, varian warna). */
function daftarItem(kat, t) {
  const n = (ITEM_JUMLAH[kat] || {})[t] || 0, out = [];
  for (let i = 1; i <= n; i++) for (let v = 0; v < ITEM_VARIAN; v++) out.push(kat.charAt(0) + '-' + t.toLowerCase() + '-' + (i < 10 ? '0' : '') + i + ':' + v);
  return out;
}
function bacaPakai(s) {
  try { const p = JSON.parse(s.pakai || 'null'); if (p) return { kostum: p.kostum || null, aksesoris: p.aksesoris || [], pet: p.pet || null }; } catch (e) {}
  return { kostum: null, aksesoris: [], pet: null };
}

function aktif(s) { return s.aktif === true || String(s.aktif).toUpperCase() === 'TRUE'; }
function daftarKelas(s) { return String(s.kelas || '').split(',').filter(String); }
function kelasPublik(k) { return { id: k.id, nama: k.nama, tingkat: k.tingkat, mapel: String(k.mapel || '').split(',').filter(String) }; }
function cariKelas(list, id) {
  const k = list.filter(function (x) { return x.id === id; })[0];
  if (!k) throw galat('Kelas tidak ditemukan.');
  return k;
}
function cariSiswaLogin(login) { return baca('Siswa').filter(function (s) { return s.login === login; })[0]; }
function siswaSesi(sesi) {
  const s = baca('Siswa').filter(function (x) { return x.id === sesi.pengguna; })[0];
  if (!s) throw galat('Akun tidak ditemukan. Silakan masuk lagi.', 'sesi');
  return s;
}

/** Nama: huruf kapital, hanya huruf/spasi/titik/koma/petik/tanda hubung, tanpa spasi ganda. Mencegah rumus Sheets. */
function normalNama(n) {
  return String(n || '').toUpperCase().replace(/[^A-Z .,'-]/g, ' ').replace(/\s+/g, ' ').replace(/^[^A-Z]+/, '').trim().slice(0, 80);
}
function cekSandiBaru(s, min) {
  s = String(s || '');
  if (s.length < (min || 6)) throw galat('Sandi minimal ' + (min || 6) + ' karakter.');
  if (s.length > 60) throw galat('Sandi terlalu panjang.');
}

function rahasia() {
  const r = PropertiesService.getScriptProperties().getProperty('RAHASIA');
  if (!r) throw galat('Server belum dipasang. Jalankan fungsi pasang() di Apps Script.');
  return r;
}
function hashSandi(sandi, garam) {
  let h = garam + '|' + sandi + '|' + rahasia(), b = [];
  for (let i = 0; i < 300; i++) {
    b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, h, Utilities.Charset.UTF_8);
    h = Utilities.base64Encode(b);
  }
  /* disimpan sebagai heksadesimal agar Sheets tidak pernah membacanya sebagai rumus (+ / =) */
  return b.map(function (x) { return ((x + 256) % 256).toString(16).padStart(2, '0'); }).join('');
}
function samaAman(a, b) {
  a = String(a || ''); b = String(b || '');
  if (!a || a.length !== b.length) return false;
  let x = 0;
  for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return x === 0;
}
function acak(n) {
  let s = '';
  while (s.length < n) s += Utilities.getUuid().replace(/-/g, '');
  return s.slice(0, n);
}
function acakKode(n) {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const u = acak(n * 2);
  let s = '';
  for (let i = 0; i < n; i++) s += A[parseInt(u.substr(i * 2, 2), 16) % A.length];
  return s;
}

/* Batas percobaan: 5 kali salah → tunggu 5 menit. */
function cekBatas(k) {
  const n = Number(CacheService.getScriptCache().get('gagal:' + k) || 0);
  if (n >= 5) throw galat('Terlalu banyak percobaan salah. Tunggu 5 menit lalu coba lagi.');
}
function catatGagal(k) {
  const c = CacheService.getScriptCache();
  c.put('gagal:' + k, String(Number(c.get('gagal:' + k) || 0) + 1), 300);
}

/* Sesi: token acak disimpan di lembar Sesi (dan cache 6 jam agar cepat). */
function buatSesi(peran, pengguna) {
  const token = acak(48);
  const now = Date.now();
  tambahBaris('Sesi', { token: token, peran: peran, pengguna: pengguna, dibuat: now, kadaluarsa: now + UMUR_SESI_HARI * 864e5 });
  CacheService.getScriptCache().put('sesi:' + token, JSON.stringify({ peran: peran, pengguna: pengguna }), 21600);
  return token;
}
function cekSesi(token, peran) {
  if (!token) throw galat('Silakan masuk dulu.', 'sesi');
  const c = CacheService.getScriptCache();
  let s = c.get('sesi:' + token);
  if (s) s = JSON.parse(s);
  else {
    const r = baca('Sesi').filter(function (x) { return x.token === token; })[0];
    if (!r || Number(r.kadaluarsa) < Date.now()) throw galat('Sesi berakhir. Silakan masuk lagi.', 'sesi');
    s = { peran: r.peran, pengguna: r.pengguna };
    c.put('sesi:' + token, JSON.stringify(s), 21600);
  }
  if (peran !== 'semua' && s.peran !== peran) throw galat('Tidak diizinkan.');
  return s;
}
function hapusSesiPengguna(id) {
  const c = CacheService.getScriptCache();
  const rows = baca('Sesi').filter(function (x) { return x.pengguna === id; });
  rows.reverse().forEach(function (x) { c.remove('sesi:' + x.token); lembar('Sesi').deleteRow(x._baris); });
}

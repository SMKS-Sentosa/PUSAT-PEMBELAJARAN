/* Pusat Pengajaran SMKS Sentosa — halaman web (satu halaman, rute lewat #).
   Siswa: #beranda #belajar #koleksi #karakter #akun   Guru: #g #g-kelas?id=..&tab=siswa|mpi #g-hadiah?kelas=.. #g-akun
   Data lewat API (api.js) ke Apps Script. */
(function () {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IK = {
  rumah: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>',
  buku: '<path d="M3 5.5C5.5 4 9 4 12 6c3-2 6.5-2 9-.5V19c-2.5-1.5-6-1.5-9 .5-3-2-6.5-2-9-.5Z"/><path d="M12 6v13.5"/>',
  tugas: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 12l2 2 4-4M9 17h6"/>',
  ujian: '<path d="M12 3v3M5 21h14M7 21V10l5-4 5 4v11M10 21v-4h4v4"/>',
  bintang: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>',
  kalender: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  orang: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  kunci: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  cek: '<path d="m5 12 5 5 9-10"/>',
  kiri: '<path d="m15 18-6-6 6-6"/>',
  mata: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  mataT: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.7 8.4 2 12 2 12s3.5 7 10 7a9.9 9.9 0 0 0 4.4-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  tambah: '<path d="M12 5v14M5 12h14"/>',
  kelas: '<path d="M3 21V8l9-5 9 5v13"/><path d="M9 21v-6h6v6M3 21h18"/>',
  keluar: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3"/>',
  pensil: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  hadiah: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 7.5 4 9 8 12 8Zm0 0s1.5-5 4.5-4S15 8 12 8Z"/>',
  lagi: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'
};
const ik = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IK[n]}</svg>`;

let SAYA = null, BELAJAR = null;

function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('on'), 2600); }
function rute() { const [h, q] = location.hash.slice(1).split('?'); return { hal: h || '', p: new URLSearchParams(q || '') }; }
function ke(h) { if (location.hash === '#' + h) jalankan(); else location.hash = h; }
const muat = (t = 'Memuat…') => `<div class="muat" style="min-height:40vh;background:none"><span class="putar"></span>${t}</div>`;
const namaPanggil = n => { const w = String(n || '').split(' ')[0] || ''; return w.charAt(0) + w.slice(1).toLowerCase(); };
const tingkatSaya = () => (SAYA.kelas[0] || {}).tingkat || 'X';

/* ================= mulai ================= */
async function mulai() {
  ITEM.pasangCSS();
  if (!API.token()) return halMasuk();
  try { SAYA = await API.panggil('saya'); }
  catch (e) {
    if (!API.token()) return halMasuk(e.message);
    app.innerHTML = `<div class="masuk"><div class="kartu"><h1>Belum tersambung</h1><p class="sub">${esc(e.message)}</p><button class="tb penuh" id="ulang">Coba lagi</button><p style="text-align:center"><button class="teks" id="klr">Keluar</button></p></div></div>`;
    $('#ulang').onclick = mulai; $('#klr').onclick = () => { API.simpanToken(null); halMasuk(); };
    return;
  }
  jalankan();
}
window.addEventListener('hashchange', () => { if (SAYA) jalankan(); });

function jalankan() {
  const r = rute();
  if (SAYA.peran === 'guru') {
    const H = { g: halGuruBeranda, 'g-kelas': halGuruKelas, 'g-hadiah': halGuruHadiah, 'g-akun': halGuruAkun };
    return (H[r.hal] || halGuruBeranda)(r.p);
  }
  if (!SAYA.karakter && r.hal !== 'karakter') return ke('karakter?awal=1');
  const H = { beranda: halBeranda, belajar: halBelajar, koleksi: halKoleksi, karakter: halKarakter, akun: halAkun };
  (H[r.hal] || halBeranda)(r.p);
}

/* ================= masuk ================= */
function halMasuk(pesan) {
  SAYA = null; BELAJAR = null;
  $('#toast').classList.remove('on');
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  const st = { mode: 'siswa', langkah: 'nama', nama: '', namaTampil: '' };
  const KF = window.KONFIG || {};
  app.innerHTML = `<div class="masuk"><div class="amb" aria-hidden="true"><i class="orb a"></i><i class="orb b"></i><i class="gr a"></i><i class="gr b"></i><i class="gr c"></i><i class="tt a"></i><i class="tt b"></i><i class="tt c"></i><i class="tt d"></i></div>
    <div class="kartu">
    <img class="logo" src="aset/logo-sentosa.png" alt="Logo ${esc(KF.NAMA_SEKOLAH || 'SMKS Sentosa')}" width="84" height="84">
    <span class="alis" id="alis"></span><h1 id="judul"></h1><p class="desk" id="desk"></p>
    <form id="f" novalidate></form>
    <p class="galat" id="galat" role="alert">${esc(pesan || '')}</p>
    <p class="kecil" id="alih"></p>
    <p class="sekolah"><b>${esc(KF.NAMA_SEKOLAH || 'SMKS Sentosa')}</b> · Cilawu, Garut</p>
  </div></div>`;
  const KEPALA = {
    'siswa-nama': ['PUSAT PEMBELAJARAN', 'Selamat Datang', 'Masukkan nama lengkapmu untuk membuka MPI, tugas, ujian, dan nilai di kelasmu.'],
    'siswa-buat': ['LOGIN PERTAMA', 'Buat Sandimu', 'Hanya kamu yang tahu. Minimal 6 huruf, jangan diberitahukan ke teman.'],
    'siswa-sandi': ['PUSAT PEMBELAJARAN', 'Halo!', 'Masukkan sandimu untuk masuk ke kelas.'],
    'guru-sandi': ['MASUK GURU', 'Selamat Datang', 'Masukkan sandi guru untuk membuka halaman guru.'],
    'guru-pasang': ['PEMASANGAN PERTAMA', 'Buat Sandi Guru', 'Masukkan kode pasang dari Log Apps Script, lalu buat sandi guru.']
  };
  const profil = n => `<div class="profil"><div class="av">${esc(String(n).split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join(''))}</div><div><b>${esc(n)}</b><span>Siswa</span></div></div>`;
  const f = $('#f'), galat = t => { $('#galat').textContent = t || ''; };
  const medanSandi = (id, label, auto, bantu = '') => `<div class="medan"><label for="${id}">${label}</label><div class="sandi"><input id="${id}" type="password" autocomplete="${auto}" required>
    <button type="button" class="lihat" aria-label="Tampilkan sandi" data-for="${id}">${ik('mata')}</button></div>${bantu ? `<span class="bantu">${bantu}</span>` : ''}</div>`;
  const tombol = t => `<button class="tb penuh" type="submit">${t} →</button>`;

  function gambar() {
    galat('');
    const kp = KEPALA[st.mode + '-' + st.langkah] || KEPALA['siswa-nama'];
    $('#alis').textContent = kp[0];
    $('#judul').textContent = st.langkah === 'sandi' && st.mode === 'siswa' ? `Halo, ${namaPanggil(st.namaTampil)}!` : kp[1];
    $('#desk').textContent = kp[2];
    $('#alih').innerHTML = st.mode === 'guru' ? `Siswa? <button type="button" class="teks" data-m="siswa">Masuk sebagai siswa</button>` : `Bapak/Ibu guru? <button type="button" class="teks" data-m="guru">Masuk sebagai guru</button>`;
    $$('[data-m]', $('#alih')).forEach(b => b.onclick = () => { st.mode = b.dataset.m; st.langkah = st.mode === 'guru' ? 'sandi' : 'nama'; gambar(); });
    if (st.mode === 'guru') {
      f.innerHTML = st.langkah === 'pasang'
        ? `<div class="medan"><label for="kode">Kode pasang</label><input id="kode" autocomplete="one-time-code" autocapitalize="characters" required></div>
           ${medanSandi('s1', 'Sandi guru baru', 'new-password', 'Minimal 8 karakter.')}${medanSandi('s2', 'Ulangi sandi', 'new-password')}
           ${tombol('Simpan sandi & masuk')}<p style="text-align:center;margin:8px 0 0"><button type="button" class="teks" id="balik">Kembali</button></p>`
        : `<input type="text" name="username" value="guru" autocomplete="username" hidden>
           ${medanSandi('s1', 'Sandi guru', 'current-password')}${tombol('Masuk')}
           <p style="text-align:center;margin:8px 0 0"><button type="button" class="teks" id="pertama">Pertama kali? Buat sandi guru</button></p>`;
    } else if (st.langkah === 'nama') {
      f.innerHTML = `<div class="medan besar"><label for="nama">Nama lengkap</label>
          <input id="nama" autocomplete="username" autocapitalize="characters" spellcheck="false" required value="${esc(st.nama)}">
          </div>${tombol('Lanjut')}<p class="catatan">Pertama kali masuk? Ketik namamu seperti di daftar kelas, lalu buat sandi sendiri.</p>`;
    } else {
      const baru = st.langkah === 'buat';
      f.innerHTML = `${profil(st.namaTampil)}
        <input type="text" autocomplete="username" value="${esc(st.namaTampil)}" hidden>
        ${baru ? medanSandi('s1', 'Sandi baru', 'new-password') + '<div class="kuat" id="kuat" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' + medanSandi('s2', 'Ulangi sandi', 'new-password')
               : medanSandi('s1', 'Sandi', 'current-password', 'Lupa sandi? Minta guru mengatur ulang.')}
        ${tombol(baru ? 'Simpan sandi & masuk' : 'Masuk')}
        <p style="text-align:center;margin:8px 0 0"><button type="button" class="teks" id="ganti">Bukan kamu? Ganti nama</button></p>`;
    }
    const s1 = $('#s1'), kuat = $('#kuat');
    if (s1 && kuat) s1.addEventListener('input', () => { const v = s1.value, n = !v ? 0 : v.length < 6 ? 1 : 2 + (/\d/.test(v) && /[a-z]/i.test(v) ? 1 : 0) + (v.length >= 10 ? 1 : 0); $$('i', kuat).forEach((x, i) => x.classList.toggle('on', i < n)); });
    const nm = $('#nama');
    if (nm) nm.addEventListener('input', () => { const p = nm.selectionStart; nm.value = nm.value.toUpperCase(); nm.setSelectionRange(p, p); });
    $$('.lihat', f).forEach(b => b.onclick = () => { const i = $('#' + b.dataset.for); const t = i.type === 'password'; i.type = t ? 'text' : 'password'; b.innerHTML = ik(t ? 'mataT' : 'mata'); b.setAttribute('aria-label', t ? 'Sembunyikan sandi' : 'Tampilkan sandi'); });
    const fokus = $('input:not([hidden])', f); if (fokus) setTimeout(() => fokus.focus(), 30);
    if ($('#ganti')) $('#ganti').onclick = () => { st.langkah = 'nama'; gambar(); };
    if ($('#pertama')) $('#pertama').onclick = () => { st.langkah = 'pasang'; gambar(); };
    if ($('#balik')) $('#balik').onclick = () => { st.langkah = 'sandi'; gambar(); };
  }

  f.onsubmit = async e => {
    e.preventDefault(); galat('');
    const btn = $('button[type=submit]', f), teks = btn.textContent;
    const v = id => ($('#' + id) || {}).value || '';
    const sibuk = b => { btn.disabled = b; btn.textContent = b ? 'Sebentar…' : teks; };
    try {
      sibuk(true);
      let token;
      if (st.mode === 'guru') {
        if (st.langkah === 'pasang') {
          if (v('s1') !== v('s2')) throw new Error('Kedua sandi tidak sama.');
          token = (await API.panggil('pasangGuru', { kode: v('kode'), sandi: v('s1') })).token;
        } else token = (await API.panggil('masukGuru', { sandi: v('s1') })).token;
      } else if (st.langkah === 'nama') {
        st.nama = v('nama').trim();
        if (!st.nama) throw new Error('Tulis nama lengkapmu.');
        const r = await API.panggil('cekNama', { nama: st.nama });
        if (r.status === 'tidak_ada') throw new Error('Nama tidak ditemukan. Periksa ejaan atau tanya guru.');
        st.namaTampil = r.nama; st.langkah = r.status === 'baru' ? 'buat' : 'sandi';
        sibuk(false); return gambar();
      } else if (st.langkah === 'buat') {
        if (v('s1').length < 6) throw new Error('Sandi minimal 6 karakter.');
        if (v('s1') !== v('s2')) throw new Error('Kedua sandi tidak sama. Ketik ulang.');
        token = (await API.panggil('aktifkan', { nama: st.namaTampil, sandi: v('s1') })).token;
      } else {
        token = (await API.panggil('masuk', { nama: st.namaTampil, sandi: v('s1') })).token;
      }
      API.simpanToken(token);
      SAYA = await API.panggil('saya');
      location.hash = SAYA.peran === 'guru' ? 'g' : (SAYA.karakter ? 'beranda' : 'karakter?awal=1');
      jalankan();
    } catch (err) {
      sibuk(false);
      if (err.kode === 'perlu_pasang') { st.langkah = 'pasang'; gambar(); }
      if (err.kode === 'sudah_aktif') { st.langkah = 'sandi'; gambar(); }
      if (err.kode === 'belum_aktif') { st.langkah = 'buat'; gambar(); }
      galat(err.message);
    }
  };
  gambar();
}

async function keluar() {
  try { await API.panggil('keluar'); } catch (e) { /* tetap keluar di HP ini */ }
  API.simpanToken(null); halMasuk();
}

/* ================= kerangka siswa ================= */
function kerangkaSiswa(aktif, isi) {
  const t = Tema.dariTingkat(tingkatSaya()), w = Tema.WARNA[t];
  document.documentElement.style.setProperty('--acc', w[0]); document.documentElement.style.setProperty('--acc2', w[1]);
  const N = [['beranda', 'rumah', 'Beranda'], ['belajar', 'buku', 'Belajar'], ['koleksi', 'hadiah', 'Koleksi'], ['akun', 'kunci', 'Akun']];
  app.innerHTML = `<div class="kerangka"><main class="isi" id="isi">${isi}</main>
   <nav class="nav" aria-label="Menu siswa">${N.map(([h, i, l]) => `<a href="#${h}" ${h === aktif ? 'aria-current="page"' : ''}>${ik(i)}${l}</a>`).join('')}</nav></div>`;
  window.scrollTo(0, 0);
  return $('#isi');
}
function daftarMpiSaya() {
  const dirs = [...new Set(SAYA.kelas.flatMap(k => k.mapel))];
  return (window.DAFTAR || []).filter(d => dirs.includes(d.dir));
}
async function ambilBelajar() { BELAJAR = await API.panggil('belajar'); return BELAJAR; }
const urlMpi = id => `mpi/mpi.html?id=${encodeURIComponent(id)}&dari=pusat`;

/* ---------- item & misteri box ---------- */
const KAT_L = { kostum: 'Kostum', aksesoris: 'Aksesoris', pet: 'Pet', acak: 'Acak' };
const TK_L = { P: 'Perunggu', S: 'Perak', E: 'Emas' };
const pecah = x => { const [id, v] = String(x || '').split(':'); return ITEM.BY[id] ? [id, +v || 0] : null; };
const opsiPakai = pk => ({ kostum: pecah(pk && pk.kostum), aks: ((pk && pk.aksesoris) || []).map(pecah).filter(Boolean) });
const avatarSaya = (o = {}, pk = SAYA.pakai) => ITEM.avatar(Object.assign({ dasar: SAYA.karakter || ITEM.DASAR.awal, label: 'Avatar ' + SAYA.nama }, opsiPakai(pk), o));
const petSaya = (pk = SAYA.pakai) => { const p = pecah(pk && pk.pet); return p ? ITEM.pet(p[0], p[1]) : ''; };
function gambarItem(x, diam = 1) {
  const [id, v] = pecah(x), it = ITEM.BY[id], dasar = SAYA.karakter || ITEM.DASAR.awal;
  if (it.kat === 'kostum') return ITEM.avatar({ kostum: [id, v], diam, dasar });
  if (it.kat === 'pet') return ITEM.pet(id, v, { diam });
  return ITEM.avatar({ aks: [[id, v]], diam, dasar });
}
const BOXW = { P: ['#f3c58f', '#a8622c'], S: ['#f2f5f8', '#8995a3'], E: ['#fff1b8', '#c58b17'] };
function boxSVG(t, kelas = '') {
  const [a, b] = BOXW[t] || BOXW.P;
  return `<svg class="box ${kelas}" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="bx${t}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="bs${t}"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs>${t === 'E' ? `<circle class="fx-denyut" cx="60" cy="66" r="58" fill="url(#bs${t})"/>` : ''}<ellipse cx="60" cy="108" rx="40" ry="6" fill="#000" opacity=".15"/><rect x="22" y="52" width="76" height="54" rx="8" fill="url(#bx${t})"/><rect x="16" y="40" width="88" height="18" rx="6" fill="url(#bx${t})"/><rect x="54" y="40" width="12" height="66" fill="#e2574c"/><path d="M60 40 Q44 22 38 32 Q40 42 60 40 Q76 22 82 32 Q80 42 60 40Z" fill="#e2574c"/><text x="60" y="88" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" opacity=".9">?</text>${t !== 'P' ? `<path class="fx-kilau" d="M98 30 Q98 36 104 36 Q98 36 98 42 Q98 36 92 36 Q98 36 98 30Z" fill="#fff"/>` : ''}</svg>`;
}
const tgl = ms => new Date(ms).toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

/* ---------- beranda ---------- */
async function halBeranda() {
  const t = Tema.dariTingkat(tingkatSaya());
  const isi = kerangkaSiswa('beranda', `
   <section class="hero" id="hero"><div class="hi"><small>${esc(Tema.TEMPAT[t])} · ${esc(SAYA.kelas.map(k => k.nama).join(' · '))}</small><h1 id="sapa">Halo, ${esc(namaPanggil(SAYA.nama))}</h1></div>
     <div class="av" id="heroAv">${avatarSaya()}</div><div class="pet" id="heroPet" ${petSaya() ? '' : 'hidden'}>${petSaya()}</div>
     <a class="kaca" href="#karakter" style="left:16px;bottom:18px">${ik('pensil')}Ubah avatar</a>
     <a class="kaca boxk" href="#koleksi" id="heroBox" style="right:16px;bottom:18px">${boxSVG('P')}Koleksi</a></section>
   <section class="sec"><div class="kartu prog" id="prog"><div class="baris1"><b>MPI selesai</b><span>…</span></div><div class="bar"><i style="width:0"></i></div></div></section>
   <section class="sec"><h2>Hari ini</h2><div id="hariIni">${muat()}</div></section>
   <section class="sec"><h2>Menu</h2><div class="menu">
     <a href="#belajar"><span class="ik c3">${ik('buku')}</span>Belajar</a>
     <button data-segera="Tugas"><span class="ik c1">${ik('tugas')}</span>Tugas</button>
     <button data-segera="Ujian"><span class="ik c2">${ik('ujian')}</span>Ujian</button>
     <button data-segera="Nilai"><span class="ik c4">${ik('bintang')}</span>Nilai</button>
     <button data-segera="Kehadiran"><span class="ik c5">${ik('kalender')}</span>Hadir</button></div></section>`);
  const w = Tema.pasang($('#hero'), t, [$('#heroAv'), $('#heroPet')]);
  $('#sapa').textContent = Tema.sapaan(w) + ', ' + namaPanggil(SAYA.nama);
  $$('[data-segera]', isi).forEach(b => b.onclick = () => toast(`Menu ${b.dataset.segera} segera hadir.`));
  try {
    const B = await ambilBelajar(), list = daftarMpiSaya(), semua = list.flatMap(d => d.items.map(it => Object.assign({ mapel: d.nama }, it)));
    if (B.boxBaru) $('#heroBox').innerHTML = `${boxSVG('E')}<span class="lencana">${B.boxBaru}</span>box baru`;
    const sel = semua.filter(it => B.selesai.includes(it.id)).length, pr = semua.length ? Math.round(sel / semua.length * 100) : 0;
    $('#prog').innerHTML = `<div class="baris1"><b>MPI selesai ${sel} dari ${semua.length}</b><span>${pr}%</span></div><div class="bar"><i style="width:${pr}%"></i></div>`;
    const dibuka = semua.filter(it => B.buka[it.id]).sort((a, b) => (B.selesai.includes(a.id) - B.selesai.includes(b.id)) || (B.buka[b.id] - B.buka[a.id])).slice(0, 3);
    $('#hariIni').innerHTML = dibuka.length ? dibuka.map(it => kartuMpi(it, B)).join('')
      : `<div class="kartu kosong">Belum ada MPI yang dibuka guru.<br>Tunggu arahan guru di kelas.</div>`;
  } catch (e) { $('#hariIni').innerHTML = `<div class="kartu kosong">${esc(e.message)}</div>`; }
}
function kartuMpi(it, B, denganNo) {
  const sel = B.selesai.includes(it.id), buka = !!B.buka[it.id];
  const pil = sel ? `<span class="pil ok">${ik('cek')}Selesai</span>` : buka ? '<span class="pil go">Mulai</span>' : `<span class="pil tunggu">${ik('kunci')}Terkunci</span>`;
  const kiri = denganNo ? `<span class="no">${it.p}</span>` : `<span class="ik c3">${ik('buku')}</span>`;
  const t = `<span class="t">${denganNo ? '' : `Pertemuan ${it.p} · `}${esc(it.judul)}<small>${esc(denganNo ? it.bab : it.mapel)}</small></span>`;
  return buka || sel ? `<a class="baris" href="${urlMpi(it.id)}">${kiri}${t}${pil}</a>`
    : `<button class="baris terkunci" data-kunci="1">${kiri}${t}${pil}</button>`;
}

/* ---------- belajar ---------- */
async function halBelajar() {
  const isi = kerangkaSiswa('belajar', `<div class="atas"><h1>Belajar</h1></div><div id="daftar">${muat()}</div>`);
  try {
    const B = await ambilBelajar(), list = daftarMpiSaya();
    $('#daftar').innerHTML = list.map(d => {
      const sel = d.items.filter(it => B.selesai.includes(it.id)).length;
      return `<section class="sec"><h2>${esc(d.nama)}<small>${sel}/${d.items.length} selesai</small></h2>${d.items.map(it => kartuMpi(it, B, true)).join('')}</section>`;
    }).join('') + '<p class="catatan" style="padding:12px 18px;text-align:center">MPI terbuka setelah guru membukanya di kelas.</p>';
    $$('[data-kunci]', isi).forEach(b => b.onclick = () => toast('MPI ini belum dibuka guru.'));
  } catch (e) { $('#daftar').innerHTML = `<div class="sec"><div class="kartu kosong">${esc(e.message)}</div></div>`; }
}

/* ---------- karakter ---------- */
function halKarakter(p) {
  const awal = p.get('awal') === '1' || !SAYA.karakter;
  const DS = ITEM.DASAR, d = Object.assign({}, DS.awal, SAYA.karakter || {});
  let tab = 'baju';
  const html = `<div class="atas">${awal ? '' : `<a class="kembali" href="#koleksi" aria-label="Kembali ke Koleksi">${ik('kiri')}</a>`}<h1>${awal ? 'Buat karaktermu' : 'Ubah karakter'}</h1></div>
   ${awal ? `<p class="catatan" style="padding:0 18px">Pilih baju, rambut, ekspresi, dan warna kulit. Bisa diubah lagi kapan saja.</p>` : ''}
   <section class="sec"><div class="panggung" id="pg"></div>
    <div class="tabs" role="tablist" id="tb"></div><div id="op"></div></section>
   <div class="lengket ${awal ? 'tanpa-nav' : ''}"><button class="tb penuh" id="simpan">${awal ? 'Simpan & mulai' : 'Simpan'}</button></div>`;
  let isi;
  if (awal) { app.innerHTML = `<div class="kerangka"><main class="isi" style="padding-bottom:20px" id="isi">${html}</main></div>`; isi = $('#isi'); const t = Tema.dariTingkat(tingkatSaya()); document.documentElement.style.setProperty('--acc', Tema.WARNA[t][0]); }
  else isi = kerangkaSiswa('koleksi', html);
  const BK = [['baju', 'Baju'], ['rambut', 'Rambut'], ['ekspresi', 'Ekspresi'], ['kulit', 'Kulit']];
  const VB = { baju: '34 128 132 132', bawah: '34 128 132 132', rambut: '14 8 172 172', ekspresi: '38 60 124 92' };
  const opsiAv = (k, i) => ITEM.avatar({ dasar: Object.assign({}, d, { [k]: i }), diam: 1, vb: VB[k] });
  const grid = (list, k) => `<div class="opsi">${list.map((n, i) => `<button aria-pressed="${d[k] === i}" data-k="${k}" data-i="${i}">${opsiAv(k, i)}<span>${esc(n)}</span></button>`).join('')}</div>`;
  const warna = (judul, list, k) => `<div class="warna"><span>${judul}</span>${list.map(([n, c], i) => `<button aria-label="${esc(n)}" title="${esc(n)}" aria-pressed="${d[k] === i}" data-k="${k}" data-i="${i}" style="background:${c}"></button>`).join('')}</div>`;
  function gambar() {
    $('#pg').innerHTML = ITEM.avatar({ dasar: d, label: 'Pratinjau avatar' });
    $('#tb').innerHTML = BK.map(([k, l]) => `<button class="tab" role="tab" aria-selected="${tab === k}" data-tab="${k}">${l}</button>`).join('');
    $('#op').innerHTML = tab === 'baju' ? grid(DS.BAJU, 'baju') + warna('Warna baju', DS.WARNA_BAJU, 'warnaBaju') + '<div class="warna"><span>Bawahan</span></div>' + grid(DS.BAWAH, 'bawah')
      : tab === 'rambut' ? grid(DS.RAMBUT, 'rambut') + warna('Warna rambut', DS.WARNA_RAMBUT, 'warnaRambut')
      : tab === 'ekspresi' ? grid(DS.EKSPRESI, 'ekspresi') : warna('Warna kulit', DS.KULIT, 'kulit');
  }
  isi.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.tab) { tab = b.dataset.tab; gambar(); }
    else if (b.dataset.k) { d[b.dataset.k] = +b.dataset.i; gambar(); }
  });
  $('#simpan').onclick = async () => {
    const b = $('#simpan'); b.disabled = true; b.textContent = 'Menyimpan…';
    try { SAYA.karakter = (await API.panggil('simpanKarakter', d)).karakter; toast('Avatar tersimpan'); ke('beranda'); }
    catch (e) { toast(e.message); b.disabled = false; b.textContent = awal ? 'Simpan & mulai' : 'Simpan'; }
  };
  gambar();
}

/* ---------- koleksi (misteri box & item) ---------- */
async function halKoleksi() {
  const isi = kerangkaSiswa('koleksi', `<div class="atas"><h1>Koleksi</h1><a class="tb kecil dua" href="#karakter">${ik('pensil')}Karakter</a></div>
   <section class="sec"><div class="panggung" id="pg"></div></section>
   <section class="sec"><h2>Misteri box <small id="jb"></small></h2><div id="boxes">${muat()}</div></section>
   <section class="sec" id="secItem" hidden><h2>Item saya <small id="ji"></small></h2><div class="tabs" role="tablist" id="tb"></div><div id="grid"></div></section>
   <div class="lengket" id="lk" hidden><button class="tb penuh" id="simpan">Simpan tampilan</button></div>`);
  const salin = o => JSON.parse(JSON.stringify(o));
  let pk = salin(SAYA.pakai || { kostum: null, aksesoris: [], pet: null }), tab = 'kostum', H;
  const panggung = () => { const pt = petSaya(pk); $('#pg').innerHTML = avatarSaya({ label: 'Pratinjau avatar' }, pk) + (pt ? `<div class="pet">${pt}</div>` : ''); };
  panggung();
  try { H = await API.panggil('hadiah'); }
  catch (e) { $('#boxes').innerHTML = `<div class="kartu kosong">${esc(e.message)}</div>`; return; }
  pk = salin(H.pakai); SAYA.pakai = salin(H.pakai); panggung();
  const kol = H.koleksi.filter(pecah);
  const katDari = x => ITEM.BY[pecah(x)[0]].kat;
  const punya = k => kol.filter(x => katDari(x) === k).sort((a, b) => 'ESP'.indexOf(ITEM.BY[pecah(a)[0]].t) - 'ESP'.indexOf(ITEM.BY[pecah(b)[0]].t) || (a < b ? -1 : 1));
  const dipakai = x => katDari(x) === 'aksesoris' ? pk.aksesoris.includes(x) : pk[katDari(x)] === x;

  function gambarBox() {
    $('#jb').textContent = H.box.length ? H.box.length + ' belum dibuka' : '';
    $('#boxes').innerHTML = H.box.length ? `<div class="boxgrid">${H.box.map(b => `<div class="boxk2">${boxSVG(b.tingkat)}<b>${KAT_L[b.kat]} · ${TK_L[b.tingkat]}</b><small>${esc(b.alasan)}</small>
        <button class="tb kecil penuh" data-buka="${esc(b.id)}">Buka</button></div>`).join('')}</div>`
      : '<div class="kartu kosong">Belum ada box. Box didapat dari menyelesaikan MPI dan dari guru.</div>';
  }
  function gambarGrid() {
    $('#secItem').hidden = false;
    $('#ji').textContent = kol.length + ' item';
    $('#tb').innerHTML = ['kostum', 'aksesoris', 'pet'].map(k => `<button class="tab" role="tab" aria-selected="${tab === k}" data-tab="${k}">${KAT_L[k]} <span style="color:var(--mute)">${punya(k).length}</span></button>`).join('');
    const list = punya(tab);
    $('#grid').innerHTML = list.length ? `<div class="itemgrid">${list.map(x => { const [id, v] = pecah(x), it = ITEM.BY[id], on = dipakai(x);
        return `<button class="itemk ${it.t}" aria-pressed="${on}" data-item="${esc(x)}">${on ? '<span class="on">Dipakai</span>' : ''}${gambarItem(x)}<span>${esc(ITEM.namaItem(it, v))}</span><span><span class="badge ${it.t}">${TK_L[it.t]}</span></span></button>`; }).join('')}</div>
        <p class="catatan">Ketuk item untuk memakai atau melepasnya, lalu tekan Simpan.</p>`
      : `<div class="kartu kosong" style="margin-top:10px">Belum punya ${KAT_L[tab].toLowerCase()}. Buka misteri box untuk mendapatkannya.</div>`;
  }
  function pakai(x) {
    const it = ITEM.BY[pecah(x)[0]];
    if (it.kat === 'aksesoris') {
      if (pk.aksesoris.includes(x)) pk.aksesoris = pk.aksesoris.filter(y => y !== x);
      else {
        /* aksesoris di tempat yang sama (mis. dua topi) saling menggantikan; paling banyak 3 */
        const slot = y => { const b = ITEM.BY[pecah(y)[0]]; return Object.keys(b.f(ITEM.Kit(), ITEM.varian(b)[0].pal) || {}).filter(k => k !== 'depan'); };
        const sb = slot(x);
        pk.aksesoris = pk.aksesoris.filter(y => pecah(y)[0] !== it.id && !slot(y).some(t => sb.includes(t)));
        pk.aksesoris.push(x);
        if (pk.aksesoris.length > 3) pk.aksesoris.shift();
      }
    } else pk[it.kat] = pk[it.kat] === x ? null : x;
    $('#lk').hidden = JSON.stringify(pk) === JSON.stringify(SAYA.pakai);
    panggung(); gambarGrid();
  }
  async function simpan() {
    const b = $('#simpan'); b.disabled = true; b.textContent = 'Menyimpan…';
    try { SAYA.pakai = (await API.panggil('simpanPakai', pk)).pakai; pk = salin(SAYA.pakai); $('#lk').hidden = true; toast('Tampilan tersimpan'); }
    catch (e) { toast(e.message); }
    b.disabled = false; b.textContent = 'Simpan tampilan';
  }
  async function bukaBox(id) {
    const b = H.box.find(x => x.id === id); if (!b) return;
    const m = document.createElement('div');
    m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Membuka misteri box');
    m.innerHTML = `<div class="kartu"><div id="mArt">${boxSVG(b.tingkat, 'goyang')}</div><b id="mT">Membuka box ${KAT_L[b.kat]} ${TK_L[b.tingkat]}…</b><p class="catatan" id="mP" style="margin:0"></p><div id="mB" style="display:grid;gap:8px;width:100%"></div></div>`;
    document.body.append(m);
    const tombol = (t, f, dua) => { const x = document.createElement('button'); x.className = 'tb penuh' + (dua ? ' dua' : ''); x.textContent = t; x.onclick = f; $('#mB', m).append(x); return x; };
    const tutup = () => m.remove();
    try {
      const [r] = await Promise.all([API.panggil('bukaBox', { id }), new Promise(s => setTimeout(s, 1300))]);
      if (r.habis) {
        $('#mArt', m).innerHTML = boxSVG(b.tingkat);
        $('#mT', m).textContent = 'Semua item di box ini sudah kamu miliki';
        $('#mP', m).textContent = 'Box disimpan sampai ada item baru.';
        tombol('Tutup', tutup).focus();
      } else {
        H.box = H.box.filter(x => x.id !== id);
        if (r.item && !kol.includes(r.item)) kol.push(r.item);
        const [iid, v] = pecah(r.item), it = ITEM.BY[iid];
        $('#mArt', m).innerHTML = `<div class="item muncul">${gambarItem(r.item, 0)}</div>`;
        $('#mT', m).textContent = ITEM.namaItem(it, v);
        $('#mP', m).innerHTML = `<span class="badge ${it.t}">${TK_L[it.t]}</span> ${KAT_L[it.kat]} baru untuk koleksimu`;
        tombol('Pakai sekarang', async () => { tutup(); tab = it.kat; if (!dipakai(r.item)) pakai(r.item); await simpan(); $('#pg').scrollIntoView({ behavior: 'smooth' }); }).focus();
        tombol('Nanti saja', tutup, true);
        tab = it.kat;
      }
      gambarBox(); gambarGrid();
    } catch (e) {
      $('#mArt', m).innerHTML = boxSVG(b.tingkat);
      $('#mT', m).textContent = e.message;
      tombol('Tutup', tutup).focus();
    }
  }
  isi.onclick = e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.tab) { tab = t.dataset.tab; gambarGrid(); }
    else if (t.dataset.item) pakai(t.dataset.item);
    else if (t.dataset.buka) bukaBox(t.dataset.buka);
    else if (t.id === 'simpan') simpan();
  };
  gambarBox(); gambarGrid();
}

/* ---------- akun ---------- */
function halAkun() {
  kerangkaSiswa('akun', `<div class="atas"><h1>Akun</h1></div>
   <section class="sec"><div class="kartu" style="display:flex;gap:14px;align-items:center">
     <div style="width:84px;flex:none">${avatarSaya({ diam: 1, vb: '14 8 172 172' })}</div>
     <div><b style="font-size:17px">${esc(SAYA.nama)}</b><div class="catatan" style="margin:2px 0 0">${esc(SAYA.kelas.map(k => k.nama).join(' · '))}</div></div></div>
     <p class="catatan">Lupa sandi? Minta guru menekan "Atur ulang", lalu masuk lagi dan buat sandi baru.</p></section>
   <section class="sec"><button class="tb dua penuh" id="klr">${ik('keluar')}Keluar dari HP ini</button></section>`);
  $('#klr').onclick = () => { if (confirm('Keluar dari akun di HP ini?')) keluar(); };
}

/* ================= guru ================= */
function kerangkaGuru(aktif, isi) {
  document.documentElement.style.setProperty('--acc', '#0b8fa8');
  const N = [['g', 'rumah', 'Beranda'], ['g-hadiah', 'hadiah', 'Hadiah'], ['g-akun', 'orang', 'Akun']];
  app.innerHTML = `<div class="kerangka lebar"><main class="isi" id="isi">${isi}</main>
   <nav class="nav" aria-label="Menu guru">${N.map(([h, i, l]) => `<a href="#${h}" ${h === aktif ? 'aria-current="page"' : ''}>${ik(i)}${l}</a>`).join('')}</nav></div>`;
  window.scrollTo(0, 0);
  return $('#isi');
}
async function halGuruBeranda() {
  const w = Tema.waktu();
  kerangkaGuru('g', `<div class="atas"><h1>${Tema.sapaan(w)}, Bapak/Ibu</h1></div>
   <section class="sec"><h2>Kelas</h2><div id="kls">${muat()}</div></section>
   <section class="sec"><div class="kartu"><b>Segera hadir</b><p class="catatan" style="margin-top:4px">Absensi, Nilai, Tugas, Ujian, Jurnal, dan Rekap akan ditambahkan bertahap.</p></div></section>`);
  try {
    const r = await API.panggil('ringkasan');
    $('#kls').innerHTML = `<div class="kelasgrid">${r.kelas.map(k => `<a class="kk" href="#g-kelas?id=${encodeURIComponent(k.id)}">
      <b>${esc(k.nama)}</b><span>${k.jumlah} siswa · ${k.aktif} sudah buat sandi</span>
      <div class="bar" style="margin-top:4px"><i style="width:${k.jumlah ? Math.round(k.aktif / k.jumlah * 100) : 0}%"></i></div>
      <span>${k.dibuka} MPI dibuka</span></a>`).join('')}</div>`;
  } catch (e) { $('#kls').innerHTML = `<div class="kartu kosong">${esc(e.message)}</div>`; }
}

async function halGuruKelas(p) {
  const id = p.get('id'), tab = p.get('tab') === 'mpi' ? 'mpi' : 'siswa';
  const k = SAYA.kelas.find(x => x.id === id);
  if (!k) return ke('g');
  const isi = kerangkaGuru('g', `<div class="atas"><a class="kembali" href="#g" aria-label="Kembali">${ik('kiri')}</a><h1>${esc(k.nama)}</h1></div>
   <section class="sec"><div class="seg" role="group" aria-label="Bagian"><button data-tab="siswa" aria-pressed="${tab === 'siswa'}">Siswa</button><button data-tab="mpi" aria-pressed="${tab === 'mpi'}">MPI</button></div></section>
   <div id="bag">${muat()}</div>`);
  $$('[data-tab]', isi).forEach(b => b.onclick = () => ke(`g-kelas?id=${encodeURIComponent(id)}&tab=${b.dataset.tab}`));
  return tab === 'mpi' ? guruMpi(k) : guruSiswa(k);
}

async function guruSiswa(k) {
  const bag = $('#bag');
  let data;
  try { data = (await API.panggil('daftarSiswa', { kelas: k.id })).siswa; }
  catch (e) { bag.innerHTML = `<div class="sec"><div class="kartu kosong">${esc(e.message)}</div></div>`; return; }
  const aktif = data.filter(s => s.aktif).length;
  bag.innerHTML = `<section class="sec"><div class="ringkas"><div class="kartu"><b>${data.length}</b><span>siswa</span></div><div class="kartu"><b>${aktif}</b><span>sudah buat sandi</span></div><div class="kartu"><b>${data.length - aktif}</b><span>belum masuk</span></div></div></section>
   <section class="sec"><button class="tb penuh" id="tambah">${ik('tambah')}Tambah siswa</button><div id="formTambah"></div></section>
   <section class="sec"><h2>Daftar siswa</h2>${data.length ? data.map(s => `<div class="kartu" style="padding:10px 12px;margin-top:8px" data-id="${esc(s.id)}">
      <div style="display:flex;gap:10px;align-items:center"><span class="t" style="flex:1;font-weight:700">${esc(s.nama)}${s.kelasLain.length ? `<small style="display:block;color:var(--mute);font-weight:600;font-size:12.5px">Juga di ${esc(s.kelasLain.join(', '))}</small>` : ''}</span>
      ${s.aktif ? `<span class="pil ok">${ik('cek')}Aktif</span>` : '<span class="pil tunggu">Belum buat sandi</span>'}
      <button class="kembali" style="width:40px;height:40px;box-shadow:none;background:var(--soft)" data-menu aria-label="Pilihan untuk ${esc(s.nama)}">${ik('lagi')}</button></div>
      <div class="aksi" hidden><button class="tb kecil dua" data-reset>Atur ulang sandi</button><button class="tb kecil bahaya" data-hapus>Hapus dari ${esc(k.nama)}</button></div></div>`).join('')
      : '<div class="kartu kosong">Belum ada siswa. Tekan "Tambah siswa".</div>'}</section>`;
  $('#tambah').onclick = () => formTambah(k);
  bag.onclick = async e => {
    const b = e.target.closest('button'); if (!b) return;
    const row = b.closest('[data-id]'); if (!row) return;
    const s = data.find(x => x.id === row.dataset.id);
    if (b.hasAttribute('data-menu')) { const a = $('.aksi', row); a.hidden = !a.hidden; return; }
    if (b.hasAttribute('data-reset')) {
      if (!confirm(`Atur ulang sandi ${s.nama}?\nSiswa akan keluar dari HP-nya dan membuat sandi baru saat masuk lagi.`)) return;
      try { await API.panggil('aturUlang', { id: s.id }); toast('Sandi diatur ulang'); guruSiswa(k); } catch (err) { toast(err.message); }
    }
    if (b.hasAttribute('data-hapus')) {
      if (!confirm(`Hapus ${s.nama} dari ${k.nama}?`)) return;
      try { await API.panggil('hapusSiswa', { id: s.id, kelas: k.id }); toast('Siswa dihapus dari kelas'); guruSiswa(k); } catch (err) { toast(err.message); }
    }
  };
}

function formTambah(k) {
  const box = $('#formTambah');
  box.innerHTML = `<div class="kartu" style="margin-top:10px"><div class="medan"><label for="tn">Nama siswa ${esc(k.nama)}</label>
     <textarea id="tn" placeholder="Satu nama per baris. Bisa ditempel dari kolom Nama di Excel."></textarea>
     <span class="bantu">Nama otomatis jadi huruf kapital. Siswa masuk dengan nama ini lalu membuat sandi sendiri.</span></div>
     <div style="display:flex;gap:8px"><button class="tb" id="periksa">Periksa</button><button class="tb dua" id="batal">Batal</button></div><div id="pv" class="pratinjau"></div></div>`;
  $('#batal').onclick = () => { box.innerHTML = ''; };
  $('#tn').focus();
  $('#periksa').onclick = async () => {
    const nama = $('#tn').value.split(/\r?\n/).map(s => s.split('\t')[0].trim()).filter(Boolean);
    if (!nama.length) return toast('Tulis minimal satu nama.');
    $('#pv').innerHTML = muat('Memeriksa…');
    try {
      const h = (await API.panggil('cekImpor', { kelas: k.id, nama })).hasil;
      const masuk = h.filter(x => !x.diKelas);
      $('#pv').innerHTML = `<p class="catatan">${masuk.length} nama akan ditambahkan${h.length - masuk.length ? `, ${h.length - masuk.length} sudah ada di kelas ini` : ''}.</p>
        ${h.map((x, i) => `<div class="baris" style="margin-top:6px"><span class="t">${esc(x.nama)}${x.diKelas ? '<small>Sudah ada di kelas ini (dilewati)</small>'
          : x.ada.length ? `<small>Nama ini sudah ada di ${esc(x.ada.map(a => a.kelas.join(', ')).join(' / '))}</small>
            <select data-i="${i}" aria-label="Pilihan untuk ${esc(x.nama)}"><option value="sama:${esc(x.ada[0].id)}">Siswa yang sama (ikut 2 kelas)</option><option value="baru">Siswa lain, nama kembar (diberi angka)</option></select>` : '<small>Baru</small>'}</span></div>`).join('')}
        <button class="tb penuh" id="simpanT" style="margin-top:10px" ${masuk.length ? '' : 'disabled'}>Simpan ${masuk.length} siswa</button>`;
      $('#simpanT') && ($('#simpanT').onclick = async () => {
        const data = h.map((x, i) => {
          if (x.diKelas) return null;
          const sel = $(`select[data-i="${i}"]`, box);
          if (sel && sel.value.startsWith('sama:')) return { mode: 'sama', id: sel.value.slice(5), nama: x.nama };
          return { mode: 'baru', nama: x.nama };
        }).filter(Boolean);
        $('#simpanT').disabled = true; $('#simpanT').textContent = 'Menyimpan…';
        try { const r = await API.panggil('imporSiswa', { kelas: k.id, data }); toast(`${r.baru} siswa baru${r.gabung ? `, ${r.gabung} ikut kelas ini` : ''}`); guruSiswa(k); }
        catch (e) { toast(e.message); $('#simpanT').disabled = false; $('#simpanT').textContent = 'Simpan'; }
      });
    } catch (e) { $('#pv').innerHTML = `<p class="galat">${esc(e.message)}</p>`; }
  };
}

async function guruMpi(k) {
  const bag = $('#bag');
  let r;
  try { r = await API.panggil('daftarBuka', { kelas: k.id }); }
  catch (e) { bag.innerHTML = `<div class="sec"><div class="kartu kosong">${esc(e.message)}</div></div>`; return; }
  const list = (window.DAFTAR || []).filter(d => k.mapel.includes(d.dir));
  const opsi = (o, pilih) => Object.entries(o).map(([v, l]) => `<option value="${v}" ${v === pilih ? 'selected' : ''}>${l}</option>`).join('');
  bag.innerHTML = `<section class="sec"><div class="kartu"><b>Box saat siswa menyelesaikan MPI</b><p class="catatan" style="margin-top:2px">Setiap siswa ${esc(k.nama)} mendapat 1 box saat pertama kali menyelesaikan MPI.</p>
     <div style="display:flex;gap:8px;margin-top:10px"><div class="medan" style="flex:1;margin:0"><label for="hK">Kategori</label><select id="hK">${opsi(KAT_L, r.hadiah.kat)}</select></div>
     <div class="medan" style="flex:1;margin:0"><label for="hT">Tingkat</label><select id="hT">${opsi(TK_L, r.hadiah.tingkat)}</select></div></div></div></section>
   <p class="catatan" style="padding:12px 18px 0">Nyalakan saklar untuk membuka MPI bagi siswa ${esc(k.nama)}. MPI yang tertutup terkunci di HP siswa.</p>` +
    list.map(d => `<section class="sec"><h2>${esc(d.nama)}</h2>${d.items.map(it => {
      const buka = !!r.buka[it.id], sel = r.selesai[it.id] || 0;
      return `<div class="baris"><span class="no">${it.p}</span><span class="t">${esc(it.judul)}<small>${buka ? `Dibuka · ${sel}/${r.jumlah} siswa selesai` : esc(it.bab)}</small></span>
        <a class="teks" href="mpi/mpi.html?id=${encodeURIComponent(it.id)}" target="_blank" rel="noopener" aria-label="Lihat MPI ${esc(it.judul)}">Lihat</a>
        <button class="saklar" role="switch" aria-checked="${buka}" data-mpi="${esc(it.id)}" aria-label="Buka ${esc(it.judul)}"></button></div>`;
    }).join('')}</section>`).join('');
  const aturBox = async () => {
    try { await API.panggil('aturHadiahMpi', { kelas: k.id, kat: $('#hK').value, tingkat: $('#hT').value }); toast('Pengaturan box disimpan'); }
    catch (e) { toast(e.message); }
  };
  $('#hK').onchange = aturBox; $('#hT').onchange = aturBox;
  $$('.saklar', bag).forEach(b => b.onclick = async () => {
    const buka = b.getAttribute('aria-checked') !== 'true';
    b.setAttribute('aria-checked', buka); b.disabled = true;
    try { await API.panggil('bukaMpi', { kelas: k.id, mpi: b.dataset.mpi, buka }); toast(buka ? 'MPI dibuka untuk siswa' : 'MPI ditutup'); }
    catch (e) { b.setAttribute('aria-checked', !buka); toast(e.message); }
    b.disabled = false;
  });
}

async function halGuruHadiah(p) {
  const kelas = SAYA.kelas, k = kelas.find(x => x.id === p.get('kelas')) || kelas[0];
  const isi = kerangkaGuru('g-hadiah', `<div class="atas"><h1>Hadiah</h1></div>
   <section class="sec"><div class="chips gulir" role="group" aria-label="Pilih kelas">${kelas.map(x => `<button class="chip" aria-pressed="${x.id === k.id}" data-kelas="${esc(x.id)}">${esc(x.nama)}</button>`).join('')}</div></section>
   <div id="bag">${muat()}</div>`);
  $$('[data-kelas]', isi).forEach(b => b.onclick = () => ke('g-hadiah?kelas=' + encodeURIComponent(b.dataset.kelas)));
  const bag = $('#bag');
  let r;
  try { r = await API.panggil('daftarHadiah', { kelas: k.id }); }
  catch (e) { bag.innerHTML = `<div class="sec"><div class="kartu kosong">${esc(e.message)}</div></div>`; return; }
  const st = { kat: 'kostum', tk: 'P' };
  const ALASAN = ['Hadir tepat waktu', 'Tugas tepat waktu', 'Nilai tuntas', 'Remedial tuntas', 'Aktif di kelas'];
  bag.innerHTML = `<section class="sec"><div class="kartu"><b>Beri misteri box · ${esc(k.nama)}</b>
     <div class="lbl">Kategori</div><div class="chips" id="cKat"></div>
     <div class="lbl">Tingkat</div><div class="chips" id="cTk"></div>
     <div class="lbl"><label for="alasan">Alasan (dilihat siswa)</label></div>
     <div class="medan pendek" style="margin:0"><input id="alasan" maxlength="80" placeholder="Contoh: Aktif berdiskusi"></div>
     <div class="chips" style="margin-top:8px">${ALASAN.map(a => `<button class="chip" data-alasan="${esc(a)}">${esc(a)}</button>`).join('')}</div></div></section>
   <section class="sec"><h2>Pilih siswa <small id="jp"></small></h2>
     ${r.siswa.length ? `<label class="cek semua"><input type="checkbox" id="semua"><span class="t">Pilih semua (${r.siswa.length} siswa)</span></label>` +
       r.siswa.map(s => `<label class="cek"><input type="checkbox" data-s="${esc(s.id)}"><span class="t">${esc(s.nama)}<small>${s.belum} box belum dibuka · ${s.item} item${s.aktif ? '' : ' · belum masuk'}</small></span></label>`).join('')
       : '<div class="kartu kosong">Belum ada siswa di kelas ini.</div>'}</section>
   <section class="sec"><h2>Riwayat</h2>${r.riwayat.length ? r.riwayat.map(g => `<div class="baris"><span style="width:40px;flex:none">${boxSVG(g.tingkat)}</span><span class="t">${KAT_L[g.kat] || g.kat} ${TK_L[g.tingkat] || ''} · ${g.jumlah} siswa<small>${esc(g.alasan)} · ${tgl(g.waktu)}</small></span></div>`).join('')
       : '<div class="kartu kosong">Belum ada box yang dikirim.</div>'}
     <p class="catatan">Box saat MPI selesai diatur di kartu kelas → tab MPI.</p></section>
   <div class="lengket"><button class="tb penuh" id="kirim" disabled>Kirim box</button></div>`;
  const dipilih = () => $$('[data-s]', bag).filter(c => c.checked).map(c => c.dataset.s);
  function gambar() {
    $('#cKat').innerHTML = Object.entries(KAT_L).map(([v, l]) => `<button class="chip" aria-pressed="${st.kat === v}" data-kat="${v}">${l}</button>`).join('');
    $('#cTk').innerHTML = Object.entries(TK_L).map(([v, l]) => `<button class="chip ${v}" aria-pressed="${st.tk === v}" data-tk="${v}">${l}</button>`).join('');
    const n = dipilih().length;
    $('#jp').textContent = n ? n + ' dipilih' : '';
    const b = $('#kirim'); b.disabled = !n;
    b.textContent = n ? `Kirim box ${KAT_L[st.kat]} ${TK_L[st.tk]} ke ${n} siswa` : 'Pilih siswa dulu';
  }
  bag.onclick = e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.kat) { st.kat = t.dataset.kat; gambar(); }
    else if (t.dataset.tk) { st.tk = t.dataset.tk; gambar(); }
    else if (t.dataset.alasan) { $('#alasan').value = t.dataset.alasan; }
  };
  bag.onchange = e => {
    if (e.target.id === 'semua') $$('[data-s]', bag).forEach(c => { c.checked = e.target.checked; });
    else if ($('#semua')) { const c = $$('[data-s]', bag); $('#semua').checked = c.every(x => x.checked); }
    gambar();
  };
  $('#kirim').onclick = async () => {
    const siswa = dipilih(), alasan = $('#alasan').value.trim();
    if (!alasan) { toast('Tulis alasan singkat dulu.'); $('#alasan').focus(); return; }
    if (!confirm(`Kirim box ${KAT_L[st.kat]} ${TK_L[st.tk]} ke ${siswa.length} siswa?\nAlasan: ${alasan}`)) return;
    const b = $('#kirim'); b.disabled = true; b.textContent = 'Mengirim…';
    try { const x = await API.panggil('beriBox', { siswa, kat: st.kat, tingkat: st.tk, alasan }); toast(`${x.jumlah} box terkirim`); halGuruHadiah(p); }
    catch (err) { toast(err.message); gambar(); }
  };
  gambar();
}

function halGuruAkun() {
  kerangkaGuru('g-akun', `<div class="atas"><h1>Akun guru</h1></div>
   <section class="sec"><div class="kartu"><b>Masuk sebagai guru</b><p class="catatan">Lupa sandi guru? Di Apps Script jalankan fungsi <b>lupaSandiGuru</b>, lalu pakai kode baru dari Log untuk membuat sandi lagi.</p></div></section>
   <section class="sec"><button class="tb dua penuh" id="klr">${ik('keluar')}Keluar</button></section>`);
  $('#klr').onclick = () => { if (confirm('Keluar dari akun guru di perangkat ini?')) keluar(); };
}

mulai();
})();

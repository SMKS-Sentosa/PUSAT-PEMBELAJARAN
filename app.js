/* Pusat Pengajaran SMKS Sentosa — halaman web (satu halaman, rute lewat #).
   Siswa: #beranda #belajar #karakter #akun   Guru: #g #g-kelas?id=..&tab=siswa|mpi #g-akun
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
    const H = { g: halGuruBeranda, 'g-kelas': halGuruKelas, 'g-akun': halGuruAkun };
    return (H[r.hal] || halGuruBeranda)(r.p);
  }
  if (!SAYA.karakter && r.hal !== 'karakter') return ke('karakter?awal=1');
  const H = { beranda: halBeranda, belajar: halBelajar, karakter: halKarakter, akun: halAkun };
  (H[r.hal] || halBeranda)(r.p);
}

/* ================= masuk ================= */
function halMasuk(pesan) {
  SAYA = null; BELAJAR = null;
  $('#toast').classList.remove('on');
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  const st = { mode: 'siswa', langkah: 'nama', nama: '', namaTampil: '' };
  app.innerHTML = `<div class="masuk"><div class="kartu">
    <div class="lambang">${ik('kelas')}</div>
    <h1>Pusat Pengajaran</h1><p class="sub">${esc((window.KONFIG || {}).NAMA_SEKOLAH || 'SMKS Sentosa')}</p>
    <div class="seg" role="group" aria-label="Masuk sebagai"><button type="button" data-m="siswa" aria-pressed="true">Siswa</button><button type="button" data-m="guru" aria-pressed="false">Guru</button></div>
    <form id="f" novalidate></form>
    <p class="galat" id="galat" role="alert">${esc(pesan || '')}</p>
  </div></div>`;
  const f = $('#f'), galat = t => { $('#galat').textContent = t || ''; };
  const medanSandi = (id, label, auto, bantu = '') => `<div class="medan"><label for="${id}">${label}</label><div class="sandi"><input id="${id}" type="password" autocomplete="${auto}" required>
    <button type="button" class="lihat" aria-label="Tampilkan sandi" data-for="${id}">${ik('mata')}</button></div>${bantu ? `<span class="bantu">${bantu}</span>` : ''}</div>`;
  const tombol = t => `<button class="tb penuh" type="submit">${t}</button>`;

  function gambar() {
    $$('.seg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === st.mode));
    galat('');
    if (st.mode === 'guru') {
      f.innerHTML = st.langkah === 'pasang'
        ? `<div class="sapa"><b>Pertama kali memasang</b>Masukkan kode pasang dari Log Apps Script, lalu buat sandi guru.</div>
           <div class="medan"><label for="kode">Kode pasang</label><input id="kode" autocomplete="one-time-code" autocapitalize="characters" required></div>
           ${medanSandi('s1', 'Sandi guru baru', 'new-password', 'Minimal 8 karakter.')}${medanSandi('s2', 'Ulangi sandi', 'new-password')}
           ${tombol('Simpan sandi & masuk')}<p style="text-align:center;margin:8px 0 0"><button type="button" class="teks" id="balik">Kembali</button></p>`
        : `<input type="text" name="username" value="guru" autocomplete="username" hidden>
           ${medanSandi('s1', 'Sandi guru', 'current-password')}${tombol('Masuk')}
           <p style="text-align:center;margin:8px 0 0"><button type="button" class="teks" id="pertama">Pertama kali? Buat sandi guru</button></p>`;
    } else if (st.langkah === 'nama') {
      f.innerHTML = `<div class="medan besar"><label for="nama">Nama lengkap</label>
          <input id="nama" autocomplete="username" autocapitalize="characters" spellcheck="false" required value="${esc(st.nama)}">
          <span class="bantu">Tulis nama lengkap sesuai daftar kelas.</span></div>${tombol('Lanjut')}`;
    } else {
      const baru = st.langkah === 'buat';
      f.innerHTML = `<div class="sapa"><b>${esc(st.namaTampil)}</b>${baru ? 'Ini pertama kalinya kamu masuk. Buat sandimu sendiri dan ingat baik-baik.' : 'Masukkan sandimu.'}</div>
        <input type="text" autocomplete="username" value="${esc(st.namaTampil)}" hidden>
        ${baru ? medanSandi('s1', 'Buat sandi', 'new-password', 'Minimal 6 huruf/angka. Jangan beri tahu teman.') + medanSandi('s2', 'Ulangi sandi', 'new-password')
               : medanSandi('s1', 'Sandi', 'current-password', 'Lupa sandi? Minta guru mengatur ulang.')}
        ${tombol(baru ? 'Simpan sandi & masuk' : 'Masuk')}
        <p style="text-align:center;margin:8px 0 0"><button type="button" class="teks" id="ganti">Bukan kamu? Ganti nama</button></p>`;
    }
    const nm = $('#nama');
    if (nm) nm.addEventListener('input', () => { const p = nm.selectionStart; nm.value = nm.value.toUpperCase(); nm.setSelectionRange(p, p); });
    $$('.lihat', f).forEach(b => b.onclick = () => { const i = $('#' + b.dataset.for); const t = i.type === 'password'; i.type = t ? 'text' : 'password'; b.innerHTML = ik(t ? 'mataT' : 'mata'); b.setAttribute('aria-label', t ? 'Sembunyikan sandi' : 'Tampilkan sandi'); });
    const fokus = $('input:not([hidden])', f); if (fokus) setTimeout(() => fokus.focus(), 30);
    if ($('#ganti')) $('#ganti').onclick = () => { st.langkah = 'nama'; gambar(); };
    if ($('#pertama')) $('#pertama').onclick = () => { st.langkah = 'pasang'; gambar(); };
    if ($('#balik')) $('#balik').onclick = () => { st.langkah = 'sandi'; gambar(); };
  }
  $$('.seg button').forEach(b => b.onclick = () => { st.mode = b.dataset.m; st.langkah = st.mode === 'guru' ? 'sandi' : 'nama'; gambar(); });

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
  const N = [['beranda', 'rumah', 'Beranda'], ['belajar', 'buku', 'Belajar'], ['karakter', 'orang', 'Avatar'], ['akun', 'kunci', 'Akun']];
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
const avatarSaya = (o = {}) => ITEM.avatar(Object.assign({ dasar: SAYA.karakter || ITEM.DASAR.awal, label: 'Avatar ' + SAYA.nama }, o));

/* ---------- beranda ---------- */
async function halBeranda() {
  const t = Tema.dariTingkat(tingkatSaya());
  const isi = kerangkaSiswa('beranda', `
   <section class="hero" id="hero"><div class="hi"><small>${esc(Tema.TEMPAT[t])} · ${esc(SAYA.kelas.map(k => k.nama).join(' · '))}</small><h1 id="sapa">Halo, ${esc(namaPanggil(SAYA.nama))}</h1></div>
     <div class="av" id="heroAv">${avatarSaya()}</div>
     <a class="kaca" href="#karakter" style="left:16px;bottom:18px">${ik('pensil')}Ubah avatar</a></section>
   <section class="sec"><div class="kartu prog" id="prog"><div class="baris1"><b>MPI selesai</b><span>…</span></div><div class="bar"><i style="width:0"></i></div></div></section>
   <section class="sec"><h2>Hari ini</h2><div id="hariIni">${muat()}</div></section>
   <section class="sec"><h2>Menu</h2><div class="menu">
     <a href="#belajar"><span class="ik c3">${ik('buku')}</span>Belajar</a>
     <button data-segera="Tugas"><span class="ik c1">${ik('tugas')}</span>Tugas</button>
     <button data-segera="Ujian"><span class="ik c2">${ik('ujian')}</span>Ujian</button>
     <button data-segera="Nilai"><span class="ik c4">${ik('bintang')}</span>Nilai</button>
     <button data-segera="Kehadiran"><span class="ik c5">${ik('kalender')}</span>Hadir</button></div></section>`);
  const w = Tema.pasang($('#hero'), t, [$('#heroAv')]);
  $('#sapa').textContent = Tema.sapaan(w) + ', ' + namaPanggil(SAYA.nama);
  $$('[data-segera]', isi).forEach(b => b.onclick = () => toast(`Menu ${b.dataset.segera} segera hadir.`));
  try {
    const B = await ambilBelajar(), list = daftarMpiSaya(), semua = list.flatMap(d => d.items.map(it => Object.assign({ mapel: d.nama }, it)));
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
  const html = `<div class="atas"><h1>${awal ? 'Buat karaktermu' : 'Ubah avatar'}</h1></div>
   ${awal ? `<p class="catatan" style="padding:0 18px">Pilih baju, rambut, ekspresi, dan warna kulit. Bisa diubah lagi kapan saja.</p>` : ''}
   <section class="sec"><div class="panggung" id="pg"></div>
    <div class="tabs" role="tablist" id="tb"></div><div id="op"></div></section>
   <div class="lengket ${awal ? 'tanpa-nav' : ''}"><button class="tb penuh" id="simpan">${awal ? 'Simpan & mulai' : 'Simpan'}</button></div>`;
  let isi;
  if (awal) { app.innerHTML = `<div class="kerangka"><main class="isi" style="padding-bottom:20px" id="isi">${html}</main></div>`; isi = $('#isi'); const t = Tema.dariTingkat(tingkatSaya()); document.documentElement.style.setProperty('--acc', Tema.WARNA[t][0]); }
  else isi = kerangkaSiswa('karakter', html);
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
  const N = [['g', 'rumah', 'Beranda'], ['g-akun', 'orang', 'Akun']];
  app.innerHTML = `<div class="kerangka lebar"><main class="isi" id="isi">${isi}</main>
   <nav class="nav" aria-label="Menu guru">${N.map(([h, i, l]) => `<a href="#${h}" ${h === aktif ? 'aria-current="page"' : ''}>${ik(i)}${l}</a>`).join('')}</nav></div>`;
  window.scrollTo(0, 0);
  return $('#isi');
}
async function halGuruBeranda() {
  const w = Tema.waktu();
  kerangkaGuru('g', `<div class="atas"><h1>${Tema.sapaan(w)}, Bapak/Ibu</h1></div>
   <section class="sec"><h2>Kelas</h2><div id="kls">${muat()}</div></section>
   <section class="sec"><div class="kartu"><b>Segera hadir</b><p class="catatan" style="margin-top:4px">Absensi, Nilai, Hadiah (misteri box), Tugas, Ujian, Jurnal, dan Rekap akan ditambahkan bertahap.</p></div></section>`);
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
  bag.innerHTML = `<p class="catatan" style="padding:12px 18px 0">Nyalakan saklar untuk membuka MPI bagi siswa ${esc(k.nama)}. MPI yang tertutup terkunci di HP siswa.</p>` +
    list.map(d => `<section class="sec"><h2>${esc(d.nama)}</h2>${d.items.map(it => {
      const buka = !!r.buka[it.id], sel = r.selesai[it.id] || 0;
      return `<div class="baris"><span class="no">${it.p}</span><span class="t">${esc(it.judul)}<small>${buka ? `Dibuka · ${sel}/${r.jumlah} siswa selesai` : esc(it.bab)}</small></span>
        <a class="teks" href="mpi/mpi.html?id=${encodeURIComponent(it.id)}" target="_blank" rel="noopener" aria-label="Lihat MPI ${esc(it.judul)}">Lihat</a>
        <button class="saklar" role="switch" aria-checked="${buka}" data-mpi="${esc(it.id)}" aria-label="Buka ${esc(it.judul)}"></button></div>`;
    }).join('')}</section>`).join('');
  $$('.saklar', bag).forEach(b => b.onclick = async () => {
    const buka = b.getAttribute('aria-checked') !== 'true';
    b.setAttribute('aria-checked', buka); b.disabled = true;
    try { await API.panggil('bukaMpi', { kelas: k.id, mpi: b.dataset.mpi, buka }); toast(buka ? 'MPI dibuka untuk siswa' : 'MPI ditutup'); }
    catch (e) { b.setAttribute('aria-checked', !buka); toast(e.message); }
    b.disabled = false;
  });
}

function halGuruAkun() {
  kerangkaGuru('g-akun', `<div class="atas"><h1>Akun guru</h1></div>
   <section class="sec"><div class="kartu"><b>Masuk sebagai guru</b><p class="catatan">Lupa sandi guru? Di Apps Script jalankan fungsi <b>lupaSandiGuru</b>, lalu pakai kode baru dari Log untuk membuat sandi lagi.</p></div></section>
   <section class="sec"><button class="tb dua penuh" id="klr">${ik('keluar')}Keluar</button></section>`);
  $('#klr').onclick = () => { if (confirm('Keluar dari akun guru di perangkat ini?')) keluar(); };
}

mulai();
})();

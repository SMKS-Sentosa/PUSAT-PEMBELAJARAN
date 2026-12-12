const {chromium}=require('playwright');
/* Uji alur lengkap web pusat dengan tiruan server. Pakai: node uji/e2e.js  (gambar layar disimpan ke folder sementara) */
const path=require('path'),os=require('os'),fs=require('fs');const OUT=fs.mkdtempSync(path.join(os.tmpdir(),'pusat-e2e-'));process.chdir(OUT);
process.argv[2]='8130';const srv=require('./tiruan.js');
const B='http://localhost:8130';
(async()=>{await new Promise(r=>setTimeout(r,300));
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push('pageerror: '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
p.on('dialog',d=>d.accept());
const shot=async n=>{await p.waitForTimeout(400);await p.screenshot({path:n+'.png',fullPage:true});};
const langkah=[];const L=t=>{langkah.push(t);};
await p.goto(B+'/');await p.waitForSelector('#f');await shot('01-masuk');L('halaman masuk tampil');
// guru pertama kali
await p.click('[data-m=guru]');await p.click('#pertama');
const kode=(await (await fetch(B+'/__tiruan')).json()).PROPS.KODE_PASANG;
await p.fill('#kode',kode);await p.fill('#s1','guruRahasia1');await p.fill('#s2','guruRahasia1');await shot('02-guru-pasang');
await p.click('button[type=submit]');await p.waitForSelector('.kelasgrid');await shot('03-guru-beranda');L('guru pasang sandi & masuk');
// tambah siswa X KEP
await p.click('a.kk >> text=X KEP');await p.waitForSelector('#tambah');await p.click('#tambah');
await p.fill('#tn','Budi Santoso\nani lestari\nDewi Anggraini');await p.click('#periksa');await p.waitForSelector('#simpanT');await shot('04-guru-pratinjau');
await p.click('#simpanT');await p.waitForSelector('[data-id]');await shot('05-guru-daftar');L('tambah 3 siswa X KEP');
// X PPLG: Budi ikut 2 kelas
await p.goto(B+'/#g-kelas?id=x-pplg');await p.waitForSelector('#tambah');await p.click('#tambah');
await p.fill('#tn','BUDI SANTOSO\nCICI');await p.click('#periksa');await p.waitForSelector('#simpanT');await shot('06-guru-pratinjau-kembar');
await p.click('#simpanT');await p.waitForSelector('[data-id]');L('X PPLG: Budi digabung, Cici baru');
// buka MPI X KEP p01 p02, X PPLG pbo p01
await p.goto(B+'/#g-kelas?id=x-kep&tab=mpi');await p.waitForSelector('.saklar');
await p.click('[data-mpi="kka-x/p01"]');await p.waitForTimeout(300);await p.click('[data-mpi="kka-x/p02"]');await p.waitForTimeout(300);await shot('07-guru-mpi');
await p.goto(B+'/#g-kelas?id=x-pplg&tab=mpi');await p.waitForSelector('.saklar');await p.click('[data-mpi="pplg-x-pbo/p01"]');await p.waitForTimeout(300);L('buka MPI');
// hadiah: atur box MPI dan kirim box ke satu kelas
await p.goto(B+'/#g-kelas?id=x-kep&tab=mpi');await p.waitForSelector('#hK');await p.selectOption('#hK','pet');await p.waitForTimeout(300);await p.selectOption('#hT','S');await p.waitForTimeout(400);L('atur box MPI: '+await p.textContent('#toast'));
await p.click('.nav a[href="#g-hadiah"]');await p.waitForSelector('#cKat');await p.click('[data-kelas="x-kep"]');await p.waitForSelector('#semua');
await p.click('[data-kat=aksesoris]');await p.click('[data-tk=E]');await p.click('#semua');L('tombol kirim: '+await p.textContent('#kirim'));
await p.click('#kirim');await p.waitForTimeout(300);L('tanpa alasan → '+await p.textContent('#toast'));
await p.click('[data-alasan="Aktif di kelas"]');await shot('07b-guru-hadiah');await p.click('#kirim');await p.waitForSelector('.baris svg.box');L('kirim box: '+await p.textContent('#toast'));await shot('07c-guru-hadiah-riwayat');
// keluar guru
await p.goto(B+'/#g-akun');await p.click('#klr');await p.waitForSelector('#f');L('guru keluar');
// siswa pertama kali
await p.fill('#nama','budi santoso');await p.click('button[type=submit]');await p.waitForSelector('#s2');await shot('08-siswa-buat-sandi');
await p.fill('#s1','budi123');await p.fill('#s2','budi124');await p.click('button[type=submit]');await p.waitForTimeout(200);
L('sandi tidak sama → '+await p.textContent('#galat'));
await p.fill('#s2','budi123');await p.click('button[type=submit]');await p.waitForSelector('#pg');await shot('09-siswa-karakter');
await p.click('[data-tab=rambut]');await p.click('[data-k=rambut][data-i="7"]');await p.click('[data-k=warnaRambut][data-i="0"]');
await p.click('[data-tab=kulit]');await p.click('[data-k=kulit][data-i="3"]');await p.click('[data-tab=ekspresi]');await p.click('[data-k=ekspresi][data-i="1"]');
await shot('10-siswa-karakter-pilih');await p.click('#simpan');await p.waitForSelector('#hero svg#scene');await p.waitForSelector('#hariIni .baris');await shot('11-siswa-beranda');L('siswa buat sandi, karakter, beranda');
await p.click('.nav a[href="#belajar"]');await p.waitForSelector('#daftar .baris');await shot('12-siswa-belajar');
L('mapel di Belajar: '+(await p.$$eval('#daftar h2',a=>a.map(x=>x.childNodes[0].textContent))).join(' | '));
await p.click('button.terkunci >> nth=0');await p.waitForTimeout(200);L('toast terkunci: '+await p.textContent('#toast'));
// buka MPI p01 dan selesaikan
await p.click('a.baris[href*="kka-x%2Fp01"]');await p.waitForSelector('#next');
for(let i=0;i<60;i++){const t=await p.textContent('#next');if(t.includes('Selesaikan')){await p.click('#next');break;}await p.click('#next');await p.waitForTimeout(60);}
await p.waitForFunction(()=>/tersimpan/.test((document.getElementById('simpanStatus')||{}).textContent||''),null,{timeout:5000}).catch(()=>{});
L('status MPI: '+await p.textContent('#simpanStatus'));await shot('13-mpi-selesai');
await p.click('#next');await p.waitForSelector('#daftar .baris');await shot('14-belajar-setelah');
L('pill p01: '+await p.textContent('a.baris[href*="kka-x%2Fp01"] .pil'));
// koleksi: buka box, pakai item
await p.click('.nav a[href="#beranda"]');await p.waitForSelector('#heroBox .lencana');L('beranda: '+await p.textContent('#heroBox'));
await p.click('#heroBox');await p.waitForSelector('.boxk2');L('box: '+(await p.$$eval('.boxk2 b',a=>a.map(x=>x.textContent))).join(' | '));await shot('16-koleksi');
await p.click('[data-buka] >> nth=0');await p.waitForSelector('.modal .item');await shot('17-box-terbuka');L('isi box 1: '+await p.textContent('#mT'));
await p.click('.modal button >> nth=0');await p.waitForFunction(()=>/tersimpan/.test(document.getElementById('toast').textContent));L('pakai sekarang: '+await p.textContent('#toast'));
await p.click('[data-buka] >> nth=0');await p.waitForSelector('.modal .item');L('isi box 2: '+await p.textContent('#mT'));await p.click('.modal button >> nth=1');
await p.click('[data-tab=aksesoris]');await p.click('[data-item][aria-pressed=false] >> nth=0');await p.waitForSelector('#lk:not([hidden])');await shot('18-koleksi-pakai');await p.click('#simpan');await p.waitForSelector('#lk[hidden]',{state:'attached'});
L('dipakai: '+(await p.$$eval('.itemk[aria-pressed=true] span:not(.on):not(.badge)',a=>a.map(x=>x.textContent).filter(Boolean))).join(' | '));
await p.click('.nav a[href="#beranda"]');await p.waitForSelector('#heroPet:not([hidden]) svg');await shot('19-beranda-item');L('beranda dengan pet & item');
// keluar & masuk lagi
await p.click('.nav a[href="#akun"]');await p.waitForSelector('#klr');await shot('15-akun');await p.click('#klr');await p.waitForSelector('#nama');
await p.fill('#nama','BUDI SANTOSO');await p.click('button[type=submit]');await p.waitForSelector('#s1');
await p.fill('#s1','salah99');await p.click('button[type=submit]');await p.waitForTimeout(300);L('sandi salah → '+await p.textContent('#galat'));
await p.fill('#s1','budi123');await p.click('button[type=submit]');await p.waitForSelector('#hero');L('masuk lagi → '+await p.evaluate(()=>location.hash));
// nama tidak ada
await p.evaluate(()=>{localStorage.clear()});await p.goto(B+'/');await p.waitForSelector('#nama');await p.fill('#nama','ORANG ASING');await p.click('button[type=submit]');await p.waitForTimeout(300);L('nama asing → '+await p.textContent('#galat'));
// lebar laptop guru
const p2=await (await b.newContext({viewport:{width:1280,height:850}})).newPage();p2.on('pageerror',e=>errs.push('p2: '+e.message));p2.on('dialog',d=>d.accept());
await p2.goto(B+'/');await p2.click('[data-m=guru]');await p2.fill('#s1','guruRahasia1');await p2.click('button[type=submit]');await p2.waitForSelector('.kelasgrid');await p2.screenshot({path:'16-guru-laptop.png'});
await p2.goto(B+'/#g-kelas?id=x-kep');await p2.waitForSelector('[data-id]');await p2.click('[data-menu] >> nth=1');await p2.click('[data-reset] >> nth=1');await p2.waitForTimeout(500);
L('setelah atur ulang Budi: '+(await p2.$$eval('[data-id] .pil',a=>a.map(x=>x.textContent))).join(','));
// sesi siswa lama di HP p harus berakhir
await p.goto(B+'/');await p.evaluate(()=>{});
console.log(langkah.join('\n'));console.log('Gambar layar: '+OUT);console.log(errs.length?errs.join('\n'):'tanpa error JS');
const o=[];for(const pg of [p]){} await b.close();srv.close();})().catch(e=>{console.error('GAGAL',e.message);process.exit(1)});

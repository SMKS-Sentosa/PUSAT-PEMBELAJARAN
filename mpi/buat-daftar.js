// Jalankan: node buat-daftar.js  → menulis daftar.js dari semua file isi/
const fs=require('fs'),path=require('path'),vm=require('vm');
const MAPEL=[['kka-x','Koding dan Kecerdasan Artifisial','X FAR · X KEP'],['pplg-x-pbo','Pemrograman Berorientasi Objek','X PPLG'],['pplg-x-dunia-kerja','Perkembangan Dunia Kerja PPLG','X PPLG'],['pplg-x-proses-bisnis','Proses Bisnis PPLG','X PPLG'],['ti-xi','Teknologi Informatika','XI FAR · XI KEP'],['ti-xii','Teknologi Informatika','XII FAR · XII KEP']];
const out=[];
for(const [dir,nama,kelas] of MAPEL){const d=path.join(__dirname,'isi',dir);if(!fs.existsSync(d))continue;
 const items=[];for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.js')).sort()){let D;vm.runInNewContext(fs.readFileSync(path.join(d,f),'utf8'),{MPI:x=>D=x});
  items.push({id:D.id,p:D.p,judul:D.judul,bab:D.bab||'',sumatif:!!D.sumatif,tugas:D.tugas?D.tugas.jenis:'',tema:D.tema});}
 out.push({dir,nama,kelas,items});}
fs.writeFileSync(path.join(__dirname,'daftar.js'),'window.DAFTAR='+JSON.stringify(out)+';\n');
console.log(out.map(m=>m.dir+': '+m.items.length).join('\n'));

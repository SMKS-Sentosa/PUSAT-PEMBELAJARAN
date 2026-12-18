/* Mesin MPI: membaca data isi (MPI({...})) lalu membuat layar. */
(function(){
const $=id=>document.getElementById(id),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const toast=t=>{const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200);};
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
const ABC='ABCDEF';
const SVGI={orang:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.5-4 3-6 7-6s6.5 2 7 6"/>',tim:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c.5-3.5 2.5-5.5 6-5.5s5.5 2 6 5.5M15 14c3 0 5.5 1.5 6 5"/>',
 cek:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',ragu:'<circle cx="12" cy="12" r="9"/><path d="M8 13c1.5-2 3-2 4 0s2.5 2 4 0"/>',bingung:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 16.5v.5"/>',
 kamera:'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7l2-3h4l2 3"/><circle cx="12" cy="13.5" r="3.5"/>',kirim:'<path d="M4 12l16-8-6 16-3-7Z"/>',jam:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'};
const si=(n)=>`<svg viewBox="0 0 24 24">${SVGI[n]}</svg>`;

/* ===== Pendamping: ikon umpan balik (tanpa avatar) ===== */
const FACE={senyum:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.5"/>',senang:'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',hmm:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.3 2.4c-.6.3-.9.8-.9 1.4v.4M12 16.5v.3"/>',wow:'<path d="M12 3l2.5 5.2 5.7.8-4.1 4 1 5.6L12 16l-5.1 2.6 1-5.6-4.1-4 5.7-.8Z"/>'};
function face(expr='senyum'){return `<svg viewBox="0 0 24 24" class="fx-${expr}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${FACE[expr]||FACE.senyum}</svg>`;}
const coach=(t,e='senyum')=>`<div class="coach only-s"><div class="face" data-e="${e}"></div><div class="bub">${t}</div></div>`;
const paintFaces=()=>$$('.coach .face').forEach(f=>{f.innerHTML=face(f.dataset.e||'senyum');});
function react(sec,ok,msg){const c=sec.querySelector('.coach');if(!c)return;const f=c.querySelector('.face');
 f.dataset.e=ok===true?'senang':ok===false?'hmm':'senyum';f.innerHTML=face(f.dataset.e);
 if(msg)c.querySelector('.bub').innerHTML=msg;c.classList.remove('hop','shk');void c.offsetWidth;c.classList.add(ok===false?'shk':'hop');}
const PUJI=['Mantap!','Keren, kamu paham!','Benar sekali!','Hebat!','Sempurna!','Tepat!'];

/* ===== Kode Python berwarna ===== */
const KW='def|class|return|if|elif|else|for|while|in|import|from|as|True|False|None|and|or|not|try|except|finally|pass|with|lambda|break|continue|raise|is|global|self|super';
function hl(src){return src.split('\n').map(line=>{let out='',m,last=0;const re=new RegExp(`(#.*$)|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')|\\b(${KW})\\b|\\b(\\d+(?:\\.\\d+)?)\\b|\\b([A-Za-z_]\\w*)(?=\\()`,'g');
 while((m=re.exec(line))){out+=esc(line.slice(last,m.index));const c='k-'+(m[1]?'cm':m[2]?'st':m[3]?'kw':m[4]?'nu':'fn');out+=`<span class="${c}">${esc(m[0])}</span>`;last=re.lastIndex;if(!m[0].length)re.lastIndex++;}
 return out+esc(line.slice(last));}).join('\n');}

/* ===== Blok isi materi ===== */
function blok(b,T){switch(b.k){
 case 'p':return `<p>${b.t}</p>`;
 case 'h':return `<h3>${b.t}</h3>`;
 case 'kartu':return `<div class="grid2">${b.s.map(([ik,w,j,t])=>`<div class="tile">${ic(ik,w)}<b>${j}</b>${t}</div>`).join('')}</div>`;
 case 'flip':return `<p class="note only-s">${b.hint||'Ketuk tiap kartu untuk melihat penjelasannya.'}</p><div class="grid2 flips">${b.s.map(([ik,w,j,d,bk])=>`<button class="tile flip"><span class="hint only-s">ketuk</span><span class="fr">${ic(ik,w)}<b>${j}</b>${d||''}</span><span class="bk"><b style="color:var(--sea2)">${b.jb||j}</b>${bk}</span></button>`).join('')}</div>`;
 case 'daftar':return `<div class="card">${b.s.map(([j,t],i)=>`<div class="goal"><span class="n">${b.abc?ABC[i]:i+1}</span><span>${j?`<b>${j}</b>${t?': ':''}`:''}${t||''}</span></div>`).join('')}</div>`;
 case 'langkah':return `<div class="ex">${b.j?`<b>${b.j}</b>`:''}<ol class="steps2">${b.s.map(([l,t])=>`<li><span>${l}</span><div>${t}</div></li>`).join('')}</ol></div>`;
 case 'contoh':return `<div class="ex"><b>${b.j||'Contoh'}</b>${b.t}</div>`;
 case 'tip':return `<div class="tip"><b>${b.j||'Tahukah kamu?'}</b>${b.t}</div>`;
 case 'awas':return `<div class="tip warn"><b>${b.j||'Perhatikan'}</b>${b.t}</div>`;
 case 'tabel':return `<div class="tbl-wrap"><table class="tbl d"><tr>${b.kolom.map(x=>`<th>${x}</th>`).join('')}</tr>${b.baris.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
 case 'kode':return `<div class="pre">${hl(b.t)}</div>${b.hasil!=null?`<div class="out">${esc(b.hasil)}</div>`:''}`;
 case 'bd':return `<div class="bd"><div><b>${b.kiri[0]}</b><ul>${b.kiri[1].map(x=>`<li>${x}</li>`).join('')}</ul></div><div><b>${b.kanan[0]}</b><ul>${b.kanan[1].map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`;
 case 'ilus':return `<div class="ill">${ilus(b,T)}</div>`;
 default:return '';}}
const eb=t=>`<div class="eb"><span class="dot"></span>${t}</div>`;
const tally=(j,rows,benar)=>{const tot=rows.reduce((a,r)=>a+r[1],0)||1;return `<div class="tally only-t"><h4>${j}</h4>${rows.map(([t,n],i)=>`<div class="tl"><span>${t}</span><span>${n}</span><i><b style="width:${n/tot*100}%;${i===benar?'background:var(--ok)':''}"></b></i></div>`).join('')}</div>`;};
const simTally=(n,a)=>{const r=Array.from({length:n},()=>Math.floor(rnd()*4));if(a!=null)r[a]=18+Math.floor(rnd()*9);else r[Math.floor(rnd()*n)]+=10;return r;};

/* ===== Penyusun layar ===== */
window.MPI=function(D){
 seed=(D.p||1)*97+(D.judul||'').length;
 const T=D.tema||'x';document.body.dataset.tema=T;
 document.title=`MPI ${D.mapel} · Pertemuan ${D.p} — ${D.judul}`;
 $('kecil').textContent=`${D.mapel} · ${D.kelas} · Pertemuan ${D.p}`;$('besar').textContent=D.judul;
 const S=[];const add=(t,h)=>S.push(`<section class="scr" data-t="${t}">${h}</section>`);
 const nM=D.materi.length;
 // Awal
 add(0,`<div class="ill">${ilus(D.buka.il,T)}</div>${eb(`${D.bab?D.bab+' · ':''}Pertemuan ${D.p}${D.tp?' · TP '+D.tp:''}`)}<h2>${D.judul}</h2><p class="lead">${D.buka.t}</p>${coach(D.buka.kata||'Hai! Ayo kita belajar bersama. Ketuk <b>Mulai</b> kalau sudah siap.')}`);
 const pm=D.pemantik;add(0,`${eb('Pertanyaan pemantik')}<h2>${pm.q}</h2>${pm.p?`<p class="lead">${pm.p}</p>`:''}<div class="poll only-s">${pm.o.map((t,i)=>`<button class="opt" data-i="${i}"><span class="k">${ABC[i]}</span>${t}</button>`).join('')}</div>
  ${tally('Dugaan kelas',(r=>pm.o.map((t,i)=>[t,r[i]]))(simTally(pm.o.length)))}${coach(pm.kata||'Pilih dugaanmu. Tidak ada jawaban salah di sini!')}`);
 add(0,`${eb('Tujuan pembelajaran')}<h2>Hari ini kamu akan…</h2><div class="card">${D.tujuan.map((t,i)=>`<div class="goal"><span class="n">${i+1}</span><span>${t}</span></div>`).join('')}</div><p class="note">Waktu: 2 JP (90 menit).${D.tujuanCatatan?' '+D.tujuanCatatan:''}</p>`);
 // Memahami
 D.materi.forEach((m,i)=>add(1,`${m.il?`<div class="ill">${ilus(m.il,T)}</div>`:''}${eb(`${D.sumatif&&m.ulas!==false?'Ulasan':'Materi'} ${i+1} dari ${nM}`)}<h2>${m.j}</h2>${m.l?`<p class="lead">${m.l}</p>`:''}${(m.b||[]).map(b=>blok(b,T)).join('')}${m.kata?coach(m.kata):''}`));
 // Cek
 add(2,`${eb('Cek pemahaman · <span class="qNo"></span>')}<h2 class="qText"></h2><div class="qOpts"></div><div class="fb qFb"></div><div class="tally only-t"><h4>Jawaban kelas</h4><div class="qT"></div></div><button class="sbtn only-s qNext" hidden>Soal berikutnya</button>${coach('Pilih satu jawaban. Pembahasannya langsung muncul.')}`);
 // Mengaplikasi
 (D.aplikasi||[]).forEach((a,ai)=>{const head=`${eb(a.info||'Latihan')}<h2>${a.j}</h2>${a.p?`<p class="lead">${a.p}</p>`:''}`;
  if(a.jenis==='pilah')add(3,`${head}<div class="sortList" data-k='${JSON.stringify(a.kat).replace(/'/g,'&#39;')}'>${a.s.map(([t,k,al])=>`<div class="sort" data-a="${k}" data-al="${esc(al||'')}"><p>${t}</p><div class="seg only-s">${a.kat.map((c,ci)=>`<button data-v="${ci}">${c}</button>`).join('')}</div><small></small></div>`).join('')}</div><button class="sbtn only-s sortCheck">Periksa jawaban</button><div class="fb sortFb"></div>${coach('Pilih kategori untuk tiap pernyataan, lalu ketuk <b>Periksa</b>.')}`);
  else if(a.jenis==='urut'){const ord=a.s.map((t,i)=>[t,i]).sort(()=>rnd()-.5);add(3,`${head}<p class="note only-s">Ketuk langkah sesuai urutan yang benar. Ketuk lagi untuk membatalkan.</p><div class="urutL">${ord.map(([t,i])=>`<button class="urut" data-i="${i}" data-n="·">${t}</button>`).join('')}</div><button class="sbtn only-s urutCheck">Periksa urutan</button> <button class="sbtn l only-s urutReset">Ulangi</button><div class="fb urutFb"></div>${coach('Mana yang dilakukan lebih dulu? Pikirkan alurnya.')}`);}
  else if(a.jenis==='kasus')add(3,`${head}${a.s.map((k,ki)=>`<div class="kasus" data-a="${k.a}"><p>${ki+1}. ${k.q}</p>${k.o.map((o,oi)=>`<button class="opt" data-i="${oi}"><span class="k">${ABC[oi]}</span>${o}</button>`).join('')}<div class="fb" data-e="${esc(k.e||'')}"></div></div>`).join('')}${coach('Baca tiap kasus dengan teliti, lalu pilih jawabanmu.')}`);
  else add(3,`${head}${a.langkah?`<div class="card">${a.langkah.map((t,i)=>`<div class="goal"><span class="n">${i+1}</span><span>${t}</span></div>`).join('')}</div>`:''}${(a.b||[]).map(b=>blok(b,T)).join('')}${a.kata?coach(a.kata):''}`);});
 // Tugas
 if(D.tugas){const g=D.tugas,kel=g.jenis==='kelompok';
  add(3,`<div style="margin-top:10px"><span class="badge ${kel?'kel':''}">${si(kel?'tim':'orang')}Tugas ${kel?'kelompok':'individu'}</span></div><h2 style="margin-top:8px">${g.j}</h2>${g.p?`<p class="lead">${g.p}</p>`:''}
  <div class="card">${g.langkah.map((t,i)=>`<div class="goal"><span class="n">${i+1}</span><span>${t}</span></div>`).join('')}</div>${(g.b||[]).map(b=>blok(b,T)).join('')}
  ${g.krit?`<h3>Yang dinilai</h3><div class="card krit">${g.krit.map((t,i)=>`<div class="goal"><span class="n">${ABC[i]}</span><span>${t}</span></div>`).join('')}</div>`:''}
  <p class="note">${si('jam').replace('<svg','<svg style="width:14px;height:14px;vertical-align:-2px;fill:none;stroke:currentColor;stroke-width:2"')} Batas pengumpulan: ${g.tenggat||'akhir pertemuan'}.${kel?' Cukup satu anggota yang mengirim untuk kelompok.':''}</p>
  ${g.kumpul==='ketik'?`<textarea class="only-s tugasTx" placeholder="Tulis jawabanmu di sini"></textarea><button class="sbtn only-s tugasKirim">Kirim ke Tugas</button>`:g.kumpul==='tautan'?`<input type="text" class="only-s" placeholder="Tempel tautan hasil kerja (Canva/Sheets/Drive)"><button class="sbtn only-s tugasKirim">Kirim ke Tugas</button>`:`<button class="sbtn l only-s tugasFoto" style="width:100%">Foto hasil kerja dan kirim ke Tugas</button>`}
  ${coach(kel?'Bagi tugas dengan adil di kelompokmu, ya!':'Kerjakan dengan teliti. Kamu pasti bisa!')}`);}
 // Refleksi
 const R=D.refleksi;add(4,`${eb('Refleksi')}<h2>${R.q}</h2><p class="lead">${R.p||'Pikirkan sejenak, lalu ceritakan kepada pasanganmu. Guru akan meminta 2–3 siswa berbagi.'}</p>${R.petunjuk?`<div class="ex"><b>Petunjuk</b>${R.petunjuk}</div>`:''}
  <h3>Seberapa paham kamu hari ini?</h3><div class="chips only-s feel"><button class="chip">${si('cek')}Sudah paham</button><button class="chip">${si('ragu')}Masih ragu</button><button class="chip">${si('bingung')}Bingung</button></div>
  ${tally('Tingkat paham kelas',[['Sudah paham',18+Math.floor(rnd()*6)],['Masih ragu',5+Math.floor(rnd()*4)],['Bingung',Math.floor(rnd()*3)]])}`);
 // Penutup
 const P=D.tutup,tk=P.tiket;add(5,`${eb('Penutup')}<h2>Ingat hal-hal ini</h2><div class="card">${P.ring.map((t,i)=>`<div class="goal"><span class="n">${i+1}</span><span>${t}</span></div>`).join('')}</div>
  <h3>Tiket keluar</h3><p>${tk.q}</p><div class="exit" data-a="${tk.a}">${tk.o.map((o,i)=>`<button class="opt" data-i="${i}"><span class="k">${ABC[i]}</span>${o}</button>`).join('')}</div><div class="fb exitFb" data-e="${esc(tk.e||'')}"></div>
  <p class="note" style="margin-top:12px">${P.berikut?'Pertemuan berikutnya: '+P.berikut+'. ':''}Tutup dengan doa bersama.</p>`);
 add(5,`<div class="done"><div class="big" id="doneFace"></div><h2 style="margin-top:14px">MPI selesai!</h2>${window.DARI_PUSAT?'<p class="lead">Kerja bagus hari ini!</p><p class="note" id="simpanStatus">Menyimpan kemajuan…</p>':'<p class="lead">Kerja bagus hari ini. Box hadiahmu sudah dibuka dan itemnya tersimpan di koleksi avatar.</p><p class="note">Kemajuan tersimpan otomatis.</p>'}</div>`);
 $('main').innerHTML=S.join('')+(window.DARI_PUSAT?'':'<p class="sample">Contoh tampilan · jawaban tidak disimpan</p>');
 pasang(D);};

/* ===== Interaksi ===== */
function pasang(D){
 const scr=$$('.scr');
 $$('.poll').forEach(p=>p.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;$$('.opt',p).forEach(o=>o.classList.toggle('sel',o===b));react(b.closest('.scr'),null,D.pemantik.balas||'Dugaan yang menarik! Kita buktikan bersama hari ini.');}));
 $$('.flips').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('.flip');if(b)b.classList.toggle('on');}));
 // cek pemahaman
 const QS=D.cek,cs=$$('.qOpts')[0].closest('.scr'),q$=s=>cs.querySelector(s);let qi=0,qs=0;
 function showQ(){const Q=QS[qi];q$('.qNo').textContent=`Soal ${qi+1} dari ${QS.length}`;q$('.qText').innerHTML=Q.q;
  q$('.qOpts').innerHTML=Q.o.map((t,i)=>`<button class="opt" data-i="${i}"><span class="k">${ABC[i]}</span>${t}</button>`).join('');
  q$('.qFb').className='fb qFb';q$('.qNext').hidden=true;const tt=simTally(Q.o.length,Q.a);
  q$('.qT').innerHTML=Q.o.map((t,i)=>`<div class="tl"><span>${ABC[i]}. ${t}</span><span>${tt[i]}</span><i><b style="width:${tt[i]/tt.reduce((a,b)=>a+b,0)*100}%;${i===Q.a?'background:var(--ok)':''}"></b></i></div>`).join('');}
 q$('.qOpts').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const Q=QS[qi],i=+b.dataset.i,ok=i===Q.a;if(ok)qs++;
  $$('.opt',q$('.qOpts')).forEach((o,j)=>{o.disabled=true;if(j===Q.a)o.classList.add('ok');else if(j===i)o.classList.add('no');});
  q$('.qFb').className='fb qFb on '+(ok?'ok':'no');q$('.qFb').innerHTML=(ok?'<b>Tepat!</b> ':'<b>Belum tepat.</b> ')+Q.e;
  react(cs,ok,ok?PUJI[qi%PUJI.length]:'Tidak apa-apa, baca pembahasannya ya.');
  if(qi<QS.length-1)q$('.qNext').hidden=false;else q$('.qNo').textContent=`Selesai · ${qs} dari ${QS.length} benar`;});
 q$('.qNext').addEventListener('click',()=>{qi++;showQ();});showQ();
 // pilah
 $$('.sortList').forEach(L=>{const sc=L.closest('.scr'),kat=JSON.parse(L.dataset.k),n=$$('.sort',L).length;
  L.addEventListener('click',e=>{const b=e.target.closest('.seg button');if(!b)return;const c=b.closest('.sort');c.dataset.v=b.dataset.v;$$('button',c).forEach(x=>x.classList.toggle('on',x===b));c.classList.remove('ok','no');c.querySelector('small').textContent='';});
  sc.querySelector('.sortCheck').addEventListener('click',()=>{let ok=0,ans=0;$$('.sort',L).forEach(c=>{if(c.dataset.v==null)return;ans++;const y=c.dataset.v===c.dataset.a;if(y)ok++;c.classList.toggle('ok',y);c.classList.toggle('no',!y);c.querySelector('small').textContent=y?'Tepat':(c.dataset.al||`Jawaban: ${kat[+c.dataset.a]}`);});
   const fb=sc.querySelector('.sortFb');if(ans<n){fb.className='fb sortFb on no';fb.textContent=`Masih ada ${n-ans} pernyataan yang belum dipilih.`;return;}
   const good=ok>=Math.ceil(n*.75);fb.className='fb sortFb on '+(good?'ok':'no');fb.innerHTML=`<b>${ok} dari ${n} benar.</b> ${ok===n?'Sempurna!':good?'Bagus! Perhatikan yang ditandai merah.':'Baca lagi materinya, lalu coba perbaiki.'}`;react(sc,good,good?'Kerja bagus!':'Coba perhatikan lagi penjelasan di bawah tiap pernyataan.');});});
 // urut
 $$('.urutL').forEach(L=>{const sc=L.closest('.scr');let k=0;
  L.addEventListener('click',e=>{const b=e.target.closest('.urut');if(!b)return;$$('.urut',L).forEach(x=>x.classList.remove('ok','no'));
   if(b.classList.contains('on')){const v=+b.dataset.n;$$('.urut.on',L).forEach(x=>{if(+x.dataset.n>=v){x.classList.remove('on');x.dataset.n='·';}});k=v-1;return;}
   b.classList.add('on');b.dataset.n=++k;});
  sc.querySelector('.urutReset').addEventListener('click',()=>{k=0;$$('.urut',L).forEach(x=>{x.classList.remove('on','ok','no');x.dataset.n='·';});sc.querySelector('.urutFb').className='fb urutFb';});
  sc.querySelector('.urutCheck').addEventListener('click',()=>{const all=$$('.urut',L),fb=sc.querySelector('.urutFb');if(k<all.length){fb.className='fb urutFb on no';fb.textContent=`Masih ada ${all.length-k} langkah yang belum diurutkan.`;return;}
   let ok=0;all.forEach(x=>{const y=+x.dataset.n-1===+x.dataset.i;if(y)ok++;x.classList.toggle('ok',y);x.classList.toggle('no',!y);});
   fb.className='fb urutFb on '+(ok===all.length?'ok':'no');fb.innerHTML=ok===all.length?'<b>Urutan tepat!</b>':`<b>${ok} dari ${all.length} di posisi yang tepat.</b> Ketuk Ulangi, lalu coba lagi.`;react(sc,ok===all.length,ok===all.length?'Urutannya pas!':'Hampir! Coba pikirkan lagi.');});});
 // kasus
 $$('.kasus').forEach(K=>K.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const a=+K.dataset.a,i=+b.dataset.i,ok=i===a;
  $$('.opt',K).forEach((o,j)=>{o.disabled=true;if(j===a)o.classList.add('ok');else if(j===i)o.classList.add('no');});
  const fb=K.querySelector('.fb');fb.className='fb on '+(ok?'ok':'no');fb.innerHTML=(ok?'<b>Tepat!</b> ':'<b>Belum tepat.</b> ')+fb.dataset.e;react(K.closest('.scr'),ok,ok?PUJI[Math.floor(rnd()*PUJI.length)]:'Baca penjelasannya, ya.');}));
 // tiket keluar, tugas, refleksi
 $$('.exit').forEach(X=>X.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const a=+X.dataset.a,i=+b.dataset.i,ok=i===a;
  $$('.opt',X).forEach((o,j)=>{o.disabled=true;if(j===a)o.classList.add('ok');else if(j===i)o.classList.add('no');});const fb=X.nextElementSibling;fb.className='fb exitFb on '+(ok?'ok':'no');fb.innerHTML=(ok?'<b>Tepat!</b> ':'<b>Belum tepat.</b> ')+fb.dataset.e;}));
 $$('.tugasFoto').forEach(b=>b.addEventListener('click',()=>toast('Kamera HP terbuka, foto dikirim ke menu Tugas (contoh)')));
 $$('.tugasKirim').forEach(b=>b.addEventListener('click',()=>toast('Terkirim ke menu Tugas (contoh)')));
 $$('.feel').forEach(f=>f.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;$$('.chip',f).forEach(c=>c.classList.toggle('sel',c===b));}));
 // navigasi
 const W=D.waktu||[10,25,5,30,10,10];const TAHAP=['Awal','Memahami','Cek','Mengaplikasi','Refleksi','Penutup'];
 $('steps').innerHTML=TAHAP.map((t,i)=>`<div class="st" style="--w:${W[i]}"><i><b></b></i><span>${t}</span></div>`).join('');
 let cur=0;
 function go(n){cur=Math.max(0,Math.min(scr.length-1,n));scr.forEach((s,i)=>s.classList.toggle('on',i===cur));
  const t=+scr[cur].dataset.t,inT=scr.filter(s=>+s.dataset.t===t),k=inT.indexOf(scr[cur])+1;
  $$('.st').forEach((s,i)=>{s.classList.toggle('on',i===t);s.querySelector('b').style.width=i<t?'100%':i===t?(k/inT.length*100)+'%':'0';});
  if(cur===scr.length-1)$$('.st b').forEach(b=>b.style.width='100%');
  $('prev').disabled=cur===0;const last=cur===scr.length-2,done=cur===scr.length-1;
  $('next').textContent=cur===0?'Mulai':last?'Selesaikan MPI':done?'Kembali ke Belajar':'Lanjut';
  location.hash='l'+cur;window.scrollTo({top:0,behavior:'smooth'});}
 $('prev').onclick=()=>go(cur-1);
 $('next').onclick=()=>{if(cur===scr.length-2){if(window.DARI_PUSAT){go(cur+1);simpanPusat();return;}go(cur+1);return;}if(cur===scr.length-1){MPI_KEMBALI();return;}go(cur+1);};
 function simpanPusat(){const el=$('simpanStatus'),id=new URLSearchParams(location.search).get('id');if(!el)return;el.textContent='Menyimpan kemajuan…';
  if(!window.API){el.textContent='Kemajuan tidak tersimpan (server belum terhubung).';return;}
  API.panggil('mpiSelesai',{mpi:id}).then(r=>{const K={kostum:'Kostum',aksesoris:'Aksesoris',pet:'Pet'},T={P:'Perunggu',S:'Perak',E:'Emas'};el.textContent='Kemajuan tersimpan di akunmu.';}).catch(e=>{el.innerHTML='';el.append(e.message+' ');const b=document.createElement('button');b.className='chip';b.textContent='Coba lagi';b.onclick=simpanPusat;el.append(b);});}
 document.addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(e.key==='ArrowRight')$('next').click();if(e.key==='ArrowLeft')go(cur-1);});
 $('tayang').onclick=e=>{const on=document.body.classList.toggle('tayang');e.currentTarget.setAttribute('aria-pressed',on);toast(on?'Mode tayang: tampilkan dari HP guru ke proyektor':'Kembali ke tampilan siswa');};
 paintFaces();$('doneFace').innerHTML=face('senang');
 const h=+(location.hash.match(/^#l(\d+)/)||[])[1];go(isNaN(h)?0:h);}
})();

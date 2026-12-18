/* Pustaka item avatar — bagian dasar. Opsi {hd:1} memakai gambar detail dari detail.js (bila dimuat).
   Isi: alat warna, kit gambar (gradasi, pola, bahan), avatar bervolume, penyusun lapisan, pet, CSS gerak.
   Data item ada di kostum.js, aksesoris.js, pet.js (memanggil ITEM.tambah). */
(function(G){
'use strict';
/* ---------- warna ---------- */
const hx=h=>{h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.substr(i,2),16));};
const toHex=(r,g,b)=>'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const hsl=c=>{let [r,g,b]=hx(c).map(v=>v/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0;const l=(mx+mn)/2;
 if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;}return [h,s,l];};
const dariHsl=(h,s,l)=>{h=(((h%360)+360)%360)/360;if(!s)return toHex(l*255,l*255,l*255);
 const f=(p,q,t)=>{if(t<0)t+=1;if(t>1)t-=1;return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p;};
 const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;return toHex(f(p,q,h+1/3)*255,f(p,q,h)*255,f(p,q,h-1/3)*255);};
const terang=(c,a)=>{if(!c||c[0]!=='#')return c;const [h,s,l]=hsl(c);return dariHsl(h,s,Math.max(0,Math.min(1,l+a)));};
const putar=(c,d)=>{if(!c||c[0]!=='#')return c;const [h,s,l]=hsl(c);return s<.18||l>.93||l<.08?c:dariHsl(h+d,s,l);};
const namaWarna=c=>{const [h,s,l]=hsl(c);if(l>.9)return 'Putih';if(l<.14)return 'Hitam';if(s<.18)return 'Abu';
 if(h<12||h>=338)return l<.33?'Marun':'Merah';if(h<45)return l<.42||s<.5?'Cokelat':'Oranye';if(h<66)return 'Kuning';if(h<155)return 'Hijau';
 if(h<192)return 'Toska';if(h<252)return l<.3?'Dongker':'Biru';if(h<292)return 'Ungu';return 'Merah Muda';};
const GEM=[['Rubi',348],['Safir',222],['Zamrud',156]];
const cermin=p=>p.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g,(m,x,y)=>`${+(200-x).toFixed(1)} ${y}`);
const FONT=`font-family="'Plus Jakarta Sans',system-ui,sans-serif"`;

/* ---------- bentuk badan avatar (koordinat 200 x 260) ---------- */
const P={
 torso:'M74 150 Q66 152 64 166 L60 200 Q60 208 70 208 L130 208 Q140 208 140 200 L136 166 Q134 152 126 150 Z',
 jubah:'M74 150 Q66 152 64 166 L55 226 Q55 233 64 233 L136 233 Q145 233 145 226 L136 166 Q134 152 126 150 Z',
 gaun:'M74 150 Q66 152 64 166 L48 228 Q48 236 60 236 L140 236 Q152 236 152 228 L136 166 Q134 152 126 150 Z',
 lengan:'M68 162 Q48 172 46 192 Q48 202 58 198 Q62 186 72 180 Z',
 lenganPd:'M68 160 Q50 168 47 183 Q54 190 62 187 Q65 180 72 177 Z',
 lenganLb:'M68 160 Q44 170 37 199 Q47 208 63 201 Q64 188 72 180 Z',
 rompiL:'M74 150 Q66 152 64 166 L60 200 Q60 208 70 208 L95 208 L95 172 L85 151 Z',
 hood:'M64 158 Q60 128 100 124 Q140 128 136 158 Q100 172 64 158 Z'
};
const bintangD=(x,y,r,ir=.45,n=5)=>{let s='';for(let i=0;i<n*2;i++){const a=Math.PI/n*i-Math.PI/2,rr=i%2?r*ir:r;s+=(i?'L':'M')+(x+Math.cos(a)*rr).toFixed(1)+' '+(y+Math.sin(a)*rr).toFixed(1)+' ';}return s+'Z';};
const kilauD=(x,y,s)=>`M${x} ${y-s} Q${x} ${y} ${x+s} ${y} Q${x} ${y} ${x} ${y+s} Q${x} ${y} ${x-s} ${y} Q${x} ${y} ${x} ${y-s} Z`;

/* ---------- kit gambar (satu per gambar, id unik) ---------- */
let UID=0;
function Kit(){
 const id='it'+(UID++).toString(36);let n=0;const defs=[];const cache={};
 const once=(key,make)=>{if(!cache[key]){const i=id+'_'+(n++);cache[key]=i;defs.push(make(i));}return `url(#${cache[key]})`;};
 const k={P,cermin,bintangD,kilauD,terang,FONT,defs,
  f:c=>String(c).startsWith('url')?c:k.g(c),
  g:(c,a=.1,b=-.14)=>once('g'+c+a+b,i=>`<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${terang(c,a)}"/><stop offset="1" stop-color="${terang(c,b)}"/></linearGradient>`),
  r:c=>once('r'+c,i=>`<radialGradient id="${i}" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${terang(c,.17)}"/><stop offset=".6" stop-color="${c}"/><stop offset="1" stop-color="${terang(c,-.2)}"/></radialGradient>`),
  cyl:()=>once('cyl',i=>`<linearGradient id="${i}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a1608" stop-opacity=".3"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".2"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1608" stop-opacity=".36"/></linearGradient>`),
  emas:()=>once('emas',i=>`<linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff5c4"/><stop offset=".28" stop-color="#f7cc4a"/><stop offset=".55" stop-color="#c58b17"/><stop offset=".78" stop-color="#f4d56e"/><stop offset="1" stop-color="#a46a0f"/></linearGradient>`),
  perak:()=>once('perak',i=>`<linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="#d7dde5"/><stop offset=".55" stop-color="#97a2b0"/><stop offset=".78" stop-color="#e9edf2"/><stop offset="1" stop-color="#77818f"/></linearGradient>`),
  perunggu:()=>once('prg',i=>`<linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8d1a6"/><stop offset=".35" stop-color="#cd8648"/><stop offset=".65" stop-color="#8d5123"/><stop offset="1" stop-color="#d9995f"/></linearGradient>`),
  kristal:c=>once('kr'+c,i=>`<linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${terang(c,.38)}" stop-opacity=".95"/><stop offset=".45" stop-color="${terang(c,.08)}" stop-opacity=".7"/><stop offset=".7" stop-color="${terang(c,.3)}" stop-opacity=".9"/><stop offset="1" stop-color="${terang(c,-.12)}" stop-opacity=".8"/></linearGradient>`),
  sinar:c=>once('sn'+c,i=>`<radialGradient id="${i}"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset=".55" stop-color="${c}" stop-opacity=".25"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`),
  galaksi:c=>once('gx'+c,i=>`<radialGradient id="${i}" cx=".4" cy=".35" r=".9"><stop offset="0" stop-color="${terang(c,.25)}"/><stop offset=".35" stop-color="${c}"/><stop offset=".7" stop-color="#241047"/><stop offset="1" stop-color="#0b0820"/></radialGradient>`),
  glow:(s=2.5)=>once('gl'+s,i=>`<filter id="${i}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${s}" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`),
  blur:(s=3)=>once('bl'+s,i=>`<filter id="${i}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${s}"/></filter>`),
  clip:d=>once('cp'+d,i=>`<clipPath id="${i}"><path d="${d}"/></clipPath>`),
  pola:(j,c1,c2='none')=>once('pl'+j+c1+c2,i=>{const u=`patternUnits="userSpaceOnUse"`;const POLA={
   garis:`<pattern id="${i}" width="14" height="14" ${u}><rect width="14" height="6" fill="${c1}"/></pattern>`,
   garisT:`<pattern id="${i}" width="12" height="12" ${u}><rect width="5" height="12" fill="${c1}"/></pattern>`,
   kotak:`<pattern id="${i}" width="18" height="18" ${u}><rect width="18" height="7" fill="${c1}" opacity=".55"/><rect width="7" height="18" fill="${c1}" opacity=".55"/><rect x="11" width="1.6" height="18" fill="${c2}" opacity=".5"/><rect y="11" width="18" height="1.6" fill="${c2}" opacity=".5"/></pattern>`,
   petak:`<pattern id="${i}" width="12" height="12" ${u}><rect width="6" height="6" fill="${c1}"/><rect x="6" y="6" width="6" height="6" fill="${c1}"/></pattern>`,
   titik:`<pattern id="${i}" width="12" height="12" ${u}><circle cx="6" cy="6" r="2.2" fill="${c1}"/></pattern>`,
   daun:`<pattern id="${i}" width="28" height="28" ${u}><path d="M4 18 Q8 4 20 4 Q18 16 4 18 Z" fill="${c1}"/><path d="M4 18 L16 8" stroke="${c2}" stroke-width="1"/><path d="M18 26 Q22 18 28 18 Q26 25 18 26 Z" fill="${c1}" opacity=".8"/></pattern>`,
   batik:`<pattern id="${i}" width="20" height="20" ${u}><g fill="${c1}"><ellipse cx="10" cy="4.5" rx="3" ry="4.5"/><ellipse cx="10" cy="15.5" rx="3" ry="4.5"/><ellipse cx="4.5" cy="10" rx="4.5" ry="3"/><ellipse cx="15.5" cy="10" rx="4.5" ry="3"/></g><circle cx="10" cy="10" r="1.6" fill="${c2}"/><circle cx="0" cy="0" r="1.4" fill="${c2}"/><circle cx="20" cy="20" r="1.4" fill="${c2}"/></pattern>`,
   bintang:`<pattern id="${i}" width="24" height="24" ${u}><path d="${bintangD(6,7,3.4)}" fill="${c1}"/><path d="${bintangD(18,18,2.4)}" fill="${c1}" opacity=".8"/><circle cx="18" cy="5" r=".9" fill="${c1}"/></pattern>`,
   awan:`<pattern id="${i}" width="34" height="24" ${u}><g fill="${c1}" opacity=".9"><circle cx="8" cy="10" r="4"/><circle cx="13" cy="8" r="5"/><circle cx="18" cy="10" r="4"/><rect x="8" y="10" width="10" height="4"/></g><g fill="${c1}" opacity=".7"><circle cx="26" cy="21" r="3"/><circle cx="30" cy="20" r="3.6"/></g></pattern>`,
   tiedye:`<pattern id="${i}" width="44" height="44" ${u}><circle cx="22" cy="22" r="18" fill="none" stroke="${c1}" stroke-width="6" opacity=".7"/><circle cx="22" cy="22" r="8" fill="none" stroke="${c2}" stroke-width="5" opacity=".7"/><circle cx="0" cy="0" r="10" fill="none" stroke="${c2}" stroke-width="5" opacity=".6"/><circle cx="44" cy="44" r="10" fill="none" stroke="${c2}" stroke-width="5" opacity=".6"/></pattern>`,
   rajut:`<pattern id="${i}" width="10" height="10" ${u}><path d="M0 2 L5 8 L10 2" fill="none" stroke="${c1}" stroke-width="1.8" opacity=".7"/></pattern>`,
   sisik:`<pattern id="${i}" width="12" height="10" ${u}><path d="M0 10 Q6 -1 12 10" fill="none" stroke="${c1}" stroke-width="1.6"/><path d="M-6 5 Q0 -6 6 5 M6 5 Q12 -6 18 5" fill="none" stroke="${c1}" stroke-width="1.6" opacity=".6"/></pattern>`,
   sirkuit:`<pattern id="${i}" width="30" height="30" ${u}><path d="M2 6 H12 L18 12 V24 M24 2 V8 H30 M6 30 V20 H12" fill="none" stroke="${c1}" stroke-width="1.4"/><circle cx="18" cy="25" r="1.8" fill="${c1}"/><circle cx="12" cy="6" r="1.6" fill="${c1}"/></pattern>`,
   zigzag:`<pattern id="${i}" width="16" height="12" ${u}><path d="M0 8 L4 3 L8 8 L12 3 L16 8" fill="none" stroke="${c1}" stroke-width="2"/></pattern>`,
   kamo:`<pattern id="${i}" width="40" height="40" ${u}><path d="M2 8 Q10 0 18 6 Q22 14 12 16 Q2 16 2 8Z M24 22 Q34 16 38 26 Q36 36 26 32 Q20 28 24 22Z" fill="${c1}"/><path d="M6 28 Q12 22 16 30 Q12 38 6 34Z M26 4 Q34 2 34 10 Q28 14 24 10Z" fill="${c2}"/></pattern>`
  };return POLA[j]||POLA.titik;}),
  /* bagian pakaian */
  badan(w,o={}){const d=o.d||P[o.bentuk||'torso'];let s=`<path d="${d}" fill="${k.f(w)}"/>`;
   if(o.pola)s+=`<path d="${d}" fill="${k.pola(...o.pola)}" opacity="${o.polaO||.9}"/>`;return s+`<path d="${d}" fill="${k.cyl()}"/>`;},
  lengan(w,j='panjang',o={}){const d=j==='pendek'?P.lenganPd:j==='lebar'?P.lenganLb:P.lengan;let s='';
   for(const p of [d,cermin(d)]){s+=`<path d="${p}" fill="${k.f(w)}"/>`;if(o.pola)s+=`<path d="${p}" fill="${k.pola(...o.pola)}" opacity=".9"/>`;s+=`<path d="${p}" fill="${k.cyl()}"/>`;}
   if(o.manset){const m=j==='pendek'?['M47 181 Q54 188 62 186 L63 182 Q55 184 48 177 Z']:j==='lebar'?['M37 197 Q47 206 63 200 L63 195 Q48 201 39 192 Z']:['M46 190 Q48 200 58 197 L60 192 Q52 194 47 186 Z'];s+=m.concat(m.map(cermin)).map(p=>`<path d="${p}" fill="${o.manset}"/>`).join('');}
   if(o.lis){s+=[`M56 168 Q46 178 46 190`,cermin(`M56 168 Q46 178 46 190`)].map(p=>`<path d="${p}" stroke="${o.lis}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`).join('');}
   return s;},
  celana(w,j='panjang',o={}){if(j==='pendek')return [74,104].map(x=>`<rect x="${x}" y="200" width="22" height="17" rx="5" fill="${k.f(w)}"/><rect x="${x}" y="200" width="22" height="17" rx="5" fill="${k.cyl()}"/>`).join('');
   if(j==='lebar')return [72,102].map(x=>`<path d="M${x} 200 H${x+26} L${x+27} 233 H${x-1} Z" fill="${k.f(w)}"/><path d="M${x} 200 H${x+26} L${x+27} 233 H${x-1} Z" fill="${k.cyl()}"/>`).join('');
   return [74,104].map(x=>`<rect x="${x}" y="200" width="22" height="34" rx="8" fill="${k.f(w)}"/>${o.pola?`<rect x="${x}" y="200" width="22" height="34" rx="8" fill="${k.pola(...o.pola)}"/>`:''}<rect x="${x}" y="200" width="22" height="34" rx="8" fill="${k.cyl()}"/>`).join('');},
  sepatu(w,j){if(j==='bot')return [84,116].map(x=>`<rect x="${x-12}" y="218" width="24" height="20" rx="6" fill="${k.f(w)}"/><ellipse cx="${x}" cy="238" rx="16" ry="7.5" fill="${k.f(w)}"/><ellipse cx="${x-5}" cy="224" rx="4" ry="6" fill="#fff" opacity=".22"/><rect x="${x-14}" y="240" width="28" height="3" rx="1.5" fill="#000" opacity=".25"/>`).join('');
   return [84,116].map(x=>`<ellipse cx="${x}" cy="241" rx="16" ry="9" fill="#f3eee6"/><ellipse cx="${x}" cy="237" rx="15" ry="8.5" fill="${k.f(w)}"/><ellipse cx="${x-4}" cy="233" rx="7" ry="3" fill="#fff" opacity=".3"/>`).join('');},
  kerah(j,c,c2){switch(j){
   case 'bulat':return `<path d="M78 150 Q100 170 122 150" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
   case 'v':return `<path d="M84 151 L100 175 L116 151 Z" fill="${c}"/><path d="M84 151 L100 175 L116 151" stroke="${c2||terang(c,-.15)}" stroke-width="3" fill="none" stroke-linejoin="round"/>`;
   case 'kemeja':return `<path d="M84 150 L100 166 L80 174 Q76 162 84 150 Z" fill="${k.f(c)}"/><path d="M116 150 L100 166 L120 174 Q124 162 116 150 Z" fill="${k.f(c)}"/>`;
   case 'tinggi':return `<path d="M78 148 Q100 158 122 148 L123 165 Q100 174 77 165 Z" fill="${k.f(c)}"/><path d="M78 160 Q100 168 122 160" stroke="#000" stroke-opacity=".12" stroke-width="2" fill="none"/>`;
   case 'pelaut':return `<path d="M74 152 L100 190 L126 152 L118 150 L100 176 L82 150 Z" fill="${k.f(c)}"/><path d="M79 156 L100 186 L121 156" stroke="${c2||'#fff'}" stroke-width="2" fill="none"/>`;
   case 'jas':return `<path d="M84 151 L100 190 L116 151 Z" fill="${c2||'#fff'}"/><path d="M86 151 L100 190 L91 171 L78 168 Q78 157 86 151 Z" fill="${k.f(c)}"/><path d="M114 151 L100 190 L109 171 L122 168 Q122 157 114 151 Z" fill="${k.f(c)}"/>`;
  }return '';},
  kancing:(c,ys=[176,190],x=100,r=2.6)=>ys.map(y=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${k.f(c)}"/><circle cx="${x-.8}" cy="${y-.8}" r="${r*.35}" fill="#fff" opacity=".6"/>`).join(''),
  resleting:(c,y1=158,y2=207)=>`<path d="M100 ${y1} V${y2}" stroke="${c}" stroke-width="2.4"/><rect x="97.5" y="${y1+12}" width="5" height="9" rx="2" fill="${c}"/>`,
  saku:(c,x,y,w=16,h=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${k.f(c)}"/><path d="M${x} ${y+4} H${x+w}" stroke="#000" stroke-opacity=".18" stroke-width="1.5"/>`,
  sabuk:(c,g,y=194)=>`<path d="M61 ${y} H139 L139.6 ${y+8} H60.4 Z" fill="${k.f(c)}"/>${g?`<rect x="93" y="${y-1.5}" width="14" height="11" rx="2.5" fill="${k.f(g)}"/><rect x="96.5" y="${y+1.5}" width="7" height="5" rx="1" fill="${k.f(c)}"/>`:''}`,
  lencana:(c,x,y,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${k.f(c)}"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.35}" fill="#fff" opacity=".45"/>`,
  salib:(c,x,y,s=6)=>`<path d="M${x-s*.33} ${y-s} H${x+s*.33} V${y-s*.33} H${x+s} V${y+s*.33} H${x+s*.33} V${y+s} H${x-s*.33} V${y+s*.33} H${x-s} V${y-s*.33} H${x-s*.33} Z" fill="${c}"/>`,
  teks:(t,c,x=100,y=188,fs=10,w=800)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${c}" ${FONT}>${t}</text>`,
  dasi:c=>`<path d="M96 158 L104 158 L102.5 165 L106 188 L100 195 L94 188 L97.5 165 Z" fill="${k.f(c)}"/><path d="M96 158 L104 158 L102.5 165 L97.5 165 Z" fill="#000" opacity=".15"/>`,
  bintang:(x,y,r,c,a='')=>`<path d="${bintangD(x,y,r)}" fill="${k.f(c)}" ${a}/>`,
  rompi(c,o={}){const d=P.rompiL,d2=cermin(d);return [d,d2].map(p=>`<path d="${p}" fill="${k.f(c)}"/>${o.pola?`<path d="${p}" fill="${k.pola(...o.pola)}"/>`:''}<path d="${p}" fill="${k.cyl()}"/>`).join('');},
  tudung:c=>`<path d="${P.hood}" fill="${k.f(c)}"/><path d="M70 156 Q100 166 130 156" stroke="#000" stroke-opacity=".15" stroke-width="3" fill="none"/>`,
  jubahB:(c,o={})=>`<g class="fx-kibar"><path d="M70 150 Q100 142 130 150 L${o.lebar?160:150} ${o.y||238} Q100 ${(o.y||238)+10} ${o.lebar?40:50} ${o.y||238} Z" fill="${k.f(c)}"/>${o.dalam?`<path d="M76 152 Q100 146 124 152 L${o.lebar?150:142} ${(o.y||238)-2} Q100 ${(o.y||238)+6} ${o.lebar?50:58} ${(o.y||238)-2} Z" fill="${k.f(o.dalam)}"/>`:''}</g>`,
  tali:(c,x1,y1,x2,y2,w=3)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`,
  kilau(n=6,c='#fff3b0',pos){const P0=pos||[[26,70],[176,86],[18,156],[184,166],[38,226],[164,230],[100,14],[150,30]];
   return P0.slice(0,n).map(([x,y],i)=>`<path class="fx-kilau" style="animation-delay:-${(i*.37).toFixed(2)}s" d="${kilauD(x,y,5+(i%3)*1.5)}" fill="${c}"/>`).join('');},
  aura:(c,rx=78,ry=110,cy=140)=>`<ellipse class="fx-denyut" cx="100" cy="${cy}" rx="${rx}" ry="${ry}" fill="${k.sinar(c)}"/>`,
  /* pet: kepala & badan standar */
  bola:(cx,cy,rx,ry,c,a='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${k.r(c)}" ${a}/>`,
  mata(cx,cy,gap=11,r=4.6,j='bulat',c='#1d120b'){const E=[cx-gap,cx+gap];
   if(j==='tutup')return E.map(x=>`<path d="M${x-r} ${cy+1} Q${x} ${cy-r} ${x+r} ${cy+1}" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`).join('');
   if(j==='robot')return `<g class="fx-kedip">${E.map(x=>`<rect x="${x-r}" y="${cy-r*.8}" width="${r*2}" height="${r*1.6}" rx="${r*.6}" fill="${c}" filter="${k.glow(1.4)}"/>`).join('')}</g>`;
   const hl=j==='bintang'?E.map(x=>`<path d="${bintangD(x+r*.2,cy-r*.15,r*.62,.5)}" fill="#fff"/>`).join(''):E.map(x=>`<circle cx="${x+r*.35}" cy="${cy-r*.4}" r="${r*.38}" fill="#fff"/><circle cx="${x-r*.35}" cy="${cy+r*.4}" r="${r*.16}" fill="#fff" opacity=".8"/>`).join('');
   return `<g class="fx-kedip">${E.map(x=>`<ellipse cx="${x}" cy="${cy}" rx="${r}" ry="${r*1.15}" fill="${c}"/>`).join('')}${hl}</g>`;},
  pipi:(cx,cy,gap=17,c='#ff8a8a')=>[cx-gap,cx+gap].map(x=>`<ellipse cx="${x}" cy="${cy}" rx="5" ry="3" fill="${c}" opacity=".45"/>`).join(''),
  mulut(cx,cy,j='senyum',c='#6b2c1f'){switch(j){
   case 'w':return `<path d="M${cx-5} ${cy} Q${cx-2.5} ${cy+3.5} ${cx} ${cy} Q${cx+2.5} ${cy+3.5} ${cx+5} ${cy}" stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
   case 'paruh':return `<path d="M${cx-5} ${cy-2} L${cx+5} ${cy-2} L${cx} ${cy+5} Z" fill="${k.f(c)}"/>`;
   case 'bebek':return `<ellipse cx="${cx}" cy="${cy+1}" rx="8" ry="4" fill="${k.f(c)}"/><path d="M${cx-7} ${cy+1} H${cx+7}" stroke="#000" stroke-opacity=".2"/>`;
   case 'o':return `<ellipse cx="${cx}" cy="${cy+1}" rx="2.6" ry="3" fill="${c}"/>`;
   default:return `<path d="M${cx-4} ${cy} Q${cx} ${cy+4} ${cx+4} ${cy}" stroke="${c}" stroke-width="1.9" fill="none" stroke-linecap="round"/>`;}},
  hidung:(cx,cy,c='#5a2d1d')=>`<ellipse cx="${cx}" cy="${cy}" rx="2.6" ry="1.9" fill="${c}"/>`,
  kaki2:(cx,y,gap,c,rx=7,ry=4.5)=>[cx-gap,cx+gap].map(x=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${k.f(c)}"/>`).join('')
 };
 return k;
}

/* ---------- daftar item ---------- */
const DATA={kostum:[],aksesoris:[],pet:[]};const BY={};
const TINGKAT={P:'Perunggu',S:'Perak',E:'Emas'};
function tambah(kat,list){list.forEach((it,i)=>{it.kat=kat;it.no=DATA[kat].filter(x=>x.t===it.t).length+1;it.id=kat[0]+'-'+it.t.toLowerCase()+'-'+String(it.no).padStart(2,'0');DATA[kat].push(it);BY[it.id]=it;});}
function varian(it){if(it._v)return it._v;const base=it.c||['#4f8ef7'];let res;
 if(it.t==='E'){const h0=hsl(base[0])[0];res=GEM.map(([g,h])=>({w:g,pal:base.map(c=>putar(c,h-h0))}));}
 else{const offs=it.v||[0,125,235],used=[];res=offs.map(o=>{let d=o,p,nm,tr=0;do{p=base.map(c=>putar(c,d));const s=p.find(c=>c[0]==='#'&&hsl(c)[1]>=.18&&hsl(c)[2]<.93&&hsl(c)[2]>.08)||p[0];nm=namaWarna(s);d+=28;tr++;}while(used.includes(nm)&&tr<13);used.push(nm);return {w:nm,pal:p};});}
 return it._v=res;}
const namaItem=(it,v=0)=>`${it.n} ${varian(it)[v].w}`;


/* ---------- karakter dasar (gratis, dipilih saat membuat avatar) ---------- */
const KULIT_L=[['Sangat Terang','#fde0cb'],['Terang','#f6c4a2'],['Kuning Langsat','#ecb58a'],['Sawo Matang','#cf9566'],['Cokelat','#a9714a'],['Gelap','#7a4d31']];
const WARNA_RAMBUT=[['Hitam','#2b1d16'],['Cokelat Tua','#5a341d'],['Cokelat','#8a5530'],['Karamel','#b9783d'],['Pirang','#dcae5a'],['Merah','#a8402c'],['Biru','#3b5bb5'],['Ungu','#7046a8']];
const WARNA_BAJU=[['Kuning','#f6c445'],['Merah','#e2574c'],['Oranye','#f08a3c'],['Hijau','#3fae6a'],['Toska','#1fb3a6'],['Biru','#3f7ee8'],['Ungu','#8b5cf6'],['Merah Muda','#ec6fa8'],['Putih','#f4f4f1'],['Hitam','#33363d']];
/* rambut: d = depan (di atas wajah), b = belakang (di balik badan), a = volume atas (disembunyikan saat memakai topi) */
const DUA=(d)=>[d,cermin(d)];
const RAMBUT_L=[
 {n:'Jabrik',d:['M40 104 Q34 44 100 40 Q166 44 160 104 L152 98 L148 82 L138 92 L130 74 L118 88 L106 70 L94 86 L82 72 L72 90 L62 80 L56 98 Z']},
 {n:'Belah Samping',d:['M40 106 Q34 42 100 40 Q166 42 160 106 Q157 84 148 72 Q112 94 66 70 Q52 82 46 106 Z']},
 {n:'Belah Tengah',d:['M40 112 Q34 42 100 40 Q166 42 160 112 Q154 84 130 72 Q112 70 100 84 Q88 70 70 72 Q46 84 40 112 Z']},
 {n:'Cepak',d:['M45 98 Q42 50 100 47 Q158 50 155 98 Q150 76 128 70 Q100 64 72 70 Q50 76 45 98 Z'],tipis:1},
 {n:'Jambul',d:['M40 104 Q34 46 100 42 Q166 46 160 104 Q154 82 140 74 Q104 82 72 72 Q54 80 46 104 Z'],a:['M60 64 Q58 24 104 22 Q146 24 150 52 Q130 36 104 42 Q84 46 74 66 Z']},
 {n:'Keriting',d:['M40 106 Q34 46 100 42 Q166 46 160 106 Q150 80 100 74 Q50 80 40 106 Z',...[[42,92,12],[50,74,13],[158,92,12],[150,74,13],[70,70,11],[90,66,11],[110,66,11],[130,70,11]].map(([x,y,r])=>`M${x-r} ${y} a${r} ${r} 0 1 0 ${2*r} 0 a${r} ${r} 0 1 0 ${-2*r} 0`)],
  a:[[62,48,15],[84,38,16],[108,36,16],[132,44,15],[148,58,13],[52,60,13]].map(([x,y,r])=>`M${x-r} ${y} a${r} ${r} 0 1 0 ${2*r} 0 a${r} ${r} 0 1 0 ${-2*r} 0`)},
 {n:'Poni Bob',d:['M37 134 Q28 42 100 40 Q172 42 163 134 Q156 138 150 134 Q153 104 148 86 L52 86 Q47 104 50 134 Q44 138 37 134 Z']},
 {n:'Panjang Lurus',d:['M39 152 Q28 42 100 40 Q172 42 161 152 L149 150 Q151 100 142 82 Q122 70 100 76 Q78 70 58 82 Q49 100 51 150 Z'],b:['M33 176 Q22 36 100 34 Q178 36 167 176 Q100 188 33 176 Z']},
 {n:'Ikal Panjang',d:['M39 150 Q28 42 100 40 Q172 42 161 150 Q154 156 148 148 Q154 120 146 98 Q138 80 118 76 Q100 92 74 76 Q56 86 54 104 Q46 124 52 148 Q46 156 39 150 Z'],b:['M30 178 Q20 120 28 80 Q40 32 100 32 Q160 32 172 80 Q180 120 170 178 Q162 188 152 180 Q140 190 128 182 Q114 192 100 184 Q86 192 72 182 Q60 190 48 180 Q38 188 30 178 Z']},
 {n:'Kuncir Kuda',d:['M40 106 Q34 42 100 40 Q166 42 160 106 Q157 84 148 72 Q112 94 66 70 Q52 82 46 106 Z'],b:['M146 60 Q196 64 192 130 Q190 170 172 176 Q180 140 168 108 Q160 90 146 84 Z'],ikat:[160,70]},
 {n:'Dua Kuncir',d:['M40 106 Q34 42 100 40 Q166 42 160 106 Q154 84 146 80 L54 80 Q46 84 40 106 Z'],b:DUA('M44 84 Q14 96 14 140 Q16 168 30 172 Q26 140 36 118 Q42 106 52 100 Z'),ikat2:1},
 {n:'Cepol',d:['M40 108 Q34 42 100 40 Q166 42 160 108 Q154 86 136 76 Q104 86 68 74 Q50 84 40 108 Z'],a:['M80 36 a20 18 0 1 0 40 0 a20 18 0 1 0 -40 0']}
];
const EKSPRESI_L=['Senyum','Ceria','Tertawa','Kedip','Kalem','Kaget','Semangat','Malu'];
const BAJU_L=['Kaos Garis','Kaos Polos','Kaos Lengan Panjang','Kemeja','Polo','Kaos Saku'];
const BAWAH_L=[['Celana Jin','celana','#5577aa'],['Celana Abu','celana','#7b8594'],['Celana Hitam','celana','#3a3f4a'],['Celana Pendek','pendek','#5577aa'],['Rok Abu','rok','#7b8594'],['Rok Biru Tua','rok','#33457a']];
const DASAR0={kulit:1,rambut:0,warnaRambut:1,ekspresi:0,baju:0,warnaBaju:0,bawah:0};
function bajuDasar(k,d){const c=WARNA_BAJU[d.warnaBaju]?.[1]||'#f6c445',pt=hsl(c)[2]>.85,gl=terang(c,pt?-.18:.3),j=d.baju;let badan=k.badan(c),lengan;
 if(j===0)badan+=`<path d="M66 170 H134 M64 186 H136" stroke="${pt?'#9fb4cc':'#fff7e0'}" stroke-width="6" opacity=".7"/>`;
 if(j===1||j===5)badan+=k.kerah('bulat',terang(c,-.12));
 if(j===5)badan+=k.saku(terang(c,-.08),108,166,16,13);
 if(j===2)badan+=k.kerah('bulat',terang(c,-.12));
 if(j===3)badan+=k.kerah('kemeja',terang(c,pt?-.04:.06))+`<path d="M100 166 V208" stroke="#000" stroke-opacity=".12" stroke-width="1.6"/>`+k.kancing(terang(c,-.2),[176,188,200]);
 if(j===4)badan+=k.kerah('kemeja',terang(c,-.1))+`<path d="M100 160 V178" stroke="#000" stroke-opacity=".15" stroke-width="1.6"/>`+k.kancing(terang(c,-.25),[168,176],100,2.2);
 lengan=k.lengan(c,j===2||j===3?'panjang':'pendek',j===3?{manset:k.f(terang(c,-.06))}:j===4?{manset:k.f(terang(c,-.12))}:{});
 return {badan,lengan,gl};}
function bawahDasar(k,d){const [,j,c]=BAWAH_L[d.bawah]||BAWAH_L[0];
 if(j==='rok'){const r='M63 194 H137 L147 228 Q100 236 53 228 Z';return `<path d="${r}" fill="${k.f(c)}"/>${[78,90,100,110,122].map(x=>`<path d="M${x} 200 L${x+(x-100)*.28} 230" stroke="#000" stroke-opacity=".13" stroke-width="2"/>`).join('')}<path d="${r}" fill="${k.cyl()}"/>`;}
 return k.celana(c,j==='pendek'?'pendek':'panjang');}
function rambutDasar(k,d,adaTopi){const st=RAMBUT_L[d.rambut]||RAMBUT_L[0],c=WARNA_RAMBUT[d.warnaRambut]?.[1]||'#5a341d',f=k.r(c),kl=terang(c,.22);
 const ikat=st.ikat?`<ellipse cx="${st.ikat[0]}" cy="${st.ikat[1]}" rx="6" ry="8" fill="${k.f('#e2574c')}"/>`:st.ikat2?[[44,96],[156,96]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6.5" fill="${k.f('#e2574c')}"/>`).join(''):'';
 const blk=(st.b||[]).map(p=>`<path d="${p}" fill="${f}"/><path d="${p}" fill="#000" opacity=".12"/>`).join('');
 const atas=adaTopi?'':(st.a||[]).map(p=>`<path d="${p}" fill="${f}"/>`).join('');
 const dp=st.d.map(p=>`<path d="${p}" fill="${f}"${st.tipis?' opacity=".92"':''}/>`).join('');
 const kilap=st.tipis?'':`<path d="M62 62 Q90 48 128 55" fill="none" stroke="${kl}" stroke-width="5" stroke-linecap="round" opacity=".45"/>`;
 return {belakang:blk,depan:atas+dp+kilap+ikat};}
function wajahDasar(k,d,kulit){const e=d.ekspresi||0,gelap='#22140a',bibir='#8a3b2c',alis=terang(WARNA_RAMBUT[d.warnaRambut]?.[1]||'#5a341d',-.08);
 const mataB=(rx=9,ry=11)=>`<g class="fx-kedip"><ellipse cx="78" cy="108" rx="${rx}" ry="${ry}" fill="${gelap}"/><ellipse cx="122" cy="108" rx="${rx}" ry="${ry}" fill="${gelap}"/><circle cx="81.5" cy="${108-ry*.41}" r="3.4" fill="#fff"/><circle cx="125.5" cy="${108-ry*.41}" r="3.4" fill="#fff"/><circle cx="75" cy="${108+ry*.45}" r="1.6" fill="#fff" opacity=".8"/><circle cx="119" cy="${108+ry*.45}" r="1.6" fill="#fff" opacity=".8"/></g>`;
 const busur=(x,naik=1)=>`<path d="M${x-9} ${naik?111:105} Q${x} ${naik?99:115} ${x+9} ${naik?111:105}" fill="none" stroke="${gelap}" stroke-width="3.6" stroke-linecap="round"/>`;
 const alisP=(dl,dr)=>`<path d="${dl}" fill="none" stroke="${alis}" stroke-width="3.4" stroke-linecap="round"/><path d="${dr}" fill="none" stroke="${alis}" stroke-width="3.4" stroke-linecap="round"/>`;
 const pipi=(o=.3)=>`<ellipse cx="66" cy="126" rx="12" ry="7" fill="#ff8a8a" opacity="${o}"/><ellipse cx="134" cy="126" rx="12" ry="7" fill="#ff8a8a" opacity="${o}"/>`;
 const mulutBuka=(w=10,h=12)=>`<path d="M${100-w} 126 Q100 ${126+h*1.5} ${100+w} 126 Z" fill="${bibir}"/><path d="M${100-w*.5} ${126+h*.75} Q100 ${126+h*.45} ${100+w*.5} ${126+h*.75} Q100 ${126+h*1.1} ${100-w*.5} ${126+h*.75} Z" fill="#ef7f7f"/>`;
 const senyum=`<path d="M93 128 Q100 135 107 128" fill="none" stroke="${bibir}" stroke-width="3.2" stroke-linecap="round"/>`;
 switch(e){
  case 1:return mataB()+pipi()+mulutBuka(9,9);
  case 2:return busur(78)+busur(122)+pipi(.42)+mulutBuka(12,13);
  case 3:return `<g class="fx-kedip"><ellipse cx="78" cy="108" rx="9" ry="11" fill="${gelap}"/><circle cx="81.5" cy="103.5" r="3.4" fill="#fff"/><circle cx="75" cy="113" r="1.6" fill="#fff" opacity=".8"/></g>`+busur(122)+pipi()+`<path d="M92 128 Q102 136 110 126" fill="none" stroke="${bibir}" stroke-width="3.2" stroke-linecap="round"/>`;
  case 4:return mataB(8.5,9)+`<path d="M68 101 Q78 97 88 101 L88 104 L68 104 Z M112 101 Q122 97 132 101 L132 104 L112 104 Z" fill="${k.f(kulit)}"/>`+pipi(.22)+`<path d="M95 129 Q100 132 105 129" fill="none" stroke="${bibir}" stroke-width="3" stroke-linecap="round"/>`;
  case 5:return mataB(10,12.5)+'@@'+alisP('M68 88 Q78 82 88 87','M112 87 Q122 82 132 88')+'@@'+pipi(.22)+`<ellipse cx="100" cy="131" rx="5" ry="6.5" fill="${bibir}"/>`;
  case 6:return mataB()+'@@'+alisP('M68 90 L88 95','M112 95 L132 90')+'@@'+pipi()+`<path d="M88 125 Q100 142 112 125 Z" fill="${bibir}"/><path d="M89 125.5 H111 L110 129 Q100 131 90 129 Z" fill="#fff"/>`;
  case 7:return `<g class="fx-kedip"><ellipse cx="78" cy="110" rx="8" ry="9.5" fill="${gelap}"/><ellipse cx="122" cy="110" rx="8" ry="9.5" fill="${gelap}"/><circle cx="79" cy="113" r="3" fill="#fff"/><circle cx="123" cy="113" r="3" fill="#fff"/></g>`+pipi(.55)+[60,66,72,128,134,140].map(x=>`<path d="M${x} 122 l-3 7" stroke="#e86a6a" stroke-width="2" stroke-linecap="round" opacity=".6"/>`).join('')+`<path d="M94 130 Q97 127 100 130 Q103 133 106 130" fill="none" stroke="${bibir}" stroke-width="2.8" stroke-linecap="round"/>`;
  default:return mataB()+pipi()+senyum;}}

/* ---------- avatar ---------- */
const URUT=['belakang','kaki','sepatu','lengan','badan','leher','kepala','wajah','tangan','depan'];
function avatar(o={}){
 const d=Object.assign({},DASAR0,o.dasar||{}),kulitHex=(KULIT_L[d.kulit]||KULIT_L[1])[1];
 const k=Kit(),L={};k.kulit=kulitHex;URUT.forEach(x=>L[x]='');let rambut=true,kepalaK='',adaSepatu=false,adaKaki=false,adaLengan=false,adaBadan=false;
 const H=o.hd&&G.ITEM&&G.ITEM.HD||null,fn=it=>(H&&it.hd)||it.f;
 if(H&&H.kit)H.kit(k);
 const ks=o.kostum?BY[o.kostum[0]]:null;
 if(ks){const pal=varian(ks)[o.kostum[1]||0].pal;const out=fn(ks)(k,pal)||{};
  for(const x of URUT){if(x==='kepala')kepalaK=out[x]||'';else L[x]+=out[x]||'';}
  if(out.rambut===false)rambut=false;adaSepatu=!!out.sepatu;adaKaki=!!out.kaki;adaLengan=!!out.lengan;adaBadan=!!out.badan;
  const bentuk=out.bentuk||'torso';
  if(ks.t==='S')L.badan+=`<g clip-path="${k.clip(P[bentuk])}"><rect class="fx-sheen" x="40" y="140" width="16" height="110" fill="#fff" opacity=".3"/></g>`;
  if(ks.t==='E'){L.belakang=k.aura(pal[0])+L.belakang;L.depan+=k.kilau(6);}}
 let aksKepala=false,aksTopi=false;
 for(const [id,v] of (o.aks||[])){const it=BY[id];if(!it)continue;const pal=varian(it)[v||0].pal;const out=fn(it)(k,pal)||{};
  if(out.kepala)aksKepala=true;if(it.topi)aksTopi=true;if(out.rambut===false)rambut=false;if(out.sepatu)adaSepatu=true;
  for(const x of URUT){if(x==='sepatu'&&out.sepatu)L.sepatu=out.sepatu;else L[x]+=out[x]||'';}
  if(it.t==='E')L.depan+=k.kilau(4,'#fff3b0',[[30,40],[172,60],[24,200],[180,210]]);}
 if(!aksKepala)L.kepala=kepalaK+L.kepala;else if(o.aksDulu===false)L.kepala=kepalaK+L.kepala;
 const KULIT=k.r(kulitHex);
 const bj=H?H.baju(k,d):bajuDasar(k,d);
 if(!adaBadan)L.badan=bj.badan;
 if(!adaLengan)L.lengan=bj.lengan;
 if(!adaKaki)L.kaki=H?H.bawah(k,d):bawahDasar(k,d);
 if(!adaSepatu)L.sepatu=H?H.sepatu(k,'#c7713c'):k.sepatu('#c7713c');
 const adaTopi=aksTopi||(!!kepalaK&&!aksKepala);const rb=rambut?(H?H.rambut(k,d,adaTopi):rambutDasar(k,d,adaTopi)):{belakang:'',depan:''};
 const wj=(H?H.wajah(k,d,kulitHex):wajahDasar(k,d,kulitHex)).split('@@');
 const kepala=H?H.kepala(k,kulitHex,wj,rb,d):`<circle cx="42" cy="112" r="11" fill="${KULIT}"/><circle cx="158" cy="112" r="11" fill="${KULIT}"/>
 <ellipse cx="100" cy="104" rx="60" ry="54" fill="${KULIT}"/>
 <path d="M50 96 Q100 70 150 96 Q150 120 100 112 Q50 120 50 96 Z" fill="#7a3d22" opacity=".2" filter="${k.blur(3)}"/>
 ${wj[0]}${wj[2]||''}
 <ellipse cx="100" cy="119" rx="3.5" ry="2.5" fill="${terang(kulitHex,-.16)}" opacity=".6"/>
 ${rb.depan}${wj[1]||''}`;
 const isi=H?H.susun(k,kulitHex,L,rb,kepala):`${L.belakang}${rb.belakang}<ellipse cx="100" cy="246" rx="58" ry="7" fill="#000" opacity=".2" filter="${k.blur(3)}"/>
 ${[74,104].map(x=>`<rect x="${x}" y="200" width="22" height="34" rx="8" fill="${KULIT}"/>`).join('')}${L.kaki}${L.sepatu}
 ${[P.lengan,cermin(P.lengan)].map(p=>`<path d="${p}" fill="${KULIT}"/>`).join('')}${L.lengan}
 <circle cx="52" cy="198" r="9" fill="${KULIT}"/><circle cx="148" cy="198" r="9" fill="${KULIT}"/>
 ${L.badan}<ellipse cx="100" cy="156" rx="32" ry="8" fill="#7a3d22" opacity=".25" filter="${k.blur(3)}"/>${L.leher}${kepala}${L.kepala}${L.wajah}${L.tangan}${L.depan}`;
 const vb=o.vb||'-30 -24 260 284';
 return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" class="${o.kelas||''}" role="img" aria-label="${o.label||'Avatar'}"><defs>${k.defs.join('')}</defs><g class="${o.diam?'':'av-bob'}">${isi}</g></svg>`;
}

/* ---------- pet ---------- */
function pet(id,v=0,o={}){const it=BY[id];const k=Kit();const pal=varian(it)[v].pal;const body=((o.hd&&G.ITEM.HD&&it.hd)||it.f)(k,pal)||'';
 let jejak='';if(it.t==='E')jejak=[0,1,2,3,4].map(i=>`<circle class="fx-jejak" style="animation-delay:-${i*.5}s" cx="${18+i*4}" cy="${70+i*5}" r="${3-i*.3}" fill="${terang(pal[0],.3)}"/>`).join('')+k.kilau(3,'#fff6c8',[[16,30],[104,22],[108,80]]);
 const gerak=o.diam?'':it.terbang?'fx-apung':'fx-lompat';
 return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.label||it.n}"><defs>${k.defs.join('')}</defs>${jejak}<ellipse cx="60" cy="111" rx="${it.terbang?18:26}" ry="4.5" fill="#000" opacity=".18" filter="${k.blur(2)}"/><g class="${gerak}">${body}</g></svg>`;}

/* ---------- CSS gerak ---------- */
const CSS=`.av-bob{animation:avBob 3.2s ease-in-out infinite}@keyframes avBob{50%{transform:translateY(-3px)}}
[class*=fx-]{transform-box:fill-box;transform-origin:center}
.fx-kilau{animation:fxKilau 2.6s ease-in-out infinite}@keyframes fxKilau{0%,100%{opacity:0;transform:scale(.2) rotate(0)}50%{opacity:1;transform:scale(1) rotate(45deg)}}
.fx-denyut{animation:fxDenyut 3s ease-in-out infinite}@keyframes fxDenyut{50%{opacity:.55;transform:scale(1.05)}}
.fx-kibar{transform-origin:50% 0;animation:fxKibar 2.8s ease-in-out infinite}@keyframes fxKibar{50%{transform:skewX(3deg) scaleX(1.03)}}
.fx-apung{animation:fxApung 3s ease-in-out infinite}@keyframes fxApung{50%{transform:translateY(-6px)}}
.fx-putar{animation:fxPutar 9s linear infinite}@keyframes fxPutar{to{transform:rotate(360deg)}}
.fx-sheen{transform-box:view-box;animation:fxSheen 5s ease-in-out infinite}@keyframes fxSheen{0%,55%{transform:translateX(-50px) skewX(-20deg)}100%{transform:translateX(140px) skewX(-20deg)}}
.fx-kedip{animation:fxKedip 4.5s infinite}@keyframes fxKedip{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}
.fx-lompat{animation:fxLompat 2s ease-in-out infinite}@keyframes fxLompat{0%,55%,100%{transform:translateY(0)}72%{transform:translateY(-9px)}}
.fx-kepakL{transform-origin:100% 60%;animation:fxKepakL .45s ease-in-out infinite alternate}@keyframes fxKepakL{to{transform:rotate(-18deg)}}
.fx-kepakR{transform-origin:0% 60%;animation:fxKepakR .45s ease-in-out infinite alternate}@keyframes fxKepakR{to{transform:rotate(18deg)}}
.fx-kibas{transform-origin:0% 100%;animation:fxKibas 1.2s ease-in-out infinite}@keyframes fxKibas{50%{transform:rotate(14deg)}}
.fx-kibasK{transform-origin:100% 100%;animation:fxKibasK 1.2s ease-in-out infinite}@keyframes fxKibasK{50%{transform:rotate(-14deg)}}
.fx-goyang{animation:fxGoyang 2.4s ease-in-out infinite}@keyframes fxGoyang{25%{transform:rotate(-5deg)}75%{transform:rotate(5deg)}}
.fx-kedap{animation:fxKedap 1.6s ease-in-out infinite}@keyframes fxKedap{50%{opacity:.35}}
.fx-jejak{animation:fxJejak 2.5s linear infinite}@keyframes fxJejak{0%{opacity:.9;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(-14px,10px) scale(.2)}}
.fx-api{transform-origin:50% 100%;animation:fxApi .35s ease-in-out infinite alternate}@keyframes fxApi{to{transform:scaleY(.82) scaleX(1.05)}}
.fx-jatuh{transform-box:view-box;animation:fxJatuh 3.5s linear infinite}@keyframes fxJatuh{0%{opacity:0;transform:translate(0,0)}15%{opacity:1}100%{opacity:0;transform:translate(30px,90px)}}
.fx-orbit{transform-box:view-box;transform-origin:100px 120px;animation:fxPutar 6s linear infinite}
@media (prefers-reduced-motion:reduce){[class*=fx-],.av-bob{animation:none!important}}`;
function pasangCSS(){if(typeof document==='undefined'||document.getElementById('itemCSS'))return;const s=document.createElement('style');s.id='itemCSS';s.textContent=CSS;document.head.appendChild(s);}

G.ITEM={DASAR:{KULIT:KULIT_L,WARNA_RAMBUT,WARNA_BAJU,RAMBUT:RAMBUT_L.map(r=>r.n),EKSPRESI:EKSPRESI_L,BAJU:BAJU_L,BAWAH:BAWAH_L.map(b=>b[0]),awal:DASAR0},DATA,BY,TINGKAT,tambah,varian,namaItem,avatar,pet,pasangCSS,Kit,_dalam:{RAMBUT_L,BAWAH_L,P},util:{hsl,terang,putar,namaWarna,cermin,bintangD,kilauD}};
})(typeof window!=='undefined'?window:globalThis);

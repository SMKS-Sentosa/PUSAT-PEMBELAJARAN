/* Pembuat ilustrasi SVG dari data. Semua 360 lebar. */
(function(){
const F='font-family="Plus Jakarta Sans,system-ui,sans-serif"';
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let N=0;
const LATAR={x:['#e6f6f8','#bfe4ec','#0a7f97'],xi:['#fdf0e4','#f6d2b4','#c0601e'],xii:['#efeafd','#d3c6f6','#5a3cb0']};
const GELAP={x:['#17323d','#0b1d25','#9fe3ee'],xi:['#3a2418','#1c120c','#ffcf9e'],xii:['#241b44','#110c26','#cbb8ff']};
const tl=(x,y,s,ik,w)=>ic(ik,w).replace('<svg ',`<svg x="${x}" y="${y}" width="${s}" height="${s}" `);
const tw=(t,fs)=>String(t).length*fs*.56;
const bdTeks=(j,s)=>{const J=`<text x="74" y="${'Y'}" text-anchor="middle" font-size="12" font-weight="800" fill="#10212b" ${F}>${esc(j)}</text>`;s=String(s||'');
 const T=(y,fs,tx)=>`<text x="74" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="600" fill="#5d707a" ${F}>${esc(tx)}</text>`;
 if(!s)return J.replace('Y',110);if(tw(s,9)<=134)return J.replace('Y',110)+T(125,9,s);
 const w=s.split(' ');let best=[s,''],m=1e9;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),l=Math.max(tw(a,9),tw(b,9));if(l<m){m=l;best=[a,b];}}
 const fs=Math.min(9,9*134/m).toFixed(2);return J.replace('Y',105)+T(119,fs,best[0])+T(130,fs,best[1]);};
const hpTeks=tx=>{tx=String(tx);if(tx.length<=21)return `<text x="22" y="12.2" font-size="7.5" font-weight="700" fill="#10212b" ${F}>${esc(tx)}</text>`;
 const w=tx.split(' ');let best=[tx,''],m=1e9;for(let k=1;k<w.length;k++){const a=w.slice(0,k).join(' '),b=w.slice(k).join(' '),x=Math.max(a.length,b.length);if(x<m){m=x;best=[a,b];}}
 const fs=Math.min(6.3,6.3*24/m);return `<text font-size="${fs.toFixed(2)}" font-weight="700" fill="#10212b" ${F}><tspan x="22" y="8">${esc(best[0])}</tspan><tspan x="22" y="15.2">${esc(best[1])}</tspan></text>`;};
function bg(t,h,id){const c=LATAR[t]||LATAR.x;
 return `<defs><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>
 <filter id="${id}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="4" stdDeviation="4.5" flood-color="${c[2]}" flood-opacity=".2"/></filter></defs>
 <rect width="360" height="${h}" fill="url(#${id}b)"/><circle cx="318" cy="22" r="64" fill="#fff" opacity=".22"/><circle cx="30" cy="${h-10}" r="48" fill="#fff" opacity=".14"/>`;}
function bgG(t,h,id){const c=GELAP[t]||GELAP.x;
 return `<defs><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>
 <radialGradient id="${id}g"><stop offset="0" stop-color="${c[2]}" stop-opacity=".28"/><stop offset="1" stop-color="${c[2]}" stop-opacity="0"/></radialGradient>
 <filter id="${id}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity=".35"/></filter></defs>
 <rect width="360" height="${h}" fill="url(#${id}b)"/><circle cx="180" cy="${h/2}" r="150" fill="url(#${id}g)"/>
 ${Array.from({length:20},(_,i)=>`<circle cx="${(i*67)%360}" cy="${(i*41)%h}" r="${i%3?1:1.6}" fill="${c[2]}" opacity="${.15+(i%4)*.08}"/>`).join('')}`;}
const svg=(h,lbl,body)=>`<svg viewBox="0 0 360 ${h}" role="img" aria-label="${esc(lbl)}">${body}</svg>`;

const G={
/* adegan: ikon besar di tengah + kartu kecil melayang */
adegan(d,t){const id='a'+(N++),h=180;const pos=[[14,20,-5],[226,16,4],[12,112,4],[232,112,-4]];
 const chips=(d.chip||[]).slice(0,4).map(([ik,w,l,v],i)=>{const [x,y,r]=pos[i];const W=Math.max(tw(v,11.5),tw(l,8))+48;const xx=i%2?Math.min(x,350-W):x;
  return `<g filter="url(#${id}s)" transform="translate(${xx} ${y}) rotate(${r})"><rect width="${W}" height="42" rx="13" fill="#fff"/>${tl(7,7,28,ik,w||'teal')}<text x="41" y="18" font-size="8" font-weight="700" fill="#5d707a" ${F}>${esc(l)}</text><text x="41" y="32" font-size="11.5" font-weight="800" fill="#10212b" ${F}>${esc(v)}</text></g>`;}).join('');
 return svg(h,d.label||d.pusat,bg(t,h,id)+`<ellipse cx="180" cy="152" rx="54" ry="9" fill="#000" opacity=".08"/><g filter="url(#${id}s)">${tl(134,44,92,d.pusat,d.w||'teal')}</g>
 <g fill="#fff" opacity=".9"><path d="M244 88 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z"/><path d="M118 40 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5Z"/></g>`+chips);},

/* alur: 2–5 langkah berurutan */
alur(d,t){const id='l'+(N++),n=d.n.length,h=150,gap=12,W=(360-20-gap*(n-1))/n;
 return svg(h,d.label||'Alur',bg(t,h,id)+d.n.map(([ik,j,s,w],i)=>{const x=10+i*(W+gap),sz=Math.min(52,W-16);
  return `<g filter="url(#${id}s)" transform="translate(${x} 18)"><rect width="${W}" height="112" rx="16" fill="#fff"/>${tl((W-sz)/2,12,sz,ik,w||['teal','indigo','amber','mint','coral'][i%5])}
  <text x="${W/2}" y="${sz+30}" text-anchor="middle" font-size="${W<64?9.5:11}" font-weight="800" fill="#10212b" ${F}>${esc(j)}</text>
  ${s?`<text x="${W/2}" y="${sz+43}" text-anchor="middle" font-size="${W<64?7.5:8.5}" font-weight="600" fill="#5d707a" ${F}>${esc(s)}</text>`:''}</g>`
  +(i<n-1?`<path d="M${x+W+2} 74 h${gap-4} m-4 -4 l4 4 -4 4" fill="none" stroke="${(LATAR[t]||LATAR.x)[2]}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`:'');}).join(''));},

/* banding: kiri (masalah/lama) vs kanan (solusi/baru) */
banding(d,t){const id='b'+(N++),h=176;
 const pan=(x,[ik,j,s],w,lbl,col)=>`<g filter="url(#${id}s)" transform="translate(${x} 16)"><rect width="148" height="140" rx="18" fill="#fff"/><rect x="10" y="10" width="${tw(lbl,8.5)+18}" height="18" rx="9" fill="${col}" opacity=".14"/><text x="19" y="22.5" font-size="8.5" font-weight="800" fill="${col}" ${F}>${esc(lbl)}</text>${tl(48,36,52,ik,w)}
 ${bdTeks(j,s)}</g>`;
 return svg(h,d.label||'Perbandingan',bg(t,h,id)+pan(14,d.kiri,d.wk||'coral',d.lk||'Sebelum','#c0503c')+pan(198,d.kanan,d.wn||'mint',d.ln||'Sesudah','#1f8a5d')
 +`<circle cx="180" cy="86" r="17" fill="#fff" filter="url(#${id}s)"/><text x="180" y="90.5" text-anchor="middle" font-size="12" font-weight="800" fill="#10212b" ${F}>${esc(d.tengah||'vs')}</text>`);},

/* tingkat: susunan bertingkat (kecil → besar) */
tingkat(d,t){const id='t'+(N++),n=d.n.length,h=Math.max(150,22+n*34),c=GELAP[t]||GELAP.x;
 const cols={x:['#7fe3ee','#4fc6da','#22a6c0','#0f87a3','#0a6a83','#08566b'],xi:['#ffd3a8','#ffb879','#f69a4f','#e0782c','#b85a1a','#8f4413'],xii:['#ddd0ff','#c0aafa','#a389f0','#8466e0','#6a4bc8','#5236a8']}[t]||[];
 return svg(h,d.label||'Tingkatan',bgG(t,h,id)+d.n.map(([l,e],i)=>{const w=110+(220/(Math.max(n-1,1)))*i;
  return `<g transform="translate(${180-w/2} ${14+i*34})"><rect width="${w}" height="28" rx="9" fill="${cols[i%6]}"/><rect width="${w}" height="12" rx="8" fill="#fff" opacity=".13"/>
  <text x="10" y="18.5" font-size="10" font-weight="800" fill="${i>2?'#fff':'#0b1f27'}" ${F}>${esc(l)}</text>${e?`<text x="${w-10}" y="18.5" text-anchor="end" font-size="9" font-weight="700" fill="${i>2?'#fff':'#0b1f27'}" font-family="ui-monospace,monospace" opacity=".9">${esc(e)}</text>`:''}</g>`;}).join(''));},

/* tabel: lembar kerja (spreadsheet) */
tabel(d,t){const id='s'+(N++),k=d.kolom,b=d.baris,rows=b.length,h=Math.max(150,62+rows*22+(d.judul?14:0)),c=(LATAR[t]||LATAR.x)[2];
 const cw=k.map((x,i)=>Math.max(tw(x,9),...b.map(r=>tw(r[i],9)))+16),tot=cw.reduce((a,v)=>a+v,0),sc=Math.min(1,290/tot),W=cw.map(v=>v*sc),X0=(360-(W.reduce((a,v)=>a+v,0)+24))/2;
 let x=X0+24,head='',cells='';const xs=W.map(w=>{const v=x;x+=w;return v;});
 const y0=24+(d.judul?14:0);
 head=k.map((n,i)=>`<text x="${xs[i]+8}" y="${y0+28}" font-size="9" font-weight="800" fill="#fff" ${F}>${esc(n)}</text>`).join('');
 cells=b.map((r,j)=>{const y=y0+36+j*22,on=(d.sorot||[]).includes(j);return `${on?`<rect x="${X0+24}" y="${y}" width="${x-X0-24}" height="22" fill="${c}" opacity=".13"/>`:''}<text x="${X0+12}" y="${y+14.5}" text-anchor="middle" font-size="8" font-weight="700" fill="#8aa0aa" ${F}>${j+2}</text>`+r.map((v,i)=>`<text x="${xs[i]+8}" y="${y+14.5}" font-size="9" font-weight="${on?800:600}" fill="${on?c:'#10212b'}" ${F}>${esc(v)}</text>`).join('')+`<path d="M${X0} ${y+22}H${x}" stroke="#e3eaee"/>`;}).join('');
 return svg(h,d.label||'Tabel',bg(t,h,id)+(d.judul?`<text x="${X0}" y="22" font-size="10" font-weight="800" fill="${c}" ${F}>${esc(d.judul)}</text>`:'')+`<g filter="url(#${id}s)"><rect x="${X0}" y="${y0}" width="${x-X0}" height="${36+rows*22}" rx="10" fill="#fff"/></g>
 <path d="M${X0+10} ${y0}h${x-X0-20}a10 10 0 0 1 10 10v8H${X0}v-8a10 10 0 0 1 10-10Z" fill="#eef3f5"/><rect x="${X0+24}" y="${y0+16}" width="${x-X0-24}" height="20" fill="${c}"/>
 ${xs.map((v,i)=>`<text x="${v+W[i]/2}" y="${y0+12}" text-anchor="middle" font-size="7.5" font-weight="700" fill="#8aa0aa" ${F}>${'ABCDEFG'[i]}</text>`).join('')}<text x="${X0+12}" y="${y0+29}" text-anchor="middle" font-size="8" font-weight="700" fill="#8aa0aa" ${F}>1</text>${head}${cells}
 ${xs.slice(1).map(v=>`<path d="M${v} ${y0+16}V${y0+36+rows*22}" stroke="#e3eaee"/>`).join('')}`);},

/* grafik: batang, garis, atau pai */
grafik(d,t){const id='g'+(N++),h=180,c=(LATAR[t]||LATAR.x)[2],D=d.data,mx=(m=>{const e=Math.pow(10,Math.floor(Math.log10(m))),f=m/e;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*e;})(Math.max(...D.map(v=>v[1]))*1.05),pal=['#0a7f97','#e2604e','#e99a2c','#5463d8','#2f9e6d','#d24d7f','#7a5ad8'];
 let body='';const X=46,Y=40,W=290,H=104;
 if(d.jenis==='pai'){let a=-Math.PI/2;const tot=D.reduce((s,v)=>s+v[1],0);
  body=D.map(([l,v],i)=>{const a2=a+v/tot*2*Math.PI,lg=a2-a>Math.PI?1:0,p=`M110 104 L${110+56*Math.cos(a)} ${104+56*Math.sin(a)} A56 56 0 ${lg} 1 ${110+56*Math.cos(a2)} ${104+56*Math.sin(a2)}Z`;a=a2;
   return `<path d="${p}" fill="${pal[i%7]}" stroke="#fff" stroke-width="2"/><rect x="196" y="${54+i*20}" width="12" height="12" rx="4" fill="${pal[i%7]}"/><text x="214" y="${64+i*20}" font-size="10" font-weight="700" fill="#10212b" ${F}>${esc(l)} · ${Math.round(v/tot*100)}%</text>`;}).join('')+`<circle cx="110" cy="104" r="24" fill="#fff"/>`;}
 else{const bw=W/D.length;body=[0,.5,1].map(f=>`<path d="M${X} ${Y+H-H*f}H${X+W}" stroke="#e3eaee"/><text x="${X-6}" y="${Y+H-H*f+3}" text-anchor="end" font-size="8" font-weight="600" fill="#8aa0aa" ${F}>${Math.round(mx*f)}</text>`).join('')
  +D.map(([l],i)=>`<text x="${X+bw*i+bw/2}" y="${Y+H+14}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#5d707a" ${F}>${esc(l)}</text>`).join('');
  if(d.jenis==='garis'){const pts=D.map(([,v],i)=>[X+bw*i+bw/2,Y+H-H*v/mx]);body+=`<path d="M${pts.map(p=>p.join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M${pts[0][0]} ${Y+H}L${pts.map(p=>p.join(' ')).join('L')}L${pts[pts.length-1][0]} ${Y+H}Z" fill="${c}" opacity=".12"/>`+pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#fff" stroke="${c}" stroke-width="2.5"/>`).join('');
   if(d.prediksi){const l=pts[pts.length-1];body+=`<path d="M${l[0]} ${l[1]}L${l[0]+bw*.8} ${l[1]-H*d.prediksi/mx}" stroke="${c}" stroke-width="2.5" stroke-dasharray="4 4"/>`;}}
  else body+=D.map(([,v],i)=>{const bh=H*v/mx,on=(d.sorot??-1)===i;return `<rect x="${X+bw*i+bw*.2}" y="${Y+H-bh}" width="${bw*.6}" height="${bh}" rx="5" fill="${on?'#e99a2c':c}" opacity="${on?1:.85}"/><text x="${X+bw*i+bw/2}" y="${Y+H-bh-4}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#10212b" ${F}>${String(v).replace(".",",")}</text>`;}).join('');}
 return svg(h,d.judul||'Grafik',bg(t,h,id)+`<g filter="url(#${id}s)"><rect x="14" y="10" width="332" height="160" rx="16" fill="#fff"/></g><text x="28" y="30" font-size="11" font-weight="800" fill="#10212b" ${F}>${esc(d.judul||'')}</text>`+body);},

/* jaringan: titik pusat dengan simpul di sekeliling */
jaringan(d,t){const id='j'+(N++),h=190,n=d.n.length,c=(GELAP[t]||GELAP.x)[2];
 const off=n%2?0:Math.PI/n;const P=d.n.map((_,i)=>{const a=-Math.PI/2+off+i*2*Math.PI/n;return [180+134*Math.cos(a),92+62*Math.sin(a)];});
 return svg(h,d.label||'Jaringan',bgG(t,h,id)+P.map(p=>`<path d="M180 95 L${p[0]} ${p[1]}" stroke="${c}" stroke-width="2" stroke-dasharray="4 5" opacity=".7"/>`).join('')
 +`<g filter="url(#${id}s)">${tl(150,62,60,d.pusat[0],d.pusat[2]||'teal')}</g><text x="180" y="140" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" ${F}>${esc(d.pusat[1])}</text>`
 +d.n.map(([ik,l,w],i)=>{const [x,y]=P[i];return `<g filter="url(#${id}s)">${tl(x-17,y-24,34,ik,w||['amber','coral','mint','indigo','sky','rose'][i%6])}</g><text x="${x}" y="${y+22}" text-anchor="middle" font-size="9" font-weight="700" fill="#e9f6f8" ${F}>${esc(l)}</text>`;}).join(''));},

/* uml: diagram class; warisan:true → kelas pertama induk */
uml(d,t){const id='u'+(N++),K=d.kelas,c=(LATAR[t]||LATAR.x)[2];
 const box=(k,x,y,w)=>{const a=k.atr||[],m=k.met||[],hh=24+Math.max(a.length,1)*13+8+Math.max(m.length,1)*13+6;
  return [`<g filter="url(#${id}s)" transform="translate(${x} ${y})"><rect width="${w}" height="${hh}" rx="10" fill="#fff"/><path d="M0 10a10 10 0 0 1 10-10h${w-20}a10 10 0 0 1 10 10v12H0Z" fill="${c}"/>
  <text x="${w/2}" y="15.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" ${F}>${esc(k.nama)}</text>
  ${a.map((v,i)=>`<text x="8" y="${36+i*13}" font-size="8.5" font-weight="600" fill="#10212b" font-family="ui-monospace,monospace">${esc(v)}</text>`).join('')}
  <path d="M0 ${30+Math.max(a.length,1)*13}H${w}" stroke="#e3eaee"/>
  ${m.map((v,i)=>`<text x="8" y="${44+Math.max(a.length,1)*13+i*13}" font-size="8.5" font-weight="600" fill="#5463d8" font-family="ui-monospace,monospace">${esc(v)}</text>`).join('')}</g>`,hh];};
 let body='',h=180;
 if(d.warisan){const [p,ph]=box(K[0],120,12,120),ch=K.slice(1),w=Math.min(120,(340-(ch.length-1)*10)/ch.length),y2=12+ph+34;let kids='',mh=0;
  ch.forEach((k,i)=>{const x=(360-(ch.length*w+(ch.length-1)*10))/2+i*(w+10);const [s,hh]=box(k,x,y2,w);kids+=s+`<path d="M${x+w/2} ${y2}V${y2-14}H180" fill="none" stroke="${c}" stroke-width="2"/>`;mh=Math.max(mh,hh);});
  h=y2+mh+12;body=`<path d="M180 ${y2-14}V${12+ph+10}" stroke="${c}" stroke-width="2"/><path d="M180 ${12+ph} l-7 11 h14Z" fill="#fff" stroke="${c}" stroke-width="2"/>`+kids+p;}
 else{const w=K.length>1?150:170,parts=K.map((k,i)=>box(k,K.length>1?20+i*170:(d.objek?16:95),14,w));h=Math.max(...parts.map(p=>p[1]))+28;body=parts.map(p=>p[0]).join('');
  if(d.objek){const ob=d.objek;h=Math.max(h,24+ob.length*52);body+=ob.map(([n,v],i)=>`<path d="M186 ${40} C205 40 200 ${34+i*52} 214 ${34+i*52}" fill="none" stroke="${c}" stroke-width="1.6" stroke-dasharray="3 4"/><g filter="url(#${id}s)" transform="translate(214 ${12+i*52})"><rect width="132" height="44" rx="12" fill="#fff"/><text x="10" y="16" font-size="9" font-weight="800" fill="${c}" font-family="ui-monospace,monospace">${esc(n)}</text>${v.map((x,j)=>`<text x="10" y="${29+j*10}" font-size="8" font-weight="600" fill="#10212b" font-family="ui-monospace,monospace">${esc(x)}</text>`).join('')}</g>`).join('');}}
 return svg(h,d.label||'Diagram class',bg(t,h,id)+body);},

/* hp: tampilan aplikasi di layar HP */
hp(d,t){const id='h'+(N++),h=190,c=(LATAR[t]||LATAR.x)[2],R=d.baris||[];
 return svg(h,d.label||d.judul||'Tampilan aplikasi',bg(t,h,id)+`<g filter="url(#${id}s)" transform="translate(${d.kiri?28:116} 10)"><rect width="128" height="176" rx="20" fill="#14232b"/><rect x="6" y="6" width="116" height="164" rx="15" fill="#f6fafb"/>
 <rect x="48" y="10" width="32" height="5" rx="2.5" fill="#14232b"/><rect x="6" y="20" width="116" height="26" fill="${c}"/><text x="14" y="37" font-size="9.5" font-weight="800" fill="#fff" ${F}>${esc(d.judul||'')}</text>
 ${R.slice(0,5).map((r,i)=>{let [ik,w,tx]=r;if(!WARNA[w]){tx=r[1];w=r[2];}return `<g transform="translate(12 ${54+i*22})"><rect width="104" height="18" rx="6" fill="#fff"/>${tl(3,2,14,ik,w||'teal')}${hpTeks(tx)}</g>`;}).join('')}
 ${d.tombol?`<rect x="18" y="${58+Math.min(R.length,5)*22}" width="92" height="18" rx="9" fill="${c}"/><text x="64" y="${70+Math.min(R.length,5)*22}" text-anchor="middle" font-size="8" font-weight="800" fill="#fff" ${F}>${esc(d.tombol)}</text>`:''}</g>`
 +(d.kiri?(d.catatan||[]).map(([ik,l,w],i)=>`<g filter="url(#${id}s)" transform="translate(180 ${20+i*52})"><rect width="164" height="42" rx="13" fill="#fff"/>${tl(7,7,28,ik,w||'amber')}<text x="42" y="25" font-size="9.5" font-weight="800" fill="#10212b" ${F}>${esc(l)}</text></g>`).join(''):''));},

/* siklus: langkah melingkar */
siklus(d,t){const id='c'+(N++),h=200,n=d.n.length,c=(LATAR[t]||LATAR.x)[2];
 const P=d.n.map((_,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [180+118*Math.cos(a),100+70*Math.sin(a)];});
 return svg(h,d.label||'Siklus',bg(t,h,id)+`<ellipse cx="180" cy="100" rx="118" ry="70" fill="none" stroke="${c}" stroke-width="2.4" stroke-dasharray="2 7" stroke-linecap="round" opacity=".6"/>`
 +(d.tengah?`<text x="180" y="104" text-anchor="middle" font-size="12" font-weight="800" fill="${c}" ${F}>${esc(d.tengah)}</text>`:'')
 +d.n.map(([ik,l,w],i)=>{const [x,y]=P[i],W=Math.max(tw(l,9),34)+44;return `<g filter="url(#${id}s)" transform="translate(${Math.max(4,Math.min(356-W,x-W/2))} ${y-17})"><rect width="${W}" height="34" rx="12" fill="#fff"/>${tl(5,5,24,ik,w||['teal','indigo','amber','mint','coral','rose'][i%6])}<text x="35" y="21" font-size="9" font-weight="800" fill="#10212b" ${F}>${esc(l)}</text></g>`;}).join(''));}
};
window.ilus=(d,t)=>{try{return (G[d.t]||G.adegan)(d,t||'x');}catch(e){console.error('ilus',d,e);return '';}};
})();

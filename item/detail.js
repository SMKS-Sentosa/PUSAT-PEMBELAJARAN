/* Contoh detail tinggi (HD) — tahap uji, belum dipakai di web.
   Dimuat setelah dasar.js (+ kostum.js, aksesoris.js, pet.js). Pakai: ITEM.avatar({...,hd:1}), ITEM.pet(id,v,{hd:1}).
   Isi: karakter dasar HD (rambut berhelai, wajah berlapis, baju berlipat & berjahitan, tangan, celana/rok, sepatu)
   + contoh item: Jas Lab (kostum Perak), Syal (aksesoris Perunggu), Kucing Kampung (P), Rubah (S), Naga Kecil (E). */
(function(){
'use strict';
const I=ITEM,{terang,cermin,hsl}=I.util,{RAMBUT_L,BAWAH_L,P}=I._dalam,D=I.DASAR;
let N=0;
const once=(k,key,make)=>{k._hd=k._hd||{};if(!k._hd[key]){const i='hd'+(N++).toString(36);k._hd[key]=i;k.defs.push(make(i));}return `url(#${k._hd[key]})`;};
const stops=s=>s.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('');
const lg=(k,s,x1=0,y1=0,x2=0,y2=1)=>once(k,'l'+JSON.stringify(s)+x1+y1+x2+y2,i=>`<linearGradient id="${i}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(s)}</linearGradient>`);
const rg=(k,s,cx=.5,cy=.5,r=.5)=>once(k,'r'+JSON.stringify(s)+cx+cy+r,i=>`<radialGradient id="${i}" cx="${cx}" cy="${cy}" r="${r}">${stops(s)}</radialGradient>`);
const clip=(k,ds)=>once(k,'c'+ds.join('|'),i=>`<clipPath id="${i}">${ds.map(d=>`<path d="${d}"/>`).join('')}</clipPath>`);
const elD=(cx,cy,rx,ry)=>`M${cx-rx} ${cy} a${rx} ${ry} 0 1 0 ${2*rx} 0 a${rx} ${ry} 0 1 0 ${-2*rx} 0`;
const gelap=c=>hsl(c)[2]<.3;
/* acak tetap (hasil sama setiap digambar) */
const acak=s=>()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};
/* gradasi bahan: terang kiri-atas, gelap kanan-bawah */
const bahan=(k,c)=>lg(k,[[0,terang(c,.1)],[.55,c],[1,terang(c,-.13)]],0,0,.35,1);
const kulitG=(k,c)=>once(k,'kulit'+c,i=>`<radialGradient id="${i}" gradientUnits="userSpaceOnUse" cx="84" cy="82" r="175">${stops([[0,terang(c,.1)],[.3,c],[1,terang(c,-.17)]])}</radialGradient>`);
const kain=(k,c)=>once(k,'kain'+c,i=>`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="52" y1="146" x2="150" y2="214">${stops([[0,terang(c,.1)],[.5,c],[1,terang(c,-.14)]])}</linearGradient>`);
const lipat=(d,c,w=2.6,o=.16)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
const jahit=(d,c,o=.55,w=.9)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="2.4 1.9" stroke-linecap="round" opacity="${o}"/>`;
const lipatan=(k,d,c)=>lipat(d,terang(c,-.34),2.4,.16)+`<path d="${d}" fill="none" stroke="${terang(c,.3)}" stroke-width=".9" stroke-linecap="round" opacity=".22" transform="translate(-1.4 -.6)"/>`;
const HD={};

/* ===================== WAJAH ===================== */
const MATA_IRIS='#7b4a26';
/* mata: kembali ke gaya lama (permintaan guru) */
function mataHD(k,x,y,rx=9,ry=11){return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#22140a"/><circle cx="${x+3.5}" cy="${y-ry*.41}" r="3.4" fill="#fff"/><circle cx="${x-3}" cy="${y+ry*.45}" r="1.6" fill="#fff" opacity=".8"/>`;}
const mataPasang=(k,rx,ry,dy=0)=>`<g class="fx-kedip">${mataHD(k,78,108+dy,rx,ry)}${mataHD(k,122,108+dy,rx,ry)}</g>`;
const busurHD=(x)=>`<path d="M${x-9} 111 Q${x} 99 ${x+9} 111" fill="none" stroke="#22140a" stroke-width="3.6" stroke-linecap="round"/>`;
const alisHD=(c,dl)=>{const one=([x1,y1,xm,ym,x2,y2])=>`<path d="M${x1} ${y1} Q${xm} ${ym-2.2} ${x2} ${y2} Q${xm} ${ym+1.4} ${x1} ${y1+1.6} Z" fill="${c}"/>`;return dl.map(one).join('');};
function mulutHD(k,j,bibir){
 const tutup=(d)=>`<path d="${d}" fill="none" stroke="${bibir}" stroke-width="3" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity=".25" transform="translate(0 1.6)"/>`;
 const buka=(w,h,gigi=1)=>{const d=`M${100-w} 126 Q100 ${126+h*1.55} ${100+w} 126 Q100 ${128.5} ${100-w} 126 Z`;
  return `<path d="${d}" fill="${lg(k,[[0,'#5a1d16'],[1,'#8e3326']])}"/>`+
  `<g clip-path="${clip(k,[d])}">${gigi?`<path d="M${100-w} 125 Q100 ${131} ${100+w} 125 L${100+w} 124 H${100-w} Z" fill="#fff"/>`:''}<ellipse cx="100" cy="${126+h*1.25}" rx="${w*.62}" ry="${h*.5}" fill="${rg(k,[[0,'#ff9d93'],[1,'#e2665c']],.5,.3,.7)}"/></g>`+
  `<path d="M${100-w-1.5} 125.5 q1.5 1.2 1.5 2.6 M${100+w+1.5} 125.5 q-1.5 1.2 -1.5 2.6" stroke="${bibir}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".6"/>`;};
 switch(j){
  case 'senyum':return tutup('M92.5 127.5 Q100 135 107.5 127.5')+`<path d="M91 126.6 q1.2 .4 1.8 1.8 M109 126.6 q-1.2 .4 -1.8 1.8" stroke="${bibir}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".55"/>`;
  case 'kecil':return tutup('M95 129 Q100 132 105 129');
  case 'miring':return tutup('M92 128 Q102 136 110 126');
  case 'buka':return buka(9,9);
  case 'lebar':return buka(12,13);
  case 'o':return `<ellipse cx="100" cy="131" rx="5" ry="6.5" fill="${lg(k,[[0,'#5a1d16'],[1,'#8e3326']])}"/><ellipse cx="100" cy="134" rx="3" ry="2.4" fill="#e2665c"/>`;
  case 'gigi':{const d='M88 125 Q100 142 112 125 Z';return `<path d="${d}" fill="${lg(k,[[0,'#5a1d16'],[1,'#8e3326']])}"/><g clip-path="${clip(k,[d])}"><path d="M88 125 H112 L110.5 129.5 Q100 131.5 89.5 129.5 Z" fill="#fff"/><ellipse cx="100" cy="137" rx="7" ry="4" fill="#e2665c"/></g>`;}
  case 'gelombang':return tutup('M94 130 Q97 127 100 130 Q103 133 106 130');
 }return '';}
HD.wajah=function(k,d,kulit){const e=d.ekspresi||0,bibir='#8a3b2c',alis=terang(D.WARNA_RAMBUT[d.warnaRambut]?.[1]||'#5a341d',-.08);
 switch(e){
  case 1:return mataPasang(k,9,11)+mulutHD(k,'buka',bibir);
  case 2:return busurHD(78)+busurHD(122)+mulutHD(k,'lebar',bibir);
  case 3:return `<g class="fx-kedip">${mataHD(k,78,108,9,11)}</g>`+busurHD(122)+mulutHD(k,'miring',bibir);
  case 4:return mataPasang(k,8.5,9.5,1)+`<path d="M67 103.5 Q78 98 89 103.5 L89 106 L67 106 Z M111 103.5 Q122 98 133 103.5 L133 106 L111 106 Z" fill="${kulitG(k,kulit)}"/><path d="M67 105.6 Q78 101 89 105.6 M111 105.6 Q122 101 133 105.6" stroke="#1f130b" stroke-width="2.4" fill="none" stroke-linecap="round"/>`+mulutHD(k,'kecil',bibir);
  case 5:return mataPasang(k,10,12.5)+'@@'+alisHD(alis,[[67,89,78,82,89,87],[111,87,122,82,133,89]])+'@@'+mulutHD(k,'o',bibir);
  case 6:return mataPasang(k,9,11)+'@@'+alisHD(alis,[[67,90,78,90,89,96],[111,96,122,90,133,90]])+'@@'+mulutHD(k,'gigi',bibir);
  case 7:return mataPasang(k,8,9.5,2)+[60,66,72,128,134,140].map(x=>`<path d="M${x} 121 l-3 7" stroke="#e86a6a" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>`).join('')+mulutHD(k,'gelombang',bibir);
  default:return mataPasang(k,9,11)+mulutHD(k,'senyum',bibir);}};

const KEPALA_D=elD(100,104,60,54);
HD.kepala=function(k,kulit,wj,rb,d){const e=d.ekspresi||0,KG=kulitG(k,kulit),bay=terang(kulit,-.2),pipiO=e===7?.6:e===4?.3:.42;
 const telinga=[42,158].map(x=>{const m=x<100?1:-1;return `<circle cx="${x}" cy="112" r="11" fill="${KG}"/><path d="M${x+m*5} 105 Q${x-m*4} 104 ${x-m*4} 112 Q${x-m*3} 119 ${x+m*4} 119 Q${x-m*.5} 113 ${x+m*5} 105 Z" fill="${bay}" opacity=".5"/><ellipse cx="${x-m*3}" cy="107" rx="2.6" ry="1.6" fill="#fff" opacity=".28"/>`;}).join('');
 const pipi=[66,134].map(x=>`<ellipse cx="${x}" cy="125" rx="14" ry="8.5" fill="${rg(k,[[0,'#ff7b7b',pipiO],[1,'#ff7b7b',0]])}"/><ellipse cx="${x+(x<100?3:-3)}" cy="121.5" rx="2.6" ry="1.5" fill="#fff" opacity=".35"/>`).join('');
 return `${telinga}
 <ellipse cx="100" cy="104" rx="60" ry="54" fill="${KG}"/>
 <g clip-path="${clip(k,[KEPALA_D])}">
  <ellipse cx="100" cy="166" rx="62" ry="26" fill="${bay}" opacity=".45" filter="${k.blur(5)}"/>
  <ellipse cx="74" cy="78" rx="30" ry="16" fill="#fff" opacity=".14" filter="${k.blur(4)}"/>
  ${rb.bayang||`<path d="M50 96 Q100 70 150 96 Q150 120 100 112 Q50 120 50 96 Z" fill="#7a3d22" opacity=".2" filter="${k.blur(3)}"/>`}
 </g>
 ${pipi}
 ${wj[0]}${wj[2]||''}
 <path d="M96.5 117.5 Q100 121.5 103.5 117.5" fill="none" stroke="${bay}" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>
 <ellipse cx="101" cy="114.5" rx="1.8" ry="1.2" fill="#fff" opacity=".45"/>
 ${rb.depan}${wj[1]||''}`;};

/* ===================== RAMBUT ===================== */
const PUSAT={'Belah Samping':[66,44],'Kuncir Kuda':[66,44],'Belah Tengah':[100,40],'Poni Bob':[100,30],'Cepak':[100,40]};
const KERITING=[[42,92,12],[50,74,13],[158,92,12],[150,74,13],[70,70,11],[90,66,11],[110,66,11],[130,70,11],[62,48,15],[84,38,16],[108,36,16],[132,44,15],[148,58,13],[52,60,13]];
function helai(cx,cy,c,n,rnd,y2=150,lebar=1){let s='';const gl=terang(c,-.2),tr=terang(c,.24);
 for(let i=0;i<n;i++){const t=i/(n-1),xb=cx+(t-.5)*190*lebar+(rnd()-.5)*6,ya=cy+(rnd()*6);
  const c1x=cx+(xb-cx)*.55,c1y=cy-6,c2x=xb+(xb-cx)*.08,c2y=cy+(y2-cy)*.35;
  const d=`M${(cx+(rnd()-.5)*8).toFixed(1)} ${ya.toFixed(1)} C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${xb.toFixed(1)} ${y2}`;
  s+=i%2?`<path d="${d}" fill="none" stroke="${tr}" stroke-width="${(.7+rnd()*.6).toFixed(2)}" opacity="${(.25+rnd()*.2).toFixed(2)}"/>`:`<path d="${d}" fill="none" stroke="${gl}" stroke-width="${(1.1+rnd()*.9).toFixed(2)}" opacity="${(.28+rnd()*.2).toFixed(2)}"/>`;}
 return s;}
function helaiTurun(x1,x2,y1,y2,c,n,rnd){let s='';const gl=terang(c,-.2),tr=terang(c,.22);
 for(let i=0;i<n;i++){const x=x1+(x2-x1)*i/(n-1)+(rnd()-.5)*3,bend=(x-100)*.12;
  const d=`M${x.toFixed(1)} ${y1} Q${(x+bend).toFixed(1)} ${(y1+y2)/2} ${(x+bend*.4+(rnd()-.5)*4).toFixed(1)} ${y2}`;
  s+=`<path d="${d}" fill="none" stroke="${i%2?tr:gl}" stroke-width="${i%2?.8:1.5}" opacity="${i%2?.3:.32}"/>`;}return s;}
HD.rambut=function(k,d,adaTopi){const st=RAMBUT_L[d.rambut]||RAMBUT_L[0],c=D.WARNA_RAMBUT[d.warnaRambut]?.[1]||'#5a341d',rnd=acak(7+d.rambut*13);
 const F=rg(k,[[0,terang(c,.16)],[.5,c],[1,terang(c,-.15)]],.38,.22,.85);
 const depanD=[...(adaTopi?[]:(st.a||[])),...st.d],[px,py]=PUSAT[st.n]||[100,26],ker=st.n==='Keriting';
 const tepi=d2=>`<path d="${d2}" fill="none" stroke="${terang(c,-.25)}" stroke-width="4" opacity=".35"/>`;
 /* belakang */
 let blk='';if(st.b){const cb=clip(k,st.b);
  blk=st.b.map(p=>`<path d="${p}" fill="${F}"/><path d="${p}" fill="#000" opacity=".14"/>`).join('')+
   `<g clip-path="${cb}">${helaiTurun(20,180,36,195,terang(c,-.05),26,rnd)}${st.b.map(tepi).join('')}</g>`;}
 /* depan */
 const cd=clip(k,depanD);let isi='';
 if(ker){isi=KERITING.filter((_,i)=>i<8||!adaTopi).map(([x,y,r])=>`<path d="M${x-r*.55} ${y-r*.15} A${r*.62} ${r*.62} 0 0 1 ${x+r*.4} ${y-r*.5}" fill="none" stroke="${terang(c,.28)}" stroke-width="2.4" stroke-linecap="round" opacity=".55"/><path d="M${x-r*.7} ${y+r*.35} A${r*.8} ${r*.8} 0 0 0 ${x+r*.7} ${y+r*.35}" fill="none" stroke="${terang(c,-.28)}" stroke-width="2.6" stroke-linecap="round" opacity=".4"/><path d="M${x-r*.2} ${y+r*.05} a${r*.25} ${r*.25} 0 1 1 ${r*.3} ${r*.2}" fill="none" stroke="${terang(c,-.22)}" stroke-width="1.2" opacity=".45"/>`).join('');}
 else isi=helai(px,py,c,30,rnd,st.n==='Cepak'?110:150)+helai(px,py+4,terang(c,.05),14,rnd,140,.7);
 const kilap=st.tipis?'':`<path d="M48 80 Q72 52 100 50 Q128 52 152 80" fill="none" stroke="${terang(c,.34)}" stroke-width="7" stroke-dasharray="13 3 7 2.5 16 4 9 3" opacity=".38" filter="${k.blur(1.1)}"/>`;
 const atasAdaVolume=!adaTopi&&st.a;
 const ikat=st.ikat?`<ellipse cx="${st.ikat[0]}" cy="${st.ikat[1]}" rx="6" ry="8" fill="${rg(k,[[0,'#ff8a7a'],[.6,'#e2574c'],[1,'#a8322a']],.35,.3,.8)}"/><path d="M${st.ikat[0]-4} ${st.ikat[1]-3} q4 2 8 0 M${st.ikat[0]-4} ${st.ikat[1]+3} q4 2 8 0" stroke="#8f2a23" stroke-width="1" fill="none" opacity=".6"/>`:
  st.ikat2?[[44,96],[156,96]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6.5" fill="${rg(k,[[0,'#ff8a7a'],[.6,'#e2574c'],[1,'#a8322a']],.35,.3,.8)}"/><circle cx="${x-2}" cy="${y-2.2}" r="1.8" fill="#fff" opacity=".5"/>`).join(''):'';
 const anak=(adaTopi||st.a||st.tipis?[]:['M88 42 q-3 -4 -1 -8','M108 41 q4 -3 3 -7','M124 45 q5 -2 7 -6']).concat(['M41.5 100 q-3 6 -1 11','M158.5 100 q3 6 1 11']).map(p=>`<path d="${p}" fill="none" stroke="${terang(c,.05)}" stroke-width=".9" stroke-linecap="round" opacity=".75"/>`).join('');
 const dp=depanD.map(p=>`<path d="${p}" fill="${F}"${st.tipis?' opacity=".94"':''}/>`).join('');
 const depan=dp+`<g clip-path="${cd}">${isi}${atasAdaVolume&&!ker?`<path d="M56 72 Q80 40 120 36" fill="none" stroke="${terang(c,-.25)}" stroke-width="5" opacity=".25"/>`:''}${kilap}${depanD.map(tepi).join('')}</g>`+ikat;
 /* bayangan rambut di dahi (mengikuti bentuk poni) */
 const bayang=st.d.map(p=>`<path d="${p}" fill="#5c2a14" opacity=".28" transform="translate(0 5)" filter="${k.blur(2.4)}"/>`).join('');
 return {belakang:blk,depan,bayang};};

/* ===================== BAJU ===================== */
const TORSO=P.torso;
function lipatBadan(k,c){const t=gelap(c)?.24:.16,K=(...a)=>kerut(k,...a,c),M=a=>[a[0],a[1],a[2],a[3],a[4],a[5],a[6]],cm=([x1,y1,cx,cy,x2,y2,w])=>[200-x1,y1,200-cx,cy,200-x2,y2,w];
 const L=[[64.5,164,71,170,80,176,2.6],[63.5,175,68.5,181,73.5,190,2.1],[61,196,68,195.5,77,199.5,2.2]];
 return `<g clip-path="${clip(k,[TORSO])}">${L.map(a=>K(...a)+K(...cm(a))).join('')}
 <ellipse cx="100" cy="156" rx="34" ry="9" fill="#000" opacity="${t}" filter="${k.blur(3)}"/>
 <path d="M60 200 Q60 208 70 208 L130 208 Q140 208 140 200 Z" fill="#000" opacity=".1"/>
 ${jahit('M61.5 202.5 H138.5',gelap(c)?terang(c,.35):terang(c,-.3),.45)}
 </g>`;}
/* lengan HD = lengan lama persis (kurva dipotong de Casteljau t=.2); hanya celah di ujung atasnya diisi sampai bahu */
const LENGAN_HD='M77.2 153 Q68.6 160.9 60.72 166.4 Q47.6 175.6 46 192 Q48 202 58 198 Q62 186 72 180 Z',LENGAN_PD_HD='M77.2 153 Q68.6 159 61.4 163.48 Q49.4 171 47 183 Q54 190 62 187 Q65 180 72 177 Z';
function lenganHD(k,c,j,o={}){const d=j==='pendek'?LENGAN_PD_HD:LENGAN_HD,st=gelap(c)?terang(c,.35):terang(c,-.3);let s='';
 for(const [p,m] of [[d,0],[cermin(d),1]]){const f=x=>m?cermin(x):x,K=(x1,y1,cx,cy,x2,y2,w)=>m?kerut(k,200-x1,y1,200-cx,cy,200-x2,y2,w,c):kerut(k,x1,y1,cx,cy,x2,y2,w,c);
  s+=`<path d="${p}" fill="${kain(k,c)}"/>${o.pola?`<path d="${p}" fill="${k.pola(...o.pola)}" opacity=".9"/>`:''}<path d="${p}" fill="${k.cyl()}" opacity=".7"/>`;
  s+=`<g clip-path="${clip(k,[p])}">`+(j==='pendek'?K(64.5,183,60,181.5,54.5,179.5,2)+jahit(f('M48.5 179.5 Q55 185.5 62.5 183.5'),st,.45):
   K(61,188,56.5,187,51.5,185.6,2.1)+K(62.4,183.6,58,182,53,180.2,1.7)+K(68,176,63,172.5,57.5,170.5,1.8)+jahit(f('M47 188 Q51 195 59 193'),st,.45))+`</g>`;}
 if(o.manset){const m=j==='pendek'?['M47 181 Q54 188 62 186 L63 182 Q55 184 48 177 Z']:['M46 190 Q48 200 58 197 L60 192 Q52 194 47 186 Z'];s+=m.concat(m.map(cermin)).map(p=>`<path d="${p}" fill="${o.manset}"/><path d="${p}" fill="${k.cyl()}" opacity=".5"/>`).join('');}
 return s+(j==='pendek'?'':'<!--manset-->');}
HD.baju=function(k,d){const c=D.WARNA_BAJU[d.warnaBaju]?.[1]||'#f6c445',pt=hsl(c)[2]>.85,j=d.baju,st=pt?'#9fb4cc':terang(c,-.3),gl=terang(c,pt?-.18:.3);
 let badan=`<path d="${TORSO}" fill="${kain(k,c)}"/>`;
 if(j===0)badan+=`<g clip-path="${clip(k,[TORSO])}">${[170,186].map(y=>`<path d="M58 ${y} Q100 ${y+3} 142 ${y}" stroke="${pt?'#9fb4cc':'#fff7e0'}" stroke-width="6" fill="none" opacity=".75"/>`).join('')}</g>`;
 badan+=`<path d="${TORSO}" fill="${k.cyl()}"/>`+lipatBadan(k,c);
 const rib=(cc)=>`<path d="M77 150 Q100 171 123 150" stroke="${cc}" stroke-width="6.5" fill="none" stroke-linecap="round"/><path d="M77 150 Q100 171 123 150" stroke="#000" stroke-width="6.5" fill="none" stroke-dasharray="1 1.6" opacity=".12"/>${jahit('M79.5 154.5 Q100 172 120.5 154.5',terang(cc,-.25),.5)}`;
 if(j===1||j===2||j===5)badan+=rib(terang(c,-.1));
 if(j===5)badan+=`<rect x="108" y="166" width="16" height="13" rx="2.5" fill="${bahan(k,terang(c,-.06))}"/><path d="M108 170.5 H124" stroke="#000" stroke-opacity=".18" stroke-width="1.3"/>${jahit('M109.5 172 V177.5 Q109.5 178 110 178 H122 Q122.5 178 122.5 177.5 V172',st)}<path d="M110 166.8 H122" stroke="#fff" stroke-opacity=".3" stroke-width="1"/>`;
 if(j===3||j===4){const kc=terang(c,pt?-.04:.06);
  badan+=`<path d="M100 166 V${j===3?208:180}" stroke="#000" stroke-opacity=".14" stroke-width="5"/><path d="M97.5 166 V${j===3?208:180}" stroke="#fff" stroke-opacity=".18" stroke-width="1"/>${jahit(`M102.6 166 V${j===3?206:179}`,st,.5)}`+
   (j===3?[176,188,200]:[168,176]).map(y=>`<circle cx="100" cy="${y}" r="2.5" fill="${rg(k,[[0,'#fff'],[1,terang(c,-.22)]],.35,.3,.8)}"/><circle cx="99.3" cy="${y}" r=".45" fill="#000" opacity=".35"/><circle cx="100.7" cy="${y}" r=".45" fill="#000" opacity=".35"/>`).join('')+
   [`M84 150 L100 166 L80 174 Q76 162 84 150 Z`,`M116 150 L100 166 L120 174 Q124 162 116 150 Z`].map(p=>`<path d="${p}" fill="#000" opacity=".16" transform="translate(0 2.5)" filter="${k.blur(1.2)}"/><path d="${p}" fill="${bahan(k,j===4?terang(c,-.1):kc)}"/><g clip-path="${clip(k,[p])}">${jahit(p.replace(/ Z$/,''),st,.5)}</g>`).join('');}
 const lengan=lenganHD(k,c,j===2||j===3?'panjang':'pendek',j===3?{manset:kain(k,terang(c,-.06))}:j===4?{manset:kain(k,terang(c,-.12))}:{});
 return {badan,lengan,gl};};

/* ===================== BAWAHAN ===================== */
HD.bawah=function(k,d){const [,j,c]=BAWAH_L[d.bawah]||BAWAH_L[0],jin=c==='#5577aa',st=jin?'#e2a75c':terang(c,.22);
 if(j==='rok'){const r='M63 194 H137 L147 228 Q100 236 53 228 Z';let s=`<path d="${r}" fill="${bahan(k,c)}"/><g clip-path="${clip(k,[r])}">`;
  [70,82,94,106,118,130].forEach((x,i)=>{const b=x+(x-100)*.32;s+=`<path d="M${x} 194 L${x+12} 194 L${b+15} 236 L${b} 236 Z" fill="${i%2?'#000':'#fff'}" opacity="${i%2?.1:.08}"/><path d="M${x} 196 L${b} 236" stroke="#000" stroke-width="1.6" opacity=".2"/>`;});
  s+=`${jahit('M55 225.5 Q100 233.5 145 225.5',st,.6)}<path d="M53 228 Q100 236 147 228" stroke="#000" stroke-width="2" fill="none" opacity=".18"/></g><path d="${r}" fill="${k.cyl()}"/>`;return s;}
 const pendek=j==='pendek',h=pendek?17:34;
 return [74,104].map(x=>{const m=x<100,rr=`M${x+8} 200 H${x+14} Q${x+22} 200 ${x+22} 208 V${200+h-3} Q${x+22} ${200+h} ${x+19} ${200+h} H${x+3} Q${x} ${200+h} ${x} ${200+h-3} V208 Q${x} 200 ${x+8} 200 Z`;
  return `<path d="${rr}" fill="${bahan(k,c)}"/><g clip-path="${clip(k,[rr])}">
   ${jin?`<rect x="${x}" y="200" width="22" height="${h}" fill="${lg(k,[[0,'#fff',0],[.5,'#fff',.16],[1,'#fff',0]],0,0,1,0)}"/>`:''}
   ${pendek?'':lipatan(k,`M${x+6} 214 Q${x+10} 217 ${x+15} 214`,c)+lipatan(k,`M${x+5} 219 Q${x+11} 222 ${x+17} 218.5`,c)}
   ${jahit(`M${m?x+20.5:x+1.5} 201 V${200+h-1}`,st,.65)}
   <rect x="${x-1}" y="${200+h-(pendek?4:5.5)}" width="24" height="${pendek?4:5.5}" fill="${terang(c,.08)}"/>${jahit(`M${x} ${200+h-(pendek?2:2.8)} H${x+22}`,st,.65)}
   <path d="M${x} ${200+h-(pendek?4:5.5)} H${x+22}" stroke="#000" stroke-width="1" opacity=".2"/>
  </g><path d="${rr}" fill="${k.cyl()}"/>`;}).join('');};

/* ===================== SEPATU ===================== */
HD.sepatu=function(k,c){return [84,116].map(x=>{const up=`M${x-15} 239.5 Q${x-15.5} 227.5 ${x} 227 Q${x+15.5} 227.5 ${x+15} 239.5 Q${x} 243 ${x-15} 239.5 Z`,toe=`M${x-12.5} 240 Q${x} 233 ${x+12.5} 240 Q${x} 243.5 ${x-12.5} 240 Z`;
 return `<ellipse cx="${x}" cy="242" rx="17" ry="7.6" fill="${lg(k,[[0,'#fbf8f2'],[1,'#d9d1c4']])}"/><path d="M${x-16} 244 Q${x} 251 ${x+16} 244" stroke="#8a7e6c" stroke-width="1.4" fill="none" opacity=".5"/>
 <path d="${up}" fill="${bahan(k,c)}"/><g clip-path="${clip(k,[up])}"><path d="M${x-15} 236 Q${x} 230 ${x+15} 236" stroke="#000" stroke-width="2" fill="none" opacity=".12"/></g>
 <path d="${toe}" fill="${lg(k,[[0,'#ffffff'],[1,'#e6dfd3']])}"/>${jahit(`M${x-11} 239.6 Q${x} 234.6 ${x+11} 239.6`,'#9a8f7d',.6,.7)}
 <rect x="${x-5}" y="227.2" width="10" height="8" rx="2.4" fill="${terang(c,.14)}"/>
 ${[229.6,232.6].map(y=>`<path d="M${x-5.5} ${y} H${x+5.5}" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><circle cx="${x-6.2}" cy="${y}" r=".9" fill="${terang(c,-.3)}"/><circle cx="${x+6.2}" cy="${y}" r=".9" fill="${terang(c,-.3)}"/>`).join('')}
 <ellipse cx="${x-7}" cy="231" rx="3" ry="1.6" fill="#fff" opacity=".28"/>`;}).join('');};

/* ===================== SUSUN (tubuh, tangan, bayangan) ===================== */
const TANGAN='M46.4 192 Q48.4 201 58.4 197.2 Q61.8 200.6 61.1 204 Q60.4 209.4 53 209.8 Q45.6 210 44.9 204 Q44.4 197 46.4 192 Z',JEMPOL='M57.6 199.4 Q62.9 199 63.2 203.4 Q63.1 207 59.2 206.9 Q57.4 203.2 57.6 199.4 Z',TEPI_MANSET='M46.4 192 Q48.4 201 58.4 197.2';
/* lengan jatuh lurus dari bahu: tangan tepat di bawah bahu (permintaan guru) */
const BAHU=[[68,158,-12,-5],[132,158,12,5]],SKALA_LENGAN=.88;
const lenganChibi=(k,isi)=>BAHU.map(([x,y,r,dx],m)=>`<g clip-path="${clip(k,[m?'M100 0 H260 V300 H100 Z':'M-60 0 H100 V300 H-60 Z'])}"><g transform="translate(${x+dx} ${y}) rotate(${r}) scale(${SKALA_LENGAN}) translate(${-x} ${-y})">${isi}</g></g>`).join('');
/* item berlapis `tangan` (dipegang/di pergelangan) digambar untuk tangan lama (52,198)/(148,198):
   digeser per sisi mengikuti posisi tangan baru (lengan jatuh lurus) */
const GESER_TANGAN=[5,-3];
/* tangan menggenggam (pengganti bulatan kulit pada benda yang dipegang) */
const genggam=(k,x,y,r,kulit)=>{const m=x<100?1:-1,KG=kulitG(k,kulit),bay=terang(kulit,-.22),X=v=>x+m*v;
 return `<ellipse cx="${x}" cy="${y+1.2}" rx="${r*1.05}" ry="${r*.98}" fill="#000" opacity=".16" filter="${k.blur(1)}"/><ellipse cx="${x}" cy="${y}" rx="${r*1.05}" ry="${r*.95}" fill="${KG}"/>
 <g clip-path="${clip(k,[elD(x,y,r*1.05,r*.95)])}">${[-.45,0,.45].map(o=>`<path d="${runcing(X(r*o*.95)+0,y+r*.95,X(r*o)+.3,y+r*.35,X(r*o*1.05),y-r*.05,1.4)}" fill="${bay}" opacity=".32"/>`).join('')}<ellipse cx="${x}" cy="${y-r*.85}" rx="${r*1.1}" ry="${r*.35}" fill="${bay}" opacity=".16" filter="${k.blur(1)}"/></g>
 <path d="M${X(-r*.95)} ${y-r*.2} Q${X(-r*.3)} ${y-r*.75} ${X(r*.55)} ${y-r*.45} Q${X(r*.75)} ${y-r*.2} ${X(r*.45)} ${y+r*.05} Q${X(-r*.2)} ${y-r*.1} ${X(-r*.95)} ${y+r*.25} Z" fill="${KG}"/><path d="M${X(-r*.9)} ${y+r*.22} Q${X(-r*.2)} ${y-r*.08} ${X(r*.45)} ${y+r*.05}" stroke="${bay}" stroke-width="1.1" fill="none" opacity=".6"/>
 <ellipse cx="${X(-r*.35)}" cy="${y-r*.45}" rx="${r*.35}" ry="${r*.18}" fill="#fff" opacity=".3" filter="${k.blur(.5)}"/>`;};
const ikutTangan=(k,t,kulit)=>{if(!t)return '';const KG=kulitG(k,kulit);t=t.split(`fill="${KG}"/>`).map((b,i,a)=>{if(i===a.length-1)return b;const m=b.match(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)" $/);return m?b.slice(0,m.index)+genggam(k,+m[1],+m[2],+m[3],kulit):b+`fill="${KG}"/>`;}).join('');return t?[0,1].map(m=>`<g clip-path="${clip(k,[m?'M100 -60 H300 V320 H100 Z':'M-100 -60 H100 V320 H-100 Z'])}"><g transform="translate(${m?-GESER_TANGAN[0]:GESER_TANGAN[0]} ${GESER_TANGAN[1]})">${t}</g></g>`).join(''):'';};
HD.susun=function(k,kulit,L,rb,kepala){const KG=kulitG(k,kulit),bay=terang(kulit,-.22),manset=L.lengan.includes('<!--manset-->');
 const tangan=[0,1].map(m=>{const f=p=>m?cermin(p):p,X=x=>m?200-x:x;return `<g transform="translate(${X(52.8)} 202) scale(1.15) translate(${-X(52.8)} -202)"><path d="${f(TANGAN)}" fill="${KG}"/><path d="${f(JEMPOL)}" fill="${KG}"/>
  <path d="${f('M58.8 201.6 Q60.1 204.4 59.3 206.6')}" stroke="${bay}" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".6"/>
  ${[[49.8,209.8,50.1,206],[53.6,209.9,53.8,206.3]].map(([x1,y1,x2,y2])=>`<path d="${runcing(X(x1),y1,X((x1+x2)/2),(y1+y2)/2,X(x2),y2,1.2)}" fill="${bay}" opacity=".55"/>`).join('')}
  ${manset?`<g clip-path="${clip(k,[f(TANGAN)])}"><path d="${f(TEPI_MANSET)}" stroke="#3b1d10" stroke-width="4" fill="none" opacity=".35" filter="${k.blur(1.1)}"/></g>`:''}<ellipse cx="${X(48.8)}" cy="204" rx="2.2" ry="3" fill="#fff" opacity=".22" filter="${k.blur(.8)}"/></g>`;}).join('');
 const kaki=[74,104].map(x=>`<rect x="${x}" y="200" width="22" height="34" rx="8" fill="${KG}"/>`).join('');
 return `${L.belakang}${rb.belakang}<ellipse cx="100" cy="246" rx="60" ry="8" fill="#000" opacity=".16" filter="${k.blur(4)}"/><ellipse cx="100" cy="245" rx="40" ry="3.6" fill="#000" opacity=".22" filter="${k.blur(1.5)}"/>
 ${kaki}${L.kaki}${L.sepatu}
 ${lenganChibi(k,[LENGAN_HD,cermin(LENGAN_HD)].map(p=>`<path d="${p}" fill="${KG}"/>`).join('')+L.lengan+tangan)}${L.badan}<ellipse cx="100" cy="156" rx="30" ry="7" fill="#5c2a14" opacity=".28" filter="${k.blur(3)}"/>${L.leher}${kepala}${L.kepala}${L.wajah}${ikutTangan(k,L.tangan,kulit)}${L.depan}`;};

/* ---------- rambut Belah Samping v2: jumput rambut menyatu dengan bentuk ---------- */
function qpt(a,c,b,t){const u=1-t;return [u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]];}
function potongQ(a,c,b,t0,t1,n=8){const p=[];for(let i=0;i<=n;i++)p.push(qpt(a,c,b,t0+(t1-t0)*i/n));return 'M'+p.map(q=>q.map(f1).join(' ')).join(' L');}
function rambutSamping(k,d,adaTopi,c){const A=[148,72],C=[112,94],B=[66,70],Pp=[66,43],N=6,E=t=>qpt(A,C,B,t),add=(p,dx,dy)=>[p[0]+dx,p[1]+dy];
 const F=ru(k,[[0,terang(c,.2)],[.45,c],[1,terang(c,-.17)]],84,46,105),gl=terang(c,-.3),tr=terang(c,.36);
 let d0='M40 106 Q34 42 100 40 Q166 42 160 106 Q157 84 148 72',tips=[],vals=[];
 for(let i=0;i<N;i++){const t0=i/N,t1=(i+1)/N,tm=(t0+t1)/2-.22/N,V1=i===N-1?B:add(E(t1),-1,-4.5),T=add(E(tm),1.8,6.2),c1=add(E(t0+.28/N),1,3.4),c2=add(E(tm+.42/N),0,2.4);
  d0+=` Q${c1.map(f1).join(' ')} ${T.map(f1).join(' ')} Q${c2.map(f1).join(' ')} ${V1.map(f1).join(' ')}`;tips.push(T);if(i<N-1)vals.push(V1);}
 d0+=' Q52 82 45.5 108.5 Q42 104 40 106 Z';
 const alur=p=>[Pp,[p[0]-2,Pp[1]+1+(p[1]-Pp[1])*.08],p];
 const groove=vals.map(v=>{const [a,cc,b]=alur(v);return `<path d="${potongQ(a,cc,b,.58,1)}" stroke="${gl}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".38" filter="${k.blur(.5)}"/><path d="${potongQ(a,cc,b,.3,.6)}" stroke="${gl}" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".28"/>`;}).join('');
 const kilau=tips.map((t,i)=>{const [a,cc,b]=alur(t);return `<path d="${potongQ(a,cc,b,.4,.62)}" stroke="${tr}" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".42" filter="${k.blur(.6)}"/><path d="${potongQ(a,cc,b,.45,.57)}" stroke="#fff" stroke-width=".8" fill="none" stroke-linecap="round" opacity=".28"/>`;}).join('');
 const helai=tips.flatMap(t=>[-2.4,2.2].map(o=>{const [a,cc,b]=alur(add(t,o,-1.5));return `<path d="${potongQ(a,cc,b,.15,1)}" stroke="${o<0?gl:tr}" stroke-width=".8" fill="none" opacity="${o<0?.3:.22}"/>`;})).join('');
 const mahkota=[[150,62],[157,80],[159.5,98],[124,44],[140,52],[48,84],[43,98],[54,60],[90,41]].map(([x,y],i)=>`<path d="M${Pp[0]} ${Pp[1]} Q${f1((Pp[0]+x)/2+(x>Pp[0]?4:-3))} ${f1(Math.min(Pp[1],y)-6)} ${x} ${y}" stroke="${i%2?tr:gl}" stroke-width="${i%2?.9:1.4}" fill="none" opacity="${i%2?.25:.3}"/>`).join('');
 const belahan=`<path d="M${Pp[0]} ${Pp[1]-3} Q${Pp[0]-1} ${Pp[1]+8} ${Pp[0]-1.5} ${Pp[1]+18}" stroke="${gl}" stroke-width="1.8" fill="none" opacity=".45" filter="${k.blur(.4)}"/>`;
 const anak=[tips[1],tips[3]].map(T=>`<path d="${runcing(T[0]-1.2,T[1]-2.4,T[0]+1.8,T[1]+1.2,T[0]+3.6,T[1]+3.6,1.3)}" fill="${terang(c,-.05)}"/>`).join('');
 const cd=clip(k,[d0]);
 const depan=`<path d="${d0}" fill="${F}"/><g clip-path="${cd}">${mahkota}${helai}${groove}${kilau}${belahan}<path d="${d0}" fill="none" stroke="${gl}" stroke-width="3.2" opacity=".3"/><ellipse cx="100" cy="40" rx="50" ry="8" fill="#000" opacity=".12" filter="${k.blur(3)}"/></g>${anak}`;
 const bayang=`<path d="${d0}" fill="#5c2a14" opacity=".3" transform="translate(0 4.5)" filter="${k.blur(2.2)}"/>`;
 return {belakang:'',depan,bayang};}
const rambutUmum=HD.rambut;
HD.rambut=function(k,d,adaTopi){const st=RAMBUT_L[d.rambut]||RAMBUT_L[0];if(st.n==='Belah Samping')return rambutSamping(k,d,adaTopi,D.WARNA_RAMBUT[d.warnaRambut]?.[1]||'#5a341d');return rambutUmum(k,d,adaTopi);};

/* ===================== CONTOH ITEM ===================== */
const cari=(kat,n)=>I.DATA[kat].find(x=>x.n===n);
const PUTIH='#f8fafc';
/* Jas Lab (kostum Perak) */
cari('kostum','Jas Lab').hd=(k,c)=>{const w=PUTIH,WG=lg(k,[[0,'#ffffff'],[.6,'#eef2f6'],[1,'#d5dde6']],0,0,.3,1),sh='#8794a6',st='#a9b4c2';
 const PANEL='M74 150 Q66 152 64 166 L55 226 Q55 233 64 233 L96 233 L96 176 L86 151 Z',KER='M86 151 L96 176 L83 172 L76 166 Q76 156 86 151 Z';
 const kemeja=`<path d="M74 150 L126 150 L132 233 L68 233 Z" fill="${bahan(k,c[0])}"/><path d="M92 151 L100 162 L108 151 Z" fill="${terang(c[0],.12)}"/><path d="M100 162 V233" stroke="#000" stroke-width="1.4" opacity=".2"/>${[184,198,212].map(y=>`<circle cx="100" cy="${y}" r="1.7" fill="#fff" opacity=".8"/>`).join('')}`;
 const sisi=m=>{const f=p=>m?cermin(p):p;return `<path d="${f(PANEL)}" fill="#1e293b" opacity=".22" transform="translate(${m?-2.2:2.2} 1)" filter="${k.blur(1.6)}"/>
  <path d="${f(PANEL)}" fill="${WG}"/><g clip-path="${clip(k,[f(PANEL)])}">
   ${lipat(f('M70 172 Q78 186 72 204'),sh,3,.2)}${lipat(f('M66 208 Q74 214 70 228'),sh,2.6,.16)}${lipat(f('M84 196 Q90 210 86 228'),sh,2.4,.14)}
   ${jahit(f('M80 160 Q77 196 79 231'),st,.6)}${jahit(f('M57 229.5 H95'),st,.6)}
   <path d="${f('M93.5 176 V233')}" stroke="#fff" stroke-width="1.4" opacity=".9"/><path d="${f('M96 176 V233')}" stroke="${sh}" stroke-width="1.4" opacity=".5"/>
   <path d="${f(PANEL)}" fill="${k.cyl()}" opacity=".7"/>
  </g>
  <path d="${f(KER)}" fill="#334155" opacity=".25" transform="translate(${m?-1.2:1.2} 1.6)" filter="${k.blur(1)}"/><path d="${f(KER)}" fill="${lg(k,[[0,'#ffffff'],[1,'#e2e8f0']])}"/>${jahit(f('M85.5 154 L94 173.5 L84 170.5'),st,.55,.8)}
  <path d="${f('M64 204 L81 204 L81 217.5 Q81 219 79.5 219 L65.5 219 Q64 219 64 217.5 Z')}" fill="${lg(k,[[0,'#f1f5f9'],[1,'#dbe3ec']])}"/><path d="${f('M63.5 204 L81.5 204 L81.5 207.2 L63.5 207.2 Z')}" fill="#cbd5e1" opacity=".8"/>${jahit(f('M65.6 208.6 V216.6 H79.4 V208.6'),st,.6,.75)}`;};
 const pena=`<rect x="70.5" y="155" width="3.2" height="14" rx="1.4" fill="${bahan(k,c[0])}"/><rect x="72.2" y="155.5" width="1" height="9" fill="#cbd5e1"/><circle cx="72.1" cy="155" r="1.6" fill="${terang(c[0],.15)}"/><rect x="75.5" y="157.5" width="2.6" height="11.5" rx="1.2" fill="#475569"/>`;
 const saku=`<path d="M67 166 h15 v10.5 q0 1.5 -1.5 1.5 h-12 q-1.5 0 -1.5 -1.5 Z" fill="${lg(k,[[0,'#f1f5f9'],[1,'#dbe3ec']])}"/><path d="M66.6 166 h15.8" stroke="${sh}" stroke-width="1.4" opacity=".45"/>${jahit('M68.6 169 V176.4 H80.4 V169',st,.6,.75)}`;
 const tag=`<rect x="111.5" y="168" width="21" height="11" rx="2.2" fill="${lg(k,[[0,terang(c[0],.12)],[1,terang(c[0],-.12)]])}"/><rect x="113.5" y="170" width="6" height="7" rx="1.2" fill="#fff" opacity=".9"/><rect x="121" y="171" width="9.5" height="1.6" rx=".8" fill="#fff"/><rect x="121" y="174.2" width="6.5" height="1.4" rx=".7" fill="#fff" opacity=".7"/><path d="M112 168.6 h20" stroke="#fff" stroke-width=".8" opacity=".5"/>`;
 const kancing=[188,206].map(y=>`<circle cx="91" cy="${y}" r="2.3" fill="${rg(k,[[0,'#ffffff'],[1,'#b8c2cf']],.35,.3,.8)}"/><circle cx="90.4" cy="${y}" r=".4" fill="#64748b"/><circle cx="91.6" cy="${y}" r=".4" fill="#64748b"/>`).join('');
 const lengan=[LENGAN_HD,cermin(LENGAN_HD)].map((p,m)=>{const f=x=>m?cermin(x):x;return `<path d="${p}" fill="${WG}"/><g clip-path="${clip(k,[p])}">${lipat(f('M50 181 Q55 184 59 180'),sh,2.4,.25)}${lipat(f('M48.5 186 Q53 189 57.5 186'),sh,2.2,.2)}${lipat(f('M63 166 Q57 171 57 178'),sh,2.4,.18)}</g><path d="${p}" fill="${k.cyl()}" opacity=".6"/><path d="${f('M46 190 Q48 200 58 197 L60 191.5 Q52 194 47 185.5 Z')}" fill="${lg(k,[[0,'#f1f5f9'],[1,'#d5dde6']])}"/>${jahit(f('M47.6 191.2 Q51 195.4 58.2 194'),st,.6,.75)}`;}).join('');
 return {bentuk:'jubah',badan:kemeja+sisi(0)+sisi(1)+saku+pena+tag+kancing,lengan:lengan+'<!--manset-->',leher:''};};

/* Syal (aksesoris Perunggu) */
cari('aksesoris','Syal').hd=(k,c)=>{const C=c[0],F=bahan(k,C),dk=terang(C,-.25),lt=terang(C,.25),rajut=k.pola('rajut',terang(C,-.22));
 const LOOP='M71 147 Q100 167 129 147 L131 162 Q100 182 69 162 Z',LOOP2='M73 156 Q100 174 127 156 L127 166 Q100 184 73 166 Z',EKOR='M106 162 L120 198 L105.5 201 L99 168 Z';
 const rumbai=[0,1,2,3,4,5].map(i=>{const x=106+i*2.6,y=200.6-i*.5;return `<path d="M${x} ${y} q${-.4+i*.1} 4 ${.4} 7.5" stroke="${i%2?dk:C}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`;}).join('');
 return {leher:`<ellipse cx="100" cy="170" rx="30" ry="6" fill="#000" opacity=".16" filter="${k.blur(2.5)}"/>
  <g class="fx-kibar"><path d="${EKOR}" fill="#000" opacity=".18" transform="translate(2 1.5)" filter="${k.blur(1.4)}"/><path d="${EKOR}" fill="${F}"/><path d="${EKOR}" fill="${rajut}"/><g clip-path="${clip(k,[EKOR])}">${[172,180,188,196].map(y=>`<path d="M98 ${y} L124 ${y-4}" stroke="${lt}" stroke-width="3" opacity=".45"/><path d="M98 ${y+2.2} L124 ${y-1.8}" stroke="${dk}" stroke-width="1" opacity=".35"/>`).join('')}<path d="M103 166 L110 200" stroke="${dk}" stroke-width="3" opacity=".25"/></g>${rumbai}</g>
  <path d="${LOOP}" fill="${F}"/><path d="${LOOP}" fill="${rajut}"/><g clip-path="${clip(k,[LOOP])}"><path d="M70 157 Q100 177 130 157" stroke="${dk}" stroke-width="4" fill="none" opacity=".35"/><path d="M72 150 Q100 168 128 150" stroke="${lt}" stroke-width="2.4" fill="none" opacity=".5"/></g>
  <path d="${LOOP2}" fill="#000" opacity=".2" transform="translate(0 -2)" filter="${k.blur(1.2)}"/><path d="${LOOP2}" fill="${F}"/><path d="${LOOP2}" fill="${rajut}"/><g clip-path="${clip(k,[LOOP2])}"><path d="M74 159 Q100 176 126 159" stroke="${lt}" stroke-width="2.6" fill="none" opacity=".5"/><path d="M74 166 Q100 184 126 166" stroke="${dk}" stroke-width="3" fill="none" opacity=".3"/></g>
  <path d="M96 164 Q101 172 108 168 Q104 176 98 174 Z" fill="${dk}" opacity=".45"/>`};};

/* ---------- pet HD (kanvas 120) ---------- */
const PD=(d,a)=>`<path d="${d}" ${a}/><path d="${d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g,(m,x,y)=>`${+(120-x).toFixed(1)} ${y}`)}" ${a}/>`;
const pcer=d=>d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g,(m,x,y)=>`${+(120-x).toFixed(1)} ${y}`);
function mataPet(k,cx,cy,gap,r,iris,o={}){const ry=r*1.12;return `<g class="fx-kedip">${[cx-gap,cx+gap].map(x=>`<ellipse cx="${x}" cy="${cy}" rx="${r}" ry="${ry}" fill="#140b05"/>
 <ellipse cx="${x}" cy="${cy+ry*.12}" rx="${r*.8}" ry="${ry*.8}" fill="${rg(k,[[0,terang(iris,-.18)],[.6,iris],[1,terang(iris,.22)]],.5,.8,.7)}"${o.glow?` filter="${k.glow(1)}"`:''}/>
 ${o.celah?`<ellipse cx="${x}" cy="${cy+ry*.1}" rx="${r*.16}" ry="${ry*.62}" fill="#140b05"/>`:`<ellipse cx="${x}" cy="${cy+ry*.1}" rx="${r*.46}" ry="${ry*.5}" fill="#140b05"/>`}
 <ellipse cx="${x}" cy="${cy-ry*.5}" rx="${r*.8}" ry="${ry*.32}" fill="#000" opacity=".25"/>
 <ellipse cx="${x+r*.34}" cy="${cy-ry*.34}" rx="${r*.36}" ry="${ry*.32}" fill="#fff"/>
 <circle cx="${x-r*.36}" cy="${cy+ry*.38}" r="${r*.17}" fill="#fff" opacity=".9"/>
 <path d="${I.util.kilauD(x-r*.3,cy-ry*.45,r*.24)}" fill="#fff" opacity=".85"/>`).join('')}</g>`;}
const bulu=(k,cx,cy,rx,ry,c,n,seed,o={})=>{const rnd=acak(seed);let s='';for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,rr=(o.dalam?.25+rnd()*.6:.72+rnd()*.22),x=cx+Math.cos(a)*rx*rr,y=cy+Math.sin(a)*ry*rr,ang=Math.atan2(y-cy,x-cx)+(o.arah||0),l=2.4+rnd()*2;
 s+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)} q${(Math.cos(ang)*l*.6).toFixed(1)} ${(Math.sin(ang)*l*.6-1).toFixed(1)} ${(Math.cos(ang)*l).toFixed(1)} ${(Math.sin(ang)*l).toFixed(1)}" stroke="${i%3?terang(c,-.18):terang(c,.24)}" stroke-width=".8" fill="none" stroke-linecap="round" opacity="${i%3?.38:.45}"/>`;}return s;};
const jumbai=(x,y,dir,c,n=3,s=3)=>{let d=`M${x} ${y-n*s/2}`;for(let i=0;i<n;i++)d+=` l${dir*s*1.2} ${s*.5} l${-dir*s*1.1} ${s*.5}`;return `<path d="${d} Z" fill="${c}"/>`;};
function chibiHD(k,o){const c=o.c,K=rg(k,[[0,terang(c,.16)],[.55,c],[1,terang(c,-.16)]],.38,.3,.8),hy=50,r=26,BADAN=elD(60,86,20,16),KEP=elD(60,hy,r,r*.94);
 const kaki=[51,69].map(x=>`<ellipse cx="${x}" cy="101" rx="7.5" ry="4.8" fill="${rg(k,[[0,terang(o.kc||c,.14)],[1,terang(o.kc||c,-.14)]],.4,.3,.8)}"/><path d="M${x-2.2} 102.5 v2 M${x+2.2} 102.5 v2" stroke="${terang(o.kc||c,-.3)}" stroke-width=".9" stroke-linecap="round" opacity=".6"/>`).join('');
 return `${o.belakang||''}${o.ekor||''}
 <ellipse cx="60" cy="105.5" rx="21" ry="2.6" fill="#000" opacity=".22" filter="${k.blur(1)}"/>
 <ellipse cx="60" cy="86" rx="20" ry="16" fill="${K}"/>
 <g clip-path="${clip(k,[BADAN])}">${o.perut?`<ellipse cx="60" cy="91" rx="12.5" ry="10.5" fill="${rg(k,[[0,'#fff'],[1,o.perut]],.45,.3,.7)}"/>`:''}${o.motifBadan||''}${bulu(k,60,86,20,16,c,22,o.seed||3)}<ellipse cx="60" cy="74" rx="18" ry="5.5" fill="#000" opacity=".28" filter="${k.blur(2)}"/><ellipse cx="60" cy="102" rx="20" ry="5" fill="#000" opacity=".15" filter="${k.blur(2)}"/></g>
 ${o.dada||''}${kaki}${o.tel||''}
 ${jumbai(35.5,57,-1,c,3,3)}${jumbai(84.5,57,1,c,3,3)}
 <ellipse cx="60" cy="${hy}" rx="${r}" ry="${r*.94}" fill="${K}"/>
 <g clip-path="${clip(k,[KEP])}">${o.muka||''}${bulu(k,60,hy-4,r,r*.8,c,26,(o.seed||3)+5)}<ellipse cx="50" cy="${hy-14}" rx="12" ry="6" fill="#fff" opacity=".18" filter="${k.blur(2)}"/><ellipse cx="60" cy="${hy+24}" rx="22" ry="6" fill="#000" opacity=".14" filter="${k.blur(2)}"/></g>
 ${o.jambul||''}
 ${mataPet(k,60,hy+3,10.5,5,o.iris||'#6aa84f',o.mataO||{})}
 ${[44,76].map(x=>`<ellipse cx="${x}" cy="${hy+11}" rx="5.5" ry="3.2" fill="${rg(k,[[0,'#ff8a9a',.6],[1,'#ff8a9a',0]])}"/>`).join('')}
 ${o.hidungMulut||''}${o.depan||''}`;}
const telHD=(k,luar,dalam,c,ci,tip)=>{const L=PD(luar,`fill="${lg(k,[[0,terang(c,.12)],[1,terang(c,-.12)]])}"`),Di=PD(dalam,`fill="${rg(k,[[0,terang(ci,.1)],[1,terang(ci,-.12)]],.5,.8,.8)}"`);
 const tipS=tip?PD(tip,`fill="${tip.warna||'#3b2418'}"`):'';return L+tipS+Di;};

cari('pet','Kucing Kampung').hd=(k,c)=>{const C=c[0],dk=terang(C,-.2),pink='#f9a8c4';
 const garisDahi=`<path d="M55 26 Q57 31 57.5 36 Q58.5 31 58 26 Z M60 25 V37 M65 26 Q63 31 62.5 36 Q61.5 31 62 26 Z" fill="${dk}" stroke="${dk}" stroke-width="1.6" stroke-linecap="round"/>`+PD('M36 46 Q42 47 44 50 Q40 50 36 49 Z',`fill="${dk}"`);
 const moncong=`<path d="M49 62 Q50 55.5 60 57 Q70 55.5 71 62 Q70 69 60 67.5 Q50 69 49 62 Z" fill="${rg(k,[[0,'#ffffff'],[1,'#f3e6d6']],.5,.35,.7)}"/>`;
 return chibiHD(k,{c:C,perut:'#fff3e2',seed:11,iris:'#8bc34a',
  tel:telHD(k,'M36 40 L37.5 11 L59 28 Z','M40.5 34 L41.5 18 L53.5 28.5 Z',C,pink)+PD('M41.5 33 L44 24 M44 33 L47 26',`stroke="#fff" stroke-width=".8" opacity=".8"`),
  ekor:`<g class="fx-kibas"><path d="M74 95 Q100 98 99 75 Q98 64 103 60" stroke="${lg(k,[[0,terang(C,.1)],[1,terang(C,-.12)]],0,0,1,0)}" stroke-width="8" fill="none" stroke-linecap="round"/>${[[90,92.5],[97.5,84],[99,73]].map(([x,y])=>`<path d="M${x-3} ${y-3} l6 6" stroke="${dk}" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`).join('')}<circle cx="103" cy="60" r="4" fill="#fff7ed"/></g>`,
  motifBadan:PD('M40 80 Q46 82 48 86 M40 88 Q45 89 47 93',`stroke="${dk}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"`),
  dada:`<path d="M51 72 l3 5 l3 -3 l3 5 l3 -5 l3 3 l3 -5 Q60 80 51 72 Z" fill="#fff3e2"/>`,
  muka:garisDahi,
  hidungMulut:moncong+`<path d="M57 59 Q60 57.5 63 59 Q61.5 62 60 62.4 Q58.5 62 57 59 Z" fill="${rg(k,[[0,'#ffc2d6'],[1,'#e86a9a']],.4,.3,.8)}"/><circle cx="59" cy="59" r=".7" fill="#fff" opacity=".8"/><path d="M60 62.4 V64 M55.6 64 Q58 66.4 60 64 Q62 66.4 64.4 64" stroke="#7a3a2a" stroke-width="1.2" fill="none" stroke-linecap="round"/>`+PD('M49 62 Q40 60 31 59 M49 64.5 Q40 65 32 66.5 M50 66.5 Q43 69 36 72',`stroke="#fff" stroke-width=".7" fill="none" stroke-linecap="round" opacity=".85"`)});};

cari('pet','Rubah').hd=(k,c)=>{const C=c[0],dk='#3a2418';
 const muka=PD('M33 50 Q40 68 60 66 L60 77 Q42 78 35 66 Q31 58 33 50 Z',`fill="${rg(k,[[0,'#ffffff'],[1,'#f2ebe4']],.5,.3,.8)}"`)+PD('M33 52 L29 55 L33 56 L29 60 L34 60 L31 64 L37 63',`fill="#ffffff"`);
 return chibiHD(k,{c:C,perut:'#ffffff',kc:dk,seed:21,iris:'#e8a02a',
  tel:telHD(k,'M35 41 L31 5 L59 28 Z','M39.5 34 L37.5 14 L52.5 28 Z',C,'#fff3e6',Object.assign('M31 5 L33.4 19 L42 13 Z',{warna:dk}))+PD('M40 33 L42 22 M43 33 L46 24 M46 32 L48 27',`stroke="#fff" stroke-width=".8" opacity=".9"`),
  ekor:`<g class="fx-kibas"><path d="M72 99 Q114 103 110 67 Q108 51 96 49 Q106 70 90 83 Q80 91 69 90 Z" fill="${rg(k,[[0,terang(C,.15)],[1,terang(C,-.15)]],.4,.4,.8)}"/><g clip-path="${clip(k,['M72 99 Q114 103 110 67 Q108 51 96 49 Q106 70 90 83 Q80 91 69 90 Z'])}">${bulu(k,96,80,16,22,C,26,33,{arah:-.6})}<path d="M110 67 Q108 51 96 49 Q101 60 99 67 l3 -2 l1 4 l3 -3 l1 4 Z" fill="#fff"/></g></g>`,
  dada:`<path d="M49 71 l3 7 l3 -3 l3 6 l2 -6 l2 6 l3 -6 l3 3 l3 -7 Q60 79 49 71 Z" fill="#ffffff"/>`,
  muka,
  hidungMulut:`<ellipse cx="60" cy="61" rx="3.6" ry="2.6" fill="${rg(k,[[0,'#4a3b35'],[1,'#120a06']],.4,.3,.8)}"/><ellipse cx="59" cy="60.2" rx="1.2" ry=".7" fill="#fff" opacity=".7"/><path d="M60 63.4 V65 M56 65 Q58 67.2 60 65 Q62 67.2 64 65" stroke="#5a2d1d" stroke-width="1.1" fill="none" stroke-linecap="round"/>`});};

cari('pet','Naga Kecil').hd=(k,c)=>{const C=c[0],dk=terang(C,-.25),em=k.emas(),sis=k.pola('sisik',terang(C,.2));
 const sayap=['L','R'].map(s=>{const L=s==='L',m=L?-1:1,X=v=>60+m*v,mem=`M${X(16)} 80 L${X(48)} 56 L${X(50)} 84 Q${X(40)} 80 ${X(38)} 92 Q${X(28)} 86 ${X(18)} 94 Z`;
  return `<g class="fx-kepak${s}" style="animation-duration:.7s"><path d="${mem}" fill="${lg(k,[[0,terang(C,.25),.95],[1,terang(C,-.05),.85]])}"/><path d="M${X(16)} 81 L${X(48)} 56 M${X(48)} 56 L${X(50)} 84 M${X(44)} 62 L${X(38)} 91 M${X(34)} 68 L${X(28)} 89" stroke="${em}" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M${X(22)} 84 Q${X(30)} 76 ${X(40)} 72" stroke="#fff" stroke-width=".8" fill="none" opacity=".4"/><circle cx="${X(48)}" cy="56" r="2.2" fill="${em}"/></g>`;}).join('');
 const duri=[[60,24],[52,26],[68,26]].map(([x,y],i)=>`<path d="M${x-3} ${y+3} L${x} ${y-5+i} L${x+3} ${y+3} Z" fill="${em}"/>`).join('');
 const tanduk=PD('M44 31 Q39 14 28 9 Q37 21 37.5 34 Z',`fill="${em}"`)+PD('M40 26 L36 27.6 M38.5 21 L34.5 21.8 M36.5 16.5 L33.5 16.7',`stroke="#a46a0f" stroke-width="1" stroke-linecap="round" opacity=".7"`);
 const sirip=PD('M34.5 54 L27.5 51 L30.5 56 L24.5 57 L31.5 61 Z',`fill="${em}"`);
 const perut=`<g>${[80,85,90,95].map(y=>`<path d="M${52+(y-80)*.1} ${y} Q60 ${y+2} ${68-(y-80)*.1} ${y}" stroke="${terang(C,.05)}" stroke-width="1" fill="none" opacity=".6"/>`).join('')}</g>`;
 return chibiHD(k,{c:C,perut:terang(C,.34),seed:41,iris:'#ffcf3f',mataO:{celah:1,glow:1},
  belakang:sayap,
  ekor:`<g class="fx-kibas"><path d="M74 96 Q102 104 104 84" stroke="${lg(k,[[0,C],[1,dk]],0,0,1,0)}" stroke-width="8.5" fill="none" stroke-linecap="round"/><path d="M104 86 L114 79 L104 74 Q106 80 104 86 Z" fill="${em}"/>${[[86,99],[96,96],[102,90]].map(([x,y])=>`<path d="M${x-2} ${y-3} l2 -4 l2 4 Z" fill="${em}"/>`).join('')}</g>`,
  motifBadan:`<ellipse cx="60" cy="86" rx="20" ry="16" fill="${sis}" opacity=".45"/>`+perut,
  tel:tanduk,
  muka:`<ellipse cx="60" cy="40" rx="26" ry="16" fill="${sis}" opacity=".5"/>`,
  jambul:duri+sirip,
  hidungMulut:`<ellipse cx="56.5" cy="60.5" rx="1.1" ry=".8" fill="${terang(C,-.4)}"/><ellipse cx="63.5" cy="60.5" rx="1.1" ry=".8" fill="${terang(C,-.4)}"/><path d="M55 64 Q60 67.5 65 64" stroke="#5a1020" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M62.2 65 l.8 2.4 l.9 -2.6 Z" fill="#fff"/>`});};


/* ===================================================================
   VERSI 2 (revisi setelah masukan guru): bentuk menyatu, bukan tempelan.
   - cahaya satu sumber (gradasi userSpaceOnUse) agar bagian tubuh tidak tampak terpisah
   - bulu = bentuk garis luar bergumpal, bukan coretan
   - motif (belang, helai) berawal dari tepi bentuk lalu terpotong oleh bentuk itu
   =================================================================== */
const ru=(k,s,cx,cy,r)=>once(k,'u'+JSON.stringify(s)+cx+cy+r,i=>`<radialGradient id="${i}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}">${stops(s)}</radialGradient>`);
const lu=(k,s,x1,y1,x2,y2)=>once(k,'v'+JSON.stringify(s)+x1+y1+x2+y2,i=>`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(s)}</linearGradient>`);
const f1=v=>+v.toFixed(1);
/* bentuk runcing meruncing: lebar w di awal, 0 di ujung */
const runcing=(x1,y1,cx,cy,x2,y2,w)=>{const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=-dy/L*w/2,ny=dx/L*w/2;
 return `M${f1(x1+nx)} ${f1(y1+ny)} Q${f1(cx+nx*.6)} ${f1(cy+ny*.6)} ${f1(x2)} ${f1(y2)} Q${f1(cx-nx*.6)} ${f1(cy-ny*.6)} ${f1(x1-nx)} ${f1(y1-ny)} Z`;};
/* lipatan kain: bulan sabit gelap + punggung terang, berawal dari tepi/jahitan */
const kerut=(k,x1,y1,cx,cy,x2,y2,w,c)=>`<path d="${runcing(x1,y1,cx,cy,x2,y2,w)}" fill="${terang(c,-.38)}" opacity=".2" filter="${k.blur(.7)}"/><path d="${runcing(x1-1.2,y1-1,cx-1.4,cy-1,x2-1,y2-1,w*.6)}" fill="${terang(c,.35)}" opacity=".2" filter="${k.blur(.6)}"/>`;
/* garis luar berbulu: gumpalan bulu mengarah ke bawah, besarnya diatur amp(sudut) */
function berbulu(cx,cy,rx,ry,n,amp,miring=.35){const T=Math.PI*2,pt=(a,f)=>[cx+rx*Math.cos(a)*f,cy+ry*Math.sin(a)*f];let d='',lembah=[];
 for(let i=0;i<n;i++){const a0=i/n*T,a1=(i+1)/n*T,am=(a0+a1)/2,da=a1-a0,A=amp(am),[x0,y0]=pt(a0,1);if(!i)d=`M${f1(x0)} ${f1(y0)}`;const [x1,y1]=pt(a1,1);
  if(A<.015){const [qx,qy]=pt(am,1/Math.cos(da/2));d+=` Q${f1(qx)} ${f1(qy)} ${f1(x1)} ${f1(y1)}`;continue;}
  const sw=(Math.cos(am)>0?1:-1)*miring*da,at=am+sw,[tx,ty]=pt(at,1+A),[c1x,c1y]=pt(a0+(at-a0)*.55,1+A*.6),[c2x,c2y]=pt(at+(a1-at)*.35,1+A*.1);
  d+=` Q${f1(c1x)} ${f1(c1y)} ${f1(tx)} ${f1(ty)} Q${f1(c2x)} ${f1(c2y)} ${f1(x1)} ${f1(y1)}`;lembah.push([a1,A]);}
 return {d:d+' Z',lembah,pt};}
const alurBulu=(k,b,c,o=.24)=>b.lembah.map(([a,A])=>{const [x1,y1]=b.pt(a,1.03),[x2,y2]=b.pt(a-.04,.8-A);return `<path d="${runcing(x1,y1,(x1+x2)/2,(y1+y2)/2,x2,y2,1.8)}" fill="${terang(c,-.3)}" opacity="${o}" filter="${k.blur(.45)}"/>`;}).join('');

/* ---------- Kucing Kampung v2 ---------- */
cari('pet','Kucing Kampung').hd=(k,c)=>{const C=c[0],dk=terang(C,-.24),krem='#fff6ea',pink='#f7a5bf';
 const FK=ru(k,[[0,terang(C,.2)],[.45,C],[1,terang(C,-.2)]],50,36,42),FB=ru(k,[[0,terang(C,.12)],[.5,C],[1,terang(C,-.22)]],52,78,30);
 const near=(a,t)=>{let d=Math.abs(((a-t)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);return d;};
 const kep=berbulu(60,50,26.5,24,36,a=>{if(a>Math.PI*1.12&&a<Math.PI*1.88)return 0;return .15*Math.exp(-(((Math.min(near(a,.32),near(a,Math.PI-.32)))/.42)**2))+(near(a,Math.PI/2)<.5?.035:0);});
 const bdn=berbulu(60,87,21,17,28,a=>{if(a>Math.PI*1.1&&a<Math.PI*1.9)return 0;return .08*Math.exp(-(((Math.min(near(a,.05),near(a,Math.PI-.05)))/.35)**2));});
 const bib=berbulu(60,77,11,12.5,18,a=>a>0&&a<Math.PI?.14:0,.5);
 /* ekor: garis tengah -> bentuk meruncing, ujung bulat, belang melengkung mengikuti volume */
 const ekorP=(()=>{const P=[[70,97],[100,104],[106,80],[101,59]],B=t=>{const u=1-t;return [0,1].map(j=>u*u*u*P[0][j]+3*u*u*t*P[1][j]+3*u*t*t*P[2][j]+t*t*t*P[3][j]);};
  const tg=t=>{const [x2,y2]=B(Math.min(1,t+.01)),[x0,y0]=B(Math.max(0,t-.01)),dx=x2-x0,dy=y2-y0,l=Math.hypot(dx,dy);return [dx/l,dy/l];};
  const W=t=>(9.4-t*3)/2,L=[],R=[],N=30;
  for(let i=0;i<=N;i++){const t=i/N,[x,y]=B(t),[tx,ty]=tg(t),w=W(t);L.push([x-ty*w,y+tx*w]);R.push([x+ty*w,y-tx*w]);}
  const pl=a=>a.map(p=>p.map(f1).join(' ')).join(' L');
  return {B,tg,W,d:`M${pl(L)} A${f1(W(1))} ${f1(W(1))} 0 0 0 ${pl([R[N]])} L${pl(R.slice().reverse())} Z`,L,R};})();
 const cincin=[.3,.48,.64,.78,.9].map(t=>{const [x,y]=ekorP.B(t),[tx,ty]=ekorP.tg(t),w=ekorP.W(t)+1.5,nx=-ty*w,ny=tx*w,sw=1.7-t*.5,bw=1.8;
  return `<path d="M${f1(x+nx)} ${f1(y+ny)} Q${f1(x+tx*(bw+sw))} ${f1(y+ty*(bw+sw))} ${f1(x-nx)} ${f1(y-ny)} Q${f1(x+tx*(bw-sw))} ${f1(y+ty*(bw-sw))} ${f1(x+nx)} ${f1(y+ny)} Z" fill="${dk}"/>`;}).join('');
 const sisi=(arr,c,w,o,bl)=>`<path d="M${arr.map(p=>p.map(f1).join(' ')).join(' L')}" stroke="${c}" stroke-width="${w}" fill="none" opacity="${o}" filter="${k.blur(bl)}"/>`;
 const ekor=`<g class="fx-kibas"><path d="${ekorP.d}" fill="${lu(k,[[0,terang(C,-.1)],[.6,terang(C,.06)],[1,C]],70,100,104,58)}"/><g clip-path="${clip(k,[ekorP.d])}">${cincin}${sisi(ekorP.L,terang(C,-.45),4.5,.32,1.2)}${sisi(ekorP.R.slice(6),'#fff',2.2,.3,.9)}<ellipse cx="74" cy="99" rx="8" ry="6" fill="#000" opacity=".25" filter="${k.blur(2)}"/></g></g>`;
 /* telinga: pangkal tersembunyi di balik kepala, jumbai dalam tumbuh dari pangkal */
 const TL='M35 41 Q34.5 24 38.6 12.2 Q40.4 9.6 42.6 11.6 Q52.5 18.5 59 28.5 Z',TD='M40.2 34 Q40.6 24.5 42.2 17.4 Q48.5 21.8 53.6 29 Z';
 const telinga=m=>{const f=p=>m?pcer(p):p;return `<path d="${f(TL)}" fill="${FK}"/><g clip-path="${clip(k,[f(TL)])}"><path d="${f('M38.6 12.2 Q37 26 36 41')}" stroke="${terang(C,-.3)}" stroke-width="3" fill="none" opacity=".25"/></g>
  <path d="${f(TD)}" fill="${lu(k,[[0,terang(pink,.08)],[1,terang(pink,-.12)]],m?72:48,18,m?72:48,34)}"/><g clip-path="${clip(k,[f(TD)])}"><path d="${f('M41.5 18 Q47 23 52 30')}" stroke="#b5536f" stroke-width="2.5" fill="none" opacity=".25" filter="${k.blur(.6)}"/></g>
  ${[[44.5,36,42.6,22,2.6],[48.5,35,47.2,25.5,2.2],[52,34,51.6,28,1.8]].map(([x1,y1,x2,y2,w])=>`<path d="${f(runcing(x1,y1,(x1+x2)/2+.6,(y1+y2)/2,x2,y2,w))}" fill="${krem}" opacity=".95"/>`).join('')}`;};
 /* belang: berawal di luar bentuk, terpotong tepi kepala/badan */
 const belangKep=[runcing(60,21,60.4,30,60,40,4.2),runcing(54,22,54.6,30,56.6,37.5,3.6),runcing(66,22,65.4,30,63.4,37.5,3.6),runcing(47,24,49,30,52,34,3),runcing(73,24,71,30,68,34,3),runcing(32,47,37.5,48,43.5,50,3.2),runcing(32.5,54,37.5,54.5,42.5,56,2.6),runcing(88,47,82.5,48,76.5,50,3.2),runcing(87.5,54,82.5,54.5,77.5,56,2.6)];
 const belangBdn=[runcing(37,79,43,82,47,89,3.4),runcing(37.5,88,42.5,90,45.5,96,3),runcing(83,79,77,82,73,89,3.4),runcing(82.5,88,77.5,90,74.5,96,3)];
 const kaki=[51,69].map(x=>{const pw=elD(x,101.2,7.6,5);return `<path d="${pw}" fill="${ru(k,[[0,'#fffaf3'],[.6,terang(C,.28)],[1,terang(C,.02)]],x-2,98,10)}"/><g clip-path="${clip(k,[pw])}"><ellipse cx="${x}" cy="96" rx="8" ry="2.6" fill="${terang(C,-.35)}" opacity=".3" filter="${k.blur(1)}"/>${[-2.6,0,2.6].slice(0,2).map((o,i)=>`<path d="${runcing(x-1.3+i*2.6,106.4,x-1.2+i*2.6,104.5,x-1.1+i*2.6,102.4,1.3)}" fill="${terang(C,-.38)}" opacity=".45"/>`).join('')}</g>`;}).join('');
 const hidung=`<path d="M57 59.3 Q60 57.6 63 59.3 Q61.6 62.2 60 62.6 Q58.4 62.2 57 59.3 Z" fill="${lu(k,[[0,'#ffb3cb'],[1,'#d9638c']],60,57.6,60,62.6)}"/><ellipse cx="59" cy="59.2" rx="1" ry=".55" fill="#fff" opacity=".8"/>`;
 const mulut=`<path d="M60 62.6 V64.2 M55.8 64 Q58 66.6 60 64.2 Q62 66.6 64.2 64" stroke="#7a3a2a" stroke-width="1.15" fill="none" stroke-linecap="round"/>`;
 const kumis=[0,1].map(m=>{const f=p=>m?pcer(p):p;return [[51.6,62.4],[50.6,64.4],[51.4,66.3]].map(([x,y])=>`<circle cx="${m?120-x:x}" cy="${y}" r=".55" fill="${terang(C,-.25)}" opacity=".7"/>`).join('')+`<path d="${f('M51 62.4 Q42 60 31 58.6 M50.2 64.4 Q41 64.4 31.5 66 M51 66.3 Q43.5 68.6 36 72.2')}" stroke="#fff" stroke-width=".7" fill="none" stroke-linecap="round" opacity=".9"/>`;}).join('');
 const moncong=[54.6,65.4].map(x=>`<ellipse cx="${x}" cy="62" rx="7.4" ry="6" fill="${ru(k,[[0,krem,1],[.62,krem,.95],[1,krem,0]],x,61.4,7.6)}"/>`).join('')+`<ellipse cx="60" cy="67" rx="5.5" ry="3.6" fill="${ru(k,[[0,krem,.9],[1,krem,0]],60,66.6,5.8)}"/>`;
 return `${ekor}
 <ellipse cx="60" cy="106.4" rx="22" ry="2.6" fill="#000" opacity=".24" filter="${k.blur(1)}"/>
 <path d="${bdn.d}" fill="${FB}"/>
 <g clip-path="${clip(k,[bdn.d])}">
  ${belangBdn.map(d=>`<path d="${d}" fill="${dk}" opacity=".85"/>`).join('')}
  <path d="${bib.d}" fill="${ru(k,[[0,'#ffffff'],[.7,krem],[1,terang(krem,-.06)]],58,76,16)}"/>
  ${alurBulu(k,bdn,C,.2)}${alurBulu(k,bib,krem,.3)}
  <ellipse cx="60" cy="73" rx="19" ry="5.5" fill="${terang(C,-.45)}" opacity=".35" filter="${k.blur(2)}"/>
  <ellipse cx="60" cy="104" rx="20" ry="5" fill="#000" opacity=".14" filter="${k.blur(2)}"/>
 </g>
 ${kaki}
 ${telinga(0)}${telinga(1)}
 <path d="${kep.d}" fill="${FK}"/>
 <g clip-path="${clip(k,[kep.d])}">
  ${belangKep.map(d=>`<path d="${d}" fill="${dk}" opacity=".85"/>`).join('')}
  ${alurBulu(k,kep,C)}
  ${[49.5,70.5].map(x=>`<ellipse cx="${x}" cy="53" rx="8" ry="7" fill="${terang(C,-.4)}" opacity=".16" filter="${k.blur(1.4)}"/>`).join('')}
  <ellipse cx="50" cy="34" rx="13" ry="6.5" fill="#fff" opacity=".2" filter="${k.blur(2.2)}"/>
  <ellipse cx="60" cy="76" rx="26" ry="8" fill="${terang(C,-.45)}" opacity=".25" filter="${k.blur(2.5)}"/>
  ${moncong}
 </g>
 ${mataPet(k,60,53,10.5,5,'#8bc34a')}
 ${[44,76].map(x=>`<ellipse cx="${x}" cy="61.5" rx="5.6" ry="3.2" fill="${ru(k,[[0,'#ff8fa3',.55],[1,'#ff8fa3',0]],x,61.5,5.6)}"/>`).join('')}
 ${hidung}${mulut}${kumis}`;};

/* ===================================================================
   TAHAP 2: KIT HD — dipasang ke kit k saat avatar({hd:1}).
   Semua item yang memakai k.badan / k.lengan / k.celana / k.kerah / dst. otomatis ikut gaya HD;
   item boleh punya .hd sendiri (kostum.js, aksesoris.js) yang memakai alat k.hd.
   =================================================================== */
const LENGAN_LB_HD='M77.2 153 Q67.7 159 59.08 164.76 Q42.6 175.8 37 199 Q47 208 63 201 Q64 188 72 180 Z';
const warnaDari=w=>String(w).startsWith('url')||String(w)[0]!=='#'?'#9aa3ae':w;
const isiDari=(k,w,g)=>String(w).startsWith('url')?w:g(k,w);
const tanpaZ=d=>d.replace(/\s*Z\s*$/,'');
/* tempelan bertepi: bayangan jatuh + bahan + jahitan di dalam tepi (gaya stiker) */
const tempel=(k,d,fill,st,o={})=>`<path d="${d}" fill="#000" opacity="${o.bo||.16}" transform="translate(${o.bx||0} ${o.by==null?2:o.by})" filter="${k.blur(o.bb||1.2)}"/><path d="${d}" fill="${fill}"/>${st?`<g clip-path="${clip(k,[d])}">${jahit(tanpaZ(d),st,o.jo||.5)}</g>`:''}`;
const stc=c=>gelap(c)?terang(c,.35):terang(c,-.3);
function lipatBentuk(k,d,c,bentuk){const yb=bentuk==='gaun'?236:bentuk==='jubah'?233:208,t=gelap(c)?.24:.16,K=(...a)=>kerut(k,...a,c),cm=([x1,y1,cx,cy,x2,y2,w])=>[200-x1,y1,200-cx,cy,200-x2,y2,w];
 const L=[[64.5,164,71,170,80,176,2.6],[63.5,175,68.5,181,73.5,190,2.1]].concat(bentuk==='torso'?[[61,196,68,195.5,77,199.5,2.2]]:[[59,206,66,212,70,222,2.2]]);
 return `<g clip-path="${clip(k,[d])}">${L.map(a=>K(...a)+K(...cm(a))).join('')}
 <ellipse cx="100" cy="156" rx="34" ry="9" fill="#000" opacity="${t}" filter="${k.blur(3)}"/>
 <rect x="40" y="${yb-8}" width="120" height="8" fill="#000" opacity=".1"/>${jahit(`M40 ${yb-5.5} H160`,stc(c),.45)}</g>`;}
function lenganUmum(k,w,j,o={}){const c=warnaDari(w),d=j==='pendek'?LENGAN_PD_HD:j==='lebar'?LENGAN_LB_HD:LENGAN_HD,st=stc(c);let s='';
 for(const [p,m] of [[d,0],[cermin(d),1]]){const f=x=>m?cermin(x):x,K=(x1,y1,cx,cy,x2,y2,w2)=>m?kerut(k,200-x1,y1,200-cx,cy,200-x2,y2,w2,c):kerut(k,x1,y1,cx,cy,x2,y2,w2,c);
  s+=`<path d="${p}" fill="${isiDari(k,w,kain)}"/>${o.pola?`<path d="${p}" fill="${k.pola(...o.pola)}" opacity=".9"/>`:''}<path d="${p}" fill="${k.cyl()}" opacity=".7"/>`;
  s+=`<g clip-path="${clip(k,[p])}">`+(j==='pendek'?K(64.5,183,60,181.5,54.5,179.5,2)+jahit(f('M48.5 179.5 Q55 185.5 62.5 183.5'),st,.45):
   j==='lebar'?K(62,194,55,192,46,190,2.3)+K(64,184,58,181,51,179,1.9)+K(68,174,62,171,57,169,1.8)+jahit(f('M38.5 196 Q47 204 62.5 198'),st,.45):
   K(61,188,56.5,187,51.5,185.6,2.1)+K(62.4,183.6,58,182,53,180.2,1.7)+K(68,176,63,172.5,57.5,170.5,1.8)+jahit(f('M47 188 Q51 195 59 193'),st,.45))+`</g>`;}
 if(o.manset){const m=j==='pendek'?['M47 181 Q54 188 62 186 L63 182 Q55 184 48 177 Z']:j==='lebar'?['M37 197 Q47 206 63 200 L63 195 Q48 201 39 192 Z']:['M46 190 Q48 200 58 197 L60 192 Q52 194 47 186 Z'];
  s+=m.concat(m.map(cermin)).map(p=>`<path d="${p}" fill="${isiDari(k,o.manset,bahan)}"/><path d="${p}" fill="${k.cyl()}" opacity=".5"/><g clip-path="${clip(k,[p])}">${jahit(tanpaZ(p),stc(warnaDari(o.manset)),.45,.7)}</g>`).join('');}
 if(o.lis)s+=[`M56 168 Q46 178 46 190`,cermin(`M56 168 Q46 178 46 190`)].map(p=>`<path d="${p}" stroke="${o.lis}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="${p}" stroke="#000" stroke-width="1" fill="none" opacity=".15" transform="translate(1 .6)"/>`).join('');
 return s+(j==='pendek'?'':'<!--manset-->');}
function celanaUmum(k,w,j='panjang',o={}){const c=warnaDari(w),jin=c==='#5577aa'||o.jin,st=o.st||(jin?'#e2a75c':terang(c,.22));
 if(j==='lebar')return [72,102].map(x=>{const d=`M${x} 200 H${x+26} L${x+27} 233 H${x-1} Z`;return `<path d="${d}" fill="${isiDari(k,w,bahan)}"/>${o.pola?`<path d="${d}" fill="${k.pola(...o.pola)}"/>`:''}<g clip-path="${clip(k,[d])}">${lipatan(k,`M${x+6} 212 Q${x+12} 216 ${x+19} 212`,c)}${lipatan(k,`M${x+4} 220 Q${x+12} 225 ${x+22} 219`,c)}<rect x="${x-2}" y="228" width="30" height="5" fill="#000" opacity=".12"/>${jahit(`M${x-2} 229.6 H${x+28}`,st,.6)}${jahit(`M${x<100?x+24:x+2} 201 L${x<100?x+25:x+1} 232`,st,.55)}</g><path d="${d}" fill="${k.cyl()}"/>`;}).join('');
 const pendek=j==='pendek',h=pendek?17:34;
 return [74,104].map(x=>{const m=x<100,rr=`M${x+8} 200 H${x+14} Q${x+22} 200 ${x+22} 208 V${200+h-3} Q${x+22} ${200+h} ${x+19} ${200+h} H${x+3} Q${x} ${200+h} ${x} ${200+h-3} V208 Q${x} 200 ${x+8} 200 Z`;
  return `<path d="${rr}" fill="${isiDari(k,w,bahan)}"/>${o.pola?`<path d="${rr}" fill="${k.pola(...o.pola)}"/>`:''}<g clip-path="${clip(k,[rr])}">
   ${jin?`<rect x="${x}" y="200" width="22" height="${h}" fill="${lg(k,[[0,'#fff',0],[.5,'#fff',.16],[1,'#fff',0]],0,0,1,0)}"/>`:''}
   ${pendek?'':lipatan(k,`M${x+6} 214 Q${x+10} 217 ${x+15} 214`,c)+lipatan(k,`M${x+5} 219 Q${x+11} 222 ${x+17} 218.5`,c)}
   ${jahit(`M${m?x+20.5:x+1.5} 201 V${200+h-1}`,st,.65)}
   <rect x="${x-1}" y="${200+h-(pendek?4:5.5)}" width="24" height="${pendek?4:5.5}" fill="${terang(c,.08)}"/>${jahit(`M${x} ${200+h-(pendek?2:2.8)} H${x+22}`,st,.65)}
   <path d="M${x} ${200+h-(pendek?4:5.5)} H${x+22}" stroke="#000" stroke-width="1" opacity=".2"/>
  </g><path d="${rr}" fill="${k.cyl()}"/>`;}).join('');}
function botHD(k,w){const c=warnaDari(w);return [84,116].map(x=>{const b=`M${x-12} 222 Q${x-12} 216 ${x-6} 216 H${x+6} Q${x+12} 216 ${x+12} 222 V236 Q${x+17} 236 ${x+16} 241 Q${x} 246 ${x-16} 241 Q${x-17} 236 ${x-12} 236 Z`;
 return `<ellipse cx="${x}" cy="243" rx="17" ry="5" fill="${terang(c,-.35)}"/><path d="${b}" fill="${isiDari(k,w,bahan)}"/><g clip-path="${clip(k,[b])}"><rect x="${x-18}" y="216" width="36" height="5" fill="${terang(c,-.12)}"/>${jahit(`M${x-12} 219.5 H${x+12}`,stc(c),.5)}<path d="M${x-17} 239 Q${x} 243 ${x+17} 239" stroke="#000" stroke-width="2.4" fill="none" opacity=".2"/><path d="M${x+9} 218 V236" stroke="#000" stroke-width="4" opacity=".1"/></g><ellipse cx="${x-5}" cy="226" rx="3" ry="6" fill="#fff" opacity=".25"/>`;}).join('');}
const kancingHD=(k,c,ys=[176,190],x=100,r=2.6)=>ys.map(y=>`<circle cx="${x}" cy="${y+.7}" r="${r}" fill="#000" opacity=".18" filter="${k.blur(.5)}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${String(c).startsWith('url')?c:rg(k,[[0,terang(c,.25)],[.6,c],[1,terang(c,-.2)]],.35,.3,.8)}"/><circle cx="${x-r*.28}" cy="${y}" r="${r*.18}" fill="#000" opacity=".35"/><circle cx="${x+r*.28}" cy="${y}" r="${r*.18}" fill="#000" opacity=".35"/><path d="M${x-r*.6} ${y-r*.5} q${r*.5} ${-r*.4} ${r} 0" stroke="#fff" stroke-width=".6" fill="none" opacity=".6"/>`).join('');
const sakuHD=(k,w,x,y,wd=16,h=12)=>{const c=warnaDari(w),d=`M${x} ${y} h${wd} v${h-2.5} q0 2.5 -2.5 2.5 h${-(wd-5)} q-2.5 0 -2.5 -2.5 Z`;
 return tempel(k,d,isiDari(k,w,bahan),null,{by:1,bo:.12,bb:.8})+`<path d="M${x} ${y+.6} h${wd}" stroke="#000" stroke-width="1.2" opacity=".2"/><path d="M${x} ${y+3.4} h${wd}" stroke="#000" stroke-opacity=".15" stroke-width="1"/>${jahit(`M${x+1.6} ${y+4.6} V${y+h-1.8} H${x+wd-1.6} V${y+4.6}`,stc(c),.55,.75)}<path d="M${x+1} ${y+1.6} h${wd-2}" stroke="#fff" stroke-width=".8" opacity=".3"/>`;};
const kerahHD=(k,j,c,c2)=>{const cc=warnaDari(c),F=isiDari(k,c,bahan),st=stc(cc);switch(j){
 case 'bulat':return `<path d="M77 150 Q100 171 123 150" stroke="#000" stroke-width="7" fill="none" stroke-linecap="round" opacity=".14" transform="translate(0 1.6)" filter="${k.blur(1)}"/><path d="M77 150 Q100 171 123 150" stroke="${F}" stroke-width="6.5" fill="none" stroke-linecap="round"/><path d="M77 150 Q100 171 123 150" stroke="#000" stroke-width="6.5" fill="none" stroke-dasharray="1 1.6" opacity=".12"/>${jahit('M79.5 154.5 Q100 172 120.5 154.5',terang(cc,-.25),.5)}`;
 case 'v':{const d='M84 151 L100 175 L116 151 Z';return tempel(k,d,F,null,{by:1.4})+`<path d="M84 151 L100 175 L116 151" stroke="${c2||terang(cc,-.15)}" stroke-width="3" fill="none" stroke-linejoin="round"/>${jahit('M86.6 151.4 L100 171.2 L113.4 151.4',st,.5,.7)}`;}
 case 'kemeja':return [`M84 150 L100 166 L80 174 Q76 162 84 150 Z`,`M116 150 L100 166 L120 174 Q124 162 116 150 Z`].map(p=>tempel(k,p,F,st,{by:2.5})).join('');
 case 'tinggi':{const d='M78 148 Q100 158 122 148 L123 165 Q100 174 77 165 Z';return tempel(k,d,F,null,{by:2})+`<g clip-path="${clip(k,[d])}">${[80,84,88,92,96,100,104,108,112,116,120].map(x=>`<path d="M${x} 146 Q${x+(x-100)*.02} 160 ${x} 176" stroke="#000" stroke-width="1.1" opacity=".1"/>`).join('')}<path d="M77 150 Q100 160 123 150" stroke="#fff" stroke-width="2" fill="none" opacity=".25"/></g><path d="M78 160 Q100 168 122 160" stroke="#000" stroke-opacity=".12" stroke-width="2" fill="none"/>`;}
 case 'pelaut':{const d='M74 152 L100 190 L126 152 L118 150 L100 176 L82 150 Z';return tempel(k,d,F,null,{by:2})+`<path d="M79 156 L100 186 L121 156" stroke="${c2||'#fff'}" stroke-width="2" fill="none"/>`;}
 case 'jas':return `<path d="M84 151 L100 190 L116 151 Z" fill="${c2||'#fff'}"/>`+[`M86 151 L100 190 L91 171 L78 168 Q78 157 86 151 Z`,`M114 151 L100 190 L109 171 L122 168 Q122 157 114 151 Z`].map(p=>tempel(k,p,F,st,{by:2})).join('');
 }return '';};
const resletingHD=(k,c,y1=158,y2=207)=>`<path d="M100 ${y1} V${y2}" stroke="#000" stroke-width="4.4" opacity=".14"/><path d="M100 ${y1} V${y2}" stroke="${c}" stroke-width="2.6"/><path d="M100 ${y1} V${y2}" stroke="${terang(warnaDari(c),-.35)}" stroke-width="2.6" stroke-dasharray=".9 1.3"/><rect x="97.4" y="${y1+12}" width="5.2" height="8" rx="1.8" fill="${rg(k,[[0,'#ffffff'],[1,'#9aa3ae']],.35,.3,.8)}"/><rect x="98.8" y="${y1+18.5}" width="2.4" height="6" rx="1.2" fill="none" stroke="#9aa3ae" stroke-width="1"/>`;
const rompiHD=(k,c,o={})=>[P.rompiL,cermin(P.rompiL)].map((p,m)=>`<path d="${p}" fill="#000" opacity=".18" transform="translate(${m?-2:2} .8)" filter="${k.blur(1.4)}"/><path d="${p}" fill="${isiDari(k,c,kain)}"/>${o.pola?`<path d="${p}" fill="${k.pola(...o.pola)}"/>`:''}<path d="${p}" fill="${k.cyl()}"/><g clip-path="${clip(k,[p])}">${jahit(tanpaZ(p),o.st||stc(warnaDari(c)),.55)}${m?kerut(k,105,200,108,192,108,184,2,warnaDari(c)):kerut(k,95,200,92,192,92,184,2,warnaDari(c))}</g>`).join('');
const tudungHD=(k,c)=>{const cc=warnaDari(c);return `<path d="${P.hood}" fill="${isiDari(k,c,bahan)}"/><g clip-path="${clip(k,[P.hood])}"><path d="M68 150 Q100 132 132 150 Q100 168 68 150 Z" fill="${terang(cc,-.3)}" opacity=".55" filter="${k.blur(2)}"/>${jahit('M66 156 Q60 130 100 126 Q140 130 134 156',stc(cc),.45)}</g><path d="M70 156 Q100 166 130 156" stroke="#000" stroke-opacity=".15" stroke-width="3" fill="none"/>`;};
HD.alat={tempel,jahit,lipat,lipatan,runcing,stc,tanpaZ,LENGAN:LENGAN_HD,LENGAN_PD:LENGAN_PD_HD,LENGAN_LB:LENGAN_LB_HD,TORSO};
HD.kit=function(k){if(k._kitHD)return k;k._kitHD=1;const r0=k.r;
 Object.assign(k,{
  r:c=>c===k.kulit?kulitG(k,c):r0(c),
  badan:(w,o={})=>{const bentuk=o.bentuk||'torso',d=o.d||P[bentuk],c=warnaDari(w);let s=`<path d="${d}" fill="${isiDari(k,w,kain)}"/>`;
   if(o.pola)s+=`<path d="${d}" fill="${k.pola(...o.pola)}" opacity="${o.polaO||.9}"/>`;if(o.isi)s+=o.isi;return s+`<path d="${d}" fill="${k.cyl()}"/>`+lipatBentuk(k,d,c,o.d?'torso':bentuk);},
  lengan:(w,j='panjang',o={})=>lenganUmum(k,w,j,o),
  celana:(w,j,o)=>celanaUmum(k,w,j,o),
  sepatu:(w,j)=>j==='bot'?botHD(k,w):HD.sepatu(k,warnaDari(w)),
  kerah:(j,c,c2)=>kerahHD(k,j,c,c2),
  kancing:(c,ys,x,r)=>kancingHD(k,c,ys,x,r),
  saku:(c,x,y,w,h)=>sakuHD(k,c,x,y,w,h),
  resleting:(c,y1,y2)=>resletingHD(k,c,y1,y2),
  rompi:(c,o)=>rompiHD(k,c,o),
  tudung:c=>tudungHD(k,c),
  hd:{...HD.alat,kain:c=>kain(k,c),bahan:c=>bahan(k,c),lg:(s,...a)=>lg(k,s,...a),rg:(s,...a)=>rg(k,s,...a),lu:(s,...a)=>lu(k,s,...a),ru:(s,...a)=>ru(k,s,...a),clip:ds=>clip(k,ds),
   kerut:(...a)=>kerut(k,...a),tempel:(d,f,st,o)=>tempel(k,d,f,st,o),lipatBentuk:(d,c,b)=>lipatBentuk(k,d,c,b)}
 });return k;};

I.HD=HD;
})();

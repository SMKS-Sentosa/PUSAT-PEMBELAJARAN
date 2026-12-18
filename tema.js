/* Panel atas beranda siswa: pemandangan per tingkat (X pulau, XI kota senja, XII angkasa); langit dan cahaya ikut jam.
   Diambil dari rancangan beranda siswa (rancangan yang sudah disetujui). */
(function(){
'use strict';
const SVG=`<svg id="scene" viewBox="0 0 430 440" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
     <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop id="k1" offset="0"/><stop id="k2" offset=".55"/><stop id="k3" offset="1"/></linearGradient>
     <radialGradient id="sunG"><stop offset="0" id="g1" stop-opacity=".95"/><stop offset=".25" id="g2" stop-opacity=".5"/><stop offset="1" id="g3" stop-opacity="0"/></radialGradient>
     <linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop id="w1" offset="0"/><stop id="w2" offset="1"/></linearGradient>
     <linearGradient id="sandG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d6a6"/><stop offset=".5" stop-color="#e2bd84"/><stop offset="1" stop-color="#c99b5f"/></linearGradient>
     <linearGradient id="wet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8946a" stop-opacity=".55"/><stop offset="1" stop-color="#b8946a" stop-opacity="0"/></linearGradient>
     <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></linearGradient>
     <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .12 0 0 0 .5 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
     <filter id="soft"><feGaussianBlur stdDeviation="6"/></filter>
     <filter id="soft2"><feGaussianBlur stdDeviation="2"/></filter>
     <linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa6c8"/><stop offset="1" stop-color="#c7c3d8"/></linearGradient>
     <linearGradient id="mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b6286"/><stop offset="1" stop-color="#7d7f9c"/></linearGradient>
     <linearGradient id="near" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2d2a3a"/><stop offset="1" stop-color="#4a4258"/></linearGradient>
     <linearGradient id="hazeC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9b0" stop-opacity="0"/><stop offset="1" stop-color="#ffd9b0" stop-opacity=".55"/></linearGradient>
     <linearGradient id="pave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9aea6"/><stop offset="1" stop-color="#7d726c"/></linearGradient>
     <radialGradient id="lampG"><stop offset="0" stop-color="#ffe7a8"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></radialGradient>
     <radialGradient id="space" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#1f1850"/><stop offset=".6" stop-color="#0b0a24"/><stop offset="1" stop-color="#04040c"/></radialGradient>
     <filter id="neb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26"/></filter>
     <radialGradient id="planet" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd1a1"/><stop offset=".45" stop-color="#e0773a"/><stop offset="1" stop-color="#3a1408"/></radialGradient>
     <linearGradient id="ring" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd9a8" stop-opacity=".1"/><stop offset=".5" stop-color="#ffe6c4" stop-opacity=".9"/><stop offset="1" stop-color="#ffd9a8" stop-opacity=".1"/></linearGradient>
     <radialGradient id="earth" cx=".45" cy=".05" r=".6"><stop offset="0" stop-color="#5fd0ff"/><stop offset=".35" stop-color="#1f6fb8"/><stop offset="1" stop-color="#071a3a"/></radialGradient>
     <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f9bb3"/><stop offset=".35" stop-color="#4f5a73"/><stop offset="1" stop-color="#1d2233"/></linearGradient>
 <linearGradient id="cloudG" x1="0" y1="0" x2="0" y2="1"><stop id="c1" offset=".2"/><stop id="c2" offset="1"/></linearGradient>
     <radialGradient id="rayG" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="420"><stop offset="0" stop-color="#fff6d8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient>
     <clipPath id="langitC"><rect width="430" height="236"/></clipPath>
     <linearGradient id="shallow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fe3d3" stop-opacity="0"/><stop offset="1" stop-color="#5fe3d3"/></linearGradient>
     <linearGradient id="trunkG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a3424"/><stop offset=".55" stop-color="#8a6a4a"/><stop offset="1" stop-color="#5a4030"/></linearGradient>
     <radialGradient id="vig" cx=".5" cy=".42" r=".78"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>
     <filter id="grainS" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .09 0"/></filter>
     <linearGradient id="rocket" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#9aa6bd"/></linearGradient>
    </defs>
    <rect width="430" height="440" fill="url(#sky)"/>
    <g id="stars"></g>
    <circle id="sunHalo" cx="300" cy="200" r="150" fill="url(#sunG)"/>
    <circle id="sunCore" cx="300" cy="200" r="22"/>
    <g id="awan0" opacity=".5" filter="url(#soft)" fill="#fff"><ellipse cx="80" cy="90" rx="90" ry="14"/><ellipse cx="320" cy="60" rx="70" ry="10"/><ellipse cx="200" cy="140" rx="110" ry="9"/></g>
    <g id="sx">
    <g clip-path="url(#langitC)"><g id="rays" style="mix-blend-mode:screen"></g></g>
    <rect width="430" height="236" filter="url(#grainS)"/>
    <g id="awanX"></g>
    <path id="isl" d="M0 236 Q20 228 46 230 Q70 223 104 231 L112 236 Z" filter="url(#soft2)" opacity=".7"/>
    <g id="pulau"></g>
    <rect y="236" width="430" height="110" fill="url(#seaG)"/>
    <rect id="shallow" y="276" width="430" height="60" fill="url(#shallow)"/>
    <rect y="235" width="430" height="1.4" fill="#fff" opacity=".45"/>
    <g id="ombak"></g>
    <rect y="200" width="430" height="40" fill="url(#haze)"/>
    <g id="glint" fill="#fff" filter="url(#soft2)"></g>
    <g transform="translate(322 247) scale(.5)"><g class="kapal"><path d="M-22 0 H22 L16 8 H-16 Z" fill="#3a2a22"/><path d="M1 -2 V-40 L20 -4 Z" fill="#fffaf0"/><path d="M-1 -2 V-34 L-16 -4 Z" fill="#e9e2d6"/><path d="M0 -2 V-42" stroke="#3a2a22" stroke-width="1.6"/></g></g>
    <path d="M0 330 Q110 312 215 320 Q320 328 430 306 V440 H0 Z" fill="url(#sandG)"/>
    <path d="M0 330 Q110 312 215 320 Q320 328 430 306 V440 H0 Z" filter="url(#grain)" opacity=".55"/>
    <path d="M0 330 Q110 312 215 320 Q320 328 430 306 V350 Q320 368 215 358 Q110 350 0 366 Z" fill="url(#wet)"/>
    <g id="riak" fill="none" stroke-linecap="round"></g>
    <g class="fm2"><path d="M-20 335 Q110 318 215 326 Q320 334 450 310" fill="none" stroke="#fff" stroke-width="2.5" stroke-opacity=".35" filter="url(#soft2)"/></g>
    <g class="fm"><path d="M-20 331 Q110 313 215 321 Q320 329 450 304" fill="none" stroke="#fff" stroke-width="4" stroke-opacity=".75" filter="url(#soft2)"/><g id="buih" fill="#fff"></g></g>
    <g id="kerang"></g>
    <g id="palem"></g>
    <g id="rumput" fill="none" stroke-linecap="round"></g>
    <ellipse id="avSh" cx="190" cy="418" rx="70" ry="10" fill="#5a3b1c" opacity=".28" filter="url(#soft2)"/>
    </g>
    <g id="sxi" style="display:none">
     <g id="farB" filter="url(#soft2)"></g>
     <rect y="280" width="430" height="60" fill="url(#hazeC)"/>
     <g id="midB"></g>
     <g id="nearB"></g>
     <g id="trees" fill="#2f4a3a"></g>
     <rect y="332" width="430" height="108" fill="url(#pave)"/>
     <rect y="332" width="430" height="108" filter="url(#grain)" opacity=".35"/>
     <g stroke="#fff" stroke-opacity=".18" stroke-width="1.5"><path d="M215 332 L-200 440 M215 332 L40 440 M215 332 L215 440 M215 332 L390 440 M215 332 L630 440 M0 360 H430 M0 395 H430"/></g>
     <g id="lamps"></g>
     <ellipse cx="190" cy="418" rx="70" ry="10" fill="#1d1a24" opacity=".3" filter="url(#soft2)"/>
     <ellipse cx="296" cy="414" rx="24" ry="5" fill="#1d1a24" opacity=".28" filter="url(#soft2)"/>
    </g>
    <g id="sxii" style="display:none">
     <rect width="430" height="440" fill="url(#space)"/>
     <g filter="url(#neb)" opacity=".55"><ellipse cx="90" cy="110" rx="120" ry="60" fill="#7c5cff"/><ellipse cx="300" cy="70" rx="110" ry="45" fill="#ff5fa2" opacity=".6"/><ellipse cx="250" cy="200" rx="140" ry="40" fill="#2ec5ff" opacity=".45"/></g>
     <g id="stars2"></g>
     <circle cx="70" cy="105" r="38" fill="url(#planet)"/>
     <ellipse cx="70" cy="105" rx="68" ry="13" fill="none" stroke="url(#ring)" stroke-width="5" transform="rotate(-18 70 105)"/>
     <path d="M302 118 A43 43 0 0 0 388 122" fill="none" stroke="#0b0820" stroke-width="0"/>
     <circle cx="215" cy="900" r="610" fill="url(#earth)"/>
     <circle cx="215" cy="900" r="612" fill="none" stroke="#7fdcff" stroke-opacity=".7" stroke-width="5" filter="url(#soft2)"/>
     <g transform="translate(368 262) rotate(-16)"><g class="flame"><path d="M-6 30 Q0 58 6 30 Z" fill="#ffb347"/><path d="M-3 30 Q0 46 3 30 Z" fill="#fff3c4"/></g>
      <path d="M-10 30 V0 Q-10 -26 0 -36 Q10 -26 10 0 V30 Z" fill="url(#rocket)"/><circle cy="-6" r="4.5" fill="#7fdcff" stroke="#c9d3e3" stroke-width="2"/>
      <path d="M-10 18 L-18 32 L-10 30 Z M10 18 L18 32 L10 30 Z" fill="#ef6f6c"/></g>
     <path d="M-10 372 Q215 330 440 372 V440 H-10 Z" fill="url(#metal)"/>
     <path d="M-10 372 Q215 330 440 372" fill="none" stroke="#7fdcff" stroke-width="3" filter="url(#soft2)"/>
     <path d="M-10 372 Q215 330 440 372" fill="none" stroke="#dff8ff" stroke-width="1.2"/>
     <g stroke="#ffffff" stroke-opacity=".12" stroke-width="1.5"><path d="M215 348 V440 M100 356 L60 440 M330 356 L370 440 M-10 400 Q215 372 440 400"/></g>
     <ellipse cx="190" cy="418" rx="70" ry="10" fill="#000" opacity=".45" filter="url(#soft2)"/>
     <ellipse cx="296" cy="414" rx="24" ry="5" fill="#000" opacity=".4" filter="url(#soft2)"/>
    </g>
    <rect id="night" width="430" height="440" fill="#0a1430" opacity="0" pointer-events="none"/>
    <rect width="430" height="440" fill="url(#vig)" pointer-events="none"/>
   </svg>`;
const T={
 pagi:{k:['#7fb6e8','#f7c9a0','#fbe3c2'],g:['#fff4d6','#ffd79a','#ffd79a'],core:'#fff6e0',sun:[300,196],w:['#7cc2d6','#1b86a5'],isl:'#7f9fae',cl:['#fffaf2','#f1c3ae'],pl:['#4f8a52','#1f4a33'],ray:.55,sh:.35,n:0},
 siang:{k:['#2f8fe0','#76c3f2','#d8f0fb'],g:['#ffffff','#fff3c8','#fff3c8'],core:'#fffdf2',sun:[320,70],w:['#5cc8dc','#0b7fa0'],isl:'#6fa3b4',cl:['#ffffff','#c9dcef'],pl:['#5aa457','#22553a'],ray:.22,sh:.55,n:0},
 sore:{k:['#3b4f8f','#e8846a','#ffc98a'],g:['#fff0c8','#ff9f5a','#ff8a4a'],core:'#fff1d0',sun:[300,214],w:['#e9a07a','#2b5f86'],isl:'#57527a',cl:['#ffe0bd','#b0708c'],pl:['#56603e','#262a2a'],ray:.7,sh:.18,n:.05},
 malam:{k:['#060b22','#142350','#2b3d72'],g:['#f4f1ff','#9fb2ff','#6c80d8'],core:'#f6f4ff',sun:[90,80],w:['#284b78','#0b1f3a'],isl:'#1b2846',cl:['#46588c','#1a2448'],pl:['#22343a','#0d161c'],ray:0,sh:.06,n:.2}};

/* Animasi pemandangan (dimatikan otomatis bila HP meminta gerak dikurangi). */
function pasangCSS(){if(document.getElementById('temaCSS'))return;const st=document.createElement('style');st.id='temaCSS';st.textContent=`
#scene .star{animation:tmTw 3s ease-in-out infinite}@keyframes tmTw{50%{opacity:.25}}
#scene .sh{animation:tmSh 2.4s ease-in-out infinite}@keyframes tmSh{50%{opacity:.15}}
#scene .fm{animation:tmFm 6s ease-in-out infinite}#scene .fm2{animation:tmFm 7.5s ease-in-out -2.5s infinite}@keyframes tmFm{50%{transform:translateY(4px)}}
#scene .awan{animation:tmAwan 46s ease-in-out infinite alternate}#scene .awan.b{animation-duration:62s;animation-direction:alternate-reverse}@keyframes tmAwan{to{transform:translateX(18px)}}
#scene .ombak{animation:tmOb 3.8s ease-in-out infinite}@keyframes tmOb{50%{opacity:.15}}
#scene .kapal{transform-box:fill-box;transform-origin:50% 100%;animation:tmKp 4s ease-in-out infinite}@keyframes tmKp{50%{transform:translateY(1.5px) rotate(-2deg)}}
#scene .tajuk{transform-box:view-box;transform-origin:84px 168px;animation:tmTj 5.5s ease-in-out infinite}@keyframes tmTj{50%{transform:rotate(1.8deg)}}
#scene .rumput{transform-box:fill-box;transform-origin:50% 100%;animation:tmRp 4.2s ease-in-out infinite}@keyframes tmRp{50%{transform:skewX(-4deg)}}
#scene .flame{transform-box:fill-box;transform-origin:50% 0;animation:tmFl .3s ease-in-out infinite alternate}@keyframes tmFl{to{transform:scaleY(.8)}}
@media (prefers-reduced-motion:reduce){#scene *{animation:none!important}}`;document.head.append(st);}

/* Pulau Pemula: awan bervolume, pulau berbukit, ombak, kapal, palem, kerang, rumput pantai. Bentuk dibuat dari angka acak tetap (sama setiap dibuka). */
function bangunPulau($,rnd){
 const f=n=>n.toFixed(1);
 // sinar matahari: irisan panjang dari pusat matahari
 $('rays').innerHTML=Array.from({length:9},(_,i)=>{const a=(i/9)*Math.PI*2+.2,w=.035+rnd(i+5)*.05,L=420;
  return `<path d="M0 0 L${f(Math.cos(a-w)*L)} ${f(Math.sin(a-w)*L)} L${f(Math.cos(a+w)*L)} ${f(Math.sin(a+w)*L)} Z" fill="url(#rayG)"/>`;}).join('');
 // awan kumulus: gumpalan lingkaran, tiap gumpalan bergradasi (atas terang, bawah teduh)
 const P=[[-40,8,15],[-24,-4,21],[-2,-14,26],[24,-6,21],[42,6,15],[-14,10,19],[14,10,20],[30,12,13]];
 const awan=(x,y,sk,op,k)=>`<g transform="translate(${x} ${y}) scale(${sk})" opacity="${op}"><g class="awan ${k}">${P.map(([dx,dy,r],i)=>`<circle cx="${f(dx+rnd(i+x)*6-3)}" cy="${dy}" r="${f(r*(.9+rnd(i+y)*.2))}" fill="url(#cloudG)"/>`).join('')}</g></g>`;
 $('awanX').innerHTML=awan(92,118,1.05,.95,'')+awan(338,82,.72,.9,'b')+awan(236,170,.42,.7,'');
 // pulau utama berbukit + pepohonan di punggung bukit + palem kecil
 const ridge=[[232,236],[250,230],[268,224],[286,219],[304,213],[322,207],[340,199],[356,194],[372,198],[388,205],[404,212],[420,218],[440,222],[440,236]];
 let d='M'+ridge.map(p=>p.join(' ')).join(' L')+' Z',tr='';
 ridge.slice(1,-2).forEach(([x,y],i)=>{tr+=`<circle cx="${x+rnd(i+40)*6}" cy="${y+3}" r="${f(5+rnd(i+20)*5)}"/>`;});
 const palemKecil=(x,y,h)=>`<path d="M${x} ${y} q2 ${-h/2} ${3} ${-h}" stroke="var(--isl)" stroke-width="1.4" fill="none"/>`+[-2.4,-1.6,-.8,0,.7].map(a=>`<path d="M${x+3} ${y-h} q${f(Math.cos(a)*5)} ${f(Math.sin(a)*5-2)} ${f(Math.cos(a)*9)} ${f(Math.sin(a)*9+2)}" stroke="var(--isl)" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join('');
 $('pulau').innerHTML=`<g style="fill:var(--isl)"><path d="${d}"/>${tr}</g>${palemKecil(262,226,13)}${palemKecil(276,222,15)}${palemKecil(404,212,13)}
  <path d="M${ridge.slice(3,8).map(p=>p[0]+' '+(p[1]-1)).join(' L')}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2" filter="url(#soft2)"/>`;
 // ombak: garis pendek makin panjang dan tebal ke arah pantai (perspektif)
 let ob='';for(let i=0;i<46;i++){const t=i/46,y=238+Math.pow(t,1.5)*78,L=4+t*26,x=rnd(i+700)*430,gel=rnd(i+800)>.72;
  ob+=`<rect class="ombak" style="animation-delay:-${f(rnd(i)*3.8)}s" x="${f(x)}" y="${f(y)}" width="${f(L)}" height="${f(.6+t*1.4)}" rx="1" fill="${gel?'#0a3550':'#fff'}" opacity="${gel?.18:f(.18+t*.25)}"/>`;}
 $('ombak').innerHTML=ob;
 // buih kecil di garis pantai
 const qb=(a,b,c,t)=>(1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c;
 $('buih').innerHTML=Array.from({length:24},(_,i)=>{const t=rnd(i+60),dua=t>.5,u=dua?(t-.5)*2:t*2,x=dua?qb(215,320,450,u):qb(-20,110,215,u),y=(dua?qb(321,329,304,u):qb(331,313,321,u))+rnd(i+90)*3;
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(.8+rnd(i+30)*1.6)}" opacity="${f(.5+rnd(i+31)*.4)}"/>`;}).join('');
 // riak pasir
 $('riak').innerHTML=[[30,372,120],[250,366,150],[60,404,90],[300,398,110],[140,432,80],[330,432,90]].map(([x,y,w],i)=>`<path d="M${x} ${y} q${w/2} ${-5-rnd(i)*3} ${w} ${1}" stroke="#fff" stroke-opacity=".22" stroke-width="1.4"/><path d="M${x} ${y+2} q${w/2} ${-5-rnd(i)*3} ${w} ${1}" stroke="#8a6238" stroke-opacity=".14" stroke-width="1.4"/>`).join('');
 // kerang & kerikil
 const kerang=(x,y,r,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0 L${-r} ${-r*.2} A${r} ${r} 0 0 1 ${r} ${-r*.2} Z" fill="#f6dcc8"/>${[-.6,-.2,.2,.6].map(k=>`<path d="M0 0 L${f(k*r)} ${f(-r*.95+Math.abs(k)*r*.3)}" stroke="#d9a98a" stroke-width=".8"/>`).join('')}<ellipse cx="0" cy="1.2" rx="${r*.9}" ry="1.3" fill="#7a5530" opacity=".25"/></g>`;
 $('kerang').innerHTML=kerang(92,398,6,-14)+kerang(372,430,5,20)+`<ellipse cx="342" cy="372" rx="3.5" ry="2.2" fill="#9c8a7a"/><ellipse cx="348" cy="374" rx="2" ry="1.4" fill="#b7a593"/><ellipse cx="70" cy="428" rx="2.6" ry="1.7" fill="#a08c78"/>`;
 // palem kiri: batang melengkung meruncing + cincin, tajuk pelepah bersirip (bergoyang pelan)
 const q=(a,b,c,t)=>(1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c;
 const S=[18,446],C=[4,300],E=[84,168];let kiri=[],kanan=[],cin='';
 for(let i=0;i<=16;i++){const t=i/16,x=q(S[0],C[0],E[0],t),y=q(S[1],C[1],E[1],t),dx=2*(1-t)*(C[0]-S[0])+2*t*(E[0]-C[0]),dy=2*(1-t)*(C[1]-S[1])+2*t*(E[1]-C[1]),L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,w=8-t*3.4;
  kiri.push(f(x+nx*w)+' '+f(y+ny*w));kanan.unshift(f(x-nx*w)+' '+f(y-ny*w));if(i&&i<16)cin+=`<path d="M${f(x+nx*w)} ${f(y+ny*w)} Q${f(x+dx/L*3)} ${f(y+dy/L*3)} ${f(x-nx*w)} ${f(y-ny*w)}" stroke="#2e2016" stroke-opacity=".35" stroke-width="1.3" fill="none"/>`;}
 const batang=`<path d="M${kiri.join(' L')} L${kanan.join(' L')} Z" fill="url(#trunkG)"/>${cin}`;
 const pelepah=(a,L,turun,lapis)=>{const r=a*Math.PI/180,ex=E[0]+Math.cos(r)*L,ey=E[1]+Math.sin(r)*L+turun*L,cx=E[0]+Math.cos(r)*L*.55,cy=E[1]+Math.sin(r)*L*.55-L*.16;let o='';
  for(let i=2;i<=13;i++){const t=i/14,x=q(E[0],cx,ex,t),y=q(E[1],cy,ey,t),tx=2*(1-t)*(cx-E[0])+2*t*(ex-cx),ty=2*(1-t)*(cy-E[1])+2*t*(ey-cy),l=Math.hypot(tx,ty),ux=tx/l,uy=ty/l,len=L*.3*(1-t*.62);
   [1,-1].forEach(sd=>{let vx=-uy*sd+ux*.5,vy=ux*sd+uy*.5+.75;const m=Math.hypot(vx,vy);vx/=m;vy/=m;o+=`<path d="M${f(x)} ${f(y)} q${f(vx*len*.5+ux*2)} ${f(vy*len*.5-2)} ${f(vx*len)} ${f(vy*len)}" style="stroke:var(${sd>0?'--pl':'--pd'})" stroke-width="${f(2.6-t*1.2)}"/>`;});}
  return `<g fill="none" stroke-linecap="round" opacity="${lapis}">${o}<path d="M${E[0]} ${E[1]} Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}" style="stroke:var(--pd)" stroke-width="2.2"/></g>`;};
 const tajuk=[[-170,58,.5,.85],[-120,62,.35,.9],[-60,66,.3,1],[-20,72,.42,1],[20,64,.55,1],[60,48,.7,.95],[150,46,.7,.85],[-95,52,.25,1]].map(([a,L,t,o])=>pelepah(a,L,t,o)).join('');
 const kelapa=[[80,176],[89,178],[84,184]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.2" fill="#5b3a1e"/><circle cx="${x-1.6}" cy="${y-1.8}" r="1.6" fill="#a7774a" opacity=".7"/>`).join('');
 $('palem').innerHTML=`<ellipse cx="34" cy="440" rx="40" ry="6" fill="#5a3b1c" opacity=".22" filter="url(#soft2)"/>${batang}<g class="tajuk">${tajuk}${kelapa}</g>`;
 // rumput pantai
 const rumpun=(x,y,n,h,i0)=>`<g class="rumput" style="animation-delay:-${f(rnd(i0)*4)}s">${Array.from({length:n},(_,i)=>{const a=-1.2+i/(n-1)*2.4+(rnd(i+i0)*.3-.15),hh=h*(.6+rnd(i+i0+9)*.5);return `<path d="M${x} ${y} q${f(Math.sin(a)*hh*.3)} ${f(-hh*.6)} ${f(Math.sin(a)*hh*.9)} ${f(-hh)}" style="stroke:var(${i%2?'--pl':'--pd'})" stroke-width="1.6"/>`;}).join('')}</g>`;
 $('rumput').innerHTML=rumpun(404,440,9,30,1)+rumpun(424,438,6,22,7)+rumpun(52,442,6,18,13);
}

window.Tema={
 WARNA:{x:['#0b8fa8','#0a6f86'],xi:['#d9692f','#a84a1c'],xii:['#7c5cff','#5a3fd6']},
 TEMPAT:{x:'Pulau Pemula',xi:'Kota Keahlian',xii:'Stasiun Angkasa'},
 dariTingkat:t=>({X:'x',XI:'xi',XII:'xii'})[t]||'x',
 waktu(){const h=new Date().getHours();return h>=5&&h<10?'pagi':h>=10&&h<15?'siang':h>=15&&h<18?'sore':'malam';},
 sapaan(w){return ({pagi:'Selamat pagi',siang:'Selamat siang',sore:'Selamat sore',malam:'Selamat malam'})[w];},
 /** root: elemen panel; tema: 'x'|'xi'|'xii'; lain: elemen avatar/pet yang ikut diberi cahaya */
 pasang(root,tema,lain,waktuPaksa){
  pasangCSS();
  root.insertAdjacentHTML('afterbegin',SVG);
  const $=id=>root.querySelector('#'+id),sa=(id,a,v)=>$(id).setAttribute(a,v);
  $('stars').innerHTML=Array.from({length:40},(_,i)=>`<circle class="star" style="animation-delay:-${(i*37)%24/10}s" cx="${(i*97)%430}" cy="${(i*53)%220}" r="${i%4?1:1.8}" fill="#fff"/>`).join('');
$('glint').innerHTML=Array.from({length:12},(_,i)=>{const y=240+i*7,w=6+i*3;return `<rect class="sh" style="animation-delay:-${i*.3}s" x="${300-w/2+((i*13)%9-4)}" y="${y}" width="${w}" height="1.6" rx=".8" opacity=".7"/>`}).join('');

const rnd=i=>{const x=Math.sin(i*99.13)*43758.5;return x-Math.floor(x)};
if(tema==='x')bangunPulau($,rnd);
{let x=-10,i=0,s='';while(x<440){const w=22+rnd(i)*20,t=190+rnd(i+50)*70;s+=`<rect x="${x.toFixed(1)}" y="${t.toFixed(1)}" width="${w.toFixed(1)}" height="${(305-t).toFixed(1)}" fill="url(#far)" opacity=".75"/>`;x+=w+2;i++;}$('farB').innerHTML=s;
 x=-20;s='';while(x<450){const w=30+rnd(i)*24,t=225+rnd(i+70)*60;s+=`<rect x="${x.toFixed(1)}" y="${t.toFixed(1)}" width="${w.toFixed(1)}" height="${(338-t).toFixed(1)}" fill="url(#mid)"/>`;x+=w+3;i++;}$('midB').innerHTML=s;
 let wins='';const bl=[[-10,105,110],[335,150,95],[100,250,34]];
 s=bl.map(([bx,top,w])=>`<rect x="${bx}" y="${top}" width="${w}" height="${338-top}" fill="url(#near)"/><rect x="${bx}" y="${top}" width="${w}" height="4" fill="#fff" opacity=".15"/>`).join('');
 bl.forEach(([bx,top,w],k)=>{for(let y=top+12;y<325;y+=16)for(let xx=bx+8;xx<bx+w-8;xx+=14){const o=rnd(xx*7+y)>.35?1:.2;wins+=`<rect x="${xx}" y="${y}" width="7" height="9" rx="1" fill="#ffd98a" opacity="${o}"/>`;}});
 $('nearB').innerHTML=s+`<g id="wins">${wins}</g>`;
 $('trees').innerHTML=[[150,318,16],[176,322,12],[270,320,15],[300,316,18]].map(([cx,cy,r])=>`<circle cx="${cx}" cy="${cy}" r="${r}"/><rect x="${cx-1.5}" y="${cy}" width="3" height="16"/>`).join('');
 $('lamps').innerHTML=[128,318].map(x=>`<path d="M${x} 338 V268 h8" stroke="#2d2a3a" stroke-width="3" fill="none"/><circle cx="${x+8}" cy="270" r="3.5" fill="#fff3c4"/>`).join('')+`<g id="lampGlow">${[136,326].map(x=>`<circle cx="${x}" cy="272" r="30" fill="url(#lampG)"/>`).join('')}</g>`;
 $('stars2').innerHTML=Array.from({length:70},(_,j)=>`<circle class="star" style="animation-delay:-${(j*29)%24/10}s" cx="${(rnd(j+300)*430).toFixed(1)}" cy="${(rnd(j+600)*330).toFixed(1)}" r="${rnd(j+900)>.85?1.8:1}" fill="#fff"/>`).join('');}

  $('awan0').style.display=tema==='xi'?'':'none';
  ['sx','sxi','sxii'].forEach(id=>{$(id).style.display=id==='s'+tema?'':'none';});
  const setTime=t=>{const c=T[t];
 if(tema==='x'){const sx=$('sx').style;sx.setProperty('--isl',c.isl);sx.setProperty('--pl',c.pl[0]);sx.setProperty('--pd',c.pl[1]);
  sa('c1','stop-color',c.cl[0]);sa('c2','stop-color',c.cl[1]);sa('shallow','opacity',c.sh);
  $('rays').setAttribute('transform',`translate(${c.sun[0]} ${c.sun[1]})`);$('rays').style.opacity=c.ray;}
 ['k1','k2','k3'].forEach((id,i)=>sa(id,'stop-color',c.k[i]));['g1','g2','g3'].forEach((id,i)=>sa(id,'stop-color',c.g[i]));
 sa('w1','stop-color',c.w[0]);sa('w2','stop-color',c.w[1]);sa('isl','fill',c.isl);sa('sunCore','fill',c.core);
 for(const id of ['sunHalo','sunCore']){sa(id,'cx',c.sun[0]);sa(id,'cy',c.sun[1]);}
 sa('sunHalo','r',t==='malam'?90:t==='siang'?170:150);sa('sunCore','r',t==='malam'?16:22);
 $('glint').setAttribute('transform',`translate(${c.sun[0]-300} 0)`);$('glint').style.opacity=t==='siang'?.5:t==='malam'?.35:.9;
 $('stars').style.opacity=t==='malam'?1:0;sa('night','opacity',c.n);
 if(tema==='xii')sa('night','opacity',0);
 const lit={pagi:'brightness(1.02) sepia(.06)',siang:'none',sore:'sepia(.18) saturate(1.1) brightness(.97)',malam:'brightness(.78) saturate(.85) hue-rotate(-8deg)'}[t];const f=(tema==='xii'?'brightness(.92) drop-shadow(0 0 10px rgba(127,220,255,.35))':lit);(lain||[]).forEach(e=>{if(e)e.style.filter=f});
 $('wins').style.opacity=t==='malam'?1:t==='sore'?.85:.3;$('lampGlow').style.opacity=t==='malam'?1:t==='sore'?.6:0;};

  const w=waktuPaksa||Tema.waktu();setTime(w);return w;}
};
})();

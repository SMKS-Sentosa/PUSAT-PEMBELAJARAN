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
     <linearGradient id="rocket" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#9aa6bd"/></linearGradient>
    </defs>
    <rect width="430" height="440" fill="url(#sky)"/>
    <g id="stars"></g>
    <circle id="sunHalo" cx="300" cy="200" r="150" fill="url(#sunG)"/>
    <circle id="sunCore" cx="300" cy="200" r="22"/>
    <g opacity=".5" filter="url(#soft)" fill="#fff"><ellipse cx="80" cy="90" rx="90" ry="14"/><ellipse cx="320" cy="60" rx="70" ry="10"/><ellipse cx="200" cy="140" rx="110" ry="9"/></g>
    <g id="sx">
    <path id="isl" d="M0 236 Q40 222 70 230 Q100 220 130 234 L130 236 Z M330 236 Q360 224 400 228 Q420 226 430 232 V236 Z" filter="url(#soft2)"/>
    <rect y="236" width="430" height="110" fill="url(#seaG)"/>
    <rect y="200" width="430" height="40" fill="url(#haze)"/>
    <g id="glint" fill="#fff" filter="url(#soft2)"></g>
    <path d="M0 330 Q110 312 215 320 Q320 328 430 306 V440 H0 Z" fill="url(#sandG)"/>
    <path d="M0 330 Q110 312 215 320 Q320 328 430 306 V440 H0 Z" filter="url(#grain)" opacity=".55"/>
    <path d="M0 330 Q110 312 215 320 Q320 328 430 306 V350 Q320 368 215 358 Q110 350 0 366 Z" fill="url(#wet)"/>
    <g class="fm"><path d="M-20 331 Q110 313 215 321 Q320 329 450 304" fill="none" stroke="#fff" stroke-width="4" stroke-opacity=".75" filter="url(#soft2)"/></g>
    <ellipse id="avSh" cx="190" cy="418" rx="70" ry="10" fill="#5a3b1c" opacity=".28" filter="url(#soft2)"/>
    <ellipse cx="296" cy="414" rx="24" ry="5" fill="#5a3b1c" opacity=".25" filter="url(#soft2)"/>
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
   </svg>`;
const T={
 pagi:{k:['#7fb6e8','#f7c9a0','#fbe3c2'],g:['#fff4d6','#ffd79a','#ffd79a'],core:'#fff6e0',sun:[300,196],w:['#7cc2d6','#1b86a5'],isl:'#8aa9b8',n:0},
 siang:{k:['#2f8fe0','#76c3f2','#d8f0fb'],g:['#ffffff','#fff3c8','#fff3c8'],core:'#fffdf2',sun:[320,70],w:['#5cc8dc','#0b7fa0'],isl:'#7fb0c0',n:0},
 sore:{k:['#3b4f8f','#e8846a','#ffc98a'],g:['#fff0c8','#ff9f5a','#ff8a4a'],core:'#fff1d0',sun:[300,214],w:['#e9a07a','#2b5f86'],isl:'#5d5a78',n:.05},
 malam:{k:['#060b22','#142350','#2b3d72'],g:['#f4f1ff','#9fb2ff','#6c80d8'],core:'#f6f4ff',sun:[90,80],w:['#284b78','#0b1f3a'],isl:'#1d2b4a',n:.2}};

window.Tema={
 WARNA:{x:['#0b8fa8','#0a6f86'],xi:['#d9692f','#a84a1c'],xii:['#7c5cff','#5a3fd6']},
 TEMPAT:{x:'Pulau Pemula',xi:'Kota Keahlian',xii:'Stasiun Angkasa'},
 dariTingkat:t=>({X:'x',XI:'xi',XII:'xii'})[t]||'x',
 waktu(){const h=new Date().getHours();return h>=5&&h<10?'pagi':h>=10&&h<15?'siang':h>=15&&h<18?'sore':'malam';},
 sapaan(w){return ({pagi:'Selamat pagi',siang:'Selamat siang',sore:'Selamat sore',malam:'Selamat malam'})[w];},
 /** root: elemen panel; tema: 'x'|'xi'|'xii'; lain: elemen avatar/pet yang ikut diberi cahaya */
 pasang(root,tema,lain){
  root.insertAdjacentHTML('afterbegin',SVG);
  const $=id=>root.querySelector('#'+id),sa=(id,a,v)=>$(id).setAttribute(a,v);
  $('stars').innerHTML=Array.from({length:40},(_,i)=>`<circle class="star" style="animation-delay:-${(i*37)%24/10}s" cx="${(i*97)%430}" cy="${(i*53)%220}" r="${i%4?1:1.8}" fill="#fff"/>`).join('');
$('glint').innerHTML=Array.from({length:12},(_,i)=>{const y=240+i*7,w=6+i*3;return `<rect class="sh" style="animation-delay:-${i*.3}s" x="${300-w/2+((i*13)%9-4)}" y="${y}" width="${w}" height="1.6" rx=".8" opacity=".7"/>`}).join('');

const rnd=i=>{const x=Math.sin(i*99.13)*43758.5;return x-Math.floor(x)};
{let x=-10,i=0,s='';while(x<440){const w=22+rnd(i)*20,t=190+rnd(i+50)*70;s+=`<rect x="${x.toFixed(1)}" y="${t.toFixed(1)}" width="${w.toFixed(1)}" height="${(305-t).toFixed(1)}" fill="url(#far)" opacity=".75"/>`;x+=w+2;i++;}$('farB').innerHTML=s;
 x=-20;s='';while(x<450){const w=30+rnd(i)*24,t=225+rnd(i+70)*60;s+=`<rect x="${x.toFixed(1)}" y="${t.toFixed(1)}" width="${w.toFixed(1)}" height="${(338-t).toFixed(1)}" fill="url(#mid)"/>`;x+=w+3;i++;}$('midB').innerHTML=s;
 let wins='';const bl=[[-10,105,110],[335,150,95],[100,250,34]];
 s=bl.map(([bx,top,w])=>`<rect x="${bx}" y="${top}" width="${w}" height="${338-top}" fill="url(#near)"/><rect x="${bx}" y="${top}" width="${w}" height="4" fill="#fff" opacity=".15"/>`).join('');
 bl.forEach(([bx,top,w],k)=>{for(let y=top+12;y<325;y+=16)for(let xx=bx+8;xx<bx+w-8;xx+=14){const o=rnd(xx*7+y)>.35?1:.2;wins+=`<rect x="${xx}" y="${y}" width="7" height="9" rx="1" fill="#ffd98a" opacity="${o}"/>`;}});
 $('nearB').innerHTML=s+`<g id="wins">${wins}</g>`;
 $('trees').innerHTML=[[150,318,16],[176,322,12],[270,320,15],[300,316,18]].map(([cx,cy,r])=>`<circle cx="${cx}" cy="${cy}" r="${r}"/><rect x="${cx-1.5}" y="${cy}" width="3" height="16"/>`).join('');
 $('lamps').innerHTML=[128,318].map(x=>`<path d="M${x} 338 V268 h8" stroke="#2d2a3a" stroke-width="3" fill="none"/><circle cx="${x+8}" cy="270" r="3.5" fill="#fff3c4"/>`).join('')+`<g id="lampGlow">${[136,326].map(x=>`<circle cx="${x}" cy="272" r="30" fill="url(#lampG)"/>`).join('')}</g>`;
 $('stars2').innerHTML=Array.from({length:70},(_,j)=>`<circle class="star" style="animation-delay:-${(j*29)%24/10}s" cx="${(rnd(j+300)*430).toFixed(1)}" cy="${(rnd(j+600)*330).toFixed(1)}" r="${rnd(j+900)>.85?1.8:1}" fill="#fff"/>`).join('');}

  ['sx','sxi','sxii'].forEach(id=>{$(id).style.display=id==='s'+tema?'':'none';});
  const setTime=t=>{const c=T[t];
 ['k1','k2','k3'].forEach((id,i)=>sa(id,'stop-color',c.k[i]));['g1','g2','g3'].forEach((id,i)=>sa(id,'stop-color',c.g[i]));
 sa('w1','stop-color',c.w[0]);sa('w2','stop-color',c.w[1]);sa('isl','fill',c.isl);sa('sunCore','fill',c.core);
 for(const id of ['sunHalo','sunCore']){sa(id,'cx',c.sun[0]);sa(id,'cy',c.sun[1]);}
 sa('sunHalo','r',t==='malam'?90:t==='siang'?170:150);sa('sunCore','r',t==='malam'?16:22);
 $('glint').setAttribute('transform',`translate(${c.sun[0]-300} 0)`);$('glint').style.opacity=t==='siang'?.5:t==='malam'?.35:.9;
 $('stars').style.opacity=t==='malam'?1:0;sa('night','opacity',c.n);
 if(tema==='xii')sa('night','opacity',0);
 const lit={pagi:'brightness(1.02) sepia(.06)',siang:'none',sore:'sepia(.18) saturate(1.1) brightness(.97)',malam:'brightness(.78) saturate(.85) hue-rotate(-8deg)'}[t];const f=(tema==='xii'?'brightness(.92) drop-shadow(0 0 10px rgba(127,220,255,.35))':lit);(lain||[]).forEach(e=>{if(e)e.style.filter=f});
 $('wins').style.opacity=t==='malam'?1:t==='sore'?.85:.3;$('lampGlow').style.opacity=t==='malam'?1:t==='sore'?.6:0;};

  const w=Tema.waktu();setTime(w);return w;}
};
})();

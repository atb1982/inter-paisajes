function ringSVG(R){const cx=150,cy=150,r=96,seg=360/32,pt=(a,rr)=>[cx+rr*Math.cos(a*Math.PI/180),cy+rr*Math.sin(a*Math.PI/180)];
 let s='';for(let i=0;i<32;i++){const a0=-90+i*seg,a1=a0+seg-0.6,[x0,y0]=pt(a0,r),[x1,y1]=pt(a1,r);s+=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${RING[i]}" stroke-width="22" fill="none"/>`;}
 [0,8,16,24].forEach((f,k)=>{const a=-90+(f+.5)*seg,[x,y]=pt(a,r),[lx,ly]=pt(a,r+32);s+=`<path d="M${pt(a,r-13).map(v=>v.toFixed(1)).join(' ')}L${pt(a,r+13).map(v=>v.toFixed(1)).join(' ')}" stroke="#ece9e1" stroke-width="3"/><circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="13" fill="#ece9e1"/><text x="${lx.toFixed(1)}" y="${(ly+5).toFixed(1)}" text-anchor="middle" font-size="14" font-weight="700" fill="#0b0c0b">${k+1}</text>`;});
 const [ax,ay]=pt(-100,r-30),[bx,by]=pt(-62,r-30);s+=`<path d="M${ax.toFixed(1)} ${ay.toFixed(1)}A${r-30} ${r-30} 0 0 1 ${bx.toFixed(1)} ${by.toFixed(1)}" stroke="#8d8b84" stroke-width="1.5" fill="none" marker-end="url(#ah)"/>`;
 s+=`<circle cx="150" cy="140" r="7" fill="#8d8b84"/><path d="M137 168q13-22 26 0" fill="#8d8b84"/><text x="150" y="190" text-anchor="middle" font-size="13" fill="#8d8b84">${R.you}</text>`;
 return `<svg viewBox="0 0 300 300" role="img" aria-label="${R.ring}"><defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#8d8b84"/></marker></defs>${s}</svg>`;}
function roomHTML(){const R=ROOM[lang],P=PANELS,p1=P[0],byN=n=>P.find(x=>x.n===n);
 const ph=ROOMPH.map(([n,f])=>{const p=byN(n);return p?`<button class="rp" data-n="${n}" data-f="${f.replace('.jpg','-lg.jpg')}"><img loading="lazy" src="assets/installation/${f}" alt="${name(p)}"><span><b>${pad(n)}</b> ${name(p)}</span></button>`:''}).join('');
 return `<h2>${R.h}</h2>
 <figure class="rwide"><img src="assets/installation/room-38.jpg" alt="${R.wide}"><figcaption>${R.wide}</figcaption></figure>
 <div class="rcols"><div><p class="rlead">${R.lead}</p><a class="more" href="${CYMA}" target="_blank" rel="noopener">${R.link} ↗</a></div>
 <div><ol class="how">${R.how.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol><a class="more" href="process.html#made" style="margin:26px 0 0 44px;display:inline-block">${R.madelink} →</a></div></div>

 <p class="mh">${R.photos}</p><div class="rphotos">${ph}</div><div class="visit"><div><h3>${t('vr_h')}</h3><p>${t('vr_text')}</p></div><a class="playall" href="vr.html">${t('vr_open')} →</a></div>`;}

function madeHTML(){const R=ROOM[lang],p1=PANELS[0];
 const anch=p1.anchors.map((a,k)=>`<div class="ma"><div class="mi"><img loading="lazy" src="${a.img}" alt="${subj(a)}"><span class="nb">${k+1}</span></div><span class="ml">${[t(a.region),t(a.framing)].filter(Boolean).join(' · ')}</span></div>`).join('');
 const cells=Array.from({length:32},(_,i)=>i%8===0?`<div class="c a"><span class="nb">${i/8+1}</span></div>`:`<div class="c"></div>`).join('');
 const br=[0,1,2,3].map(k=>`<div class="br" style="grid-column:${k*8+2} / span 7"><i></i><span>${k===3?R.back:R.ai}</span></div>`).join('');
 return `<figure class="made"><h3>${R.made}</h3>
  <p class="mh">${R.anch}</p><div class="manch">${anch}</div>
  <div class="mrow"><div class="mleft"><p class="mh">${R.strip}</p><div class="mscroll"><div class="mstrip" style="background-image:url(${p1.strip})">${cells}</div><div class="mbr">${br}</div></div><p class="hint">${R.scroll}</p></div>
  <div class="mring"><p class="mh">${R.ring}</p>${ringSVG(R)}</div></div>
  <figcaption><a href="panel.html?n=1">${pad(1)} ${name(p1)}</a>. ${R.cap}</figcaption></figure>`;}

function wireRoom(){document.querySelectorAll('.rp[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n,p=PANELS.find(x=>x.n===n);
 lightbox('assets/installation/'+b.dataset.f,`<span class="lbn">${pad(n)}</span>${name(p)}<a class="lbl" href="panel.html?n=${n}">${t('see_panel')} →</a>`);});}

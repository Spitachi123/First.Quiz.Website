/* Grounded scenes: light from upper left, contact shadows, real occlusion */
(()=>{
$('#hatch').parentNode.insertAdjacentHTML('beforeend',[['wd','#c8945a','#7a4c28'],['rb','#f08a6e','#8e1f24'],['cb','#d9b078','#9a6c3c']].map(([i,a,b])=>`<radialGradient id="${i}" cx=".3" cy=".25" r=".9"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join(''));
const R=(x,y,w,h,f='url(#wd)',r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,P=(d,f)=>`<path d="${d}" fill="${f}"/>`,sh=(x,w,y=201)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="6" fill="#0004"/>`;
const ball='<circle r="18" fill="url(#rb)"/>';
const cat=P('M-16 18Q-22-6 0-6T16 18Z','#4a3b35')+'<circle cy="-12" r="11" fill="#5a4840"/>'+P('M-10-18l1-12 9 8zM10-18l-1-12-9 8z','#5a4840')+'<path d="M14 16q18 0 12-18" fill="none" stroke="#4a3b35" stroke-width="5"/>';
const fish=P('M-18 0Q0-16 18 0Q0 16-18 0ZM-14 0l-14-10v20z','#e98b3a')+'<circle cx="9" cy="-3" r="2" fill="#222"/>';
const man='<circle cy="-28" r="9" fill="#d9a57c"/>'+P('M-10-18h20l3 24h-26z','#2f5f8f')+P('M-9 6h7l-3 14h-7zM2 6h7l4 14h-7z','#27303f');
const table=x=>sh(x,100)+R(x-80,128,9,72)+R(x+71,128,9,72,'#6d4426')+R(x-95,116,190,14);
const chair=x=>sh(x,52)+R(x+30,60,10,140,'#6d4426')+R(x+2,68,32,9)+R(x+2,92,32,9)+R(x-40,142,9,58)+R(x-42,132,84,12);
const boxB=x=>sh(x,62)+P(`M${x-50} 135l15-22h90l-5 22z`,'#6b4626');
const boxF=x=>R(x-50,135,100,65,'url(#cb)')+P(`M${x+50} 135l5-22v67l-5 20z`,'#7b5330')+P(`M${x-50} 135l-22 14h22z`,'#c2955f');
const books=x=>sh(x,26)+R(x-20,145,13,55,'#285e68')+R(x-7,135,14,65,'#7d2d3d')+R(x+7,150,13,50,'#b58a43');
const lamp=(x,y)=>`<path d="M${x} 0V${y}" stroke="var(--sl)" stroke-width="3"/>`+P(`M${x-26} ${y+24}l12-24h28l12 24z`,'url(#brass)')+P(`M${x-22} ${y+26}l-30 60h104l-30-60z`,'#ffe9a624');
const M=(s,x,y,fx=x,fy=y,lift=0)=>(fx!==x||fy!==y?`<path d="M${fx} ${fy}Q${(fx+x)/2} ${Math.min(fy,y)-lift*1.6} ${x} ${y}" fill="none" stroke="var(--sl)" stroke-width="2" stroke-dasharray="4 7"/><circle cx="${fx}" cy="${fy}" r="5" fill="var(--sl)"/>`:'')+`<g transform="translate(${x} ${y})"><g ${fx!==x||fy!==y?`data-f="${fx-x} ${fy-y} ${lift}"`:'data-f="0 -14 0"'}>${s}</g></g>`;
const room=(body,label,cap='',c='scene')=>`<svg class="${c} v" viewBox="0 0 480 ${cap?270:240}" role="img" aria-label="${label}">${R(0,0,480,200,'var(--sw)',0)}${R(0,200,480,cap?70:40,'var(--sf)',0)}<g stroke="none">${body}</g>${cap?`<text x="240" y="248" text-anchor="middle" style="fill:var(--sl);font-size:18px">${cap}</text>`:''}</svg>`;
const house=R(150,120,180,80,'#d9c6a0')+R(135,108,210,14,'#8e3b32')+R(220,145,36,55);
const bowl=(f)=>table(260)+f+'<path d="M205 55Q185 125 225 115H295Q335 120 315 55Z" fill="#9ed8ee40" stroke="#d8f2ff" stroke-width="3"/>';
const sink=R(180,70,150,26,'#e9eef0',8)+R(245,96,20,30,'#aab4b8')+'<path d="M255 70V45h25v10" fill="none" stroke="#c9d1d4" stroke-width="7"/>';
const W2={
in:()=>bowl(M(fish,260,85)),into:()=>bowl(M(fish,260,85,80,170,110)),
on:()=>house+M(cat,240,90),onto:()=>house+M(cat,240,90,70,182,90),
beside:()=>chair(230)+M(man,320,180),besides:()=>table(240)+R(175,104,60,12,'#285e68')+M('<ellipse rx="30" ry="12" fill="#c8a06a"/><circle cx="-10" r="4" fill="#7d2d3d"/><circle cx="6" cy="-3" r="4" fill="#285e68"/>',290,104),
between:()=>sh(160,20)+R(150,80,20,120)+sh(320,20)+R(310,80,20,120)+M(ball,240,182),
among:()=>[90,150,340,400].map((x,i)=>`<g transform="translate(${x} ${i%2?176:182})" opacity=".75">${man}</g>`).join('')+M(man,240,180)+[195,292].map(x=>`<g transform="translate(${x} 180)">${man}</g>`).join(''),
above:()=>table(240)+lamp(240,30),over:()=>table(240)+M(P('M135 150V112h210v38l-28-20H163z','#7d2d3d'),0,0),
below:()=>sink+sh(255,35)+M(P('M-28-30h56l-7 50h-42z','#607078'),255,180),
under:()=>M('<circle cy="-25" r="17" fill="#d9a57c"/>'+P('M-22-5h44v35h50v18h-94z','#2f5f8f'),210,130)+R(90,130,300,70,'#3b9ac4a8',0),
shelf:()=>R(150,110,180,12)+P("M165 122h8v32zM307 122h8l-8 32z","#6d4426")+books(200).replace(/201/,"110").replace(/y="(1[3-5]0)"/g,(m,y)=>`y="${y-90}"`)+sh(240,30)+M(ball,240,182),
across:()=>P('M180 200l30-60h60l30 60z','#444b55')+P('M180 200h120v40H180z','#444b55')+M(man,400,180,70,180),
through:()=>[150,250,340].map(x=>P(`M${x-40} 165l40-120 40 120z`,'#245c43')).join('')+M(man,420,180,50,180)+[200,300].map(x=>R(x-5,150,10,50,'#6d4426')+P(`M${x-32} 160l32-95 32 95z`,'#2f7652')).join('')};
const old=scene;scene=w=>W2[w]?room(W2[w](),'Illustration of '+w):old(w);
/* Atlas pictures */
const boxS=(ballAt,behind)=>boxB(240)+(behind?ballAt:'')+boxF(240)+(behind?'':ballAt),B=(...a)=>M(ball,...a);
const AT={on:()=>table(240)+B(240,98),under:()=>table(240)+B(240,182),above:()=>table(240)+B(240,50),in:()=>boxB(240)+B(240,128)+boxF(240),
beside:()=>boxS(B(340,182)),behind:()=>boxB(240)+B(285,112)+boxF(240),'in front of':()=>boxS(B(215,190)),outside:()=>boxS(B(370,182)),against:()=>boxS(B(172,182)),
between:W2.between,among:W2.among,through:W2.through,across:W2.across,into:()=>boxB(240)+B(240,128,80,182,90)+boxF(240),
onto:()=>table(240)+B(240,98,70,182,80),towards:()=>chair(340)+B(250,182,70,182),from:()=>chair(100)+B(360,182,170,182),off:()=>table(200)+B(370,182,220,98,50),
'out of':()=>boxS(B(380,182,240,128,90)),up:()=>table(330)+B(150,50,150,182),down:()=>table(330)+B(150,182,150,50),past:()=>chair(240)+B(410,182,60,182),along:()=>R(40,190,400,10)+B(390,172,80,172),around:()=>chair(240)+B(340,182,140,182,120)};
Object.entries({underneath:'under',beneath:'under',below:'under',over:'above',near:'beside','next to':'beside','close to':'beside',by:'beside',inside:'in',toward:'towards',to:'towards',out:'out of',round:'around'}).forEach(([a,b])=>AT[a]=AT[b]);
const small0=small;small=(w,l)=>AT[w]?room(AT[w](),l||w,l||w,'atlas'):small0(w,l);
/* Page 3: place, time, direction */
const s3=S[2][2];S[2][2]=e=>{s3(e);picker($('.l',e),['Place','Time','Direction'],(i,o)=>{
 const clock='<circle cx="140" cy="105" r="70" fill="#f8f0dc" stroke="url(#brass)" stroke-width="10"/><path d="M140 105V55M140 105H175" stroke="#222" stroke-width="6"/>'+[0,1,2,3,4,5,6,7,8,9,10,11].map(n=>`<path d="M140 43v8" stroke="#222" stroke-width="3" transform="rotate(${n*30} 140 105)"/>`).join('');
 const cal=R(270,45,140,130,'#f8f0dc',6)+R(270,45,140,32,'#8e1f24',6)+'<text x="340" y="68" text-anchor="middle" style="fill:#fff">October</text><text x="340" y="140" text-anchor="middle" style="fill:#222;font-size:48px">12</text>';
 o.innerHTML=[room(table(240)+lamp(240,20)+R(180,104,70,12,'#285e68')+M(ball,300,182),'A lamp above a table, a book on it and a ball under it','book on · ball under · lamp above'),room(clock+cal,'A clock at three and a calendar','at 3 o’clock · on 12 October'),room(R(360,100,90,100,'#d9c6a0')+P('M350 104l55-44 55 44z','#8e3b32')+R(392,150,26,50)+M(man,320,180,60,180),'A student walking towards a school','She walked towards the school.')][i]+['<p><b>in, on, under, above, beside, between, among</b></p>','<p><b>at</b> 9 a.m., <b>on</b> Monday, <b>in</b> October, <b>since</b> 2020, <b>for</b> two hours, <b>during</b> class</p>','<p><b>to, into, onto, across, through, towards, from</b></p>'][i]})};
/* Page 6: picture each sentence */
const s6=S[5][2];S[5][2]=e=>{s6(e);const w=$('.words',e),d=document.createElement('div');d.className='mini';w.before(d);const draw=i=>d.innerHTML=[room(table(240)+R(205,102,70,14,'#285e68'),'A book on a table'),room(chair(240)+M(cat,225,182),'A cat under a chair'),room(R(360,100,90,100,'#d9c6a0')+P('M350 104l55-44 55 44z','#8e3b32')+M(man,320,180,60,180),'A girl walking to school')][i];$$('.sn button',e).forEach((b,i)=>b.addEventListener('click',()=>draw(i)));draw(0)};
/* Page 7: place it, spot it, match it */
const s7=S[6][2];S[6][2]=e=>{s7(e);$('.practice',e).insertAdjacentHTML('afterend','<div class="card lab"><div class="row lm"></div><div class="lb"></div><p class="lf" role="status"></p></div>');const lm=$('.lm',e),lb=$('.lb',e),lf=$('.lf',e);
 const say=(ok,t)=>lf.textContent=(ok?'✓ Correct. ':'✗ Try again. ')+t;lm.innerHTML=btns(['Place the ball','Spot the mistake','Match the meaning']);
 press(lm,m=>{lf.textContent='';if(m===0){let t=0;const Z=[['under',240,182],['on',225,114],['beside',120,182]];
   const ask=()=>{lf.textContent='';lb.innerHTML=`<h3>Put the ball <b>${Z[t][0]}</b> the chair.</h3><p>Drag it, or use the buttons.</p>${room(chair(240)+`<g class="drag" transform="translate(400 182)" style="cursor:grab;touch-action:none">${ball}</g>`,'A chair and a movable ball')}<div class="row">${btns(Z.map(z=>z[0]+' the chair'))}<button class="rz">Reset</button><button class="nx">Next task</button></div>`;
    const svgEl=$('svg',lb),d=$('.drag',lb),H=[400,182];let pos=H.slice(),off=null;
    svgEl.style.touchAction='none';d.setAttribute('tabindex',0);d.setAttribute('role','button');d.setAttribute('aria-label','Ball. Move with arrow keys, press Enter to drop.');
    const set=(x,y)=>{pos=[Math.max(18,Math.min(462,x)),Math.max(18,Math.min(182,y))];d.setAttribute('transform',`translate(${pos[0]} ${pos[1]})`)};
    /* seat spans x 198-282, its top is y 132; floor contact is y 182 */
    const rel=([x,y])=>x>=200&&x<=272&&y>=90&&y<=140?'on':x>=215&&x<=265&&y>150?'under':y>150&&((x>=110&&x<=185)||(x>=295&&x<=370))?'beside':'';
    const check=()=>{const r=rel(pos);if(r==='on')set(pos[0],114);else if(r)set(pos[0],182);say(r===Z[t][0],r?`The ball is ${r} the chair.`:'Place the ball on, under or beside the chair.')};
    $$('.row button:not(.nx):not(.rz)',lb).forEach((b,i)=>b.onclick=()=>{set(Z[i][1],Z[i][2]);check()});
    $('.nx',lb).onclick=()=>{t=(t+1)%3;ask()};$('.rz',lb).onclick=()=>{off=null;set(...H);lf.textContent=''};
    const pt=v=>new DOMPoint(v.clientX,v.clientY).matrixTransform(svgEl.getScreenCTM().inverse());
    d.onpointerdown=v=>{v.preventDefault();const p=pt(v);off=[pos[0]-p.x,pos[1]-p.y];d.setPointerCapture(v.pointerId)};
    d.onpointermove=v=>{if(!off)return;const p=pt(v);set(p.x+off[0],p.y+off[1]);d.style.filter=rel(pos)?'drop-shadow(0 0 7px #ffd56a)':''};
    d.onpointerup=()=>{if(!off)return;off=null;d.style.filter='';check()};
    d.onpointercancel=d.onlostpointercapture=()=>{off=null;d.style.filter=''};
    d.onkeydown=v=>{const k={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[v.key];if(k){v.preventDefault();v.stopPropagation();set(pos[0]+k[0],pos[1]+k[1])}else if(v.key==='Enter'){v.preventDefault();check()}}};ask()}
  else if(m===1){const O=['We arrived at school.','Let us discuss about the plan.','She has lived here for three years.'];lb.innerHTML='<h3>Which sentence is incorrect?</h3>'+O.map(x=>`<button style="display:block;margin:.4rem 0">${x}</button>`).join('');$$('button',lb).forEach((b,i)=>b.onclick=()=>say(i===1,i===1?'Say “discuss the plan”, with no preposition.':'That sentence is correct.'))}
  else{const K=['starting point','length of time','movement to inside'],Q=[['Since 2023.',0],['Into the box.',2],['For two hours.',1]];lb.innerHTML='<h3>Match each example to its meaning.</h3>'+Q.map(q=>`<p><label>${q[0]} <select><option value="">Choose…</option>${K.map((k,i)=>`<option value="${i}">${k}</option>`).join('')}</select></label></p>`).join('')+'<button class="ck">Check answers</button> <button class="rs">Retry</button>';
   $('.ck',lb).onclick=()=>{const n=$$('select',lb).filter((s,i)=>s.value==Q[i][1]&&s.value!=='').length;say(n===3,n+' of 3 matched.')};$('.rs',lb).onclick=()=>{$$('select',lb).forEach(s=>s.value='');lf.textContent=''}}});$('button',lm).click()};
/* Relationship motion: finite, and removed with its picture */
new MutationObserver(()=>$$('#stage svg.v:not([data-p])').forEach(s=>{s.dataset.p=1;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;$$('[data-f]',s).forEach(g=>{const [x,y,l]=g.dataset.f.split(' ').map(Number);g.animate([{translate:`${x}px ${y}px`},{translate:`${x/2}px ${Math.min(y,0)/2+Math.max(y,0)/2-l}px`},{translate:'0px 0px'}],{duration:l||x?1400:700,delay:650,easing:'cubic-bezier(.65,0,.35,1)',fill:'backwards'})})})).observe($('#stage'),{childList:true,subtree:true});
})();

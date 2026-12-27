/* Art-directed motion layer. Everything is event-driven: no idle loops. */
let busy=false;
const veil=$('#veil'),stage=$('#stage');
veil.innerHTML='<div class="vt"><span></span><b></b><i></i></div>';
const label=n=>{$('.vt span',veil).textContent=n+1;$('.vt b',veil).textContent=S[n][0]};
/* Entrances use the Web Animations API with explicit end states, so nothing can stay hidden afterwards */
const EASE={'expo.inOut':'cubic-bezier(.76,0,.24,1)','power4.inOut':'cubic-bezier(.76,0,.24,1)','power3.inOut':'cubic-bezier(.65,0,.35,1)','power4.in':'cubic-bezier(.6,0,.9,.4)'};
const from=(t,{x=0,y=0,scale,rotation,autoAlpha,clipPath,duration=.8,delay=0,stagger=0,ease})=>[].concat(t).filter(Boolean).forEach((el,i)=>{
 const a={},z={};
 if(x||y){a.translate=`${x}px ${y}px`;z.translate='0px 0px'}
 if(scale){a.scale=scale;z.scale=1}
 if(rotation){a.rotate=rotation+'deg';z.rotate='0deg'}
 if(autoAlpha!==undefined)a.opacity=autoAlpha;
 if(clipPath){a.clipPath=clipPath;z.clipPath=clipPath.startsWith('circle')?'circle(75% at 50% 50%)':'inset(0% 0% 0% 0%)'}
 el.animate([a,z],{duration:duration*1000,delay:(delay+i*stagger)*1000,easing:EASE[ease]||'cubic-bezier(.16,1,.3,1)',fill:'backwards'})});
const mask={clipPath:'inset(0 0 100% 0)',y:28};
function choreograph(){if(!G())return;
 const q=s=>$$(s,stage);
 from(q('h1,h2,.quote'),{...mask,duration:1,stagger:.1});
 from(q(':scope>small,.cover small'),{x:-24,autoAlpha:0});
 from(q('.cover p,.cover .begin'),{y:18,autoAlpha:0,stagger:.09,delay:.35});
 from(q('.art'),{clipPath:'inset(100% 0 0 0)',duration:1.3,ease:'expo.inOut'});
 from(q('.art svg'),{scale:1.18,duration:1.8,ease:'power3.out'});
 from(q('.card,.tb:not(.tb .tb)'),{clipPath:'inset(0 100% 0 0)',x:-18,duration:1,stagger:.14,delay:.55,ease:'power4.inOut'});
 from(q('.row>button,.words button'),{y:12,autoAlpha:0,stagger:.035,delay:.55,duration:.45});
 from(q('tr'),{x:30,autoAlpha:0,stagger:.08,delay:.4});
 q('svg .draw').forEach((p,i)=>{if(!p.getTotalLength)return;const n=p.getTotalLength();gsap.fromTo(p,{strokeDasharray:n,strokeDashoffset:n},{strokeDashoffset:0,duration:1.2,delay:.4+i*.05,ease:'power2.inOut',clearProps:'strokeDasharray,strokeDashoffset'})})}
/* Chapter turn: a bound leaf sweeps across, names the chapter, then lifts away */
go=function(n){if(n<0||n>7||n===cur)return;const d=n>cur?1:-1;cur=n;sync();tl&&tl.kill();window.speechSynthesis&&speechSynthesis.cancel();
 if(!G())return render(n);
 busy=true;label(n);const hid=d>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)',out=d>0?'inset(0 100% 0 0)':'inset(0 0 0 100%)';
 tl=gsap.timeline().set(veil,{scaleX:1,clipPath:hid})
 .to(stage,{x:-50*d,autoAlpha:.25,duration:.45,ease:'power3.in'},0)
 .to(veil,{clipPath:'inset(0 0% 0 0%)',duration:.55,ease:'expo.inOut'},0)
 .fromTo('.vt>*',{y:30,autoAlpha:0},{y:0,autoAlpha:1,stagger:.06,duration:.35,ease:'power3.out'},.3)
 .add(()=>{render(n);gsap.set(stage,{clearProps:'all'})},.7)
 .to(veil,{clipPath:out,duration:.6,ease:'expo.inOut'},.85)
 .add(()=>{choreograph();busy=false},1.05)
 .set(veil,{scaleX:0})};
/* Content that changes inside a slide: tabs, pictures, quiz questions, feedback */
new MutationObserver(list=>{if(busy||!G())return;new Set(list.map(m=>m.target)).forEach(t=>{
 if(t.matches('[role=tabpanel]')&&!$('.quiz',t))from([...t.children],{x:22,autoAlpha:0,stagger:.07,duration:.55});
 $$('.opts button',t).forEach((b,i)=>from(b,{clipPath:'inset(0 100% 0 0)',x:-14,delay:.1+i*.08,duration:.6}));
 if($('.quiz',t))from($('.quiz h3',t),mask);
 if(t.matches('.fb'))from($('.stamp',t),{scale:1.5,rotation:-5,autoAlpha:0,ease:'power4.in',duration:.3});
 if(t.matches('.out,.st,.mp'))from($('svg',t),{clipPath:'circle(0% at 50% 50%)',scale:1.06,duration:1,ease:'power3.inOut'});
})}).observe(stage,{childList:true,subtree:true});
/* Cover parallax, pointer driven */
stage.addEventListener('pointermove',e=>{const a=e.target.closest('.art');if(!a||!G())return;const r=a.getBoundingClientRect();
 gsap.to($('svg',a),{x:(e.clientX-r.left-r.width/2)*-.025,y:(e.clientY-r.top-r.height/2)*-.025,duration:.8,overwrite:'auto'})});
/* Chapter drawer: staggered contents, focus returns to opener */
const drawer0=drawer;let opener;
drawer=o=>{const was=document.body.classList.contains('open');if(o&&!was)opener=document.activeElement;drawer0(o);
 if(o&&G())from($$('#list button,#tools>*'),{x:-28,autoAlpha:0,stagger:.035,duration:.5});if(o)setTimeout(()=>$('#tg').focus(),80);else if(was)opener&&opener.focus()};
/* Content Studio: top-right close, outside click, animated exit */
D.insertAdjacentHTML('afterbegin','<div class="xbar"><button class="x" aria-label="Close Content Studio">×</button></div>');
let closing=false;
const shut=()=>{if(closing||!D.open)return;const done=()=>{closing=false;D.close()};
 if(!G())return done();closing=true;D.animate({opacity:0,translate:'0 24px'},{duration:220,easing:'ease-in'}).onfinish=done};
$('.x',D).onclick=$('.cl',D).onclick=shut;
D.addEventListener('cancel',e=>{e.preventDefault();shut()});
let down;D.addEventListener('pointerdown',e=>down=e.target);
D.addEventListener('click',e=>{const r=D.getBoundingClientRect();if(e.target===D&&down===D&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))shut()});
D.addEventListener('close',()=>(document.body.classList.contains('open')?sb:$('#tg')).focus());
const open0=sb.onclick;sb.onclick=()=>{open0();if(G())D.animate([{opacity:0,translate:'0 36px'},{opacity:1,translate:'0 0'}],{duration:550,easing:'cubic-bezier(.16,1,.3,1)'})};
/* Presenter notes */
const notes=$('#notes'),shutNotes=()=>{const f=()=>{notes.hidden=true;gsap&&gsap.set(notes,{clearProps:'all'});(document.body.classList.contains('open')?$('#nt'):$('#tg')).focus()};G()?gsap.to(notes,{x:30,autoAlpha:0,duration:.25,onComplete:f}):(notes.hidden=true,$('#nt').focus())};
$('.x',notes).onclick=shutNotes;
$('#nt').onclick=()=>{if(!notes.hidden)return shutNotes();notes.hidden=false;if(G())from(notes,{x:40,autoAlpha:0})};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!notes.hidden&&!D.open)shutNotes()},true);
/* Opening */
if(G()){busy=true;label(cur);gsap.timeline().set(veil,{scaleX:1,clipPath:'inset(0 0% 0 0%)'}).from('.vt>*',{y:24,autoAlpha:0,stagger:.1,duration:.5})
 .to(veil,{clipPath:'inset(0 0 100% 0)',duration:.8,ease:'expo.inOut'},'+=.25').add(()=>{choreograph();busy=false},'-=.45').set(veil,{scaleX:0})}
/* Reading font for explanations and examples */
const FONTS={'':'Default',"Georgia,'Times New Roman',serif":'Georgia',"Verdana,'DejaVu Sans',sans-serif":'Verdana',"'Trebuchet MS','Segoe UI',sans-serif":'Trebuchet',"'Palatino Linotype',Palatino,serif":'Palatino'};
$('#sh').insertAdjacentHTML('afterend',`<p><label>Reading font <select id="rf">${Object.entries(FONTS).map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></label> <button type="button" id="rr">Reset font</button></p>`);
const rf=$('#rf'),setFont=v=>{rf.value=v;v?document.documentElement.style.setProperty('--read',v):document.documentElement.style.removeProperty('--read');try{localStorage.setItem('readfont',v)}catch{}};
rf.onchange=()=>setFont(rf.value);$('#rr').onclick=()=>setFont('');try{setFont(localStorage.getItem('readfont')||'')}catch{}

let tl,cur=0;
function anim(el){if(!G())return;$$('.mover',el).forEach(m=>gsap.from(m,{x:-35,duration:.8}))}
function render(n){const m=$('#stage');gsap_kill(m);m.dataset.s=n+1;m.innerHTML=n?`<small>Chapter ${n+1} of 8</small><h2>${S[n][0]}</h2>`:'';S[n][2](m);m.scrollTop=0}
const gsap_kill=m=>window.gsap&&gsap.killTweensOf([m,...$$('*',m)]);
function sync(){$('.num').textContent=cur+1;$('.track i').style.height=(cur+1)*12.5+'%';$('#where').textContent=`${cur+1} / 8  ${S[cur][0]}`;$('#nbody').innerHTML=`<b>Presenter notes</b><p>${S[cur][1]}</p>`;$('#prev').disabled=!cur;$('#next').disabled=cur===7;
 $$('#list button').forEach((b,i)=>i===cur?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));mark()}
function mark(){const b=$$('#list button')[cur],k=$('#mark');k.style.height=b.offsetHeight+'px';k.style.transform=`translateY(${b.offsetTop}px)`}
function go(n){if(n<0||n>7||n===cur)return;const d=n>cur?1:-1;cur=n;sync();tl&&tl.kill();const m=$('#stage'),v=$('#veil');window.speechSynthesis&&speechSynthesis.cancel();
 if(!G()){render(n);return}gsap.set(m,{clearProps:'opacity,transform'});v.style.background=['#172038','#14595f','#6e1f2e'][n%3];
 tl=gsap.timeline().set(v,{scaleX:0,transformOrigin:d>0?'right':'left'}).to(v,{scaleX:1,duration:.28,ease:'power3.in'}).add(()=>render(n)).set(v,{transformOrigin:d>0?'left':'right'}).to(v,{scaleX:0,duration:.3,ease:'power3.out'})
 .add(()=>{const h=$$('#stage>h2,.quote',m),a=$$('#stage>.split,#stage>div,.art',m);h.length&&gsap.from(h,{opacity:0,y:16,duration:.2,clearProps:'all'});a.length&&gsap.from(a,{opacity:0,duration:.2,delay:.1,clearProps:'opacity'})},'-=.1')}
let drawer=o=>{document.body.classList.toggle('open',o);$$('[data-rail]').forEach(b=>b.setAttribute('aria-expanded',o));$('#tg').textContent=o?'×':'»';$('#tg').setAttribute('aria-label',o?'Close chapters':'Open chapters');o&&setTimeout(mark,60)};
S.forEach((s,i)=>{const b=document.createElement('button');b.textContent=`${i+1}. ${s[0]}`;b.onclick=()=>{drawer(false);go(i)};$('#list').append(b)});
$$('[data-rail]').forEach(b=>b.onclick=()=>drawer(!document.body.classList.contains('open')));$('.scrim').onclick=()=>drawer(false);
$('#prev').onclick=()=>go(cur-1);$('#next').onclick=()=>go(cur+1);$('#nt').onclick=()=>$('#notes').hidden^=1;
$('#fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
addEventListener('keydown',e=>{if(e.key==='Escape')return drawer(false);if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||$('#studio').open)return;if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
const th=$('#theme');th.value=store.get('theme')||'';th.onchange=()=>{document.documentElement.dataset.theme=th.value;store.set('theme',th.value)};th.onchange();
/* Content Studio */
const KEY='atlasContent',baseW=W.length,baseQ=Q.length,esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/\|/g,'/');
const valid=x=>x&&x.slide>=0&&x.slide<8&&(x.type==='text'?x.text&&x.tab>=0&&x.tab<3:x.type==='word'?x.word&&x.mean:x.type==='quiz'&&x.q&&x.right&&x.others&&x.why);
let items=[];try{items=JSON.parse(store.get(KEY)||'[]').filter(valid)}catch(e){}
const asQ=x=>[esc(x.q),[x.right,...String(x.others).split('\n').filter(s=>s.trim())].map(esc).join('|'),esc(x.why)];
const apply=()=>{W.length=baseW;Q.length=baseQ;items.forEach(x=>{if(x.type==='word')W.push([x.word.toLowerCase(),x.mean,x.example,x.ipa].map(esc));if(x.type==='quiz'&&x.slide===7)Q.push(asQ(x))})};
const tabs0=tabs;tabs=(el,d)=>tabs0(el,d.map((v,i)=>i<3?v+items.filter(x=>x.type==='text'&&x.slide===cur&&x.tab===i).map(x=>`<br><br>${esc(x.text).replace(/\n/g,'<br>')}`).join(''):v));
const quiz0=quiz;quiz=(el,list,game)=>{if(!game)list=list.concat(items.filter(x=>x.type==='quiz'&&x.slide===cur).map(asQ));quiz0(el,list,game)};
const fld=(k,name,label,area)=>`<label data-k="${k}">${label}${area?`<textarea rows="3" name="${name}"></textarea>`:`<input name="${name}">`}</label>`;
document.body.insertAdjacentHTML('beforeend',`<dialog id="studio" aria-labelledby="sh"><h2 id="sh">Content Studio</h2><p>Your additions are saved in this browser only. They are not published to other visitors. Use Export to back them up.</p><div class="sg">
<label>Kind<select name="type"><option value="text">Explanation, example or note</option><option value="word">Vocabulary word (slide 4 atlas)</option><option value="quiz">Quiz question</option></select></label>
<label data-k="text quiz">Slide<select name="slide">${S.map((s,i)=>`<option value="${i}">${i+1}. ${s[0]}</option>`).join('')}</select></label>
<label data-k="text">Tab<select name="tab"><option value="0">Definition</option><option value="1">Examples</option><option value="2">Extra information</option></select></label>
${fld('text','text','Text',1)}${fld('word','word','Word')}${fld('word','mean','Meanings (separate with ;)')}${fld('word','example','Example')}${fld('word','ipa','Phonetic transcription')}${fld('quiz','q','Question')}${fld('quiz','right','Correct answer')}${fld('quiz','others','Wrong answers (one per line)',1)}${fld('quiz','why','Explanation')}</div>
<div class="row"><button class="pv">Preview</button><button class="sv">Save</button><button class="cl">Close</button></div><div class="out" aria-live="polite"></div><ul></ul>
<div class="row"><button class="ex">Export JSON</button><label>Import JSON <input type="file" accept=".json"></label><button class="rs">Reset my content</button></div></dialog>`);
const D=$('#studio'),F=k=>$(`[name=${k}]`,D),out=$('.out',D),names=['type','slide','tab','text','word','mean','example','ipa','q','right','others','why'];let edit=null;
const show=()=>$$('[data-k]',D).forEach(l=>l.hidden=!l.dataset.k.includes(F('type').value));F('type').onchange=show;
const read=()=>{const x={id:edit||Date.now()+Math.random()};names.forEach(k=>x[k]=F(k).value.trim());x.slide=x.type==='word'?3:+x.slide;x.tab=+x.tab;return x};
const title=x=>esc(x.type==='word'?x.word:x.type==='quiz'?x.q:x.text.slice(0,60));
const clear=()=>{edit=null;names.slice(3).forEach(k=>F(k).value='')};
const draw=()=>{$('ul',D).innerHTML=items.map((x,i)=>`<li>Slide ${x.slide+1}, ${x.type}: ${title(x)} <button data-e="${i}">Edit</button> <button data-d="${i}">Delete</button></li>`).join('')||'<li>Nothing added yet.</li>';
 $$('[data-e]',D).forEach(b=>b.onclick=()=>{const x=items[b.dataset.e];edit=x.id;names.forEach(k=>F(k).value=x[k]??'');show();F('type').focus()});
 $$('[data-d]',D).forEach(b=>b.onclick=()=>{if(confirm('Delete this item?')){items.splice(b.dataset.d,1);clear();commit('Deleted.')}})};
const commit=msg=>{const s=JSON.stringify(items);store.set(KEY,s);apply();draw();render(cur);out.textContent=store.get(KEY)===s?msg:'This browser blocked saving. Export your content to keep it.'};
$('.pv',D).onclick=()=>{const x=read();out.innerHTML=!valid(x)?'Fill in the required fields first.':x.type==='word'?`<h3>${esc(x.word)} <small>${esc(x.ipa)}</small></h3><p>${esc(x.mean)}</p><p><i>${esc(x.example)}</i></p>`:x.type==='quiz'?`<h3>${esc(x.q)}</h3><p>Correct: ${esc(x.right)}<br>Other: ${esc(x.others)}<br>${esc(x.why)}</p>`:`<p>${esc(x.text)}</p>`};
$('.sv',D).onclick=()=>{const x=read();if(!valid(x))return out.textContent='Fill in the required fields first.';const i=items.findIndex(y=>y.id===x.id);i<0?items.push(x):items[i]=x;clear();commit('Saved.')};
$('.cl',D).onclick=()=>D.close();D.onkeydown=e=>e.stopPropagation();
$('.ex',D).onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(items,null,2)],{type:'application/json'}));a.download='atlas-content.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('[type=file]',D).onchange=async e=>{try{const a=JSON.parse(await e.target.files[0].text());if(!a.every(x=>valid(x)&&names.every(k=>['string','number','undefined'].includes(typeof x[k]))))throw 0;items=[...items.filter(y=>!a.some(x=>x.id===y.id)),...a];commit('Imported.')}catch(err){out.textContent='That file is not a valid atlas content export.'}e.target.value=''};
$('.rs',D).onclick=()=>{if(confirm('Remove all the content you added? The original lesson stays.')){items=[];clear();commit('Reset.')}};
const sb=document.createElement('button');sb.textContent='Content Studio';sb.onclick=()=>{draw();show();D.showModal()};$('#tools').append(sb);
apply();

cur=+(location.hash.match(/^#s([1-8])$/)||[0,1])[1]-1;sync();render(cur);
$('#atlas').onclick=e=>e.currentTarget.href='index2.html?from='+(cur+1);


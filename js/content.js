const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const G=()=>window.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const btns=a=>a.map((x,i)=>`<button data-i="${i}">${x}</button>`).join('');
const svg=(b,label,v='0 0 400 280')=>`<svg viewBox="${v}" role="img" aria-label="${label}">${b}</svg>`;
function press(el,fn){const b=$$('button',el);b.forEach((x,i)=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));fn(i)})}

/* art */
const book=(x,y)=>`<g transform="translate(${x} ${y})"><path class="r draw" d="M0 8Q30-6 55 8Q80-6 110 8V34Q80 22 55 34Q30 22 0 34Z"/><path class="p" d="M6 5Q30-5 55 8Q80-5 104 5V27Q80 18 55 29Q30 18 6 27Z"/><path d="M55 8V29M14 11q18-5 32 2M14 18q18-5 32 2M65 13q16-7 30-2M65 20q16-7 30-2"/></g>`;
const clock=(x,y)=>`<g transform="translate(${x} ${y})"><circle class="g" r="42"/><circle class="p" r="34"/><path d="M0-32v6M32 0h-6M0 32v-6M-32 0h6"/><path class="hand" d="M0 0V-27"/><path class="ar" d="M0 0H18"/><circle r="3"/></g>`;
const school=(x,y)=>`<g transform="translate(${x} ${y})"><path class="p draw" d="M0 45H130V130H0Z"/><path class="r draw" d="M-10 48L65 0L140 48Z"/><circle class="g" cx="65" cy="30" r="10"/><path class="t" d="M50 130V92q15-20 30 0V130"/><path class="t" d="M14 62h20v24H14zM96 62h20v24H96zM14 100h20v20H14zM96 100h20v20H96z"/><path d="M24 62v24M106 62v24M0 52h130"/></g>`;
const desk=`<path class="g draw" d="M20 190H190L200 204H10Z"/><path d="M28 204V262M182 204V262M28 235H182"/>`;
const floor=`<path d="M5 263H395M20 270h50M150 272h80M300 269h60"/>`;
const box=`<path class="g draw" d="M125 160H235V240H125Z"/><path d="M137 160V240M223 160V240M137 172L223 228M223 172L137 228M125 160l14-16h110l-14 16M235 240l14-16v-80"/>`;
const cat=`<path d="M22 20q28 0 18-32"/><ellipse class="r" cx="0" cy="12" rx="24" ry="18"/><path class="r" d="M-18-12L-20-36L-7-27H7L20-36L18-12Q0 8-18-12Z"/><path d="M-9-15h1M9-15h1M-3-8l3 3 3-3M-12-7l-18-2M12-7l18-2M-12 30h8M5 30h8"/>`;
const hero=svg(`${floor}${desk}${book(50,155)}${clock(100,75)}${school(245,133)}<path class="ar draw" d="M165 120Q215 65 285 112m-18-3l18 3-6-17"/>`,'A book on a desk, a clock, a school and an arrow towards it');
const room=svg(`${floor}<path class="t draw" d="M30 30h90v80H30zM75 30v80M30 70h90"/>${desk}${book(45,155)}<path class="g" d="M280 40h70l-14 34h-42z"/><path d="M315 10v30"/>${box.replace(/draw/,'')}<g transform="translate(300 232)">${cat}</g><text x="50" y="140">book on desk</text><text x="255" y="100">lamp above cat</text>`,'Room with a book on a desk, a lamp above a cat and a crate between them');
const time=svg(`${clock(95,110)}<g transform="translate(200 45)"><path class="p draw" d="M0 0h170v160H0z"/><path class="r" d="M0 0h170v34H0z"/><path d="M0 66h170M0 98h170M0 130h170M34 34v126M68 34v126M102 34v126M136 34v126"/><circle class="ar" cx="51" cy="82" r="13"/><text x="50" y="23">October</text></g><text x="65" y="195">at 9 a.m.</text><text x="215" y="235">on Monday, in October</text>`,'A clock and an October calendar');
const travel=svg(`<path class="t" d="M75 225q70-25 150 0v50H75z"/><path class="g draw" d="M10 215h65q75-75 150 0h55v20h-55q-75-65-150 0H10z"/><path d="M75 215q75-95 150 0M112 180v35M150 166v34M188 180v35"/><path class="n draw" d="M255 235q10-180 140-150v150z"/><path style="fill:var(--ink)" d="M285 235v-40q30-45 60 0v40z"/><g class="mover"><circle class="p" cx="25" cy="175" r="10"/><path class="r" d="M15 188h20l6 25H9z"/><path d="M18 213v17M32 213v17M40 190l8 40"/></g><text x="90" y="145">across the bridge</text><text x="275" y="75">into the tunnel</text>`,'A traveller crosses a bridge towards a tunnel');
/* cat scene: where the ball/cat sits for comparisons and atlas */
const dia=(a,b,move)=>`<path class="g" d="M70 100h80v60H70z"/><path d="M70 100l15-15h80l-15 15m15-15v60l-15 15M20 162h200"/><g class="${move?'mover':''}"><circle class="r" cx="${a}" cy="${b}" r="14"/></g>${move?`<path class="ar draw" d="${move}"/>`:''}`;
const pos={on:[110,72],in:[110,118],under:[110,185],above:[110,40],beside:[195,145],below:[110,190],over:[115,45],beneath:[110,185],underneath:[110,185],behind:[165,82],near:[195,145],'next to':[167,145],'close to':[180,145],'in front of':[100,152],inside:[110,125],outside:[200,120],by:[190,145],against:[164,145],between:[110,72],among:[110,125]};
const moves={into:'M20 60Q70 40 105 110',onto:'M20 110Q50 30 105 68',across:'M20 70H210',through:'M20 130H210',towards:'M15 145H55',toward:'M15 145H55',to:'M15 145H60',from:'M165 130H215',off:'M115 70Q170 50 200 130','out of':'M115 115Q170 90 200 140',out:'M115 115H215',up:'M180 155V40',down:'M180 40V155',past:'M15 60H215',along:'M25 72H190',around:'M40 120C40 20 200 20 190 130S60 190 40 120',round:'M40 120C40 20 200 20 190 130S60 190 40 120'};
const small=(w,l)=>{const m=moves[w];let p=pos[w]||(m?m.slice(1).split(/[ QHVC]/).map(Number):null);
 if(!p)return svg(`<g transform="translate(60 80)">${book(0,0)}</g><text x="120" y="160" text-anchor="middle">${l||w}</text>`,w,'0 0 240 200');
 return svg(dia(p[0],p[1]||(m.includes('H')?+m.match(/M\d+ (\d+)/)[1]:100),m)+`<text x="120" y="195" text-anchor="middle">${l||w}</text>`,l||w,'0 0 240 205')};

/* words: word|meanings (;)|example|IPA */
const W=`about|approximately; on the subject of|There are about 50 tourists. This story is about heroes.|əˈbaʊt
above|higher than; earlier on a page|The plane flew above the clouds. See the heading above.|əˈbʌv
across|from one side to the other; on the other side of|He walked across the road. The bank is across the road.|əˈkrɒs
after|following; later in time; later in a series|The cat ran after the dog. Meet me after 5 p.m. B comes after A.
against|touching or supported by; in opposition to|She leaned against the wall. It is against the law.|əˈɡenst
along|in a line from one point to another|We walked along the road.
amid|surrounded by|She found peace amid chaos.|əˈmɪd
among|in a group|The tiffin was shared among ten students.|əˈmʌŋ
around|in a circle; surrounding; in different parts; in the other direction; approximately|We looked around the hall. She is around five feet tall.|əˈraʊnd
according to|as stated by; in conformity with|According to the forecast, it will rain.|əˈkɔːdɪŋ tuː
apart from|except for; in exclusion of|Everyone attended apart from Adhish.|əˈpɑːt frəm
as|in the role or function of|She works as a teacher.
at|a specific place or time|I'll meet you at the café at five.
before|earlier in time; ahead in position or order|He came here before lunch.|bɪˈfɔː
behind|at the back of|Our office is behind the hospital.|bɪˈhaɪnd
below|lower than; later or lower in a text|The town is 10 feet below sea level. See the footnote below.|bɪˈləʊ
beneath|directly or closely under|The treasure is buried beneath the sand.|bɪˈniːθ
beside|next to|Sapana's house is beside the bridge.|bɪˈsaɪd
besides|in addition to|Besides teaching, she runs a stationery shop.|bɪˈsaɪdz
between|in the middle of two; in a time or series|Share it between Hari and Shyam. C is between B and D.|bɪˈtwiːn
beyond|further than; exceeding|This event is beyond my imagination.|bɪˈjɒnd
by|near; according to; in an oath; measurements; transport; the doer|My house is by the river. I travel by bus. The poem is by Rashmi. The room is 20 by 14 feet.
close to|near|Our house is close to the supermarket.
down|from high to low|The ball rolled down the stairs.
during|throughout or within a period|He worked hard during his service.|ˈdjʊərɪŋ
except|not including|I invited everyone except Madan.|ɪkˈsept
for|purpose; duration|This gift is for you. We waited for two hours.
from|origin or starting point|I'm from New York.
in front of|ahead of; in a forward position|Please stand in front of the stage.
in|location or inclusion|She is in the room.
inside|within; the opposite of outside|Don't go inside the cave.|ˌɪnˈsaɪd
into|movement towards the inside|We go into the castle.
in addition to|as well as; adding something|In addition to cake, there were cookies.
like|similar to|She looks like her sister.
near|close to|Prateet's house is near the police station.
next to|adjacent to|Our house is next to the supermarket.
of|possession, belonging or origin|The colour of the sky is blue.
off|away from; separated from|The cat jumped off the roof.
on|attached to or touching a surface|The book is on the table.
onto|movement to a surface|The cat jumped onto the roof.
opposite to|on the other side from|Our school is opposite to the supermarket.|ˈɒpəzɪt
out|movement from the inside (also an adverb)|She looked out the window.
out of|leaving; from among; material; beyond|The tiger jumped out of the cage. We won two out of three. The child is out of danger.
outside|the opposite of inside|She is waiting outside the room.|ˌaʊtˈsaɪd
over|more than; covering; higher than|It costs over 4000 rupees. Spread a blanket over the bed.
past|moving by; up to and beyond|We walked past the post office.
per|for each|I drove at 70 km per hour.
regarding|concerning; about|I have a question regarding the report.|rɪˈɡɑːdɪŋ
round|in a circle; around|We are sitting round the campfire.
since|from a point in the past until now|I have been waiting since noon.
through|from one side to the other; for a whole period; by means of|Walk through the forest. We slept through the night.|θruː
throughout|in every part of; for a whole period|This language is spoken throughout Nepal.|θruːˈaʊt
to|direction or purpose of movement|I'm going to the store.
till|up to a certain time|Stay till Sunday.
until|up to a certain time|I will stay until Sunday.|ənˈtɪl
toward|in the direction of (British: towards)|I ran toward the house.|təˈwɔːd
under|beneath; less than|He sits under the tree. Under 20 students failed.
underneath|under or beneath something|The treasure is underneath the rock.|ˌʌndəˈniːθ
up|from low to high|We went up the hill.
up to|as far as; depending on|I read up to page 88. The decision is up to you.
with|accompanying; by means of|I'll go with you.
within|inside a boundary; before a time limit|Mark within the circle. Come within an hour.|wɪˈðɪn
without|not having|He came without his phone.|wɪˈðaʊt`.split('\n').map(l=>l.split('|'));

/* quizzes: question, options (first correct), why */
const Q=[
['The keys are ___ the table.','on|at|into','On shows contact with a surface.'],
['The class begins ___ 9 a.m.','at|on|in','Use at for clock times.'],
['We have no class ___ Monday.','on|in|at','Use on for days.'],
['Dashain often falls ___ October.','in|at|on','Use in for months.'],
['He has lived here ___ 2020.','since|for|during','Since gives the starting point.'],
['We waited ___ two hours.','for|since|at','For gives a length of time.'],
['The frog jumped ___ the pond.','into|in|on','Into shows movement to the inside.'],
['Share the sweets ___ the two sisters.','between|among|amid','This textbook rule uses between for two.'],
['___ English, she studies French.','Besides|Beside|Below','Besides means in addition to.'],
['The plane flew ___ the clouds.','above|on|into','Above means higher than, without covering.'],
['Identify the preposition: “Birds sang near our window.”','near|sang|window','Near links the singing to the window.'],
['We walked ___ the bridge to the other bank.','across|among|since','Across means from one side to the other.'],
['The train went ___ the tunnel.','through|on|among','Through goes in one side and out the other.'],
['Everyone came ___ Ram, who was ill.','except|besides|with','Except leaves someone out.'],
['Finish the work ___ a week.','within|since|at','Within means before the limit ends.'],
['___ the report, sales rose.','According to|Apart from|Opposite to','It names the source.']];
const q=(n)=>n.map(i=>Q[i]);
/* tabs: definition, examples, extra, pronunciation words, quiz numbers */
function tabs(el,d){const names=['Definition','Examples','Extra information','Pronunciation','Quick quiz'];
 el.innerHTML=`<div class="row" role="tablist">${names.map(n=>`<button role="tab">${n}</button>`).join('')}</div><div role="tabpanel"></div>`;
 const p=$('[role=tabpanel]',el),b=$$('[role=tab]',el);
 const go=i=>{b.forEach((x,j)=>x.setAttribute('aria-selected',i===j));if(i<3)p.innerHTML=`<p>${d[i]}</p>`;
  else if(i===3){p.innerHTML=d[3].split(',').map(w=>{const x=W.find(a=>a[0]===w);return `<p><b>${w}</b> /${x[3]}/ <button data-say="${w}">Hear</button></p>`}).join('')+'<p><small>British English IPA. Browser voices may vary.</small></p>';
   $$('[data-say]',p).forEach(s=>{if(!window.speechSynthesis)return s.hidden=true;s.onclick=()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s.dataset.say);u.lang='en-GB';speechSynthesis.speak(u)}})}
  else quiz(p,q(d[4]));};
 b.forEach((x,i)=>x.onclick=()=>go(i));go(0)}
const split=(left,d)=>e=>{e.innerHTML+=`<div class="split"><div class="l"></div><div class="tb"></div></div>`;left($('.l',e));tabs($('.tb',e),d)};
function picker(l,names,fn){l.innerHTML=`<div class="row">${btns(names)}</div><div class="out"></div>`;const r=$('.row',l),o=$('.out',l);press(r,i=>{fn(i,o);anim(o)});$('button',r).click()}

const S=[
['Introduction','Open with the quotation. Ask: what changes if “on the table” becomes “under the table”?',split(l=>{l.innerHTML=`<p><i>“A small word can change the meaning of an entire sentence.”</i></p><h1>THE PREPOSITION ATLAS</h1><h3>The Small Words That Connect Meaning</h3>${hero}<button>Begin Lesson</button>`;$('button',l).onclick=()=>go(1)},
['A preposition is a word or group of words showing a relationship between a noun or pronoun and another part of a sentence.','The book is <b>on</b> the table.<br>The class starts <b>at</b> nine.<br>She walked <b>towards</b> the school.','Groups such as <i>in front of</i> also work as prepositions. Some words can be adverbs or conjunctions too: “Come in.” “After we ate, we left.”','about,toward',[0,1,10]])],
['Why prepositions matter','Have a student predict where the cat will go before pressing a button.',split(l=>{const n=['in','on','under','beside','behind','above'],P=[[180,165],[180,130],[180,208],[290,210],[232,155],[180,55]];
 l.innerHTML=`<div class="row">${btns(n)}</div><h3 id="say"></h3>${svg(`${floor}<g id="back"></g><g id="box">${box}</g><g id="cat">${cat}</g>`,'A cat and a crate')}<p>Which sentence matches?</p><div class="row" id="m"></div><p id="mf" role="status"></p>`;
 let now=0;press($('.row',l),i=>{now=i;const c=$('#cat',l),b=$('#box',l),s=c.parentNode;(i===0||i===4)?s.insertBefore(c,b):s.appendChild(c);b.style.transform=`translate(0,${i===2?-75:0}px)`;c.style.transform=`translate(${P[i][0]}px,${P[i][1]}px)`;$('#say',l).textContent=`The cat is ${n[i]} the box.`;$('#mf',l).textContent=''});
 $('#m',l).innerHTML=btns(n.map(x=>x+' the box'));$$('#m button',l).forEach((b,i)=>b.onclick=()=>$('#mf',l).textContent=i===now?'Correct, that matches the picture.':'Look again at the cat and try another.');$('button',l).click()},
['Prepositions express <b>place</b>, <b>time</b>, <b>direction</b> and other <b>relationships</b>, making meaning clear.','Place: <b>in</b> the bag.<br>Time: <b>after</b> school.<br>Direction: <b>to</b> the park.<br>Relationship: a friend <b>of</b> mine.','Changing one word changes the picture: “The cat is <b>on</b> the box” and “The cat is <b>in</b> the box”.','behind,above,beneath',[0,9,11]])],
['Three types','Switch scenes and ask the class for one more sentence about each.',split(l=>picker(l,['Place','Time','Direction'],(i,o)=>{o.innerHTML=[room,time,travel][i]+['<p><b>in, on, under, above, beside, between, among</b></p>','<p><b>at</b> 9 a.m., <b>on</b> Monday, <b>in</b> October, <b>since</b> 2020, <b>for</b> two hours, <b>during</b> class</p>','<p><b>to, into, onto, across, through, towards, from</b></p>'][i]}),
['School grammar often groups prepositions into <b>place</b>, <b>time</b>, and <b>direction or movement</b>. Other relationships exist too.','The lamp is above the cat.<br>We meet at 9 a.m. on Monday.<br>He ran into the tunnel.','<b>At</b> marks a clock time; <b>on</b> a day or date; <b>in</b> a month or year; <b>since</b> a starting point; <b>for</b> a length of time.','among,through,during',[1,4,6]])],
['Preposition atlas','Search, or choose a letter. Some words can also be adverbs or conjunctions depending on context.',e=>{e.innerHTML+=`<div class="split"><div><input type="search" aria-label="Search words" placeholder="Search words or meanings"><div class="row az"></div><div class="row ws" style="max-height:32vh;overflow:auto"></div></div><div class="det"></div></div><div class="tb"></div>`;
 const det=$('.det',e),ws=$('.ws',e),inp=$('input',e);
 const open=x=>{det.innerHTML=`<h3>${x[0]} ${x[3]?`<small>/${x[3]}/</small>`:''}</h3><ol>${x[1].split('; ').map(m=>`<li>${m}</li>`).join('')}</ol><p><i>${x[2]}</i></p>${small(x[0])}`;anim(det)};
 const list=a=>{ws.innerHTML=a.length?btns(a.map(x=>x[0])):'No match. Try another word.';$$('button',ws).forEach((b,i)=>b.onclick=()=>open(a[i]))};
 const L=['All',...new Set(W.map(x=>x[0][0]).sort())];$('.az',e).innerHTML=btns(L);press($('.az',e),i=>list(W.filter(x=>!i||x[0][0]===L[i]).sort((a,b)=>a[0].localeCompare(b[0]))));$('.az button',e).click();
 inp.oninput=()=>list(W.filter(x=>(x[0]+x[1]).includes(inp.value.toLowerCase().trim())));open(W[0]);
 tabs($('.tb',e),['An atlas of prepositions from your textbook. A word’s meaning depends on its sentence.','Try searching “time”, “movement” or “higher”.','<b>Since</b>, <b>before</b> and <b>after</b> can be conjunctions. <b>Up</b>, <b>down</b> and <b>outside</b> can be adverbs.','according to,amid,regarding,throughout,within,underneath',[13,14,15]])}],
['Confusing words','Nouns name people, places, things or ideas. Prepositions show relationships involving nouns or pronouns.',split(l=>{
 const C=[['beside','besides','Sit beside me.','Besides maths, I like art.','next to / in addition to'],['between','among','Between two posts.','Among the crowd.','distinct items (usually two in school rules) / in a group'],['above','over','The lamp is above the desk.','A cloth is over the desk.','higher than / often covering or crossing'],['below','under','The sink is above; the bin is below it.','My knees are under the water.','lower than / directly beneath'],['in','into','The fish is in the bowl.','The fish jumped into the bowl.','position / movement inside'],['on','onto','The cat is on the roof.','The cat jumped onto the roof.','position / movement to a surface'],['since','for','Since 2023.','For three years.','starting point / duration'],['across','through','Walk across the road.','Walk through the forest.','over a surface / inside a space']];
 picker(l,C.map(c=>c[0]+' or '+c[1]),(i,o)=>{const c=C[i];o.innerHTML=`<p>${c[4]}</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${[0,1].map(k=>`<div>${small(c[k])}<p><b>${c[k]}</b>: ${c[2+k]}</p></div>`).join('')}</div>`});
 l.insertAdjacentHTML('beforeend','<h3>Fix the mistake</h3><button id="fix">Show the correction</button><p id="fx"></p>');let n=0;const F=[['We arrived <s>to</s>','<b>at</b> school at nine.'],['She has lived here <s>since</s>','<b>for</b> three years.'],['Discuss <s>about</s>','(no preposition) the plan.']];
 $('#fix',l).onclick=()=>{const f=F[n++%3];$('#fx',l).innerHTML=f[0]+' → '+f[1];anim($('#fx',l))}},
['Confusing pairs look or mean alike but are used differently.','“Divide it among the class.”<br>“Put it into the bag.”','<b>Between</b> can also be used for more than two clearly separate items: “between Nepal, India and China”.','between,besides,across',[7,8,4,11,12,6]])],
['Articles and prepositions','Say “an hour” and “a university” aloud: the sound decides, not the letter.',split(l=>{const w=['The','book','is','on','the','table.'],k=['Article','Noun','Other','Preposition','Article','Noun'],col={Article:'var(--teal)',Noun:'var(--green)',Preposition:'var(--red)',Other:'var(--gold)'};
 l.innerHTML=`<table><tr><th></th><th>Articles</th><th>Prepositions</th></tr><tr><th>Job</th><td>introduce or identify nouns</td><td>show relationships</td></tr><tr><th>Words</th><td>a, an, the</td><td>in, on, at, under, from</td></tr></table><p>Click a word, then choose its class.</p><div>${w.map(x=>`<button class="word">${x}</button>`).join('')}</div><div class="row c">${btns(Object.keys(col))}</div><p role="status"></p>`;
 let s=-1;const b=$$('.word',l),m=$('[role=status]',l);b.forEach((x,i)=>x.onclick=()=>{s=i;m.textContent=`What is “${w[i]}”?`});$$('.c button',l).forEach((x,i)=>x.onclick=()=>{if(s<0)return m.textContent='Choose a word first.';const n=Object.keys(col)[i];if(n===k[s]){b[s].style.borderBottomColor=col[n];b[s].innerHTML=w[s]+`<br><small>${n}</small>`;m.textContent='Correct.'}else m.textContent='Not quite. Think about the job it does.'})},
['<b>A</b> and <b>an</b> introduce one non-specific countable noun; <b>the</b> identifies a particular one.','<b>a</b> book, <b>an</b> apple, <b>an</b> hour, <b>a</b> university, <b>the</b> table','Use <b>a</b> before a consonant sound and <b>an</b> before a vowel sound.','about,above',[0,10,9]])],
['Guided practice','Ten questions. Explanations appear after each answer.',e=>{e.innerHTML+=`<div class="split"><div><h3>Which word matches this picture?</h3>${small('under','The ball is ___ the box.')}<div class="row m">${btns(['on','under','into'])}</div><p role="status"></p><div class="pq"></div></div><div class="tb"></div></div>`;
 $$('.m button',e).forEach((b,i)=>b.onclick=()=>$('[role=status]',e).textContent=i===1?'Correct: under the box.':'Look where the ball is, then retry.');quiz($('.pq',e),mix(q([0,1,4,5,6,7,8,10,11,14])));
 tabs($('.tb',e),['Fill the gap, identify the preposition, or choose between confusing words.','The dog hid <b>beneath</b> the bed.<br>News spread <b>throughout</b> the town.','Say the whole phrase, not just the word. Before a vowel, “to” in <i>according to</i> sounds like /tuː/.','beneath,throughout,among,beyond,regarding,within,according to',[2,3,12]])}],
['Grammar Quest','Ten random questions, ten points each.',e=>{e.innerHTML+=`<p>Best score: <b id="best">${store.get('best')||0}</b></p><div class="split"><div class="mp"></div><div class="gq"></div></div><div class="tb"></div>`;
 const run=()=>{$('.mp',e).innerHTML=svg(`<path class="p draw" d="M8 8Q200 22 392 8Q378 140 392 272Q200 258 8 272Q22 140 8 8Z"/><path class="t" d="M10 110q100 40 170-5t210 20v30q-130-45-210-5T13 140z"/><path id="way" class="ar" style="stroke-dasharray:8 8" d="M35 240C130 270 190 210 120 185S60 100 150 85S230 230 300 200S250 80 345 60"/><g transform="translate(55 55)"><circle class="g" r="28"/><path class="r" d="M0-38L7-7L38 0L7 7L0 38L-7 7L-38 0L-7-7Z"/><text x="-5" y="-42">N</text></g>${school(170,20).replace('translate(170 20)','translate(185 25) scale(.4)')}<path class="n" d="M340 220l18-40 18 40zM315 240l18-40 18 40z"/><path class="g" d="M330 25h34q0 30-17 30t-17-30zM347 55v12m-12 0h24"/><g id="pin"><path class="r" d="M0 0C-22-25-10-38 0-38S22-25 0 0Z"/><circle class="p" cy="-26" r="5"/></g><g id="dots"></g>`,'Treasure map with a winding path to a trophy');
  const way=$('#way',e),len=way.getTotalLength(),at=n=>way.getPointAtLength(len*n/10),pin=$('#pin',e);let cur={n:0};
  $('#dots',e).innerHTML=[...Array(11)].map((_,n)=>{const p=at(n);return `<circle class="g" cx="${p.x}" cy="${p.y}" r="5"/>`}).join('');
  const put=()=>{const p=at(cur.n);pin.setAttribute('transform',`translate(${p.x} ${p.y})`)};put();pin.parentNode.appendChild(pin);
  quiz($('.gq',e),mix(Q).slice(0,10),{move:n=>G()?gsap.to(cur,{n,duration:.8,onUpdate:put}):(cur.n=n,put()),restart:run,end:s=>{const r=s<40?0:s<70?1:s<90?2:3,t=['Apprentice','Grammar Explorer','Grammar Scholar','Preposition Master'][r];
   if(s>+(store.get('best')||0))store.set('best',s);$('#best',e).textContent=store.get('best')||s;
   $('.mp',e).innerHTML=svg(`<g class="medal"><path class="r" d="M160 160L135 265l30-16 20 28 15-105 15 105 20-28 30 16-25-105"/><circle class="g" cx="200" cy="115" r="90"/><circle class="p" cx="200" cy="115" r="70"/>${book(145,115)}${[...Array(r+1)].map((_,i)=>`<path class="r" transform="translate(${200-r*18+i*36} 82)" d="M0-18L5-5H18L8 3L11 17L0 9L-11 17L-8 3L-18-5H-5Z"/>`).join('')}${r>1?'<path class="n" d="M100 180Q50 120 100 45Q90 120 120 165ZM300 180Q350 120 300 45Q310 120 280 165Z"/>':''}${r>2?'<path class="g" d="M165 30l-8-28 25 15 18-17 18 17 25-15-8 28z"/>':''}</g>`,t)+`<h2>${t}</h2>`;G()&&gsap.from($('.medal',e),{scale:0,rotation:-180,transformOrigin:'50% 50%',duration:1.2,ease:'back.out'})}})};run();
 tabs($('.tb',e),['A quest through place, time, direction and meaning.','Read the whole sentence before choosing.','0–39 Apprentice, 40–69 Explorer, 70–89 Scholar, 90–100 Master.','beyond,opposite to,towards'.replace('towards','toward'),[13,15,9]])}]];

const tween=(t,a,b)=>{if(G())gsap.fromTo(t,a,b)};
/* one quiz component for tabs, practice and the game */
function quiz(el,list,game){let i=0,score=0,streak=0,tl;
 const show=()=>{tl&&tl.kill();if(i>=list.length){el.innerHTML=`<h3>Score: ${game?score*10+' / 100':score+' / '+list.length}</h3><button>Try again</button>`;$('button',el).onclick=()=>{i=score=streak=0;game?game.restart():show()};game&&game.end(score*10);return}
  const [t,o,w]=list[i],right=o.split('|')[0],opts=mix(o.split('|'));
  el.innerHTML=`<div class="quiz"><small>Question ${i+1} of ${list.length}${game?`. Score ${score*10}, streak ${streak}`:''}</small><div class="meter"><i style="transform:scaleX(${i/list.length})"></i></div><h3>${t}</h3><div class="opts">${btns(opts)}</div><div role="status" class="fb"></div><div><button class="nx" hidden>${i+1<list.length?'Next question':'See score'}</button></div></div>`;
  const all=$$('[data-i]',el),nx=$('.nx',el);
  all.forEach(b=>b.onclick=()=>{const pick=opts[b.dataset.i],ok=pick===right;ok?(score++,streak++):streak=0;all.forEach(x=>{x.disabled=true;if(opts[x.dataset.i]===right)x.classList.add('ok')});if(!ok)b.classList.add('no');
   $('.fb',el).innerHTML=`<span class="stamp ${ok?'ok':'no'}">${ok?'Correct':'Not yet'}</span><p>${ok?'':'Answer: '+right+'. '}${w}</p>`;game&&ok&&game.move(score);
   const bar=$('.meter i',el),done=`scaleX(${(i+1)/list.length})`;nx.hidden=false;
   if(G()){nx.disabled=true;tl=gsap.timeline({onComplete:()=>nx.disabled=false}).fromTo(b,{x:-8},{x:0,duration:.2}).from($('.fb',el),{opacity:0,y:8,duration:.3}).to(bar,{transform:done,duration:.3})}else bar.style.transform=done});
  nx.onclick=()=>{nx.disabled=true;const next=()=>{i++;show()};G()?tl=gsap.timeline({onComplete:next}).to($('.quiz',el),{opacity:0,duration:.2}):next()}};show()}

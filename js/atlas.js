(()=>{
const D={
at:['Use at for a point; on for a surface; in for an enclosed space.',[
['Place: a point','We met at the gate.|The gate marks a meeting point.','Wait at the bus stop.|The stop is treated as a point.','She is at her desk.|The desk locates her, not its surface.'],
['Time: an exact moment','Class starts at nine.|Nine is a clock time.','We ate at noon.|Noon is a precise moment.','He woke at midnight.|Midnight is a point on the clock.'],
['Target or direction','Look at the map.|The map is the target of looking.','She smiled at me.|The smile is directed to a person.','He aimed at the centre.|The centre is the target.']]],
on:['On means touching a surface; above means higher, usually without touching.',[
['Place: on a surface','The cup is on the table.|The table supports it.','A map hangs on the wall.|It touches a vertical surface.','There is mud on your shoe.|The mud is on its surface.'],
['Time: days and dates','We play on Friday.|Friday is a day.','She was born on 4 May.|4 May is a date.','School is closed on New Year’s Day.|It names one particular day.'],
['Topic','I read a book on space.|Space is its subject.','She gave a talk on health.|Health is the subject of the talk.','We need advice on safety.|Safety is what the advice concerns.']]],
in:['In shows a position; into shows movement to the inside.',[
['Place: inside an area','The keys are in the box.|The box encloses them.','He lives in Nepal.|Nepal is an area with boundaries.','We sat in the garden.|The garden is a bounded space.'],
['Time: a longer period','Exams are in March.|March is a month.','She moved here in 2020.|2020 is a year.','I study in the evening.|The evening is a part of the day.'],
['Manner or medium','Write in ink.|Ink is the medium.','They spoke in English.|English is the language used.','He answered in a calm voice.|The phrase tells how he answered.']]],
under:['Under means lower than; beneath is more formal.',[
['Place: directly lower','The bag is under the desk.|The desk is higher than the bag.','A boat passed under the bridge.|The bridge is overhead.','He kept the letter under a book.|The book covers it from above.'],
['Amount: less than','Entry is free for children under five.|Their age is less than five.','The trip took under an hour.|The time was less than an hour.','It costs under ten rupees.|The price is below ten.'],
['State or process','The road is under repair.|Repair is in progress.','She works well under pressure.|Pressure is the condition.','The plan is under discussion.|People are still discussing it.']]]};

Object.assign(D,window.LESSONS);
const Z=`about|The film is ___ a lost explorer.|of,at|“About” introduces the topic.
above|The kite rose ___ the rooftops without touching them.|on,across|It is higher, with no contact.
across|They stretched a banner ___ the street, from one side to the other.|through,along|It spans side to side.
after|Wash your hands ___ handling the soil.|before,during|The washing comes later.
against|He propped the ladder ___ the wall.|among,into|It leans on the wall for support.
along|Lamps stand at intervals ___ the riverbank.|across,into|They follow its length.
amid|She stayed calm ___ all the confusion.|between,onto|“Amid” means surrounded by a situation.
among|The prize money was shared ___ the whole choir.|between,along|A group viewed as a whole takes “among”.
around|The guests sat ___ the fire in a circle.|across,into|They surround it.
according to|___ the timetable, the bus leaves at six.|Regarding,Except for|It names the source of information.
apart from|___ one spelling slip, the essay was flawless.|According to,Instead in|It means “except for”.
as|She works ___ a nurse at the clinic.|like,such|“As” gives her real role.
at|The meeting begins ___ half past two.|on,in|A clock time takes “at”.
before|Proofread the form ___ you sign it.|after,during|Checking comes first.
behind|The sun vanished ___ a thick cloud, out of view.|beside,onto|The cloud is in front, hiding it.
below|The temperature fell ___ zero.|under of,down to of|Readings on a scale go “below”.
beneath|The miners worked far ___ the surface.|beyond,onto|“Beneath” means lower than.
beside|He placed his shoes ___ the door, not behind it.|besides,between|It means next to.
besides|___ football, she plays chess and tennis.|Beside,Except|It means “in addition to”.
between|The hammock hangs ___ two palm trees.|among,amid|Two distinct points take “between”.
beyond|The village lies ___ the last hill, on the far side.|below,into|It is further than the hill.
by|The mural was painted ___ local students.|from,with|“By” names who did it in a passive.
close to|Our hostel is ___ the station, a short walk away.|close from,near from|The fixed phrase is “close to”.
down|The stone rolled ___ the slope.|up,onto|Movement is to a lower point.
during|My phone rang ___ the film.|while,for|“During” goes before a noun.
except|The shop opens every day ___ Saturday.|besides,apart|Saturday is excluded.
for|We waited ___ forty minutes.|since,during|A length of time takes “for”.
from|This wool comes ___ the northern hills.|of,at|It gives the origin.
in front of|A stranger stood ___ me and blocked the screen.|opposite from,in the front from|He is between me and the screen.
in|My cousin was born ___ 2011.|on,at|A year takes “in”.
inside|Please stay ___ the hall until the storm ends.|into,onto|It gives a position within, with no movement.
into|The frog leapt ___ the pond.|in to,onto of|Movement to the inside takes “into”.
in addition to|___ a ticket, you need photo identification.|Except for,Instead of|Both things are needed.
like|He swims ___ a fish.|as,such as|It makes a comparison.
near|Do not park ___ the fire exit.|near from,nearby to|“Near” takes no extra preposition.
next to|In the queue, Mina stood directly ___ her twin.|next from,next of|The fixed phrase is “next to”.
of|The lid ___ this jar is stuck.|from,off|“Of” shows a part belonging to a whole.
off|A button came ___ my coat.|of,out|It became detached.
on|The results will be posted ___ Monday.|in,at|A day takes “on”.
onto|The cat sprang ___ the windowsill.|into,on of|Movement to a surface takes “onto”.
opposite to|Her opinion is completely ___ mine.|opposite from to,against of|It means contrary to.
out|He looked ___ the window at the rain.|off,of|In informal and American English, “out” can show looking through an opening.
out of|She took the keys ___ her pocket.|off,out from of|Movement from inside takes “out of”.
outside|Leave your muddy boots ___ the door, not indoors.|inside,into|They stay beyond the entrance.
over|The horse jumped ___ the fence.|on,through|It passes above from one side to the other.
past|We walked ___ the bakery without stopping.|passed,pass|“Past” is the preposition; “passed” is a verb.
per|The speed limit is forty kilometres ___ hour.|for a,by the|“Per” means for each, directly before the noun.
regarding|I am writing ___ your recent application.|according,concerning to|It means “about”, in formal style.
round|The Earth travels ___ the Sun.|across,along|It follows a circular path.
since|The clinic has been open ___ 1998.|for,from|A starting point with the present perfect takes “since”.
through|The train passed ___ a long tunnel.|across,over|It moves inside an enclosed space.
throughout|The baby slept ___ the entire journey.|among,between|It means from start to finish.
to|She handed the note ___ the teacher.|at,for to|It marks the receiver.
till|The stall stays open ___ midnight.|by,to at|It means up to that time.
until|Do not open the parcel ___ your birthday.|by,since|The waiting lasts up to that day.
toward|The hikers headed ___ the distant light.|at,onto|It gives a direction, not arrival.
under|The suspect is ___ observation by detectives.|in,below|“Under observation” means being watched.
underneath|I found the receipt ___ the rug, completely hidden.|above,onto|It is covered from above.
up|The goat scrambled ___ the steep bank.|down,off|Movement is to a higher point.
up to|The lift can carry ___ eight people.|until,up at|It gives a maximum.
with|He cut the rope ___ a knife.|by,from|“With” names the tool.
within|Reply ___ seven days, or the offer ends.|until,since|It means no later than that period.
without|We cannot enter ___ a pass.|except,unless|It means not having one.`.split('\n').map(l=>l.split('|'));
const C={Place:'above against amid among around at behind below beneath beside between beyond close to in in front of inside near next to on opposite to outside over under underneath within',Movement:'across along around down from into off onto out out of over past round through to toward up',Time:'after at before by during for from in on past since throughout till until within',Other:'about according to apart from as besides by except for in addition to like of per regarding under up to with without'};
const has=(c,w)=>(','+C[c].replace(/\b(close to|in front of|next to|opposite to|out of|according to|apart from|in addition to|up to)\b/g,m=>m.replace(/ /g,'_')).replace(/ /g,',')+',').includes(','+w.replace(/ /g,'_')+',');
const P={above:[240,60],over:[370,205,110,205,90],on:[240,132],onto:[240,132,70,222],under:[240,222],underneath:[240,222],beneath:[240,222],below:[240,222],beside:[375,222],'next to':[355,222],near:[385,222],'close to':[365,222],in:[240,190],inside:[240,190],within:[240,190],into:[240,190,60,80],'out of':[410,222,240,190],out:[410,222,240,190],outside:[410,222],behind:[280,135],'in front of':[215,225],between:[240,222],among:[240,222],amid:[240,222],against:[132,222],across:[420,222,60,222],along:[420,222,60,222],through:[420,190,60,190],past:[430,222,50,222],toward:[350,222,60,222],to:[390,222,70,222],from:[390,222,110,222],off:[380,222,240,132],up:[370,70,110,222],down:[370,222,110,70],around:[380,222,100,222,110],round:[380,222,100,222,110],beyond:[430,120],'opposite to':[390,222],at:[240,222]};
const R=(x,y,w,h,f,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,T=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
const scene=(w,kind)=>{const time=kind==='Time';let b='',p=P[w];
if(time){const x={before:130,after:350,since:130,until:350,till:350,by:350}[w]||240;b=`<path d="M50 180H430" stroke="#172038" stroke-width="4"/>${['for','during','throughout','since','until','till','within'].includes(w)?R(w==='since'?130:110,168,w==='since'?300:w==='within'?240:250,24,'#b8914a88'):''}<path d="M240 145v70" stroke="#6e1f2e" stroke-width="5"/>${T(240,240,'event')}<circle cx="240" cy="80" r="48" fill="#fdf9ee" stroke="#b8914a" stroke-width="7"/><path d="M240 80V48M240 80h22" stroke="#172038" stroke-width="5"/><circle class="m" cx="${x}" cy="180" r="14" fill="#6e1f2e"/>`;p=[x,180,60,180]}
else if(p&&kind!=='Other'){const box=['in','inside','into','out','out of','outside','within','behind'].includes(w),two=['between','among','amid'].includes(w),ball=`<g class="m"><circle cx="${p[0]}" cy="${p[1]}" r="18" fill="url(#b)"/></g>`;
const poly=(d,f)=>`<path d="${d}" fill="${f}"/>`,tree=R(228,130,24,110,'#6f4324')+`<circle cx="240" cy="115" r="48" fill="#2f6b4f"/>`,house=R(375,120,80,120,'#d9c29a')+poly('M365 124L415 75L465 124Z','#6e1f2e')+R(402,180,26,60,'#6f4324'),hill=poly('M80 240Q240 20 400 240Z','#5d7a52')+poly('M130 240V205a35 35 0 0170 0V240zM280 240V205a35 35 0 0170 0V240z','#241a16')+`<path d="M165 205H315" stroke="#241a16" stroke-width="40" opacity=".55"/>`,road=poly('M150 240L205 120H275L330 240Z','#59606b')+`<path d="M240 130v100" stroke="#f3e8cf" stroke-width="5" stroke-dasharray="14 12"/>`,river=R(0,242,480,24,'#4b86a8',0)+[60,180,300,420].map(x=>R(x,215,8,27,'#6f4324')).join(''),slope=poly('M80 240L440 55V240Z','#8c9a63');
const set={across:road,along:river,through:hill,around:tree,round:tree,to:house,toward:house,from:house,past:house.replace(/x="(375|402)"/g,(m,x)=>`x="${x-180}"`).replace('M365 124L415 75L465 124Z','M185 124L235 75L285 124Z'),up:slope,down:slope}[w];
const prop=two?(w==='between'?[140,310]:[80,135,190,268,325,380]).map(x=>R(x,110,30,130,'url(#w)')).join(''):box?R(180,130,120,110,'url(#w)')+R(192,142,96,86,'#3b241455'):R(150,150,180,14,'url(#w)')+R(165,164,12,76,'#7a4c28')+R(303,164,12,76,'#7a4c28');
b=set?set+ball:w==='behind'?ball+R(180,130,120,110,'url(#w)'):prop+ball}
else{b=R(40,80,140,100,'#14595f',8)+R(300,80,140,100,'#6e1f2e',8)+`<path d="M180 130H300" stroke="#b8914a" stroke-width="5"/><circle class="m" cx="240" cy="130" r="12" fill="#b8914a"/>`+T(240,105,w)+T(240,230,'linking two ideas');p=[240,130,180,130]}
return `<svg viewBox="0 0 480 270" role="img" aria-label="Diagram for ${w}" data-p="${p}"><defs><radialGradient id="b" cx=".3" cy=".3"><stop stop-color="#f08a6e"/><stop offset="1" stop-color="#6e1f2e"/></radialGradient><linearGradient id="w" x2="1" y2="1"><stop stop-color="#d2a066"/><stop offset="1" stop-color="#6f4324"/></linearGradient></defs>${R(0,0,480,240,'#eaddc0',0)}${R(0,240,480,30,'#a9825a',0)}${b}</svg>`};
const move=()=>{const s=$('#art svg'),m=$('.m',s);if(!m||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const [x,y,a,c,l]=s.dataset.p.split(',').map(Number),dx=a?a-x:0,dy=a?c-y:-40;m.animate([{translate:`${dx}px ${dy}px`},...(l?[{translate:`${dx/2}px ${Math.min(dy,0)-l}px`}]:[]),{translate:'0 0'}],{duration:1200,easing:'cubic-bezier(.65,0,.35,1)'})};
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let extra=[];try{extra=JSON.parse(store.get('atlasContent')||'[]').filter(x=>x.type==='word'&&x.word).map(x=>[x.word.toLowerCase(),x.mean,x.example,x.ipa])}catch{}
const all=[...W,...extra].sort((a,b)=>a[0].localeCompare(b[0]));
const from=+new URLSearchParams(location.search).get('from');if(from>=1&&from<=8)$('#back').href='index.html#s'+from;
document.documentElement.dataset.theme=store.get('theme')||'';
const mk=(s,w)=>esc(s).replace(new RegExp('\\b'+w.replace(/[^a-z ]/g,'')+'\\b','gi'),'<mark>$&</mark>');
let cur=0,list=all;
const show=()=>{const i=all.findIndex(e=>e[0]===decodeURIComponent(location.hash.slice(1)));cur=i<0?0:i;const [w,m,ex,ipa]=all[cur],d=D[w],z=Z.find(q=>q[0]===w),kind=['Place','Movement','Time','Other'].find(c=>has(c,w))||'Other';
$('#t').textContent=w;$('#ipa').textContent=ipa?'/'+ipa+'/':'';$('#def').textContent=String(m||'').split(';').join(' · ');$('#n').textContent=`${cur+1} of ${all.length}`;$('#bar').value=(cur+1)/all.length;
$('#cap').textContent='Choose a sentence below to see it explained here.';$$('#words button').forEach(x=>x.setAttribute('aria-current',x.textContent===w));const art=k=>{$('#art').innerHTML=scene(w,k);move()};art(kind);$('#re').onclick=move;
const groups=d?d[1]:[['Example',String(ex||'')+'|']];
$('#uses').innerHTML=(d?`<p>${d[0]}</p>`:'')+groups.map(([h,...r])=>`<h3>${h}</h3>`+r.map(s=>{const [a,b]=s.split('|');return `<button class="s" data-k="${h.split(':')[0]}">${mk(a,w)}<small>${esc(b)}</small></button>`}).join('')).join('');
$$('.s').forEach(b=>b.onclick=()=>{const k=b.dataset.k;$$('.s').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#cap').innerHTML=b.innerHTML;art(['Place','Time','Movement'].includes(k)?k:k==='Example'?kind:'Other')});
const Q=$('#quiz');Q.innerHTML='';if(z){const right=all[cur][0],ans=z[1].startsWith('___')?right[0].toUpperCase()+right.slice(1):right;
Q.innerHTML=`<h2>Your turn</h2><p>${z[1]}</p>${btns(mix([ans,...z[2].split(',')]))}<p role="status"></p>`;
$$('button',Q).forEach(b=>b.onclick=()=>$('[role=status]',Q).textContent=b.textContent===ans?'Correct. '+z[3]:'Not quite. Look at the meaning of the sentence and try again.')}};
const open=w=>location.hash=encodeURIComponent(w);
const step=n=>open(list.length?list[(Math.max(0,list.indexOf(all[cur]))+n+list.length)%list.length][0]:all[cur][0]);
const index=()=>{const t=$('#q').value.trim().toLowerCase(),f=$('#f').value;list=all.filter(e=>(!f||has(f,e[0]))&&(e[0]+' '+e[1]).toLowerCase().includes(t));$('#words').innerHTML=list.length?btns(list.map(e=>esc(e[0]))):'<p>No matches.</p>';$$('#words button').forEach((b,i)=>b.onclick=()=>{open(list[i][0]);document.body.classList.remove('o')})};
$('#q').oninput=$('#f').onchange=index;$('#menu').onclick=()=>document.body.classList.toggle('o');$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('o');if(/INPUT|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
addEventListener('hashchange',()=>{show();scrollTo(0,0)});index();show();
})();

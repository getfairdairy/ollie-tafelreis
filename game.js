const $=(s,e=document)=>e.querySelector(s),app=$('#app');
const KEY='tafelreis1';
let S=Object.assign({c:0,done:{},best:{},own:{},glue:null,f:{},day:{},show:0,dip:0,snd:1,spk:1,open:0},JSON.parse(localStorage.getItem(KEY)||'{}'));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const rnd=n=>Math.floor(Math.random()*n),shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
let gen=0;const later=(f,ms)=>{const g=gen;setTimeout(()=>g==gen&&f(),ms)}; // stopt als het scherm wisselt
// ---- tekenen
const donkey=c=>`<svg class="ezel" viewBox="0 0 100 100"><g stroke="#17324d" stroke-width="4" stroke-linejoin="round"><path d="M34 44C18 34 12 14 18 4c14 4 24 18 26 34zM66 44C82 34 88 14 82 4 68 8 58 22 56 38z" fill="${c}"/><path d="M31 36C24 28 20 18 21 11c8 5 14 14 17 24zM69 36c7-8 11-18 10-25-8 5-14 14-17 24z" fill="#ffb3b3" stroke="none"/><path d="M50 30c-20 0-25 14-23 28 2 16 6 38 23 38s21-22 23-38c2-14-3-28-23-28z" fill="${c}"/><path d="M50 66c-14 0-20 8-19 16 1 9 9 14 19 14s18-5 19-14c1-8-5-16-19-16z" fill="#fff6ea"/><path d="M42 34c2-12 14-14 17-6-4 0-4 6-9 9z" fill="#5a4636"/><path d="M39 84q11 9 22 0" fill="none" stroke-linecap="round"/></g><g fill="#17324d"><ellipse cx="39" cy="52" rx="5" ry="6"/><ellipse cx="61" cy="52" rx="5" ry="6"/><circle cx="43" cy="75" r="2.6"/><circle cx="57" cy="75" r="2.6"/></g><circle cx="41" cy="50" r="2" fill="#fff"/><circle cx="63" cy="50" r="2" fill="#fff"/></svg>`;
const art=(k,e)=>ART[k]?`<img class="ai" src="${ART[k]}" alt="">`:e;
const coin=()=>ART.coin?`<img class="ai mu" src="${ART.coin}" alt="">`:'<span class="coin"><i>🦩</i></span>';
const tower=`<svg class="ezel" viewBox="0 0 100 100"><path d="M62 22L98 8v34zM38 22L2 8v34z" fill="#ffe45c" opacity=".85"/><g stroke="#17324d" stroke-width="4" stroke-linejoin="round"><path d="M38 34h24l8 60H30z" fill="#fff"/><path d="M36.500 46h27l2 15h-31zM32.500 76h35l2.500 18H30z" fill="#ef4b4b"/><path d="M38 16h24v18H38z" fill="#ffe45c"/><path d="M34 17L50 4l16 13zM32 34h36" fill="#ef4b4b"/></g></svg>`;
const pic=s=>s=='toren'?tower:s=='coin'?coin():s=='stack'?art(s,'👛'):s=='chest'?art(s,'🔓'):s=='shop'?art(s,'🏪'):s=='book'?art(s,'📖'):s=='dot'?'<span class="dot"></span>':s.startsWith('ezel:')?donkey(s.slice(5)):s;
const stk=(t,i)=>{const a=ART[`s-${t}-${i+1}`];return `<span class="stk">${a?`<img src="${a}" alt="">`:pic(T[t].st[i][0])}</span>`};
const sname=(t,i)=>ART[`s-${t}-${i+1}`]?(T[t].st[i][2]||T[t].st[i][1]):T[t].st[i][1];
const hero=(k='hero')=>ART[k]?`<img class="held" src="${ART[k]}" alt="">`:donkey('#b9aa98');
const star=()=>art('star','✅');
// ---- geluid
let AC;const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!='running')AC.resume()}catch(e){}};
addEventListener('pointerdown',ac);
const tone=(f,d=.12,at=0,type='triangle',v=.16)=>{if(!S.snd||!AC)return;try{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}};
const sfx={ok(){tone(1319,.1);tone(1976,.35,.07)},no(){tone(220,.2,0,'sine');tone(180,.25,.12,'sine')},tap(){tone(600,.05,0,'sine',.08)},win(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.3,i*.11))},coin(){tone(1568,.08);tone(2093,.25,.06)}};
const say=x=>{if(!S.spk||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x);u.lang='nl-NL';const v=speechSynthesis.getVoices().find(v=>/^nl[-_]NL/i.test(v.lang));if(v)u.voice=v;u.rate=1.05;speechSynthesis.speak(u)}catch(e){}};
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}};
const confetti=()=>{for(let i=0;i<26;i++){const d=document.createElement('div');d.className='conf';d.innerHTML=['🎉',art('star','⭐'),'🌴','🦩','🐚'][i%5];d.style.left=rnd(100)+'%';d.style.animationDelay=Math.random()+'s';document.body.append(d);setTimeout(()=>d.remove(),4000)}};
const flyCoin=el=>{const p=$('.purse');if(!el||!p)return;const a=el.getBoundingClientRect(),b=p.getBoundingClientRect(),d=document.createElement('div');d.className='fly';d.innerHTML=art('coin2',coin());d.style.left=a.left+a.width/2+'px';d.style.top=a.top+'px';document.body.append(d);requestAnimationFrame(()=>requestAnimationFrame(()=>{d.style.left=b.left+'px';d.style.top=b.top+'px'}));setTimeout(()=>{d.remove();setPurse()},680)};
const setPurse=()=>{const e=$('#pc');if(e)e.textContent=S.c};
// ---- scherm
function screen(cls,title,back,html,extra=''){gen++;hush();app.className=cls;
 app.innerHTML=`<div class="top">${back?'<button class="btn sm" id="bk" aria-label="Terug">◀ Terug</button>':''}<h1>${title}</h1>${extra}<button class="purse" id="purse" aria-label="Winkel">${coin()}<span id="pc">${S.c}</span></button></div><div class="main">${html}</div>`;
 if(back)$('#bk').onclick=()=>{sfx.tap();back()};return $('.main')}
const isOpen=t=>S.open||t==1||!!(S.done[t+'-0'])||!!S.done[ORDER[ORDER.indexOf(t)-1]+'-4'];
const stepOpen=(t,s)=>S.open||s==0||!!S.done[t+'-'+(s-1)];
const count=()=>Object.keys(S.own).length;
// ---- kaart
const mapSvg=()=>{ return `<svg viewBox="0 0 1000 690" preserveAspectRatio="none"><rect width="1000" height="690" fill="#35c9d6"/><g fill="none" stroke="#7fe6ea" stroke-width="5" stroke-linecap="round"><path d="M40 60q20-14 40 0t40 0M620 60q20-14 40 0t40 0M820 200q20-14 40 0t40 0M700 300q20-14 40 0t40 0M260 620q20-14 40 0t40 0M420 655q20-14 40 0t40 0M40 460q20-14 40 0t40 0"/></g>
 <path d="M70 120C120 40 300 30 420 60 560 90 600 200 640 300c30 80 170 70 280 110 90 40 70 220-20 260-120 40-330 10-420-70-80-60-160-90-210-190C230 330 40 260 70 120z" fill="#8ff0ea" stroke="#8ff0ea" stroke-width="40" stroke-linejoin="round"/>
 <path d="M70 120C120 40 300 30 420 60 560 90 600 200 640 300c30 80 170 70 280 110 90 40 70 220-20 260-120 40-330 10-420-70-80-60-160-90-210-190C230 330 40 260 70 120z" fill="#f6df9f" stroke="#17324d" stroke-width="5"/>
 <path d="M110 135C160 75 300 70 400 95 520 125 550 220 595 325c40 90 190 90 285 125 60 40 40 140-20 175-110 25-270 0-350-60-80-60-160-90-200-170C270 320 90 250 110 135z" fill="#a9d977"/>
 <ellipse cx="270" cy="112" rx="88" ry="40" fill="#ff9fb8" stroke="#fff" stroke-width="5"/><ellipse cx="160" cy="382" rx="92" ry="62" fill="#f6df9f" stroke="#17324d" stroke-width="5"/><ellipse cx="160" cy="380" rx="62" ry="38" fill="#a9d977"/>
 <ellipse cx="840" cy="470" rx="70" ry="48" fill="#5fe0e4" stroke="#fff" stroke-width="5"/></svg>`};
function map(){
 const now=ORDER.find(t=>isOpen(t)&&!S.done[t+'-4']);
 const m=screen('home','Ollies tafelreis',null,`<div class="map ${ART.map?'foto':''}">${ART.map?`<img src="${ART.map}">`:mapSvg()}${ORDER.map(t=>{const o=isOpen(t),n=[0,1,2,3,4].filter(s=>S.done[t+'-'+s]).length,[x,y]=ART.map?MAPPOS[t]:[T[t].x,T[t].y];return `<button class="node ${o?'':'lock'} ${t==now?'now':''} ${n==5?'done':''}" data-t="${t}" style="left:${x}%;top:${y}%"><b>${!o?'🔒':ART.map?'×'+t:pic(T[t].ic)}${n==5?'<em>🏅</em>':''}</b><span>${ART.map?(o?(n<5?n+'/5':'Klaar!'):'× '+t):`× ${t}${o&&n<5?` · ${n}/5`:''}`}</span></button>`}).join('')}</div>`,
 `<span class="ready" id="rd" hidden></span><button class="btn sm pink" id="bookb">${pic('book')} ${count()}/72</button><button class="btn sm blue" id="shopb">${pic('shop')} Winkel</button><button class="btn sm blue" id="set" aria-label="Instellingen">⚙️</button>`);
 m.querySelectorAll('.node').forEach(b=>b.onclick=()=>{const t=+b.dataset.t;if(isOpen(t)){sfx.tap();place(t)}else{const v=ORDER[ORDER.indexOf(t)-1];pop(`<h2>🔒 Nog op slot</h2><p>Haal eerst de meesterproef van de tafel van ${v}.</p>`,'Oké')}});
 $('#bookb').onclick=()=>book(now||1);$('#shopb').onclick=$('#purse').onclick=()=>shop(now||1);$('#set').onclick=settings;offline();
 if(count()==72&&!S.dip&&!map.seen){map.seen=1;pop(hero('hero-win')+'<h2>Je stickerboek is vol!</h2><p>Nu mag je de Grote Tafelshow doen: alle 144 sommen. Je mag tussendoor stoppen.</p>','Naar de show',show)}
}
function pop(html,btn,cb,btn2,cb2){const v=document.createElement('div');v.className='veil';v.innerHTML=`<div class="card bord">${html}<div class="row">${btn2?`<button class="btn blue" id="p2">${btn2}</button>`:''}<button class="btn" id="p1">${btn}</button></div></div>`;app.append(v);$('#p1',v).onclick=()=>{sfx.tap();v.remove();cb&&cb()};if(btn2)$('#p2',v).onclick=()=>{sfx.tap();v.remove();cb2&&cb2()};return v}
function offline(){const e=$('#rd');if(!e||!('serviceWorker'in navigator)||!window.caches)return;
 const chk=async()=>{const k=(await caches.keys()).find(k=>k.startsWith('tafel-'));const ok=k&&await(await caches.open(k)).match('klaar');if(ok&&$('#rd')){$('#rd').hidden=false;$('#rd').textContent='✈️ Klaar voor offline'}else if($('#rd'))setTimeout(chk,1500)};chk().catch(()=>{})}
function settings(){const a=2+rnd(8),b=11+rnd(8);const v=pop(`${hero('hero-sleep')}<h2>Instellingen</h2><div class="row"><button class="btn blue" id="s1">Geluid: ${S.snd?'aan':'uit'}</button><button class="btn blue" id="s2">Stem: ${S.spk?'aan':'uit'}</button></div><p>Voor ouders: hoeveel is ${a} × ${b}?</p><div class="row" style="margin-top:4px"><input id="pi" inputmode="numeric" aria-label="Antwoord" style="font:inherit;font-size:24px;width:110px;border:3px solid #17324d;border-radius:14px;padding:8px;text-align:center"><button class="btn pink" id="s3">Alles ${S.open?'op volgorde':'openzetten'}</button><button class="btn pink" id="s4">Opnieuw beginnen</button></div><p id="pm" style="font-size:16px"></p>`,'Klaar',map);
 $('#s1').onclick=e=>{S.snd^=1;save();e.target.textContent='Geluid: '+(S.snd?'aan':'uit')};$('#s2').onclick=e=>{S.spk^=1;save();e.target.textContent='Stem: '+(S.spk?'aan':'uit')};
 const ok=()=>{if(+$('#pi').value==a*b)return 1;$('#pm').textContent='Vul eerst het goede antwoord in.'};
 $('#s3').onclick=()=>{if(ok()){S.open^=1;save();map()}};
 $('#s4').onclick=()=>{if(ok()){v.remove();pop('<h2>Alles wissen?</h2><p>Alle muntjes, stickers en records gaan weg.</p>','Nee, bewaren',map,'Ja, wissen',()=>{localStorage.removeItem(KEY);location.reload()})}}}
// ---- plek
function place(t){const p=T[t];const m=screen(p.bg,`${pic(p.ic)} ${p.place} · tafel van ${t}`,map,`<div class="games">${p.g.map((g,s)=>{const o=stepOpen(t,s),d=S.done[t+'-'+s],b=S.best[t];return `<button class="gm ${o?'':'lock'}" data-s="${s}"><span class="i">${o?pic(Array.isArray(g.s)?g.s[0]:g.s||g.h):'🔒'}</span><span><b>${g.n}</b><small>${s+1}. ${STEPS[s]}${s==3&&b?` · record ${b.toFixed(1).replace('.',',')} s`:''}</small></span><span class="r">${d?star():o?'▶️ Spelen':''}</span></button>`}).join('')}</div>`);
 $('#purse').onclick=()=>shop(t);
 m.querySelectorAll('.gm').forEach(b=>b.onclick=()=>{const s=+b.dataset.s;if(stepOpen(t,s)){sfx.tap();intro(t,s)}else pop(`<h2>🔒 Bijna!</h2><p>Speel eerst ${p.g[s-1].n}.</p>`,'Oké')})}
function intro(t,s){const p=T[t],g=p.g[s];screen(p.bg,g.n,()=>place(t),`<div class="card bord"><div class="big">${hero()} ${pic(Array.isArray(g.s)?g.s[0]:g.s||g.h)}</div><h2>${g.n}</h2><p>${g.t}</p><p>💡 Trucje: ${p.trick}</p><div class="row"><button class="btn" id="go">Start</button></div></div>`);$('#go').onclick=()=>dreun(t,s)}
// ---- dreunronde: steeds minder antwoorden zichtbaar
function dreun(t,s){const hide=new Set(shuf([...Array(12).keys()]).slice(0,[0,4,6,8,12][s])),p=T[t];
 screen(p.bg,'Dreunronde: zeg hardop mee!',()=>place(t),`<div class="card"><h2>De tafel van ${t}</h2>${s?'<p>Zeg de antwoorden die weg zijn zelf.</p>':'<p>Zeg alle sommen hardop mee.</p>'}<div class="dreun">${[...Array(12)].map((_,i)=>`<div id="d${i}">${i+1} × ${t} = <span>${hide.has(i)?'❓':(i+1)*t}</span></div>`).join('')}</div><div class="row"><button class="btn" id="go">Naar het spel ▶</button></div></div>`);
 $('#go').onclick=()=>warm(t,s);let i=0;const beat=()=>{document.querySelectorAll('.dreun .on').forEach(e=>e.classList.remove('on'));if(i>=12){$('#go').classList.add('wait');return}const e=$('#d'+i),n=i+1,a=n*t,h=hide.has(i);e.classList.add('on');tone(440+i*30,.08,0,'sine',.08);say(h?`${n} keer ${t} is`:`${n} keer ${t} is ${a}`);if(h)later(()=>{$('span',e).textContent=a;tone(880,.08,0,'sine',.08)},1500);i++;later(beat,h?2300:2100)};later(beat,500)}
// ---- opwarmer uit eerdere tafels
const fkey=(a,b)=>a+'x'+b;
const rec=(q,ok)=>{const k=fkey(q.a,q.t),f=S.f[k]||(S.f[k]=[0,0]);f[ok?0:1]++;if(ok&&f[1]>0&&f[0]%2==0)f[1]--;save()};
function warm(t,s){const old=ORDER.slice(0,ORDER.indexOf(t)).filter(x=>x!=1&&S.done[x+'-0']);if(s||!old.length)return start(t,s);
 const all=shuf(old.flatMap(x=>[...Array(12)].map((_,i)=>({a:i+1,t:x})))).sort((q,r)=>((S.f[fkey(r.a,r.t)]||[0,0])[1])-((S.f[fkey(q.a,q.t)]||[0,0])[1])).slice(0,5);
 play({t,s,title:'Opwarmer',g:{k:'choice',s:T[t].ic},queue:all,end:()=>start(t,s)})}
function start(t,s){const g=T[t].g[s];let q=[...Array(12)].map((_,i)=>({a:i+1,t}));if(s)q=shuf(q);
 const d=new Date().toDateString(),k=t+'-'+s;if(S.day.d!=d)S.day={d,n:{}};const half=(S.day.n[k]||0)>=2;
 play({t,s,g,title:g.n,queue:q,half,end:r=>result(t,s,r,half)})}
const opts=(q,n)=>{const r=q.a*q.t,c=new Set();const near=shuf([r+q.t,r-q.t,r+2*q.t,r-2*q.t,r+1,r-1,r+10,r-10]).filter(x=>x>0&&x!=r);near.forEach(x=>c.size<n-1&&c.add(x));let z=r+3;while(c.size<n-1){if(z!=r)c.add(z);z++}return shuf([r,...c])};
// ---- spelmotor
function play(o){const {t,s,g}=o,tot=o.queue.length;let left=[...o.queue],good=0,first=0,half=0,t0=performance.now(),st={},busy=false,pen=0;
 const m=screen(T[t].bg,o.title,()=>pop('<h2>Stoppen?</h2><p>De muntjes die je hebt verdiend, mag je houden.</p>','Doorspelen',null,'Stoppen',()=>o.back?o.back():place(t)),`<div class="stage"></div><div class="q"></div><div class="ansrow"></div>`,tot<=12?`<div class="dots">${'<i></i>'.repeat(tot)}</div>`:`<span class="ready" id="cnt"></span>`);
 const stage=$('.stage',m),qe=$('.q',m),ans=$('.ansrow',m);
 const ctx={o,t,g,stage,qe,ans,st,tot,get good(){return good},time:()=>(performance.now()-t0)/1000+pen};
 const earn=el=>{if(o.half){half++;if(half%2)return}S.c++;save();flyCoin(el)};
 ctx.pair=el=>{good++;first++;dots();sfx.ok();earn(el)};
 ctx.fin=()=>later(()=>o.end({first,tot,time:ctx.time()}),900);
 const dots=()=>{m.parentNode.querySelectorAll('.dots i').forEach((d,i)=>d.classList.toggle('ok',i<good));const c=$('#cnt');if(c)c.textContent=`${(o.off||0)+good} / ${o.max}`};dots();
 const eng=E[g.k];if(g.k=='memory')return eng(ctx);
 const next=()=>{if(!left.length)return ctx.fin();busy=false;const q=left.shift(),r=q.a*q.t;qe.innerHTML=`${q.a} × ${q.t} = ?`;qe.hidden=false;ans.innerHTML='';
  eng(ctx,q,(val,el,okv)=>{if(busy)return;busy=true;const ok=val==(okv??r);if(!q.miss)rec(q,ok);if(el)el.classList.add(ok?'good':'bad');
   if(ok){good++;if(!q.miss)first++;dots();sfx.ok();earn(el||qe);qe.innerHTML=`${q.a} × ${q.t} = ${r}`;ctx.hit&&ctx.hit();o.step&&o.step(q);later(next,g.k=='race'||g.k=='bar'||g.k=='rain'?550:850)}
   else{q.miss=1;sfx.no();left.splice(Math.min(3,left.length),0,q);say(`${q.a} keer ${q.t} is ${r}`);const p0=performance.now();
    pop(`<h2>Bijna! Zo zit het:</h2><div class="big">${q.a} × ${q.t} = ${r}</div><p>Zeg het hardop. De som komt zo terug.</p><p>💡 ${T[q.t].trick}</p>`,'Verder',()=>{pen-=(performance.now()-p0)/1000-2;next()})}})};
 next()}
const answers=(c,q,cb,n=4)=>{c.ans.innerHTML=opts(q,n).map(v=>`<button class="ans" data-v="${v}">${v}</button>`).join('');c.ans.querySelectorAll('.ans').forEach(b=>b.onclick=()=>cb(+b.dataset.v,b))};
const targets=(c,q,cb,n,wrap)=>{const s=c.g.s;c.stage.innerHTML=(wrap?.pre||'')+opts(q,n).map((v,i)=>`<button class="tg ${wrap?.cls||''}" data-v="${v}" style="${wrap?.st?.(i)||''}"><span>${pic(Array.isArray(s)?s[i%s.length]:s)}</span><span class="lab">${v}</span></button>`).join('')+(wrap?.post||'');c.stage.querySelectorAll('.tg').forEach(b=>b.onpointerdown=()=>cb(+b.dataset.v,b))};
const E={
 choice(c,q,cb){c.stage.innerHTML=`<div class="me bob">${pic(c.g.s)}</div>`;answers(c,q,cb)},
 add(c,q,cb){const u=pic(c.g.u).repeat(q.t),box=`<div class="grp"><span class="h">${pic(c.g.h)}</span><span class="us">${u}</span></div>`;
  if(!c.st.n)c.st.n=0;const draw=()=>{c.stage.innerHTML=box.repeat(c.st.n)+(c.st.n<q.a?`<button class="grp add">＋<br>${c.g.w}</button>`:'');const b=$('.add',c.stage);if(b)b.onclick=()=>{sfx.tap();c.st.n++;draw()};else answers(c,q,cb,3)};
  c.st.n=Math.max(0,q.a-1);if(q.miss){c.st.n=q.a}draw();if(!c.ans.innerHTML)c.ans.innerHTML=`<span class="ready">Tik op ＋ voor nog een ${c.g.w}</span>`},
 path(c,q,cb){c.stage.innerHTML=`<div class="path">${[...Array(12)].map((_,i)=>`<div style="height:${c.t==12?14+i*4.6:22}%">${i<q.a-1?(i+1)*q.t:i==q.a-1?'❓':''}${i==q.a-1?`<span class="w">${c.g.s}</span>`:i>q.a-1?`<span class="w" style="font-size:26px">${c.g.u}</span>`:''}</div>`).join('')}</div>`;answers(c,q,cb,3)},
 lift(c,q,cb){c.stage.innerHTML=`<div class="lift">${[...Array(12)].map((_,i)=>{const r=String((i+1)*q.t).padStart(2,'0');return i<q.a-1?`<div><small>${i+1} × ${q.t}</small><span class="a">${r.slice(0,-1)}</span><span class="b">${r.slice(-1)}</span></div>`:`<div class="${i==q.a-1?'':'leeg'}"><small>${i+1} × ${q.t}</small>${i==q.a-1?'❓':c.g.s}</div>`}).join('')}</div>`;answers(c,q,cb,3)},
 pick(c,q,cb){targets(c,q,cb,4,{pre:`<div class="me bob">${pic(c.g.me)}</div>`})},
 float(c,q,cb){targets(c,q,cb,4,{cls:'abs',st:i=>`top:${i*24}%;font-size:clamp(40px,8vh,72px);flex-direction:row;gap:6px;animation:drift ${9+rnd(4)}s linear ${-1-i*2.1}s infinite`})},
 popup(c,q,cb){targets(c,q,cb,5,{cls:'abs',st:i=>`left:${[4,28,52,76,40][i]}%;top:${[8,46,6,44,52][i]}%;font-size:clamp(48px,10vh,84px);transition:opacity .35s,transform .35s`});const b=[...c.stage.children];const ok=q.a*q.t;const g0=c.st.g=(c.st.g||0)+1;const tick=()=>{if(c.st.g!=g0||!b[0].isConnected)return;b.forEach(e=>{const h=Math.random()<.4;e.style.opacity=h?.0:1;e.style.transform=h?'translateY(40px) scale(.5)':'';e.style.pointerEvents=h?'none':''});later(tick,1500)};later(tick,1800)},
 lanes(c,q,cb){targets(c,q,(v,b)=>{const w=$('#surf');if(w)w.style.left=b.offsetLeft+b.offsetWidth/2+'px';cb(v,b)},3,{cls:'bob',st:()=>'margin:0 5vw 16vh'});c.stage.insertAdjacentHTML('beforeend',`<div class="run" id="surf" style="left:50%;top:84%">${c.g.s}</div>`);c.stage.querySelectorAll('.tg>span:first-child').forEach(e=>e.textContent=c.g.e)},
 beam(c,q,cb){targets(c,q,cb,5,{cls:'abs',st:i=>`left:${[5,30,56,78,42][i]}%;top:${[10,48,8,46,64][i]}%;font-size:clamp(40px,8vh,70px)`,post:'<div id="dark" style="position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 50%,transparent 95px,#061126f0 170px)"></div>'});
  const mv=e=>{const r=c.stage.getBoundingClientRect(),d=$('#dark');if(d)d.style.background=`radial-gradient(circle at ${e.clientX-r.left}px ${e.clientY-r.top}px,transparent 95px,#061126f0 170px)`};c.stage.style.touchAction='none';c.stage.onpointermove=mv;c.stage.onpointerdown=mv;
  c.stage.querySelectorAll('.tg').forEach(b=>{b.onpointerdown=null;b.onclick=()=>cb(+b.dataset.v,b)});c.ans.innerHTML='<span class="ready">Veeg om te schijnen. Tik op het goede bootje.</span>'},
 sum(c,q,cb){const p=q.a*q.t;c.stage.innerHTML=`<div class="tg bob"><span style="font-size:1.5em">${pic(c.g.s)}</span><span class="lab">${p}</span></div>`;c.qe.innerHTML=`<small>${c.g.q(p)}</small>`;
  const w=shuf([1,2,3,4,5,6,7,8,9,10,11,12].filter(x=>x!=q.a)).sort((x,y)=>Math.abs(x-q.a)-Math.abs(y-q.a)).slice(0,5);c.ans.innerHTML=shuf([q.a,...shuf(w).slice(0,3)]).map(v=>`<button class="ans" data-v="${v}">${v} × ${q.t}</button>`).join('');c.ans.querySelectorAll('.ans').forEach(b=>b.onclick=()=>cb(+b.dataset.v,b,q.a))},
 num(c,q,cb){const p=q.a*q.t;c.stage.innerHTML=`<div class="tg bob"><span>${pic(c.g.s)}</span><span class="lab">${p}</span></div>`;c.qe.innerHTML=`<small>${c.g.q(p)}</small>? × ${q.t} = ${p}`;c.ans.innerHTML=`<div class="nums">${[...Array(12)].map((_,i)=>`<button class="ans" data-v="${i+1}">${i+1}</button>`).join('')}</div>`;c.ans.querySelectorAll('.ans').forEach(b=>b.onclick=()=>cb(+b.dataset.v,b,q.a))},
 build(c,q,cb){const p=q.a*q.t;let n=0;c.qe.innerHTML=`<small>${c.g.q(p)}</small>`;c.ans.innerHTML=`<button class="ans" id="mi">−</button><span class="ans" id="nn" style="box-shadow:none;display:grid;place-items:center">0</span><button class="ans" id="pl">＋</button><button class="ans" id="ok" style="background:#7be495">Klaar!</button>`;
  const d=()=>{c.stage.innerHTML=`<div class="pile">${`<span>${pic(c.g.s)}</span>`.repeat(n)}</div>`;$('#nn').textContent=n};d();$('#pl').onclick=()=>{if(n<12){n++;sfx.tap();d()}};$('#mi').onclick=()=>{if(n){n--;sfx.tap();d()}};$('#ok').onclick=e=>{if(n)cb(n,e.target,q.a)}},
 rain(c,q,cb){targets(c,q,cb,4,{cls:'abs',st:i=>`left:${6+i*24}%;font-size:clamp(34px,6.5vh,58px);animation:fall ${6+rnd(3)}s linear ${-rnd(25)/10}s infinite`});clock(c)},
 race(c,q,cb){const b=S.best[c.t];if(!c.st.r){c.st.r=1;c.stage.innerHTML=`<div class="track"><div class="lane" style="top:0"><span class="run" id="me" style="left:5%"><span class="${c.g.s=='✈️'?'':'fl'}">${pic(c.g.s)}</span></span><span class="fin">🏁</span><span class="lt">Jij</span></div><div class="lane" style="bottom:0"><span class="run" id="gh" style="left:5%;opacity:.55;transition:none"><span class="${b&&c.g.s!='✈️'?'fl':''}">${b?pic(c.g.s):c.g.e}</span></span><span class="fin">🏁</span><span class="lt">${b?'Jouw record':'Zet je eerste record!'}</span></div></div>`;
   c.hit=()=>{$('#me').style.left=5+c.good/c.tot*84+'%'};const gg=gen,tk=()=>{if(gg!=gen||!$('#gh'))return;if(!$('.veil'))$('#gh').style.left=5+Math.min(1,c.time()/(b||60))*84+'%';requestAnimationFrame(tk)};tk()}answers(c,q,cb,c.g.c||4)},
 bar(c,q,cb){if(!c.st.r){c.st.r=1;c.st.v=70;c.stage.innerHTML=`<div class="me bob" id="bm">${pic(c.g.s)}</div><div class="bar"><i id="bi"></i><span id="bt"></span></div>`;c.hit=()=>{c.st.v=Math.min(100,c.st.v+28)};let l=performance.now();const gg=gen,tk=n=>{if(gg!=gen||!$('#bi'))return;if(!$('.veil'))c.st.v=Math.max(0,c.st.v-(n-l)/1000*6);l=n;$('#bi').style.width=c.st.v+'%';$('#bt').textContent=c.st.v<18?'Snel een goed antwoord!':c.g.b;requestAnimationFrame(tk)};requestAnimationFrame(tk)}answers(c,q,cb)},
 exam(c,q,cb){let v='';c.stage.innerHTML=`<div class="prog">${[...Array(12)].map((_,i)=>`<i class="${i<(c.tot>12?c.good%12:c.good)?'ok':''}">${pic(c.g.s)}</i>`).join('')}</div>`;const d=()=>c.qe.innerHTML=`${q.a} × ${q.t} = ${v||'?'}`;d();
  c.ans.innerHTML=`<div class="pad">${[1,2,3,4,5,6,7,8,9,0,'⌫','OK'].map(k=>`<button class="ans ${k=='OK'?'okb':''}" data-k="${k}">${k}</button>`).join('')}</div>`;c.ans.querySelectorAll('.ans').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k=='OK'){if(v)cb(+v,b)}else{sfx.tap();if(k=='⌫')v=v.slice(0,-1);else if(v.length<3)v+=k;d()}})},
 memory(c){const rounds=[c.o.queue.slice(0,6),c.o.queue.slice(6)];c.qe.innerHTML='<small>Zoek de som en het antwoord</small>';const rd=()=>{const r=rounds.shift();if(!r)return c.fin();let cards=shuf(r.flatMap(q=>[{q,x:`${q.a} × ${q.t}`},{q,x:q.a*q.t}])),op=[],lock=0,n=0;c.stage.innerHTML=`<div class="mem">${cards.map((_,i)=>`<button data-i="${i}">${c.g.s}</button>`).join('')}</div>`;
   c.stage.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=cards[b.dataset.i];if(lock||k.o||k.ok)return;k.o=1;b.className='open';b.textContent=k.x;sfx.tap();op.push([k,b]);if(op.length<2)return;lock=1;const [A,B]=op;op=[];if(A[0].q==B[0].q){[A,B].forEach(z=>{z[0].ok=1;z[1].className='ok'});rec(A[0].q,1);c.pair(B[1]);c.qe.innerHTML=`${A[0].q.a} × ${A[0].q.t} = ${A[0].q.a*A[0].q.t}`;lock=0;if(++n==6)later(rd,1100)}else later(()=>{[A,B].forEach(z=>{z[0].o=0;z[1].className='';z[1].textContent=c.g.s});lock=0},1100)})};rd()}
};
const clock=()=>{};
// ---- uitslag
function result(t,s,r,half){const k=t+'-'+s,ex=s==4,ok=!ex||r.first>=10,bonus=ok?(half?4:8):0;let recd='';
 if(s==3){const o=S.best[t];if(!o||r.time<o){S.best[t]=r.time;recd=o?'🏆 Nieuw record!':'Je eerste record staat!'}}
 const was=S.done[k];if(ok)S.done[k]=1;S.c+=bonus;S.day.n[k]=(S.day.n[k]||0)+1;save();
 const nx=ORDER[ORDER.indexOf(t)+1],m=screen(T[t].bg,T[t].g[s].n,()=>place(t),`<div class="card bord"><div class="big">${hero(ok?(ex?'hero-medal':half?'hero-ok':'hero-win'):'hero-think')}</div><h2>${ok?(ex?`Meester van de tafel van ${t}!`:'Goed gedaan, Ollie!'):'Bijna meester!'}</h2><p>${r.first} van de ${r.tot} in één keer goed.${s==3?` Tijd: ${r.time.toFixed(1).replace('.',',')} seconden. ${recd}`:''}</p>${ok?`<p>Bonus: ${bonus} muntjes ${coin()}</p>`:'<p>Met 10 in één keer goed haal je de meesterproef. Probeer het nog eens!</p>'}${ex&&ok&&!was?`<p>✨ De glittersticker is nu te koop.${nx?` En ${T[nx].place.replace(/^(De|Het) /,x=>x.toLowerCase())} is open!`:''}</p>`:''}<div class="row"><button class="btn blue" id="r1">${pic('shop')} Winkel</button><button class="btn pink" id="r2">Nog een keer</button><button class="btn" id="r3">${ok?(ex?'Naar de kaart':'Volgende spel ▶'):'Terug'}</button></div></div>`);
 if(ok){sfx.win();confetti()}$('#purse').onclick=$('#r1').onclick=()=>shop(t);$('#r2').onclick=()=>dreun(t,s);$('#r3').onclick=()=>ok?(ex?map():intro(t,s+1)):place(t)}
// ---- winkel
const avail=(t,i)=>isOpen(t)&&(i<5||S.done[t+'-4']);
const nav=(t,f)=>{$('#pv').onclick=()=>{sfx.tap();f(ORDER[(ORDER.indexOf(t)+11)%12])};$('#nx').onclick=()=>{sfx.tap();f(ORDER[(ORDER.indexOf(t)+1)%12])}};
const navH=(t,x)=>`<div class="nav"><button class="btn sm" id="pv" aria-label="Vorige">◀</button><span>${pic(T[t].ic)} ${T[t].place}${x||''}</span><button class="btn sm" id="nx" aria-label="Volgende">▶</button></div>`;
function shop(t){const m=screen('market',pic('shop')+' De stickerwinkel',map,navH(t)+`<div class="sheet">${T[t].st.map((x,i)=>{const o=S.own[t+'-'+i],a=avail(t,i);return `<button class="slot ${i==5?'gl':''} ${a||o?'':'shade'}" data-i="${i}">${stk(t,i)}<span>${o?'✅ Van jou':a?`${coin()} ${PRICE(i)}`:i==5&&isOpen(t)?'🔒 Na de meesterproef':'🔒'}</span></button>`}).join('')}</div>`,`<button class="btn sm pink" id="bookb">${pic('book')} Boek</button>`);
 $('#bookb').onclick=()=>book(t);nav(t,shop);
 m.querySelectorAll('.slot').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(S.own[t+'-'+i])return book(t);if(!avail(t,i))return pop(`<h2>🔒 Nog niet te koop</h2><p>${isOpen(t)?'Haal eerst de meesterproef.':'Deze plek is nog op slot.'}</p>`,'Oké');const p=PRICE(i);if(S.c<p)return pop(`<div class="big">${art('bank','🐷')}</div><h2>Nog even sparen</h2><p>Je hebt ${S.c} muntjes. Je hebt er nog ${p-S.c} nodig.</p>`,'Oké');pay(t,i,p)})}
function pay(t,i,p){let n=0;const v=pop(`<h2>${stk(t,i)} ${sname(t,i)}</h2><p>Dit kost ${p} muntjes. Tel uit met muntjes van 10.</p><div class="pile" id="pp" style="min-height:70px;font-size:24px"></div><p class="big" id="pn" style="font-size:40px">0</p><button class="btn" id="ten">${coin()} 10 erbij</button>`,'Toch niet');
 $('#ten').onclick=()=>{if(n>=p)return;n+=10;sfx.coin();$('#pp').innerHTML=`<span class="coin" style="font-size:30px"><i style="font-size:.6em">10</i></span>`.repeat(n/10);$('#pn').textContent=n;if(n==p){$('#p1',v).disabled=true;S.c-=p;S.own[t+'-'+i]=1;S.glue=S.glue||{};S.glue[t+'-'+i]=1;save();setPurse();later(()=>{sfx.win();book(t)},700)}}}
// ---- stickerboek
function book(t){const gl=S.glue||{};const m=screen('book',`${S.dip?'🌟 ':''}${pic('book')} Ollies stickerboek · ${count()}/72`,map,navH(t)+`<div class="sheet">${T[t].st.map((x,i)=>{const k=t+'-'+i,o=S.own[k],w=gl[k];return `<button class="slot ${i==5?'gl':''} ${o&&!w?'':'shade'} ${w?'wait':''}" data-i="${i}">${stk(t,i)}<span>${w?'Tik om te plakken!':o?sname(t,i):'?'}</span></button>`}).join('')}</div>`,(count()==72?`<button class="btn sm pink" id="sh">${S.dip?'🏆 Diploma':'🎤 Show'}</button>`:''));
 $('#purse').onclick=()=>shop(t);nav(t,book);if($('#sh'))$('#sh').onclick=S.dip?diploma:show;
 m.querySelectorAll('.slot').forEach(b=>b.onclick=()=>{const k=t+'-'+b.dataset.i;if(gl[k]){delete gl[k];S.glue=gl;save();sfx.win();confetti();book(t)}else if(!S.own[k])shop(t);else{sfx.tap();b.animate([{transform:'rotate(-6deg) scale(1.08)'},{transform:'rotate(6deg)'},{transform:'none'}],400)}})}
// ---- Grote Tafelshow: 144 sommen, tussendoor bewaard
function show(){if(!S.sq||!S.sq.length){S.sq=shuf([...Array(144).keys()]);save()}const q=S.sq.map(i=>({a:i%12+1,t:Math.floor(i/12)+1,i}));
 play({t:12,s:9,title:'🎤 Grote Tafelshow',g:{k:'exam',s:'🌟'},queue:q,off:144-q.length,max:144,back:map,step:x=>{S.sq=S.sq.filter(i=>i!=x.i);save()},end:()=>{S.dip=1;S.sq=null;save();diploma()}})}
function diploma(){screen('book','🏆 Diploma',map,`<div class="card diploma"><div class="big">${hero('hero-medal')}</div><h2>Tafeldiploma</h2><p class="big" style="font-size:48px">Ollie</p><p>kent alle tafels van 1 tot en met 12<br>en is nu Tafelmeester van Bonaire!</p></div>`);sfx.win();confetti()}
map();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').then(()=>navigator.storage&&navigator.storage.persist&&navigator.storage.persist()).catch(()=>{});

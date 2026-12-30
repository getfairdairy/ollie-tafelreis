import fs from 'fs';import crypto from 'crypto';import zlib from 'zlib';
const r=f=>fs.readFileSync(f,'utf8'),md=x=>crypto.createHash('md5').update(x).digest('hex');fs.mkdirSync('public',{recursive:true});
for(const f of ['data.js','style.css','game.js'])console.log(f,md(r(f)));
// icoon: gouden munt met een keerteken
const N=180,px=Buffer.alloc(N*(N*3+1));for(let y=0;y<N;y++)for(let x=0;x<N;x++){const a=x-89.5,b=y-89.5,d=Math.hypot(a,b),u=Math.abs(a+b)/1.414,v=Math.abs(a-b)/1.414,c=(u<10&&v<42)||(v<10&&u<42)?[23,50,77]:d<62?[255,207,51]:d<70?[168,104,0]:[53,201,214];px.set(c,y*(N*3+1)+1+x*3)}
const crc=b=>{let c=~0;for(const v of b){c^=v;for(let k=0;k<8;k++)c=c>>>1^(c&1?0xedb88320:0)}return ~c>>>0};
const ch=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),l=Buffer.alloc(4),e=Buffer.alloc(4);l.writeUInt32BE(d.length);e.writeUInt32BE(crc(b));return Buffer.concat([l,b,e])};
const hd=Buffer.alloc(13);hd.writeUInt32BE(N,0);hd.writeUInt32BE(N,4);hd[8]=8;hd[9]=2;
fs.writeFileSync('public/icon-180.png',Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',hd),ch('IDAT',zlib.deflateSync(px)),ch('IEND',Buffer.alloc(0))]));
const art=fs.existsSync('public/art')?fs.readdirSync('public/art').filter(f=>f.endsWith('.webp')).sort().map(f=>'art/'+f):[];
const data=r('data.js').replace('/*ART*/',art.map(f=>`'${f.slice(4,-5)}':'${f}'`).join());
const html=`<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no"><meta name="robots" content="noindex"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Tafelreis"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-180.png"><title>Ollies tafelreis</title><style>${r('style.css')}</style></head><body><div id="app"></div><script>${data}\n${r('game.js')}</script></body></html>`;
fs.writeFileSync('public/index.html',html);
fs.writeFileSync('public/manifest.webmanifest',JSON.stringify({name:'Ollies tafelreis',short_name:'Tafelreis',lang:'nl',start_url:'./',scope:'./',display:'standalone',background_color:'#1597b8',theme_color:'#1597b8',icons:[{src:'icon-180.png',sizes:'180x180',type:'image/png'}]}));
const files=['./','manifest.webmanifest','icon-180.png',...art];
const v=md(html+art.map(f=>md(fs.readFileSync('public/'+f))).join()).slice(0,8);
fs.writeFileSync('public/sw.js',`const C='tafel-${v}',F=${JSON.stringify(files)};
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(F.map(f=>new Request(f,{cache:'reload'})));await c.put('klaar',new Response('ok'))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tafel-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode=='navigate'?caches.match('./'):null)||fetch(e.request)))});`);
console.log('versie',v,html.length);

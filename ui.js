// INKO design layer for MIRA
(()=>{
const I=(p,f)=>'<svg viewBox="0 0 24 24" fill="'+(f?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const ic={spk:I('<path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 010 8M19 5a10 10 0 010 14"/>'),off:I('<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6M22 9l-6 6"/>'),
gear:I('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/><circle cx="12" cy="12" r="7"/>'),
plus:I('<path d="M12 5v14M5 12h14"/>'),mic:I('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>'),wave:I('<path d="M3 10v4M7 7v10M12 3v18M17 7v10M21 10v4"/>'),send:I('<path d="M12 19V5M6 11l6-6 6 6"/>'),
play:I('<path d="M7 4l13 8-13 8z"/>',1),again:I('<path d="M20 11a8 8 0 00-14-5L4 8M4 4v4h4M4 13a8 8 0 0014 5l2-2M20 20v-4h-4"/>'),copy:I('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H6a2 2 0 00-2 2v10"/>'),
up:I('<path d="M3 11h4v9H3zM7 11l5-8c3 0 2 4 2 6h6l-2 11H7"/>'),dn:I('<path d="M3 4h4v9H3zM7 13l5 8c3 0 2-4 2-6h6L18 4H7"/>'),
chat:I('<path d="M4 5h16v11H9l-5 4z"/>'),hist:I('<path d="M4 12a8 8 0 108-8 9 9 0 00-7 3M5 3v4h4M12 8v5l3 2"/>'),find:I('<circle cx="10" cy="10" r="6"/><path d="M15 15l5 5"/>'),menu:I('<path d="M4 6h16M4 12h16M4 18h16"/>')};
document.querySelectorAll('style').forEach(s=>s.remove());
const css=document.createElement('style');css.textContent=`
:root{--bg:#f0eeea;--ink:#141210;--o:#dd3f02;--bar:#b4b4b4;--bot:#e68c6b;--nav:#e9b09b;--card:#fff}
:root[data-theme=dark]{--bg:#141210;--ink:#f0eeea;--bar:#3a3735;--bot:#7a3418;--nav:#4a2a1d;--card:#26221e}
*{box-sizing:border-box}html,body{height:100%;margin:0}
body{display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font:16px system-ui,sans-serif;max-width:520px;margin:auto;padding:env(safe-area-inset-top) 10px env(safe-area-inset-bottom)}
button{border:0;background:none;color:inherit;font:inherit;padding:0}svg{width:24px;height:24px}
#scroll{flex:1;overflow-y:auto}
#hero{position:relative;padding-top:8px}#face{background:#000;border-radius:28px;height:36vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10%}
#eyes{display:flex;gap:22%;width:100%;justify-content:center}.eye{width:25%;max-width:110px;height:13vh;border-radius:50%}
.eye,#mouth{background:var(--e,#dd3f02);transition:.15s}#mouth{width:34%;height:4.5vh;border-radius:0 0 26px 26px}
.blink .eye,.muted .eye{height:2.6vh!important;border-radius:20px!important}.muted #mouth{height:1.8vh!important;border-radius:20px!important}
.talk #mouth{animation:talk .25s infinite alternate}@keyframes talk{to{height:8vh;width:22%;border-radius:30px}}
.happy .eye{height:7vh;border-radius:50% 50% 12px 12px}.think .eye{transform:translateY(-10px);height:8vh}
[data-mood=sad] #mouth,[data-mood=angry] #mouth{border-radius:26px 26px 0 0}[data-mood=angry] .eye:first-child{rotate:15deg;height:6vh}[data-mood=angry] .eye:last-child{rotate:-15deg;height:6vh}
.top{position:absolute;top:18px;color:var(--o);z-index:2}.top svg{width:34px;height:34px}
#spk{left:12px}#gear{right:12px}#hello{text-align:center;font-weight:900;margin:4px}
#head{display:none;align-items:center;justify-content:space-between;padding:8px;font-weight:900;font-size:20px}#head button{color:var(--o)}
#log{display:flex;flex-direction:column;gap:8px;padding:8px 0}
.m{padding:12px 16px;border-radius:22px;background:var(--bot);max-width:85%;align-self:flex-start;overflow-wrap:anywhere}.me{align-self:flex-end;background:var(--bar)}
.acts{display:flex;gap:18px;padding:0 8px}.acts svg{width:20px;height:20px}.acts .on{color:var(--o)}
#bar{display:flex;gap:6px;align-items:center;background:var(--bar);border-radius:40px;padding:6px}
.rd{width:40px;height:40px;flex:none;border-radius:50%;background:var(--o);color:#000;display:grid;place-items:center}
.rd.on{outline:3px solid var(--ink)}#in{flex:1;min-width:0;border:0;background:none;color:var(--ink);font:inherit;outline:0}
nav{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:6px 0;text-align:center;font-weight:800;font-size:13px}nav span{display:grid;place-items:center;background:var(--nav);border-radius:18px;padding:5px}
.sheet{position:fixed;left:50%;translate:-50%;bottom:0;width:min(520px,100%);max-height:85%;overflow:auto;background:var(--card);border-radius:28px 28px 0 0;padding:16px 20px;box-shadow:0 0 30px #0008;z-index:5;display:flex;flex-direction:column;gap:10px}
.sheet[hidden]{display:none}.sheet h2{margin:0;text-align:center}
.row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;text-align:left}.sw{width:54px;height:28px;border-radius:20px;background:#888;padding:3px;flex:none}.sw:after{content:"";display:block;width:22px;height:22px;border-radius:50%;background:#fff}.sw.on{background:#000}.sw.on:after{margin-left:26px}
.sheet input,.sheet textarea,.sheet .btn{border:1px solid var(--o);border-radius:16px;padding:10px;background:none;color:inherit;font:inherit;width:100%}
.chip{border:1px solid var(--o);border-radius:16px;padding:6px 10px;margin:3px}.chip.on{background:var(--o);color:#fff}
@media print{#hero,#bar,nav,.acts,.sheet,#hello{display:none!important}body,#scroll{height:auto;overflow:visible;display:block}}`;
document.head.append(css);
const el=(tag,h,c)=>{const e=document.createElement(tag);e.innerHTML=h||'';if(c)e.className=c;return e};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
// layout
const scroll=el('div'),hero=el('div'),head=el('div'),hello=el('div','Welcome'),bar=$('bar'),panel=$('panel'),gear=$('gear');
scroll.id='scroll';hero.id='hero';head.id='head';hello.id='hello';
const spk=el('button','','top');spk.id='spk';gear.className='top';gear.innerHTML=ic.gear;
hero.append(spk,face,gear);head.innerHTML='<button></button><span></span><button></button>';
scroll.append(head,hero,hello,log);document.body.prepend(scroll);
head.style.position='sticky';head.style.top=0;head.style.background='var(--bg)';
const plus=el('button',ic.plus,'rd'),mic=$('mic'),wave=el('button',ic.wave,'rd'),go=$('go');
mic.className=go.className='rd';mic.innerHTML=ic.mic;go.innerHTML=ic.send;plus.ariaLabel='New chat';wave.ariaLabel='Voice conversation';
bar.prepend(plus);bar.append(mic,wave,go);
const nav=el('nav');document.body.append(nav);
scroll.onscroll=()=>{
  const stay=voice,y=scroll.scrollTop,h=hero.offsetHeight||1;
  hero.style.cssText=stay?'position:sticky;top:0;z-index:3;background:var(--bg);padding-bottom:6px':'opacity:'+Math.max(0,1-y/(h*.7));
  face.style.height=stay?'30vh':'';
  hello.style.opacity=stay?1:hero.style.opacity;
  head.style.display=!stay&&y>h*.8?'flex':'none';
};
// chats
let chats=get('miraChats',[]),cur;
const save=()=>put('miraChats',chats.slice(-30));
const title=()=>{head.children[1].textContent=cur.name||'Greetings'};
function bubble(t,c){
  if(c==='img'){const d=el('div','','m me'),im=new Image();im.src=t;im.alt='Your picture';im.style.cssText='max-width:100%;border-radius:12px;display:block';d.append(im);log.append(d);return d}
  const d=el('div','','m '+(c||''));d.textContent=t;log.append(d);
  if(c!=='me'&&t)actions(d,t,[...cur.msgs].reverse().find(m=>m[0]==='me')?.[1]||'');
  return d;
}
window.add=(t,c)=>{if(t)cur.msgs.push([c||'',t]);if(c==='me'&&!cur.name)cur.name=t.slice(0,24);bubble(t,c);title();save();setTimeout(()=>scroll.scrollTop=cur.msgs.length>2?scroll.scrollHeight:0,30)};
function open(c){
  cur=c;log.innerHTML='';const all=c.msgs;c.msgs=[];
  for(const [k,t] of all){c.msgs.push([k,t]);bubble(t,k)}
  title();scroll.scrollTop=0;
}
function fresh(){const c={id:Date.now(),name:'',pin:false,msgs:[]};chats.push(c);open(c);add('Hi, I’m MIRA. Messages I can’t answer and feedback you send are saved so I can improve.')}
// reply buttons
function actions(d,text,q){
  const row=el('div','','acts');
  const b=(icon,label,fn)=>{const x=el('button',icon);x.ariaLabel=label;x.onclick=()=>fn(x);row.append(x)};
  b(ic.play,'Read aloud',async()=>{const v=voice;voice=true;await say(d.textContent);voice=v});
  b(ic.again,'Another answer',()=>{
    const n=norm(q),all=[...(window.KB||[]),...base].filter(([p])=>p.test(n)).flatMap(e=>[].concat(e[1])).filter(a=>typeof a==='string').map(a=>a.replace(/ ?\[fig:\w+\]$/,'').replace('{n}',''));
    const other=all.filter(a=>a!==d.textContent);
    add(other.length?pick(other):'That’s my only answer for this one. Tap thumbs down and tell me a better one.');
  });
  b(ic.copy,'Copy',async x=>{try{await navigator.clipboard.writeText(d.textContent);x.className='on'}catch(e){add('I couldn’t copy that.')}});
  b(ic.dn,'Dislike',x=>{x.className='on';ask(false,q,text)});
  b(ic.up,'Like',x=>{x.className='on';ask(true,q,text)});
  log.append(row);
}
// sheets
const modal=el('div','','sheet');modal.hidden=true;document.body.append(modal);
function show(name){modal.innerHTML='';modal.hidden=false;panel.hidden=true;const x=el('button','✕ Close');x.onclick=()=>modal.hidden=true;modal.append(x,el('h2',name))}
function item(label,fn,box){const x=el('button','','row');x.textContent=label;x.onclick=fn;(box||modal).append(x);return x}
const YN=['Yes','Somewhat','No'];
const LIKE=[['What did you like most?',['Clear','Correct','Friendly','Short']],['Did it answer your question?',YN],['Was it easy to understand?',YN],['How was the length?',['Too short','Just right','Too long']],['Did you learn something?',YN],['How was the tone?',['Warm','Fine','Stiff']],['Would you use it for study?',YN],['What should she do more?',['Examples','Diagrams','Voice','Detail']]];
const NO=[['What was wrong?',['Wrong','Unclear','Off topic','Rude']],['Did she understand your question?',YN],['Was it confusing?',YN],['How was the length?',['Too short','Just right','Too long']],['Was something missing?',['Example','Diagram','Steps','Nothing']],['How was the tone?',['Warm','Fine','Stiff']],['Did you try rephrasing?',['Yes','No']],['What should improve first?',['Accuracy','Understanding','Speed','Voice']]];
function ask(liked,q,a){
  show(liked?'What did you like?':'What went wrong?');const got={};
  (liked?LIKE:NO).forEach(([question,opts],i)=>{
    const box=el('div','<div>'+(i+1)+'. '+question+'</div>');
    opts.forEach(o=>{const c=el('button',o,'chip');c.onclick=()=>{box.querySelectorAll('.chip').forEach(k=>k.classList.remove('on'));c.classList.add('on');got[question]=o};box.append(c)});
    modal.append(box);
  });
  const own=el('textarea');own.placeholder='Your own opinion (optional)';own.rows=3;
  const ok=el('button','Send feedback','btn');
  ok.onclick=async()=>{ok.disabled=true;const d=await post({type:'feedback',liked,q,a,answers:got,opinion:own.value});modal.hidden=true;add(d.ok?'Thank you for the feedback!':'I couldn’t send that feedback just now.')};
  modal.append(own,ok);
}
// settings
const root=document.documentElement;
let dark=get('miraDark',matchMedia('(prefers-color-scheme: dark)').matches);
const theme=()=>root.dataset.theme=dark?'dark':'light';theme();
const extra=[...panel.children].filter(x=>!['voice','next'].includes(x.id));
panel.className='sheet';
function support(){
  show('❤ Support us');
  const url=window.SUPPORT_URL||'';
  modal.append(el('p','MIRA is built by INKO. Your support helps her grow.'));
  if(/^https:\/\//.test(url))item('💳 Support with money',()=>window.open(url,'_blank','noopener'));
  else modal.append(el('p','Money support is coming soon.'));
  modal.append(el('p','<b>Follow us</b>'));
  [['X','https://x.com/INKO_Co'],['Instagram','https://instagram.com/inko.co'],['TikTok','https://tiktok.com/@officialinko.co'],['Telegram','https://t.me/INKOco']]
    .forEach(([n,u])=>item(n,()=>window.open(u,'_blank','noopener')));
}
function settings(){
  panel.innerHTML='';panel.append(el('h2','SETTING'));
  const sw=(label,on,fn)=>{const r=el('div','<span>'+label+'</span>','row'),s=el('button','','sw'+(on?' on':''));s.ariaLabel=label;s.onclick=()=>{fn();settings()};r.append(s);panel.append(r)};
  sw('Pin',cur.pin,()=>{cur.pin=!cur.pin;save()});
  sw('Voice',voice,mute);
  sw('Dark mode',dark,()=>{dark=!dark;put('miraDark',dark);theme()});
  item('Print',()=>{panel.hidden=true;print()},panel);
  item('Share',async()=>{const text=cur.msgs.filter(m=>m[0]!=='img').map(([k,t])=>(k?'Me: ':'MIRA: ')+t).join('\n');try{navigator.share?await navigator.share({text}):await navigator.clipboard.writeText(text)}catch(e){}},panel);
  item('Rename',()=>{const n=prompt('Chat name',cur.name);if(n){cur.name=n;title();save()}},panel);
  item('Delete',()=>{if(confirm('Delete this chat?')){chats=chats.filter(c=>c!==cur);panel.hidden=true;fresh()}},panel).style.color='var(--o)';
  item('❤ Support us',support,panel);
  panel.append(...extra);item('Close',()=>panel.hidden=true,panel);
}
gear.onclick=head.children[2].onclick=()=>{modal.hidden=true;settings();panel.hidden=false};head.children[2].innerHTML=ic.gear;
// speaker
const oldVoice=$('voice').onclick;
function paint(){spk.innerHTML=head.children[0].innerHTML=voice?ic.spk:ic.off;face.classList.toggle('muted',!voice);scroll.onscroll()}
function mute(){oldVoice();paint()}
spk.onclick=head.children[0].onclick=mute;paint();
new MutationObserver(()=>{if(!voice&&!face.classList.contains('muted'))face.classList.add('muted')}).observe(face,{attributes:true,attributeFilter:['class']});
// mic (one message) and wave (continuous conversation)
let live=false,ear=null;
const speaking=()=>(player&&!player.paused&&!player.ended)||(synth&&synth.speaking);
function hush(){say.n=(say.n||0)+1;if(player)player.pause();if(synth)synth.cancel();clearTimeout(timer);face.className=''}
const clean2=x=>x.toLowerCase().replace(/[^a-z0-9 ]/g,'').split(' ').filter(Boolean);
function isEcho(heard){
  const last=[...cur.msgs].reverse().find(m=>!m[0]);if(!last)return false;
  const mine=new Set(clean2(last[1])),w=clean2(heard);
  return w.length&&w.filter(x=>mine.has(x)).length/w.length>.6;
}
let spokeAt=0;setInterval(()=>{if(speaking())spokeAt=Date.now()},300);
function hear(once){
  if(ear)return;
  if(!SR){live=false;return add('I can’t use the mic here. Use your keyboard’s mic.')}
  const r=ear=new SR();r.lang='en-NG';r.interimResults=true;
  r.onresult=e=>{
    const res=e.results[e.results.length-1],t=res[0].transcript.trim();
    const recent=Date.now()-spokeAt<1500;
    if(!once&&recent&&isEcho(t))return;
    if(!once&&speaking()&&clean2(t).length>1)hush();
    if(res.isFinal&&t){hush();input.value=t;send()}
  };
  r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){live=false;add('Please allow the microphone, then try again.')}};
  r.onend=()=>{ear=null;mic.classList.remove('on');if(live)setTimeout(()=>live&&hear(),300);else wave.classList.remove('on')};
  try{r.start();if(once)mic.classList.add('on')}catch(e){ear=null}
}
mic.onclick=()=>{live=false;wave.classList.remove('on');hush();if(ear){ear.abort();ear=null}setTimeout(()=>hear(true),200)};
wave.onclick=()=>{live=!live;wave.classList.toggle('on',live);if(live){if(!voice)mute();hear()}else{hush();if(ear)ear.abort()}};
const react=face.onclick;face.onclick=()=>speaking()?hush():react();
const pic=el('input');pic.type='file';pic.accept='image/*';pic.hidden=true;document.body.append(pic);
const MAX=2,today=()=>new Date().toDateString();
const used=()=>{const u=get('miraPics',{});return u.d===today()?u.n:0};
plus.onclick=()=>{
  show('Add a picture');
  const left=ADMIN?Infinity:Math.max(0,MAX-used());
  modal.append(el('p',ADMIN?'Admin: no daily limit.':'You can send '+MAX+' pictures a day. Left today: '+left+'.'+(left?'':' Come back tomorrow.')));
  modal.append(el('p','Pictures are sent to Google to be read. Don’t send private ones. Type a question first if you have one.'));
  if(left){const b=el('button','Choose picture','btn');b.onclick=()=>{modal.hidden=true;pic.click()};modal.append(b)}
};plus.ariaLabel='Add a picture';
pic.onchange=()=>{
  const f=pic.files[0];if(!f)return;const im=new Image();
  im.onload=()=>{const k=Math.min(1,480/Math.max(im.width,im.height)),cv=el('canvas');cv.width=im.width*k;cv.height=im.height*k;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
    if(!ADMIN){if(used()>=MAX)return add('You’ve used today’s '+MAX+' pictures.');put('miraPics',{d:today(),n:used()+1})}
    const data=cv.toDataURL('image/jpeg',.7),q=input.value.trim();input.value='';
    add(data,'img');if(q)add(q,'me');URL.revokeObjectURL(im.src);face.className='think';
    post({type:'vision',image:data,q}).then(d=>{face.className='';const t=d.text||'I couldn’t reach my picture reader.';mood(q,t);add(t);say(t)});
  };
  im.src=URL.createObjectURL(f);pic.value='';
};
// tabs
function list(name,search){
  show(name);const box=el('div');
  const draw=(s='')=>{box.innerHTML='';[...chats].reverse().sort((a,b)=>b.pin-a.pin).filter(c=>(!s||c.msgs.some(m=>m[0]!=='img'&&m[1].toLowerCase().includes(s)))).forEach(c=>item((c.pin?'📌 ':'')+(c.name||'Greetings'),()=>{modal.hidden=true;open(c)},box))};
  if(search){const i=el('input');i.placeholder='Search your chats';i.oninput=()=>draw(i.value.toLowerCase());modal.append(i)}
  modal.append(box);draw();
}
[['Chat',ic.chat,()=>{modal.hidden=panel.hidden=true;scroll.scrollTop=scroll.scrollHeight}],
['History',ic.hist,()=>list('History')],['Search',ic.find,()=>list('Search',true)],
['Menu',ic.menu,()=>{show('Menu');item('New chat',()=>{modal.hidden=true;fresh()});item('About MIRA',()=>{modal.hidden=true;add('I’m MIRA, a study helper in training, made by INKO.')});item('❤ Support us',support);item('Visit INKO',()=>location.href='https://inko-co.pages.dev')}]
].forEach(([n,i,f])=>{const b=el('button','<span>'+i+'</span>'+n);b.onclick=f;nav.append(b)});
chats.length?open(chats[chats.length-1]):fresh();
})();

// ---- face: emotions, eye movement and lip sync ----
(()=>{
const css=document.createElement('style');css.textContent=`
.eye,#mouth{transition:height .12s,width .12s,border-radius .2s,rotate .2s,translate .2s,background .3s}#eyes{transition:translate .35s}
.lips #mouth{animation:none!important;transition:none}
#face[data-mood=happy] .eye{height:8vh;border-radius:50% 50% 14% 14%}
#face[data-mood=sad] .eye{height:9vh;translate:0 8px;border-radius:30% 30% 50% 50%}#face[data-mood=sad] .eye:first-child{rotate:-14deg}#face[data-mood=sad] .eye:last-child{rotate:14deg}
#face[data-mood=angry] .eye{height:6vh;border-radius:14px 14px 50% 50%}#face[data-mood=angry] .eye:first-child{rotate:18deg}#face[data-mood=angry] .eye:last-child{rotate:-18deg}
#face[data-mood=surprised] .eye{height:15vh;width:22%}#face[data-mood=surprised]:not(.lips) #mouth{width:16%;height:8vh;border-radius:50%}
#face[data-mood=love] .eye{height:11vh;border-radius:50% 50% 50% 50%/35% 35% 65% 65%;animation:beat .8s infinite alternate}@keyframes beat{to{scale:1.1}}
#face[data-mood=confused] .eye:first-child{height:14vh}#face[data-mood=confused] .eye:last-child{height:6vh;translate:0 -8px}#face[data-mood=confused] #mouth{rotate:-7deg;height:2vh;border-radius:12px}
#face[data-mood=sleepy] .eye{height:3.5vh;border-radius:4px 4px 30px 30px}
#face[data-mood=wink] .eye:last-child{height:2.4vh;border-radius:20px}
#face.blink .eye{height:2vh;border-radius:20px}`;
document.head.append(css);
const colour={happy:'#dd3f02',sad:'#4aa3ff',angry:'#ff2d20',surprised:'#ffc531',love:'#ff4f8b',confused:'#a77bff',sleepy:'#8a8f98',wink:'#2fbf7a'};
const rules=[['love',/\b(love|marry|beautiful|cute|sweet|birthday)\b/],['angry',/angry|hate|stupid|fuck|stop it|annoy/],['sad',/sad|sorry|cry|lonely|hurt|tired|stress|bad day/],['surprised',/wow|really|amazing|boo|surpris|omg/],['sleepy',/sleep|good ?night|bored|boring/],['wink',/joke|riddle|truth|dare|game|haha|lol/],['confused',/not sure|don.t know|don.t have|confus|say that again/],['happy',/hello|\bhi\b|great|thank|good|nice|correct|yay|welcome|glad/]];
let calm;
function feel(m){
  face.dataset.mood=m;face.style.setProperty('--e',colour[m]||'#dd3f02');
  clearTimeout(calm);if(m)calm=setTimeout(()=>feel(''),9000);
}
window.mood=(t,r)=>{
  const hit=s=>rules.find(([,p])=>p.test(s.toLowerCase()));
  const found=hit(t)||hit(r);feel(found?found[0]:'');
};
// eyes look around
setInterval(()=>{
  const x=face.classList.contains('think')?12:Math.round(Math.random()*24-12);
  $('eyes').style.translate=Math.random()<.4?'0 0':x+'px '+Math.round(Math.random()*8-4)+'px';
},1800);
// lip sync: measure loudness of her voice, then follow playback time
const Ctx=window.AudioContext||window.webkitAudioContext;
let ctx,seen,levels;
async function measure(src){
  levels=null;
  try{
    ctx=ctx||new Ctx();
    const bytes=Uint8Array.from(atob(src.split(',')[1]),c=>c.charCodeAt(0));
    const buf=await ctx.decodeAudioData(bytes.buffer),d=buf.getChannelData(0),step=Math.floor(buf.sampleRate/30),out=[];
    for(let i=0;i<d.length;i+=step){let s=0,n=Math.min(step,d.length-i);for(let j=0;j<n;j++)s+=d[i+j]**2;out.push(Math.sqrt(s/n))}
    const top=Math.max(...out)||1;if(src===seen)levels=out.map(v=>v/top);
  }catch(e){}
}
const mouth=$('mouth');
(function frame(){
  if(player&&player.src!==seen){seen=player.src;measure(seen)}
  let v=null;
  if(player&&!player.paused&&!player.ended&&levels)v=levels[Math.floor(player.currentTime*30)]||0;
  else if(synth&&synth.speaking&&voice)v=Math.abs(Math.sin(Date.now()/90))*(.4+.6*Math.abs(Math.sin(Date.now()/370)));
  if(v!==null){face.classList.add('lips');mouth.style.height=(1+v*8)+'vh';mouth.style.width=(34-v*10)+'%';mouth.style.borderRadius=v>.35?'45%':'0 0 26px 26px'}
  else if(face.classList.contains('lips')){face.classList.remove('lips');mouth.style.cssText=''}
  requestAnimationFrame(frame);
})();
})();

// ---- faster voice: fetch sentence by sentence, play as each arrives ----
window.say=async function(r){
  if(!voice)return;
  if(player)player.pause();
  if(synth)synth.cancel();
  const ticket=say.n=(say.n||0)+1;
  const [first,...rest]=r.split(/(?<=[.!?])\s+/),parts=[first.slice(0,200)];
  for(const s of rest){
    const last=parts.length-1;
    if(last>0&&(parts[last]+' '+s).length<=190)parts[last]+=' '+s;else parts.push(s.slice(0,200));
  }
  const get=async t=>{const d=heard.get(t)||await post({type:'tts',text:t});if(d.audio)heard.set(t,d);return d};
  const jobs=parts.map(get);
  for(let i=0;i<parts.length;i++){
    const d=await jobs[i];
    if(ticket!==say.n||!voice)return;
    if(!d.audio)return phoneSay(parts.slice(i).join(' '));
    player=new Audio('data:audio/mpeg;base64,'+d.audio);
    player.onplay=()=>{clearTimeout(timer);face.className='talk'};
    const ok=await new Promise(done=>{
      player.onended=player.onpause=()=>{face.className='';done(true)};
      player.play().catch(()=>done(false));
    });
    if(ticket!==say.n)return;
    if(!ok)return phoneSay(parts.slice(i).join(' '));
  }
};

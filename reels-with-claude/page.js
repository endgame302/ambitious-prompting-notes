{
const VID='3ELRISn7FUk',root=document.documentElement;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const load=k=>{try{return localStorage.getItem('rwc-'+k)}catch(e){return null}};
const save=(k,v)=>{try{localStorage.setItem('rwc-'+k,v)}catch(e){}};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const ytUrl=t=>`https://www.youtube.com/watch?v=${VID}&t=${Math.floor(t)}s`;

/* ---------- contents: pinned, drawer, or opened at the edge you hover */
const toc=$('#toc'),tocbtn=$('#tocbtn'),wide=matchMedia('(min-width:1100px)'),hov=$('#hov');
let peeking=false,closeT=0;
const isPinned=()=>wide.matches&&root.classList.contains('pin');
const openToc=(side,peek)=>{clearTimeout(closeT);root.classList.toggle('right',side==='right');root.classList.add('open');peeking=!!peek;tocbtn.setAttribute('aria-expanded','true')};
const closeToc=()=>{root.classList.remove('open');peeking=false;tocbtn.setAttribute('aria-expanded','false')};
const pin=on=>{closeToc();root.classList.toggle('pin',on);if(on)root.classList.remove('right');save('toc',on?'on':'off')};
hov.checked=load('hover')!=='off';hov.onchange=()=>save('hover',hov.checked?'on':'off');
tocbtn.onclick=()=>{if(wide.matches)return pin(true);root.classList.contains('open')?closeToc():(openToc('left'),$('a',toc).focus({preventScroll:true}))};
$('#tochide').onclick=()=>isPinned()?(pin(false),tocbtn.focus()):closeToc();
for(const e of $$('.edge'))e.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse'&&hov.checked&&!isPinned())openToc(e.dataset.side,true)});
toc.addEventListener('pointerleave',()=>{if(peeking&&!root.classList.contains('moving'))closeT=setTimeout(closeToc,260)});
toc.addEventListener('pointerenter',()=>clearTimeout(closeT));
toc.addEventListener('click',e=>{if(e.target.closest('a')&&!isPinned())closeToc()});
document.addEventListener('pointerdown',e=>{if(root.classList.contains('open')&&!isPinned()&&!e.target.closest('#toc,#tocbtn'))closeToc()});
wide.addEventListener('change',closeToc);
const setW=w=>{w=clamp(Math.round(w),220,460);root.style.setProperty('--tocw',w+'px');save('tocw',w)};
const drag=(el,move,end)=>el.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button,a'))return;e.preventDefault();el.setPointerCapture(e.pointerId);root.classList.add('moving');const m=move(e),up=()=>{root.classList.remove('moving');el.removeEventListener('pointermove',m);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);end&&end()};el.addEventListener('pointermove',m);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)});
const grip=$('#tocgrip');
drag(grip,()=>ev=>setW(root.classList.contains('right')?innerWidth-ev.clientX:ev.clientX));
grip.addEventListener('keydown',e=>{const d={ArrowLeft:-20,ArrowRight:20}[e.key];if(d){e.preventDefault();setW(toc.offsetWidth+(root.classList.contains('right')?-d:d))}});

/* ---------- where am I */
const links=$$('.toclist a'),secs=links.map(a=>$(a.getAttribute('href'))),where=$('#where'),prog=$('#prog');
let cur=-1,tick=0;
const spot=()=>{tick=0;let n=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.35)n=i});
 const max=root.scrollHeight-innerHeight;prog.style.transform=`scaleX(${max>0?clamp(scrollY/max,0,1):0})`;
 if(n===cur)return;if(links[cur])links[cur].removeAttribute('aria-current');cur=n;const a=links[n];
 where.textContent=a?$('span',a).textContent:'';if(!a)return;a.setAttribute('aria-current','true');
 const L=$('.toclist'),r=a.getBoundingClientRect(),b=L.getBoundingClientRect();if(r.top<b.top||r.bottom>b.bottom)L.scrollTop+=r.top-b.top-b.height/2};
addEventListener('scroll',()=>{tick=tick||requestAnimationFrame(spot)},{passive:true});addEventListener('resize',spot);spot();

/* ---------- copy */
const copy=async(b,text)=>{const was=b.dataset.w||(b.dataset.w=b.textContent);try{await navigator.clipboard.writeText(text);b.textContent='Copied'}catch(e){const p=b.closest('.prompt');if(p){const r=document.createRange();r.selectNodeContents($('.px',p));const s=getSelection();s.removeAllRanges();s.addRange(r)}b.textContent=p?'Selected':'Not allowed'}clearTimeout(b.tm);b.tm=setTimeout(()=>b.textContent=was,1800)};
for(const b of $$('.copy'))b.onclick=()=>copy(b,$('.px',b.closest('.prompt')).textContent);
$('#copyall').onclick=e=>copy(e.currentTarget,$$('.plist .prompt').filter(p=>!$('.mine',p)).map(p=>$('h3',p).textContent+'\n'+$('.px',p).textContent).join('\n\n'));

/* ---------- checklist */
const boxes=$$('.checks input');let done={};try{done=JSON.parse(load('checks'))||{}}catch(e){}
const count=()=>$('#cnt').textContent=`${boxes.filter(b=>b.checked).length} of ${boxes.length} done`;
for(const b of boxes){const k=b.nextElementSibling.textContent;b.checked=!!done[k];b.onchange=()=>{b.checked?done[k]=1:delete done[k];save('checks',JSON.stringify(done));count()}}
$('#reset').onclick=()=>{done={};boxes.forEach(b=>b.checked=false);save('checks','{}');count()};count();

/* ---------- slides */
const lb=$('#lb'),sl=$$('.gal button');let at=0;
const show=i=>{at=(i+sl.length)%sl.length;const b=sl[at],t=+b.dataset.t,c=$('span',b).textContent;$('#lbi').src=$('img',b).src;$('#lbi').alt=c;$('#lbc').textContent=`${clock(t)}  ${c}`;const a=$('#lbt');a.href=ytUrl(t);a.dataset.t=t};
sl.forEach((b,i)=>b.onclick=()=>{show(i);lb.showModal()});
$('#lbp').onclick=()=>show(at-1);$('#lbn').onclick=()=>show(at+1);$('#lbx').onclick=()=>lb.close();
lb.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();show(at+d)}});
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('close',()=>sl[at].focus({preventScroll:true}));

/* ---------- transcript search */
const tr=$('#tr'),lines=$$('p[data-s]',tr).map(p=>({p,t:+p.dataset.s,s:$('span',p),text:$('span',p).textContent}));
$('#q').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase().replace(/'/g,'’');let n=0;
 for(const l of lines){const i=q?l.text.toLowerCase().indexOf(q):-1;l.p.hidden=!!q&&i<0;l.s.textContent=l.text;
  if(i>=0){n++;const m=document.createElement('mark');m.textContent=l.text.slice(i,i+q.length);l.s.replaceChildren(l.text.slice(0,i),m,l.text.slice(i+q.length))}}
 for(const h of $$('h3',tr)){let x=h.nextElementSibling,any=false;while(x&&x.tagName==='P'){any=any||!x.hidden;x=x.nextElementSibling}h.hidden=!any}
 $('#qn').textContent=q?(n===1?'1 line':n+' lines'):''});

/* ---------- video: YouTube's own player, opened in the page at the moment you choose.
   Where a page can't hold it (a file on disk, or inside another site), the links simply open YouTube. */
const canPlay=/^https?:$/.test(location.protocol)&&self===top;
const pl=$('#pl'),stage=$('#stage'),msg=$('#plm'),plo=$('#plo'),plt=$('#plt');
let player=null,ready=false,state=-1,want=0,tries=0,api=null,lineNow=null,tocNow=null,back=null,stallT=0;
const getApi=()=>api=api||new Promise((ok,no)=>{window.onYouTubeIframeAPIReady=()=>ok(window.YT);const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{api=null;no()};document.head.append(s)});
const label=t=>{plo.href=ytUrl(t);const i=secs.findIndex(s=>s.dataset.a&&t>=+s.dataset.a&&t<+s.dataset.b);plt.textContent=clock(t)+(i<0?'':'  '+$('span',links[i]).textContent);
 if(tocNow!==i){if(links[tocNow])links[tocNow].classList.remove('on');if(links[i])links[i].classList.add('on');tocNow=i}};
const start=t=>{want=t;player=null;ready=false;state=-1;msg.hidden=true;
 const f=document.createElement('iframe');f.title='YouTube video';f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';f.referrerPolicy='strict-origin-when-cross-origin';f.allowFullscreen=true;
 f.src=`https://www.youtube.com/embed/${VID}?enablejsapi=1&playsinline=1&rel=0&autoplay=1&start=${Math.floor(t)}&origin=${encodeURIComponent(location.origin)}`;
 stage.replaceChildren(f);
 /* a player can also stall without reporting anything */
 clearTimeout(stallT);stallT=setTimeout(()=>{if(f.isConnected&&state!==1&&state!==2)msg.hidden=false},9000);
 getApi().then(YT=>{if(!f.isConnected)return;const p=new YT.Player(f,{events:{
  onReady:()=>{if(!f.isConnected)return;player=p;ready=true;if(state!==1)p.playVideo()},
  onStateChange:e=>{state=e.data;if(state===1){tries=0;msg.hidden=true}},
  /* YouTube sometimes refuses the first try (150, 101) and accepts a fresh player */
  onError:()=>{if(!f.isConnected)return;if(tries<2){tries++;setTimeout(()=>f.isConnected&&start(want),700*tries)}else msg.hidden=false}}})}).catch(()=>{})};
const play=t=>{want=t;pl.hidden=false;fit();label(t);if(ready&&state>0&&player.seekTo){player.seekTo(t,true);player.playVideo()}else{tries=0;start(t)}};
$('#plr').onclick=()=>{tries=0;start(want)};
const stop=()=>{stage.replaceChildren();player=null;ready=false;state=-1;pl.hidden=true;if(lineNow)lineNow.p.classList.remove('now');lineNow=null;if(links[tocNow])links[tocNow].classList.remove('on');tocNow=null;if(back&&back.isConnected)back.focus({preventScroll:true})};
$('#plx').onclick=stop;
document.addEventListener('click',e=>{const a=e.target.closest('a[data-t]');if(!a||!canPlay||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();if(lb.open)lb.close();back=a;play(+a.dataset.t)});
setInterval(()=>{if(!ready||state!==1||!player.getCurrentTime)return;const t=player.getCurrentTime();want=t;label(t);
 let n=null;for(const l of lines){if(l.t<=t+.2)n=l;else break}
 if(n===lineNow)return;if(lineNow)lineNow.p.classList.remove('now');lineNow=n;if(!n)return;n.p.classList.add('now');
 if(!tr.matches(':hover,:focus-within'))tr.scrollTop=n.p.offsetTop-tr.clientHeight/2},400);

/* move it by its bar, resize it from any corner; place and size are remembered */
let box=null;try{box=JSON.parse(load('player'))}catch(e){}
const fit=()=>{const mw=innerWidth-16,w=clamp(box?box.w:460,Math.min(356,mw),mw);pl.style.width=w+'px';if(!box){pl.style.left=pl.style.top='';return}
 pl.style.right=pl.style.bottom='auto';pl.style.left=clamp(box.x,8,Math.max(8,innerWidth-w-8))+'px';pl.style.top=clamp(box.y,8,Math.max(8,innerHeight-pl.offsetHeight-8))+'px'};
const hold=()=>{const r=pl.getBoundingClientRect();box={x:r.left,y:r.top,w:r.width};save('player',JSON.stringify(box))};
drag($('.plbar'),e=>{const r=pl.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;return ev=>{box={x:ev.clientX-dx,y:ev.clientY-dy,w:r.width};fit()}},hold);
for(const h of $$('.rs'))drag(h,()=>{const r=pl.getBoundingClientRect(),L=/tl|bl/.test(h.className),T=/ tl| tr/.test(h.className);return ev=>{const w=clamp(L?r.right-ev.clientX:ev.clientX-r.left,Math.min(356,innerWidth-16),innerWidth-16);pl.style.width=w+'px';const ht=pl.offsetHeight;box={w,x:L?r.right-w:r.left,y:T?r.bottom-ht:r.top};fit()}},hold);
addEventListener('resize',()=>{if(!pl.hidden)fit()});

/* ---------- keys: T contents, K play or pause, Esc closes what's open */
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input:not([type=checkbox])'))return;const k=e.key.toLowerCase();
 if(k==='t'){wide.matches?pin(!isPinned()):tocbtn.click()}
 else if(k==='k'){if(!canPlay)return;if(!ready)play(want);else state===1?player.pauseVideo():player.playVideo()}
 else if(e.key==='Escape'&&!lb.open){if(root.classList.contains('open'))closeToc();else if(!pl.hidden)stop()}});
}

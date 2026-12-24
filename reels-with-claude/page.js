{
const VID='3ELRISn7FUk',root=document.documentElement;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const load=k=>{try{return localStorage.getItem('rwc-'+k)}catch(e){return null}};
const save=(k,v)=>{try{localStorage.setItem('rwc-'+k,v)}catch(e){}};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const ytUrl=t=>`https://www.youtube.com/watch?v=${VID}&t=${Math.floor(t)}s`;

/* ---------- contents: pinned, a drawer, or opened from the side whose rail you hover */
const toc=$('#toc'),tocbtn=$('#tocbtn'),wide=matchMedia('(min-width:1100px)'),hov=$('#hov');
let peeking=false,closeT=0,shut=false;
const isPinned=()=>wide.matches&&root.classList.contains('pin');
const openToc=(side,peek)=>{clearTimeout(closeT);closeT=0;const r=side==='right';
 /* put it behind the right edge first, unseen, or it would slide in across the page from the other side */
 if(root.classList.contains('right')!==r){toc.style.transition='none';root.classList.remove('open');root.classList.toggle('right',r);toc.offsetWidth;toc.style.transition=''}
 root.classList.add('open');peeking=!!peek;tocbtn.setAttribute('aria-expanded','true')};
const backToBtn=()=>tocbtn.focus({preventScroll:true});
const closeToc=(back=true)=>{const had=toc.contains(document.activeElement);clearTimeout(closeT);closeT=0;root.classList.remove('open');peeking=false;tocbtn.setAttribute('aria-expanded','false');if(back&&had)backToBtn()};
/* the panel stays visibility:hidden until its slide has begun, and can't take focus before then */
const enter=(n=0)=>{if(!root.classList.contains('open'))return;const a=$('a',toc);a.focus({preventScroll:true});if(document.activeElement!==a&&n<20)requestAnimationFrame(()=>enter(n+1))};
/* a press outside moves focus by itself; only if it landed on nothing, hand it back */
const ifLost=f=>addEventListener('click',()=>{if(document.activeElement===document.body)f()},{once:true});
const pin=on=>{const had=toc.contains(document.activeElement);closeToc(false);root.classList.toggle('pin',on);if(on)root.classList.remove('right');else if(had)backToBtn();save('toc',on?'on':'off');place()};
hov.checked=load('hover')!=='off';hov.onchange=()=>save('hover',hov.checked?'on':'off');
tocbtn.onclick=()=>{if(wide.matches)return pin(true);root.classList.contains('open')?closeToc():(openToc('left'),enter())};
$('#tochide').onclick=()=>isPinned()?(pin(false),tocbtn.focus()):closeToc();
/* the rails sit beside the notes. Next to a docked video its resize handle is close by, so there only the thin strip at the screen's edge opens contents */
const rails=$$('.rail'),strips=[...rails,...$$('.edge')];let wakeT=0;
const opens=t=>{const e=t.closest('.rail,.edge');return e&&(e.className==='edge'||!$('#dock').classList.contains('m-'+e.dataset.side))};
for(const e of strips){e.addEventListener('pointerenter',ev=>{clearTimeout(wakeT);if(ev.pointerType==='mouse'&&opens(e))wakeT=setTimeout(()=>{if(hov.checked&&!isPinned()&&(peeking||!root.classList.contains('open')))openToc(e.dataset.side,true)},110)});e.addEventListener('pointerleave',()=>clearTimeout(wakeT))}
const setRail=s=>{if(!['left','right','both'].includes(s))s='both';for(const e of strips)e.hidden=s!=='both'&&e.dataset.side!==s;for(const b of $$('[data-rail]'))b.setAttribute('aria-pressed',b.dataset.rail===s);return s};
setRail(load('rail'));for(const b of $$('[data-rail]'))b.onclick=()=>{save('rail',setRail(b.dataset.rail));measure()};
/* a panel opened by hovering closes once the mouse is clearly away, whether or not it ever got inside */
const stay=()=>{clearTimeout(closeT);closeT=0},leave=()=>{if(peeking&&!closeT)closeT=setTimeout(()=>{closeT=0;if(peeking&&!root.classList.contains('moving'))closeToc()},300)};
const track=e=>{if(!peeking||e.pointerType!=='mouse')return;const x=e.clientX,l=toc.offsetLeft,d=Math.max(l-x,x-l-toc.offsetWidth);
 /* the video's frame swallows later moves, so entering it anywhere outside the panel counts */
 root.classList.contains('moving')||opens(e.target)||d<=(e.target.tagName==='IFRAME'?0:24)?stay():leave()};
document.addEventListener('pointermove',track);document.addEventListener('pointerover',track);root.addEventListener('pointerleave',leave);
toc.addEventListener('click',e=>{if(e.target.closest('a')&&!isPinned())closeToc(false)});
document.addEventListener('pointerdown',e=>{shut=root.classList.contains('open')&&!isPinned()&&!e.target.closest('#toc,#tocbtn');if(shut){const had=toc.contains(document.activeElement);closeToc(false);if(had)ifLost(backToBtn)}});
wide.addEventListener('change',closeToc);
const setW=w=>{w=clamp(Math.round(w),220,460);root.style.setProperty('--tocw',w+'px');save('tocw',w);place()};
const drag=(el,move,end)=>el.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button,a'))return;e.preventDefault();el.setPointerCapture(e.pointerId);root.classList.add('moving');const m=move(e),up=()=>{root.classList.remove('moving');el.removeEventListener('pointermove',m);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);end&&end()};el.addEventListener('pointermove',m);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)});
const grip=$('#tocgrip');
drag(grip,()=>ev=>setW(root.classList.contains('right')?innerWidth-ev.clientX:ev.clientX));
grip.addEventListener('keydown',e=>{const d={ArrowLeft:-20,ArrowRight:20}[e.key];if(d){e.preventDefault();setW(toc.offsetWidth+(root.classList.contains('right')?-d:d))}});

/* ---------- where am I */
const links=$$('.toclist a'),secs=links.map(a=>$(a.getAttribute('href'))),where=$('#where');
/* the rail is the whole page from top to bottom: a dot for each part, filled in as far as you have read. Dots of short parts are kept apart, so places on the rail and in the page are matched dot by dot */
for(const r of rails)r.innerHTML='<i></i>'+links.map((a,i)=>`<span data-i="${i}"${$('time',a)?'':' class="ref"'} data-n="${$('span',a).textContent}"></span>`).join('');
const dots=rails.map(r=>$$('span',r)),far=()=>Math.max(1,root.scrollHeight-innerHeight);let inPage=[0,1],onRail=[0,1];
const match=(x,a,b)=>{let i=1;while(i<a.length-1&&a[i]<x)i++;const d=a[i]-a[i-1];return b[i-1]+(d?clamp((x-a[i-1])/d,0,1):1)*(b[i]-b[i-1])};
const measure=()=>{const h=rails.find(r=>!r.hidden).offsetHeight,gap=Math.min(12,h/(secs.length+1)),m=far(),at=secs.map(s=>clamp((s.getBoundingClientRect().top+scrollY-innerHeight*.35)/m,0,1)),y=at.map(v=>v*h);
 for(let i=1;i<y.length;i++)y[i]=Math.max(y[i],y[i-1]+gap);for(let i=y.length-1,b=h;i>=0;i--,b-=gap)y[i]=Math.min(y[i],b);
 inPage=[0,...at,1];onRail=[0,...y,h];for(const d of dots)d.forEach((b,i)=>b.style.top=y[i]+'px');fill()};
const fill=()=>{const h=onRail.at(-1),y=match(clamp(scrollY/far(),0,1),inPage,onRail);for(const r of rails)r.firstChild.style.transform=`scaleY(${y/h})`};
/* a press that has just closed contents does nothing more */
for(const r of rails)r.onclick=e=>{clearTimeout(wakeT);if(shut)return;if(!matchMedia('(hover:hover)').matches)return openToc(r.dataset.side);const b=e.target.closest('span');b?secs[b.dataset.i].scrollIntoView():scrollTo(0,far()*match(e.clientY-r.getBoundingClientRect().top,onRail,inPage))};
let cur=-1,tick=0;
const spot=()=>{tick=0;let n=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.35)n=i});
 fill();
 if(n===cur)return;if(links[cur])links[cur].removeAttribute('aria-current');cur=n;for(const d of dots)d.forEach((b,i)=>{b.classList.toggle('on',i===n);b.classList.toggle('past',i<n)});const a=links[n];
 where.textContent=a?$('span',a).textContent:'';if(!a)return;a.setAttribute('aria-current','true');
 const L=$('.toclist'),r=a.getBoundingClientRect(),b=L.getBoundingClientRect();if(r.top<b.top||r.bottom>b.bottom)L.scrollTop+=r.top-b.top-b.height/2};
addEventListener('scroll',()=>{tick=tick||requestAnimationFrame(spot)},{passive:true});addEventListener('resize',()=>{measure();spot()});new ResizeObserver(measure).observe($('main'));measure();spot();

/* ---------- copy */
const card=e=>e.closest('.prompt,.pf');
const title=p=>{const h=$('summary,h3,h4',p).cloneNode(true);$('.pm',h)?.remove();return h.textContent.trim()};
const copy=async(b,text)=>{const was=b.dataset.w||(b.dataset.w=b.textContent);try{await navigator.clipboard.writeText(text);b.textContent='Copied'}catch(e){const p=card(b);if(p){const d=$('details',p);if(d)d.open=true;const r=document.createRange();r.selectNodeContents($('.px',p));const s=getSelection();s.removeAllRanges();s.addRange(r)}b.textContent=p?'Selected':'Not allowed'}clearTimeout(b.tm);b.tm=setTimeout(()=>b.textContent=was,1800)};
for(const b of $$('.copy'))b.onclick=()=>copy(b,$('.px',card(b)).textContent);
$('#copyall').onclick=e=>copy(e.currentTarget,$$('.plist .pf,.plist .prompt').filter(p=>p.dataset.mine?p.dataset.mine==='0':!$('.mine',p)).map(p=>title(p)+'\n'+$('.px',p).textContent).join('\n\n'));

/* ---------- checklist */
const boxes=$$('.checks input');let done={};try{done=JSON.parse(load('checks'))||{}}catch(e){}
const count=()=>$('#cnt').textContent=`${boxes.filter(b=>b.checked).length} of ${boxes.length} done`;
for(const b of boxes){const k=b.nextElementSibling.textContent;b.checked=!!done[k];b.onchange=()=>{b.checked?done[k]=1:delete done[k];save('checks',JSON.stringify(done));count()}}
$('#reset').onclick=()=>{done={};boxes.forEach(b=>b.checked=false);save('checks','{}');count()};count();

/* ---------- the preview window: any picture or slide, large, with the one before and after it */
const lb=$('#lb'),lbi=$('#lbi'),lbs=$('#lbs'),lbt=$('#lbt'),behind=$$('main,#bar,#toc,.rail,.edge');
const pics=$$('main a.shot').map(a=>({el:a,src:$('img',a).src,big:a.href,cap:a.dataset.cap,t:+a.dataset.at}));
const slides=$$('.gal button').map(b=>{const s=$('img',b).src;return {el:b,src:s,big:s.replace('/frames/','/big/'),cap:$('span',b).textContent,t:+b.dataset.t}});
let list=pics,at=0;
const fresh=(it,n)=>{const i=new Image();i.onload=()=>{if(lb.open&&list[at]===it){lbi.src=it.big;scale()}};i.src=it.big;if(n)new Image().src=n.big};
/* a picture with more in it than fits can be pressed again to see it at full size */
const scale=()=>{const r=Math.min(lbs.clientWidth/lbi.naturalWidth,lbs.clientHeight/lbi.naturalHeight);lbs.classList.toggle('can',r<.85)};
const show=i=>{at=(i+list.length)%list.length;const it=list[at];lbs.classList.remove('zoom');lbi.src=it.src;lbi.alt=it.cap;$('#lbc').textContent=it.cap;$('#lbk').textContent=`${list===pics?'Picture':'Slide'} ${at+1} of ${list.length}`;
 lbt.href=ytUrl(it.t);lbt.dataset.t=it.t;lbt.textContent='Play from '+clock(it.t);fresh(it,list[(at+1)%list.length])};
/* not a modal dialog: the video has to stay usable beside the picture */
const view=(set,el)=>{list=set;closeLay();closePv();if(!isPinned())closeToc(false);lb.show();root.classList.add('viewing');for(const e of behind)e.inert=true;show(set.findIndex(p=>p.el===el));lb.focus()};
$('#lbp').onclick=()=>show(at-1);$('#lbn').onclick=()=>show(at+1);$('#lbx').onclick=()=>lb.close();
lbi.onclick=e=>{if(!lbs.classList.contains('can')&&!lbs.classList.contains('zoom'))return;const r=lbi.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 if(lbs.classList.toggle('zoom'))lbs.scrollTo(lbi.offsetWidth*x-lbs.clientWidth/2,lbi.offsetHeight*y-lbs.clientHeight/2)};
lbi.onload=()=>scale();addEventListener('resize',()=>lb.open&&scale());
addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&lb.open&&lay.hidden&&!e.target.closest('#dock')&&!lbs.classList.contains('zoom')){e.preventDefault();show(at+d)}});
let sx=null;lbs.addEventListener('touchstart',e=>{sx=e.touches.length===1&&!lbs.classList.contains('zoom')?e.touches[0].clientX:null},{passive:true});
lbs.addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>50)show(at+(d<0?1:-1))});
/* closing goes back to the picture you were looking at */
lb.addEventListener('close',()=>{root.classList.remove('viewing');for(const e of behind)e.inert=false;const b=list[at].el,d=b.closest('details:not([open])'),off=b.closest('.nopics'),f=d?$('summary',d):off&&list===pics?$('.ptog',off)||picbtn:b;f.focus({preventScroll:true});f.scrollIntoView({block:'nearest'});check()});

/* ---------- pictures on or off: everywhere, or in one part */
const pv=$('#pv'),picbtn=$('#picbtn'),parts=[[$('#top'),'At the top'],...$$('main>section').filter(s=>$('.shot',s)).map(s=>[s,$(`.toclist a[href="#${s.id}"] span`).textContent])];
let off=new Set;try{off=new Set(JSON.parse(load('pics'))||[])}catch(e){}
pv.innerHTML='<label class="all"><input type="checkbox" id="pall"> <span>All pictures</span></label><div class="each">'+parts.map(([s,n])=>`<label><input type="checkbox" data-part="${s.id}"> <span>${n}</span></label>`).join('')+'</div><label class="all"><input type="checkbox" id="pgo"> <span>Play buttons by the pictures</span></label>';
for(const [s] of parts){const l=$('.lab',s);if(!l)continue;const b=document.createElement('button');b.type='button';b.className='ptog';b.onclick=()=>setPics([s.id],off.has(s.id),b);l.append(b)}
const paint=()=>{for(const [s] of parts){const o=off.has(s.id),b=$('.ptog',s);s.classList.toggle('nopics',o);if(b)b.textContent=o?'Show pictures':'Hide pictures';$(`[data-part="${s.id}"]`,pv).checked=!o}
 const all=$('#pall');all.checked=!off.size;all.indeterminate=!!off.size&&off.size<parts.length};
/* what you were reading stays where it was */
const steady=(f,el)=>{const a=el?[el,el.getBoundingClientRect().top]:anchor();f();if(a)scrollBy(0,a[0].getBoundingClientRect().top-a[1])};
const setPics=(ids,on,el)=>steady(()=>{for(const i of ids)on?off.delete(i):off.add(i);paint();save('pics',JSON.stringify([...off]))},el);
const allPics=on=>setPics(parts.map(p=>p[0].id),on);
const pgo=$('#pgo');pgo.checked=load('plays')!=='off';root.classList.toggle('noplay',!pgo.checked);
pgo.onchange=()=>steady(()=>{root.classList.toggle('noplay',!pgo.checked);save('plays',pgo.checked?'on':'off')});
$('#pall').onchange=e=>allPics(e.target.checked);for(const i of $$('[data-part]',pv))i.onchange=()=>setPics([i.dataset.part],i.checked);
const closePv=()=>{if(pv.hidden)return;const had=pv.contains(document.activeElement);pv.hidden=true;picbtn.setAttribute('aria-expanded','false');if(had)picbtn.focus({preventScroll:true})};
picbtn.onclick=()=>{if(!pv.hidden)return closePv();closeLay();pv.hidden=false;picbtn.setAttribute('aria-expanded','true');const r=picbtn.getBoundingClientRect();pv.style.top=r.bottom+6+'px';pv.style.left=clamp(r.right-pv.offsetWidth,8,innerWidth-pv.offsetWidth-8)+'px';$('#pall').focus({preventScroll:true})};
document.addEventListener('pointerdown',e=>{if(!pv.hidden&&!e.target.closest('#pv,#picbtn')){closePv();ifLost(()=>picbtn.focus({preventScroll:true}))}});

/* ---------- transcript search */
const tr=$('#tr'),lines=$$('p[data-s]',tr).map(p=>({p,t:+p.dataset.s,s:$('span',p),text:$('span',p).textContent}));
$('#q').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase().replace(/'/g,'’');let n=0;
 for(const l of lines){const i=q?l.text.toLowerCase().indexOf(q):-1;l.p.hidden=!!q&&i<0;l.s.textContent=l.text;
  if(i>=0){n++;const m=document.createElement('mark');m.textContent=l.text.slice(i,i+q.length);l.s.replaceChildren(l.text.slice(0,i),m,l.text.slice(i+q.length))}}
 for(const h of $$('h3',tr)){let x=h.nextElementSibling,any=false;while(x&&x.tagName==='P'){any=any||!x.hidden;x=x.nextElementSibling}h.hidden=!any}
 $('#qn').textContent=q?(n===1?'1 line':n+' lines'):''});

/* ---------- video
   YouTube's own embed sits in the page from the start, so its picture and play button are there to click.
   The player is one element that is moved around, never re-inserted, because that would restart the video:
   over a picture in the notes, floating, docked to an edge, or in cinema view.
   Where a page can't hold it (a file on disk, or inside another site), every link simply opens YouTube. */
const canPlay=/^https?:$/.test(location.protocol)&&self===top;
const home=$('#slot'),dock=$('#dock'),stage=$('#stage'),msg=$('#plm'),dktr=$('#dktr'),lay=$('#lay'),zone=$('#zone'),nowb=$('#now'),laybtn=$('#laybtn');
const MODES=[['page','In the page'],['float','Floating'],['left','Dock left'],['right','Dock right'],['top','Dock top'],['bottom','Dock bottom'],['cinema','Cinema'],['full','Full screen']];
let S={pref:'page',away:'',awayN:'',x:null,y:null,w:320,sw:400,swN:200,bh:0};try{S={...S,...JSON.parse(load('video')||'{}')}}catch(e){}
const keep=()=>save('video',JSON.stringify(S)),vw=()=>root.clientWidth,narrow=()=>vw()<760,minW=()=>Math.min(320,vw()-16);
let P=null,ready=false,state=-1,began=false,want=0,tries=0,api=null,stallT=0,mode='page',auto=false,before='page',lineNow=null,tocNow=null;

const getApi=()=>api=api||new Promise((ok,no)=>{window.onYouTubeIframeAPIReady=()=>ok(window.YT);const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{api=null;no()};document.head.append(s)});
const calm=()=>{clearTimeout(stallT);stallT=0};
const note=t=>{$('#plmt').textContent=t;$('#plo').href=ytUrl(want);msg.hidden=!t;place()};
const arm=()=>{if(stallT)return;stallT=setTimeout(()=>{stallT=0;if(state===1||state===2||state===0)return;if(document.hidden)return arm();note('YouTube hasn’t started the video. If an ad is playing, let it finish. Ad blockers and VPNs can cause this.')},10000)};

/* go: start by itself. Without it the embed waits, showing YouTube's own picture and play button. */
const mount=(t,go)=>{want=t;P=null;ready=began=false;state=-1;calm();msg.hidden=true;
 const f=document.createElement('iframe');f.title='YouTube video: Sorry, But Your Claude Video Looks Boring';f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';f.referrerPolicy='strict-origin-when-cross-origin';f.allowFullscreen=true;
 f.src=`https://www.youtube.com/embed/${VID}?enablejsapi=1&playsinline=1&rel=0&start=${Math.floor(t)}${go?'&autoplay=1':''}&origin=${encodeURIComponent(location.origin)}`;
 /* show the player before it loads: YouTube stalls, and picks a tiny picture, when it starts out hidden or without a size */
 dock.hidden=false;place();stage.replaceChildren(f);if(go)arm();
 getApi().then(YT=>{if(!f.isConnected)return;const mine=g=>e=>{if(f.isConnected)g(e)};const p=new YT.Player(f,{events:{
  onReady:mine(()=>{P=p;ready=true;place();if(go&&state!==1)p.playVideo()}),
  onStateChange:mine(e=>{state=e.data;if(state===1){began=true;tries=0;calm();msg.hidden=true}else if(state===-1||state===3)arm();else calm();ui();check()}),
  onAutoplayBlocked:mine(()=>{calm();note('Your browser wants the first play to come from the video itself. Press its play button once.')}),
  /* YouTube sometimes refuses at first. Try once more, then leave its own play button at the right moment. */
  onError:mine(()=>{calm();if(began)return note('YouTube stopped the video.');tries++;
   if(tries===1)mount(want,true);else if(tries===2){mount(want,false);note('YouTube didn’t start it by itself. Press the play button on the video.')}else note('YouTube won’t play the video here right now.')})}})}).catch(()=>{if(go)note('YouTube couldn’t load here.')})};

const play=t=>{want=t;msg.hidden=true;
 if(mode==='page'){if(S.pref!=='page')setMode(S.pref);else if(lb.open||seen()<.3)setMode(away(),true)}
 if(ready&&began){P.seekTo(t,true);P.playVideo()}else{tries=0;mount(t,true)}
 place();ui();label(t)};
const toggle=()=>{if(!ready||!began)play(want);else state===1?P.pauseVideo():P.playVideo()};
$('#plr').onclick=()=>{tries=0;mount(want,true)};

/* a picture opens large; a time or a play button starts the video, and the picture stays */
document.addEventListener('click',e=>{if(lb.open&&!e.target.closest('#lb,#dock,#lay')){e.preventDefault();return lb.close()}
 const g=e.target.closest('.gal button');if(g)return view(slides,g);if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const s=e.target.closest('a.shot');if(s){e.preventDefault();return view(pics,s)}
 const a=e.target.closest('a[data-t]');if(!a||!canPlay)return;e.preventDefault();if(a.closest('#slot')&&mode!=='page')setMode('page',true);play(+a.dataset.t)});

/* ---------- where the video sits */
const away=()=>(narrow()?S.awayN:S.away)||(narrow()?'top':'float');
const pad={l:0,r:0,t:0,b:0};
const seen=()=>{const r=home.getBoundingClientRect(),a=Math.max(r.top,pad.t+54),b=Math.min(r.bottom,innerHeight-pad.b);return r.height?Math.max(0,b-a)/r.height:0};
/* the first line you can see, so a change of layout can put it back where it was */
const anchor=()=>{const top=pad.t+58;for(const e of $$('main p,main h2,main h3,main h4,main li,main tr')){const r=e.getBoundingClientRect();if(!e.closest('figure')&&e.checkVisibility?.()!==false&&r.height&&r.top>=top&&r.top<innerHeight)return [e,r.top]}return null};
const place=()=>{if(dock.hidden)return;const st=dock.style,w=vw(),h=innerHeight,left=isPinned()?toc.offsetWidth:0,n=narrow();const p={l:0,r:0,t:0,b:0};
 st.left=st.top=st.right=st.bottom=st.width='';stage.style.height='';
 if(mode==='page'){const r=home.getBoundingClientRect();st.left=r.left+scrollX+'px';st.top=r.top+scrollY+'px';st.width=r.width+'px';stage.style.height=r.height+'px'}
 else if(mode==='float'){const fw=n&&S.x==null?w-16:clamp(S.w,minW(),w-16);st.width=fw+'px';root.style.setProperty('--fw',fw+'px');if(S.x!=null){st.left=clamp(S.x,8,Math.max(8,w-fw-8))+'px';st.top=clamp(S.y,8,Math.max(8,h-dock.offsetHeight-8))+'px'}else if(n)st.left=st.bottom='8px';else{st.right='30px';st.bottom='16px'}}
 else if(mode==='left'||mode==='right'){const d=n?clamp(S.swN,200,w*.62):clamp(S.sw,300,Math.max(300,w-left-400));/* 200 is the video itself, the smallest YouTube allows; the dock's border comes on top */
  const dw=n?d+dock.offsetWidth-dock.clientWidth:d;st.width=dw+'px';p[mode[0]]=dw;st[mode]=mode==='left'?left+'px':'0'}
 else if(mode==='top'||mode==='bottom'){const full=w-left,d=clamp(S.bh||(n?full*9/16:300),200,h*(n?.5:.62));st.left=left+'px';st.right='0';stage.style.height=d+'px';st[mode]='0';p[mode[0]]=dock.offsetHeight}
 for(const k in p)if(p[k]!==pad[k]){pad[k]=p[k];root.style.setProperty('--d'+k,p[k]+'px')}};
/* a side dock on a phone leaves no room for the second transcript */
const fit=()=>{const side=mode==='left'||mode==='right',slim=narrow()&&side;root.classList.toggle('slim',slim);dktr.hidden=slim;if(!slim&&(side||mode==='top'||mode==='bottom'))fillLines()};
/* a side panel comes in from its own side. Not before the player is ready: YouTube stalls when it loads out of sight */
const slideIn=m=>{const from={left:'-100%,0',right:'100%,0',top:'0,-100%',bottom:'0,100%'}[m];if(from&&ready&&!matchMedia('(prefers-reduced-motion:reduce)').matches)dock.animate([{transform:`translate(${from})`},{transform:'none'}],{duration:160,easing:'ease-out'})};
const setMode=(m,isAuto)=>{closeLay();if(lb.open&&m==='page')lb.close();if(m==='full'){const go=()=>stage.requestFullscreen&&stage.requestFullscreen().catch(()=>setMode('cinema'));return stage.requestFullscreen?go():setMode('cinema')}
 if(m==='cinema'&&mode!=='cinema')before=mode;
 const a=mode==='float'&&m==='page'||mode==='page'&&m==='float'?null:anchor();
 if(m!==mode)slideIn(m);mode=m;auto=!!isAuto;if(!isAuto&&m!=='cinema'){S.pref=m;if(m!=='page')narrow()?S.awayN=m:S.away=m;keep()}
 dock.className='m-'+m+(narrow()?' n':'');root.classList.toggle('docked',m!=='page');root.classList.toggle('corner',m==='float'&&S.x==null);root.classList.toggle('dim',m==='cinema');fit();
 place();place();if(a)scrollBy(0,a[0].getBoundingClientRect().top-Math.max(a[1],pad.t+70));ui();if(lineNow)follow(true)};
/* scrolled away while it plays: move beside the notes, and return when its place is back in view */
const check=()=>{if(dock.hidden||lb.open)return;if(mode==='page'&&(state===1||state===3&&began)&&seen()<.3)setMode(away(),true);else if(auto&&mode!=='page'&&mode!=='cinema'&&seen()>.55)setMode('page',true)};
let ct=0;addEventListener('scroll',()=>{ct=ct||requestAnimationFrame(()=>{ct=0;check()})},{passive:true});
addEventListener('resize',()=>{dock.classList.toggle('n',narrow());fit();place();closeLay()});
new ResizeObserver(()=>place()).observe($('main'));
const goHome=()=>{setMode('page');if(seen()<.6)home.scrollIntoView({block:'center'})};
$('#dkback').onclick=()=>mode==='cinema'?setMode(before==='cinema'?'page':before,before!=='page'&&S.pref==='page'):goHome();
$('#dkx').onclick=()=>{if(ready&&state===1)P.pauseVideo();S.pref='page';keep();setMode('page',true)};
$('#dkplay').onclick=nowb.onclick=toggle;

/* layout menu, shared by the top bar and the player's own bar */
lay.innerHTML=MODES.map(([k,n])=>`<button type="button" role="menuitemradio" data-m="${k}"><i class="ic ${k}"></i>${n}</button>`).join('')+'<p>Drag the floating video by its bar, and drop it at a screen edge to dock it there. Keys: K play or pause, J and L ten seconds back or on, T contents, P pictures.</p><label class="ks" for="keys"><input type="checkbox" id="keys" checked> <span>Single-key shortcuts</span></label>';
const keys=$('#keys'),dklay=$('#dklay');keys.checked=load('keys')!=='off';keys.onchange=()=>save('keys',keys.checked?'on':'off');
let layFrom=null;
/* cinema covers the top bar, and some layouts hide one of the two buttons */
const shown=e=>e&&e.getClientRects().length&&(mode!=='cinema'||dock.contains(e));
const layBack=()=>[layFrom,laybtn,dklay].find(shown)?.focus({preventScroll:true});
const closeLay=()=>{if(lay.hidden)return;const had=lay.contains(document.activeElement);lay.hidden=true;layFrom.setAttribute('aria-expanded','false');if(had)layBack()};
const openLay=b=>{if(!lay.hidden&&layFrom===b)return closeLay();closeLay();closePv();layFrom=b;lay.hidden=false;b.setAttribute('aria-expanded','true');for(const x of $$('button',lay))x.setAttribute('aria-checked',x.dataset.m===mode);const r=b.getBoundingClientRect(),w=lay.offsetWidth,h=lay.offsetHeight;lay.style.left=clamp(r.right-w,8,innerWidth-w-8)+'px';lay.style.top=clamp(r.bottom+6+h>innerHeight?r.top-h-6:r.bottom+6,8,Math.max(8,innerHeight-h-8))+'px';$('[aria-checked=true]',lay)?.focus({preventScroll:true})};
laybtn.onclick=()=>openLay(laybtn);dklay.onclick=()=>openLay(dklay);
lay.onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m;closeLay();dock.hidden=false;if(!stage.firstChild)mount(want,false);m==='page'?goHome():setMode(m);layBack()};
lay.addEventListener('keydown',e=>{const a=$$('button,input',lay),i=a.indexOf(document.activeElement),j={ArrowDown:i+1,ArrowRight:i+1,ArrowUp:i-1,ArrowLeft:i-1,Home:0,End:-1}[e.key];if(j!==undefined){e.preventDefault();a.at(j%a.length).focus()}});
document.addEventListener('pointerdown',e=>{if(!lay.hidden&&!e.target.closest('#lay,#laybtn,#dklay')){closeLay();ifLost(layBack)}});
/* a press on the video never reaches this page, but it takes the focus */
addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement?.tagName!=='IFRAME')return;closeLay();if(root.classList.contains('open')&&!isPinned())closeToc(false)}));

/* move by the bar (drop at an edge to dock), resize from corners or the inner edge */
const edgeAt=e=>e.clientX<26?'left':e.clientX>innerWidth-26?'right':e.clientY<20?'top':e.clientY>innerHeight-20?'bottom':'';
let drop='';
drag($('.dkbar'),e=>{const r=dock.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width,sx=e.clientX,sy=e.clientY,dy=Math.min(e.clientY-r.top,40);let on=false;drop='';return ev=>{if(mode==='cinema')return;if(!on){if(Math.hypot(ev.clientX-sx,ev.clientY-sy)<10)return;on=true;if(mode!=='float')setMode('float');if(S.x==null)S.w=dock.offsetWidth}S.x=ev.clientX-dock.offsetWidth*fx;S.y=ev.clientY-dy;auto=false;place();drop=edgeAt(ev);zone.hidden=!drop;zone.className=drop}},()=>{zone.hidden=true;if(drop)setMode(drop);else if(mode==='float'&&S.x!=null){const r=dock.getBoundingClientRect();S.x=r.left;S.y=r.top;S.pref='float';narrow()?S.awayN='float':S.away='float';keep()}drop=''});
for(const h of $$('.rs'))drag(h,()=>{const r=dock.getBoundingClientRect(),L=/tl|bl/.test(h.className),T=/ tl| tr/.test(h.className);return ev=>{S.w=clamp(L?r.right-ev.clientX:ev.clientX-r.left,minW(),vw()-16);dock.style.width=S.w+'px';S.x=L?r.right-S.w:r.left;S.y=T?r.bottom-dock.offsetHeight:r.top;place()}},keep);
const grow=(x,y)=>{const left=isPinned()?toc.offsetWidth:0;if(mode==='left'||mode==='right'){const d=mode==='left'?x-left:innerWidth-x;narrow()?S.swN=clamp(d,200,vw()*.62):S.sw=Math.max(210,d)}const b=$('.dkbar').offsetHeight;if(mode==='top')S.bh=y-b;if(mode==='bottom')S.bh=innerHeight-y-b;if(S.bh)S.bh=Math.max(200,S.bh);place()};
drag($('#dkrs'),()=>ev=>grow(ev.clientX,ev.clientY),keep);
$('#dkrs').addEventListener('keydown',e=>{const d={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];if(!d)return;e.preventDefault();const r=dock.getBoundingClientRect();grow((mode==='left'?r.right:r.left)+d[0],(mode==='top'?r.bottom:r.top)+d[1]);keep()});

/* ---------- what's playing: chapter in the contents, line in the transcripts */
const label=t=>{const i=secs.findIndex(s=>s.dataset.a&&t>=+s.dataset.a&&t<+s.dataset.b);$('#dkt').textContent=clock(t)+(i<0?'':'  '+$('span',links[i]).textContent);nowb.textContent=clock(t);
 if(tocNow!==i){if(links[tocNow])links[tocNow].classList.remove('on');if(links[i])links[i].classList.add('on');for(const d of dots)d.forEach((b,j)=>b.classList.toggle('live',j===i));tocNow=i}};
const ui=()=>{const live=began||tries||!msg.hidden||state===3;$('.play').hidden=canPlay&&!!live;nowb.hidden=!live;for(const b of [nowb,$('#dkplay')])b.classList.toggle('on',state===1||state===3);root.classList.toggle('playing',state===1);home.classList.toggle('empty',mode!=='page'||slot!==home)};
let twin=null;
const fillLines=()=>{if(twin)return;twin=new Map();const f=document.createDocumentFragment();for(const l of lines){const p=document.createElement('p'),a=$('a',l.p).cloneNode(true),s=document.createElement('span');s.textContent=l.text;p.append(a,s);p.onclick=e=>{if(!e.target.closest('a')&&!String(getSelection()))a.click()};twin.set(l,p);f.append(p)}dktr.append(f);if(lineNow)twin.get(lineNow).classList.add('now')};
const follow=now=>{for(const [b,p] of [[tr,lineNow.p],[dktr,twin&&twin.get(lineNow)]])if(p&&b.clientHeight&&(now||!b.matches(':hover,:focus-within')))b.scrollTop=p.offsetTop-b.clientHeight/2+p.offsetHeight/2};
setInterval(()=>{if(!ready||state!==1||!P.getCurrentTime)return;const t=P.getCurrentTime();want=t;label(t);
 let n=null;for(const l of lines){if(l.t<=t+.2)n=l;else break}
 if(n===lineNow)return;if(lineNow){lineNow.p.classList.remove('now');twin&&twin.get(lineNow).classList.remove('now')}lineNow=n;if(!n)return;n.p.classList.add('now');twin&&twin.get(n).classList.add('now');follow()},300);

paint();
if(canPlay){laybtn.hidden=false;const first=()=>{if(!stage.firstChild){mount(0,false);if(S.pref!=='page'&&!narrow())setMode(S.pref)}};document.readyState==='complete'?first():addEventListener('load',first)}

/* ---------- keys: T contents, P pictures, K play or pause, J and L ten seconds (all can be switched off), Esc closes what's open */
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='Escape'){if(!lay.hidden){closeLay();layBack()}else if(!pv.hidden)closePv();else if(mode==='cinema')$('#dkback').click();else if(lb.open)lb.close();else if(root.classList.contains('open'))closeToc();return}
 if(!keys.checked||e.target.matches('input:not([type=checkbox])'))return;const k=e.key.toLowerCase();
 if(k==='t'){if(!lb.open)wide.matches?pin(!isPinned()):tocbtn.click()}
 else if(k==='p')allPics(off.size>0);
 else if(k==='k'&&canPlay)toggle();
 else if((k==='j'||k==='l')&&ready&&began)P.seekTo(Math.max(0,P.getCurrentTime()+(k==='j'?-10:10)),true)});
}

(function(){
const WA='212712822967';
const wa=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

const P=[
{id:'kalimat',n:'كلمات',fam:'warm',l:'دافئ',d:'دفء العسل وفخامة العنبر، وأثر كيبقى.',notes:['عسل','عنبر','مسك','خشب'],c:['#8dbb52','#2f5a1e'],cap:'#1f3a16',tint:'#243a1a'},
{id:'qahwa',n:'قهوة',fam:'sweet',l:'حلو',d:'جو كافيه دافئ، قهوة وحلويات.',notes:['قهوة','حلويات'],c:['#c08a55','#5a3418'],cap:'#caa24b',tint:'#3d2816'},
{id:'jamr',n:'جمر',fam:'warm',l:'دافئ',d:'ريحة ديال الشتا، كتحضر بلا ما تهضر.',notes:['تبغ','فانيلا','قرفة','عود','بخور','زعفران'],c:['#e6b85c','#a8641f'],cap:'#7a1c14',tint:'#40200f'},
{id:'layl',n:'ليل',fam:'fresh',l:'منعش',d:'حضور وهيبة، منعش فالأول ودافئ فالآخر.',notes:['مانجو','كريب فروت','هيل','تونكا','فيتيفر'],c:['#ddd09a','#8d7c3c'],cap:'#0c0c0c',tint:'#1e1e22'},
{id:'rimal',n:'رمال',fam:'floral',l:'زهري',d:'ورد وعود، ريحة كتحكي أناقتك قبل ما تهضر.',notes:['ورد','عود','عنبر','زعفران','فلفل'],c:['#f3d2ba','#c98f73'],cap:'#d8d2c6',tint:'#3d2820'},
{id:'nasma',n:'نسمة',fam:'fresh',l:'منعش',d:'انتعاش كيشعل الطاقة، ونهاية دافئة.',notes:['لافندر','حامض','تفاح','فانيلا'],c:['#a6c9ec','#3d6aa3'],cap:'#1c2f5e',tint:'#16253f'},
{id:'lahib',n:'لهيب',fam:'warm',l:'جريء',d:'فواكه حمرا، ورد وخشب عميق. عطر جريء.',notes:['توت','ورد','تفاح','أرز','سرو','صنوبر'],c:['#d04c3f','#6b1712'],cap:'#caa24b',tint:'#3f1512'},
{id:'yaqout',n:'ياقوت',fam:'sweet',l:'حلو',d:'فراولة وتوت بلمسة ناعمة، أنوثة بلا مجهود.',notes:['فراولة','توت','فاوانيا','مسك'],c:['#f5aec8','#c9517f'],cap:'#f0dfe4',tint:'#3f1a2a'}
];
window.LZ_P=P;

function bottle(p){return `<svg class="bt" viewBox="0 0 200 320" aria-hidden="true"><defs><linearGradient id="g-${p.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.c[0]}"/><stop offset="1" stop-color="${p.c[1]}"/></linearGradient><linearGradient id="gl-${p.id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".3" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity=".16"/></linearGradient><clipPath id="c-${p.id}"><rect x="38" y="96" width="124" height="208" rx="16"/></clipPath></defs>
<rect x="74" y="10" width="52" height="56" rx="7" fill="${p.cap}"/><rect x="74" y="10" width="14" height="56" rx="7" fill="#fff" opacity=".14"/>
<rect x="84" y="66" width="32" height="16" fill="#c9a24b"/><rect x="78" y="80" width="44" height="18" rx="4" fill="#e9e2d2" opacity=".55"/>
<rect x="38" y="96" width="124" height="208" rx="16" fill="rgba(255,255,255,.07)"/>
<g clip-path="url(#c-${p.id})"><path class="wave" d="M38,128 q31,-9 62,0 t62,0 t62,0 t62,0 V310 H38 Z" fill="url(#g-${p.id})"/><rect class="shine" x="30" y="96" width="22" height="208" fill="#fff" opacity="0" transform="skewX(-12)"/></g>
<rect x="38" y="96" width="124" height="208" rx="16" fill="url(#gl-${p.id})" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/>
<rect x="60" y="168" width="80" height="98" rx="3" fill="#f6ecd9"/><rect x="64" y="172" width="72" height="90" rx="2" fill="none" stroke="#c9a24b" stroke-width=".8"/>
<svg x="84" y="177" width="32" height="38" viewBox="0 0 340 404" color="#2a2016"><use href="#lzm"/></svg>
<text x="100" y="240" text-anchor="middle" font-family="Reem Kufi" font-weight="700" font-size="19" fill="#2a2016">${p.n}</text>
<text x="100" y="255" text-anchor="middle" font-family="Cormorant,serif" font-size="7.5" letter-spacing="2.4" fill="#2a2016">LAZRAQ</text></svg>`}
window.LZ_bottle=bottle;

// WhatsApp links
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});

// collection
const track=$('#track');
if(track){track.innerHTML=P.map((p,i)=>`<article class="card" data-fam="${p.fam}" style="--tint:${p.tint}"><span class="card__no">0${i+1}</span><span class="card__fam">${p.l}</span><div class="card__bt">${bottle(p)}</div><h3>${p.n}</h3><p class="card__d">${p.d}</p><div class="notes">${p.notes.map(n=>`<span>${n}</span>`).join('')}</div><div class="card__f"><span class="price">60 درهم<small>50 مل</small></span><a class="btn btn--line btn--sm" target="_blank" rel="noopener" href="${wa('سلام، بغيت نطلب عطر «'+p.n+'» 50 مل بـ60 درهم.')}">طلب</a></div></article>`).join('');
$$('#filters .chip').forEach(b=>b.onclick=()=>{$$('#filters .chip').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;$$('.card',track).forEach(c=>c.classList.toggle('dim',f!=='all'&&c.dataset.fam!==f));const first=$('.card:not(.dim)',track);if(first&&!$('.col').classList.contains('pinned'))first.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})});}

// pack builder
const sel=[];const opts=$('#opts'),slots=$$('#slots .slot'),cnt=$('#cnt'),pb=$('#packBtn');
function drawPack(){slots.forEach((s,i)=>{const p=sel[i];s.classList.toggle('f',!!p);s.textContent=p?p.n:(i+1);s.style.setProperty('--c',p?p.tint:'');});cnt.textContent=sel.length;$$('.opt',opts).forEach(o=>o.classList.toggle('on',sel.some(p=>p.id===o.dataset.id)));const ok=sel.length===4;pb.setAttribute('aria-disabled',!ok);pb.querySelector('span').textContent=ok?'صيفط الطلب فالواتساب':({4:'اختار 4 عطور',3:'باقي 3 عطور',2:'باقي جوج عطور',1:'باقي عطر واحد'})[4-sel.length];pb.href=ok?wa('سلام، بغيت عرض 4 عطور بـ199 درهم:\n'+sel.map((p,i)=>(i+1)+'. '+p.n).join('\n')+'\nالمدينة: '):'#';if(ok){pb.target='_blank';pb.rel='noopener'}else pb.removeAttribute('target');
 if(window.gsap&&!reduce)gsap.fromTo(cnt,{scale:1.6},{scale:1,duration:.4,ease:'back.out(3)'});}
if(opts){opts.innerHTML=P.map(p=>`<button class="opt" data-id="${p.id}">${p.n}</button>`).join('');
opts.onclick=e=>{const o=e.target.closest('.opt');if(!o)return;const i=sel.findIndex(p=>p.id===o.dataset.id);if(i>-1)sel.splice(i,1);else if(sel.length<4)sel.push(P.find(p=>p.id===o.dataset.id));drawPack()};
slots.forEach((s,i)=>s.onclick=()=>{if(sel[i]){sel.splice(i,1);drawPack()}});drawPack();}

// video
const vid=$('#vid');if(vid){const v=$('video',vid),t=$('#vidt'),ic=$('.vid__play i',vid);vid.onclick=()=>{if(v.paused){v.play();t.textContent='وقف';ic.textContent='❚❚'}else{v.pause();t.textContent='سمع عمر';ic.textContent='▶'}};v.onended=()=>{t.textContent='عاود';ic.textContent='▶'}}

// faq
$$('#faq .qa').forEach(q=>{const a=$('.qa__a',q);$('button',q).onclick=()=>{const open=q.classList.toggle('open');if(window.gsap)gsap.to(a,{height:open?'auto':0,duration:.5,ease:'power3.out'});else a.style.height=open?'auto':0}});

// marquees
const MQ=['ريحة كتبقى','60 درهم · 50 مل','4 عطور بـ199 درهم','التوصيل متوفر','الفداء مول','جي جرب واختار ريحتك'];
$$('.mq').forEach(m=>{const t=$('.mq__t',m);t.innerHTML=(MQ.map(x=>`<span>${x}<i></i></span>`).join('')).repeat(4)});

const done=()=>{document.body.classList.remove('lock');const l=$('#loader');if(l)l.style.display='none'};
if(reduce)$$('#track .card').forEach(c=>c.classList.add('rdy'));
if(!window.gsap){done();$$('[data-r]').forEach(e=>{e.style.opacity=1;e.style.transform='none'});return}
gsap.registerPlugin(ScrollTrigger);

// marquee motion (scroll-reactive)
$$('.mq').forEach(m=>{const t=$('.mq__t',m),dir=+m.dataset.mq;const w=t.scrollWidth/4;const tw=gsap.fromTo(t,{x:dir>0?0:-w},{x:dir>0?-w:0,duration:22,ease:'none',repeat:-1});
ScrollTrigger.create({trigger:m,start:'top bottom',end:'bottom top',onUpdate:s=>{const v=Math.min(6,1+Math.abs(s.getVelocity())/350);gsap.to(tw,{timeScale:v,duration:.2,overwrite:true});gsap.to(tw,{timeScale:1,duration:1,delay:.2})}})});

// loader + hero intro
const hero=gsap.timeline({paused:true,defaults:{ease:'power4.out'}});
hero.from('.hero h1 .ln>span',{yPercent:115,duration:1.3,stagger:.14})
 .from('[data-h]',{y:30,opacity:0,duration:.9,stagger:.1},'-=.8')
 .from('.hero__badge',{scale:0,rotate:-120,opacity:0,duration:1.1,ease:'back.out(1.6)'},'-=1')
 .from('.nav',{yPercent:-120,duration:.9},'-=1.1')
 .to('.hero__media video',{scale:1,duration:2.4,ease:'power2.out'},0);
const ln=$('#ln'),o={v:0};
if(reduce){done();hero.progress(1)}else{
gsap.timeline({onComplete:done})
 .to(o,{v:100,duration:1.5,ease:'power2.inOut',onUpdate:()=>ln.textContent=Math.round(o.v)})
 .to('.loader__bar i',{scaleX:1,duration:1.5,ease:'power2.inOut'},0)
 .from('.loader svg',{clipPath:'inset(0 0 100% 0)',duration:1.1,ease:'power3.out'},0)
 .to('.loader__in',{y:-40,opacity:0,duration:.5,ease:'power2.in'})
 .to('.loader__veil',{scaleY:1,duration:.7,ease:'power4.inOut'},'-=.25')
 .set('.loader',{background:'transparent'})
 .to('.loader__veil',{scaleY:0,transformOrigin:'top',duration:.8,ease:'power4.inOut'})
 .add(()=>hero.play(),'-=.75');}

// progress + nav
gsap.to('#progress',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});
const nav=$('#nav');ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{nav.classList.toggle('solid',s.scroll()>60);nav.classList.toggle('hide',s.direction>0&&s.scroll()>500)}});

if(!reduce){
// reveals
ScrollTrigger.batch('[data-r]',{start:'top 88%',once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:1,ease:'power3.out',stagger:.09,overwrite:true})});
// hero parallax
gsap.to('.hero__in',{yPercent:-18,opacity:.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.hero__media',{yPercent:14,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
// manifesto words
const mp=$('#mani');mp.innerHTML=mp.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');
gsap.to('#mani .w',{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:mp,start:'top 78%',end:'bottom 45%',scrub:.6}});
// image parallax
$$('[data-par]').forEach(im=>gsap.fromTo(im,{yPercent:-14},{yPercent:0,ease:'none',scrollTrigger:{trigger:im.parentNode,start:'top bottom',end:'bottom top',scrub:true}}));
// counters
$$('[data-c]').forEach(el=>{const n=+el.dataset.c,c={v:0};ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>gsap.to(c,{v:n,duration:1.8,ease:'power3.out',onUpdate:()=>el.textContent=Math.round(c.v)})})});
// 199
const b=$('#big199'),c2={v:0};ScrollTrigger.create({trigger:b,start:'top 85%',once:true,onEnter:()=>gsap.to(c2,{v:199,duration:2,ease:'power4.out',onUpdate:()=>b.textContent=Math.round(c2.v)})});
gsap.fromTo('.pack__slots .slot',{scale:.4,opacity:0},{scale:1,opacity:1,stagger:.08,duration:.7,ease:'back.out(2)',clearProps:'transform,opacity',scrollTrigger:{trigger:'.pack',start:'top 80%'}});
// cards entrance
gsap.fromTo('#track .card',{y:90,opacity:0,rotate:4},{y:0,opacity:1,rotate:0,duration:1,stagger:.08,ease:'power3.out',clearProps:'transform,opacity',onComplete:()=>$$('#track .card').forEach(c=>c.classList.add('rdy')),scrollTrigger:{trigger:'#track',start:'top 85%'}});
// identity monogram + footer logo
gsap.from('#monoBig',{scale:.5,rotate:-25,opacity:0,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'#monoBig',start:'top 85%'}});
gsap.from('.b-type .big',{yPercent:60,opacity:0,duration:1.1,ease:'power4.out',scrollTrigger:{trigger:'.b-type',start:'top 80%'}});
gsap.from('.sw',{yPercent:100,stagger:.08,duration:.9,ease:'power4.out',scrollTrigger:{trigger:'.b-pal',start:'top 88%'}});
gsap.fromTo('.b-word span',{opacity:0,y:20},{opacity:.55,y:0,stagger:.08,clearProps:'all',scrollTrigger:{trigger:'.b-word',start:'top 90%'}});
gsap.from('#footLogo',{yPercent:60,opacity:0,scale:.9,ease:'none',scrollTrigger:{trigger:'.foot',start:'top 85%',end:'bottom bottom',scrub:.8}});
gsap.fromTo('.mq--big',{rotate:-4},{rotate:2,ease:'none',scrollTrigger:{trigger:'.mq--big',start:'top bottom',end:'bottom top',scrub:true}});
}

// horizontal pin on desktop
ScrollTrigger.matchMedia({'(min-width:900px)':()=>{const col=$('.col');col.classList.add('pinned');const dist=()=>Math.max(0,track.scrollWidth-window.innerWidth);
const tw=gsap.to(track,{x:dist,ease:'none',scrollTrigger:{trigger:col,start:'top top',end:()=>'+='+dist(),pin:true,scrub:.8,invalidateOnRefresh:true,anticipatePin:1}});
return()=>{col.classList.remove('pinned');gsap.set(track,{clearProps:'transform'})}}});

// pointer extras (desktop)
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce){
const cur=$('#cur'),qx=gsap.quickTo(cur,'x',{duration:.35,ease:'power3'}),qy=gsap.quickTo(cur,'y',{duration:.35,ease:'power3'});
addEventListener('mousemove',e=>{qx(e.clientX);qy(e.clientY)});
$$('a,button,.vid,.opt,.slot').forEach(el=>{el.addEventListener('mouseenter',()=>cur.classList.add('on'));el.addEventListener('mouseleave',()=>cur.classList.remove('on'))});
$$('.mag').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.4,duration:.4})});el.addEventListener('mouseleave',()=>gsap.to(el,{x:0,y:0,duration:.7,ease:'elastic.out(1,.4)'}))});
$$('.tilt').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;el.style.setProperty('--mx',x+'px');el.style.setProperty('--my',y+'px');gsap.to(el,{rotateY:(x/r.width-.5)*12,rotateX:-(y/r.height-.5)*12,transformPerspective:700,duration:.4})});el.addEventListener('mouseleave',()=>gsap.to(el,{rotateX:0,rotateY:0,duration:.8,ease:'power3.out'}))});
}
addEventListener('load',()=>ScrollTrigger.refresh());
})();

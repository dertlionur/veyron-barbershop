(() => {
'use strict';
const s=window.SALON,$=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],set=(q,v)=>$$(q).forEach(e=>e.textContent=v);
set('[data-name]',s.name);set('[data-subtitle]',s.subtitle);set('[data-hours]',s.hours);set('[data-sunday]',s.sunday);set('[data-address]',s.address||'İşletmenin açık adresi eklenecek.');set('[data-phone]',s.phone||'İşletme numarası eklenecek.');set('#year',new Date().getFullYear());$$('.brand-mark').forEach(e=>e.textContent=s.name.charAt(0));document.title=document.title.split(' | ')[0]+' | '+s.name+' '+s.subtitle;
if(!s.demo)$$('[data-demo]').forEach(e=>e.classList.add('hidden'));if(s.phone)$$('a[data-phone]').forEach(a=>a.href='tel:'+s.phone.replace(/[^+\d]/g,''));if(s.instagram&&/^https:\/\/(www\.)?instagram\.com\//i.test(s.instagram))$$('[data-instagram]').forEach(a=>{a.href=s.instagram;a.classList.remove('hidden')});
const moon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20.6 14A8.8 8.8 0 0 1 10 3.4 9 9 0 1 0 20.6 14Z"/></svg>',sun='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>',theme=$('#theme');
function setTheme(v){v=v==='dark'?'dark':'light';document.documentElement.dataset.theme=v;theme.innerHTML=v==='dark'?sun:moon;theme.setAttribute('aria-label',v==='dark'?'Açık temaya geç':'Koyu temaya geç');theme.setAttribute('aria-pressed',String(v==='dark'));try{localStorage.setItem('veyron-theme',v)}catch(e){}}
setTheme(document.documentElement.dataset.theme);theme.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
const menu=$('#menu-toggle'),nav=$('#navigation');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Menüyü aç')};menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Menüyü kapat':'Menüyü aç')});$$('a',nav).forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
$$('img[data-photo]').forEach(el=>{const load=()=>{const remote=new Image();remote.onload=()=>{el.src=remote.src};remote.src=el.dataset.photo};if(el.loading==='lazy'&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();load()}},{rootMargin:'300px'});observer.observe(el)}else load()});
// Veyron animasyon adaptörü. Diğer site işlevleri değiştirilmedi.
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const profile={"id": "mojs", "url": "https://cdn.jsdelivr.net/npm/@mojs/core@1.7.1", "y": 30, "scale": 0.98, "duration": 740, "step": 80};
let engine=null;
const active=new WeakMap();
function stop(el){const old=active.get(el);if(old){old();active.delete(el)}}
function animateItems(items, kind='reveal'){
 if(reduced||!items.length)return;
 const hover=kind==='hover';const y=hover?13:profile.y,scale=hover?1:profile.scale,duration=hover?420:profile.duration,step=hover?45:profile.step;
 items.forEach((el,i)=>{
  stop(el); const delay=i*step;
  try{
   if(engine==='gsap'){
    const tween=window.gsap.fromTo(el,{opacity:0,y,scale},{opacity:1,y:0,scale:1,duration:duration/1000,delay:delay/1000,ease:'power3.out',overwrite:'auto',clearProps:'transform,opacity'});
    active.set(el,()=>tween.kill());return;
   }
   if(engine==='animejs'){
    const animation=window.anime({targets:el,opacity:[0,1],translateY:[y,0],scale:[scale,1],duration,delay,easing:hover?'easeOutCubic':'easeOutQuart',complete:()=>{el.style.removeProperty('opacity');el.style.removeProperty('transform')}});
    active.set(el,()=>{animation.pause();window.anime.remove(el)});return;
   }
   if(engine==='mojs'){
    const animation=new window.mojs.Html({el,opacity:{0:1},y:{[y]:0},scale:scale===1?1:{[scale]:1},duration,delay,easing:'cubic.out',isShowStart:true,isShowEnd:true,onComplete:()=>{el.style.removeProperty('opacity');el.style.removeProperty('transform')}});
    animation.play();active.set(el,()=>animation.pause());return;
   }
  }catch(err){console.warn('Veyron: animasyon yedeğe geçti.',err);el.style.removeProperty('opacity');el.style.removeProperty('transform')}
  if(el.animate){const a=el.animate([{opacity:0,transform:`translateY(${y}px) scale(${scale})`},{opacity:1,transform:'translateY(0) scale(1)'}],{duration,delay,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});active.set(el,()=>a.cancel())}
 });
}
function startAnimations(){
 animateItems($$('.hero-reveal'));
 const targets=$$('.reveal').filter(el=>!el.classList.contains('hero-reveal'));
 if('IntersectionObserver' in window){const ob=new IntersectionObserver(entries=>{const visible=[];entries.forEach(e=>{if(e.isIntersecting){ob.unobserve(e.target);visible.push(e.target)}});animateItems(visible)},{threshold:.10});targets.forEach(el=>ob.observe(el))}else animateItems(targets);
}
function setupHover(){
 if(!matchMedia('(hover: hover) and (pointer: fine)').matches)return;
 $$('.work').forEach(card=>{const children=$$('.work-overlay p,.work-overlay a',card);card.addEventListener('pointerenter',()=>animateItems(children,'hover'));card.addEventListener('focusin',e=>{if(!card.contains(e.relatedTarget))animateItems(children,'hover')})});
}
function startParticles(){
 if(engine!=='mojs'||!window.mojs.Burst||!matchMedia('(hover: hover) and (pointer: fine)').matches)return;
 const host=document.createElement('div');host.setAttribute('aria-hidden','true');host.style.cssText='position:fixed;width:1px;height:1px;z-index:60;pointer-events:none;left:0;top:0;';document.body.append(host);
 let burst;try{burst=new window.mojs.Burst({parent:host,left:0,top:0,count:6,radius:{6:26},children:{shape:'circle',radius:{2.5:0},fill:['#b49259','#e1c48d','#927447'],duration:520,easing:'cubic.out'}})}catch(e){console.warn('Mo.js parçacık efekti kullanılamadı',e);return}
 // Use viewport coordinates: the fixed host follows the actual pointer, not the button corner.
 const playAtPointer=e=>{
  if(e.pointerType==='touch'||(e.type==='click'&&e.detail===0))return;
  host.style.left=e.clientX+'px';host.style.top=e.clientY+'px';burst.replay();
 };
 document.querySelectorAll('.btn,.work-detail,.icon-btn,.filter,.work-enlarge,.menu-btn').forEach(btn=>{
  btn.addEventListener('pointerenter',playAtPointer);
  btn.addEventListener('click',playAtPointer);
 });
}
// Lightweight cursor trail; only active on mouse devices, with no impact on hit testing.
function setupCursorTrail(){
 if(reduced||!matchMedia('(hover: hover) and (pointer: fine)').matches)return;
 const canvas=document.createElement('canvas');canvas.id='cursor-trail';canvas.setAttribute('aria-hidden','true');
 canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:59;';
 const ctx=canvas.getContext('2d');if(!ctx)return;document.body.append(canvas);
 const points=[],life=330;let frame=0,previous=null,width=0,height=0;
 function resize(){width=window.innerWidth;height=window.innerHeight;const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);points.length=0;previous=null;}
 // Soft, feathered glow stamps instead of a hard-edged stroke.
 function glowSprite(rgb){
  const sprite=document.createElement('canvas');sprite.width=sprite.height=80;
  const g=sprite.getContext('2d'),gradient=g.createRadialGradient(40,40,0,40,40,40);
  gradient.addColorStop(0,`rgba(${rgb},.75)`);
  gradient.addColorStop(.25,`rgba(${rgb},.55)`);
  gradient.addColorStop(.55,`rgba(${rgb},.22)`);
  gradient.addColorStop(.8,`rgba(${rgb},.055)`);
  gradient.addColorStop(1,`rgba(${rgb},0)`);
  g.fillStyle=gradient;g.fillRect(0,0,80,80);return sprite;
 }
 const lightGlow=glowSprite('124,99,53'),darkGlow=glowSprite('255,219,153');
 function paint(now){
  frame=0;ctx.clearRect(0,0,width,height);
  while(points.length&&now-points[0].t>=life)points.shift();
  const dark=document.documentElement.dataset.theme==='dark',sprite=dark?darkGlow:lightGlow;
  function stamp(x,y,t){
   const fade=Math.max(0,1-(now-t)/life);if(!fade)return;
   const radius=10+10*fade;
   ctx.globalAlpha=(dark?.29:.24)*fade*fade;
   ctx.drawImage(sprite,x-radius,y-radius,radius*2,radius*2);
  }
  for(let i=0;i<points.length;i++){
   const b=points[i],a=points[i-1];
   if(!a||b.break||b.t-a.t>100){stamp(b.x,b.y,b.t);continue;}
   // Interpolate even when the mouse moves quickly; avoid a visible dotted line.
   const steps=Math.min(80,Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/7)));
   for(let j=1;j<=steps;j++){const f=j/steps;stamp(a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f,a.t+(b.t-a.t)*f);}
  }
  ctx.globalAlpha=1;
  if(points.length)frame=requestAnimationFrame(paint);else previous=null;
 }
 function reset(){points.length=0;previous=null;if(frame)cancelAnimationFrame(frame);frame=0;ctx.clearRect(0,0,width,height);}
 resize();window.addEventListener('resize',resize,{passive:true});
 window.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return;
  const now=performance.now(),x=e.clientX,y=e.clientY;
  if(previous&&Math.hypot(x-previous.x,y-previous.y)<5)return;
  const point={x,y,t:now,break:!previous||now-previous.t>100};points.push(point);previous=point;
  if(points.length>64)points.shift();if(!frame)frame=requestAnimationFrame(paint);
 },{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>{previous=null;});
 window.addEventListener('blur',reset);document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
}
setupCursorTrail();
if(!reduced){
 // CDN yanıt vermezse site görünür kalır ve yerel animasyonlar çalışır.
 const script=document.createElement('script');script.src=profile.url;script.async=true;
 let settled=false;
 const finish=(ok)=>{if(settled)return;settled=true;clearTimeout(timer);engine=ok?profile.id:null;document.documentElement.dataset.animationEngine=engine||'fallback';startAnimations();setupHover();startParticles()};
 const timer=setTimeout(()=>finish(false),3000);
 script.onload=()=>finish(profile.id==='gsap'?!!window.gsap?.fromTo:profile.id==='animejs'?typeof window.anime==='function':!!window.mojs?.Html);
 script.onerror=()=>finish(false);document.head.append(script);
}else document.documentElement.dataset.animationEngine='reduced';
const filters=$$('.filter'),works=$$('.work');filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(f=>f.setAttribute('aria-pressed',String(f===b)));const c=b.dataset.filter;works.forEach(w=>w.hidden=c!=='all'&&w.dataset.category!==c);const visible=works.filter(w=>!w.hidden);set('#gallery-count',visible.length+' örnek');animateItems(visible)}));
const gallery=$('#gallery-dialog');works.forEach(w=>$('.work-enlarge',w)?.addEventListener('click',()=>{const photo=$('img',w);$('#gallery-title').textContent=w.dataset.title;$('#gallery-image').src=photo.src;$('#gallery-image').alt=photo.alt;$('#gallery-description').textContent=w.dataset.description;gallery.showModal();animateItems([$('.dialog-img',gallery)])}));$$('dialog').forEach(d=>{$$('[data-close]',d).forEach(b=>b.addEventListener('click',()=>d.close()));d.addEventListener('click',e=>{if(e.target===d)d.close()})});
const mapQuery=s.mapQuery||s.address||'Türkiye';$$('[data-map-link]').forEach(a=>a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapQuery));set('[data-map-label]',(s.demo?'Örnek harita · ':'')+mapQuery);const loadMap=$('#load-map');if(loadMap)loadMap.addEventListener('click',()=>{const iframe=document.createElement('iframe');iframe.title='Google Haritalar: '+mapQuery;iframe.src='https://maps.google.com/maps?q='+encodeURIComponent(mapQuery)+'&output=embed';iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.loading='lazy';$('#map-placeholder').replaceWith(iframe)});
const form=$('#appointment');if(form){const d=$('#date'),now=new Date(),today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');d.min=today;d.value=today;const selected=new URLSearchParams(location.search).get('islem');if(selected!==null&&/^\d+$/.test(selected)&&Number(selected)<6)$('#service').selectedIndex=Number(selected)+1;const booking=$('#booking-dialog');let message='';form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const f=new FormData(form),date=f.get('date').split('-').reverse().join('.');message=`Merhaba ${s.name}, randevu talebinde bulunmak istiyorum.\n\nAd Soyad: ${String(f.get('name')).trim()}\nİşlem: ${f.get('service')}\nTarih: ${date}\nSaat: ${f.get('time')}${String(f.get('note')).trim()?'\nNot: '+String(f.get('note')).trim():''}\n\nUygunluk durumunu öğrenebilir miyim?`;if(!s.demo&&/^\d{8,15}$/.test(s.whatsapp)){window.location.href='https://wa.me/'+s.whatsapp+'?text='+encodeURIComponent(message)}else{$('#message-preview').textContent=message;$('#copy-result').textContent='';booking.showModal()}});$('#copy-message').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message);$('#copy-result').textContent='Mesaj kopyalandı.'}catch(e){$('#copy-result').textContent='Mesajı seçerek manuel olarak kopyalayabilirsiniz.'}})}
})();

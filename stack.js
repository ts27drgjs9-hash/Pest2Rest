/* Pest2Rest: app-switcher card stack and cheese colours for inner pages */
(function(){
var css='main[data-stack]>section.hero.rot{position:sticky;overflow:hidden}'+
'section.hero.rot>.wrap{position:relative;z-index:1}'+
'.pr-bg{position:absolute;top:0;right:0;bottom:0;width:54%;z-index:0;overflow:hidden;-webkit-mask-image:linear-gradient(to right,transparent,#000 42%);mask-image:linear-gradient(to right,transparent,#000 42%);pointer-events:none}'+
'.pr-bg i{position:absolute;inset:0;background-size:cover;background-position:center 35%;opacity:0;will-change:opacity,transform}'+
'@media(min-width:900px){section.hero.rot>.wrap>*{max-width:58%}}'+
'@media(max-width:760px){.pr-bg{width:100%;opacity:.34;-webkit-mask-image:none;mask-image:none}}'+
'@media(prefers-reduced-motion:reduce){.pr-bg i{animation:none !important}.pr-bg i:first-child{opacity:1}}'+
'html{background:#0b1a11}'+
'main[data-stack]{background:#0b1a11;position:relative;--phh:clamp(110px,19vh,190px)}'+
'main[data-stack]>section{position:sticky;top:0;transform-origin:50% 0;will-change:transform;border-radius:clamp(22px,3vw,34px) clamp(22px,3vw,34px) 0 0;box-shadow:0 -8px 22px rgba(0,0,0,.22);overflow:hidden;transform:translate3d(0,var(--ty,0px),0) scale(var(--sc,1));margin:0}'+
'main[data-stack]>section.hero.has-pic{position:sticky}'+
'main[data-stack]>section.hero{background:#fde591 !important;color:#111;min-height:0}'+
'main[data-stack]>section[data-bg]{background:#fff0b8 !important;min-height:56svh;display:flex;align-items:center;padding:calc(var(--phh) + 16px) 0 clamp(22px,4vh,44px) !important}'+
'main[data-stack]>section[data-bg]:nth-of-type(odd){background:#fde8a0 !important}'+
'main[data-stack]>section.cta[data-bg]{background:#0f4a28 !important}'+
'main[data-stack]>section[data-bg]::before{content:"";position:absolute;left:0;right:0;top:0;height:var(--phh);background:var(--ph) center/cover no-repeat;-webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent)}'+
'main[data-stack]>section[data-bg]>.wrap{position:relative;width:min(1180px,calc(100% - 28px));max-width:none;margin:0 auto;padding:0 clamp(4px,2vw,20px)}'+
'main[data-stack]>section.hero .hero-actions{margin-bottom:0}'+
'main[data-stack] .prose{max-width:860px}'+
'main[data-stack] .box ul{margin-left:0;padding-left:20px}'+
'main[data-stack] .box,main[data-stack] .notice{background:#fff}'+
'main[data-stack] .notice{background:#fffbe6}'+
'main[data-stack] .u{position:absolute;inset:0;background:#06120a;opacity:var(--dim,0);pointer-events:none;z-index:9;border-radius:inherit}'+
'@media(max-width:700px){main[data-stack]{--phh:clamp(90px,15vh,140px)}main[data-stack]>section[data-bg]{min-height:auto}main[data-stack]>section.hero{padding:16px 0 18px !important}}'+
'@media(prefers-reduced-motion:reduce){main[data-stack]>section{position:relative;transform:none !important;will-change:auto}main[data-stack] .u{display:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var main=document.querySelector('main[data-stack]');if(!main)return;
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var cards=[].slice.call(main.children).filter(function(e){return e.tagName==='SECTION'});
var header=document.querySelector('header.site');
var ticking=false,hh=64;
function clamp(x){return x<0?0:x>1?1:x}
cards.forEach(function(c){var d=document.createElement('u');d.className='u';d.setAttribute('aria-hidden','true');c.appendChild(d)});
function measure(){hh=header?header.offsetHeight:64;var vh=window.innerHeight;cards.forEach(function(c){var H=c.offsetHeight;c.style.top=Math.min(hh-0.6*H,vh-H)+'px'})}
function update(){
  ticking=false;return;
  var vh=window.innerHeight;
  for(var i=0;i<cards.length-1;i++){
    var nx=cards[i+1].getBoundingClientRect(),c=cards[i];
    var H=Math.max(120,Math.min(c.offsetHeight,vh-hh)),band=H*0.22;var p=clamp((hh+band-nx.top)/band);
    var st=parseFloat(c.style.top)||0,o=st+c.offsetHeight-nx.top;o=o<0?0:o>c.offsetHeight?c.offsetHeight:o;
    c._t=[-0.72*o,p*0.4];
  }
  if(!loopOn){loopOn=true;requestAnimationFrame(step)}
}
var loopOn=false;
function step(){
  var busy=false;
  for(var i=0;i<cards.length-1;i++){
    var c=cards[i],t=c._t||[0,0],k=c._c||(c._c=[0,0]);
    k[0]+=(t[0]-k[0])*0.18;k[1]+=(t[1]-k[1])*0.18;
    if(Math.abs(t[0]-k[0])>0.12||Math.abs(t[1]-k[1])>0.003)busy=true;else{k[0]=t[0];k[1]=t[1]}
    c.style.setProperty('--ty',k[0].toFixed(2)+'px');c.style.setProperty('--dim',k[1].toFixed(3));
  }
  if(busy)requestAnimationFrame(step);else loopOn=false;
}
function req(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
function all(){measure();req()}
window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',all);window.addEventListener('load',all);
if(window.ResizeObserver){var ro=new ResizeObserver(all);cards.forEach(function(c){ro.observe(c)})}
document.addEventListener('toggle',function(){setTimeout(all,60)},true);
all();
})();
/* rotating hero photos */
(function(){
var h=document.querySelector('main[data-stack]>section.hero[data-rot]');if(!h)return;
var imgs=h.getAttribute('data-rot').split(',').filter(Boolean),n=imgs.length,per=7;
var wrap=document.createElement('div');wrap.className='pr-bg';wrap.setAttribute('aria-hidden','true');
imgs.forEach(function(u,i){var e=document.createElement('i');e.style.backgroundImage='url('+u+')';if(n>1){e.style.animation='prFade'+n+' '+(per*n)+'s infinite';e.style.animationDelay=(i*per-1)+'s'}else{e.style.opacity=1}wrap.appendChild(e)});
h.insertBefore(wrap,h.firstChild);
if(n>1){var p=100/n,k='@keyframes prFade'+n+'{0%{opacity:0;transform:scale(1.02)}'+(p*0.2).toFixed(2)+'%{opacity:1}'+(p*0.95).toFixed(2)+'%{opacity:1}'+(p*1.25).toFixed(2)+'%{opacity:0;transform:scale(1.1)}100%{opacity:0;transform:scale(1.1)}}';var st=document.createElement('style');st.textContent=k;document.head.appendChild(st)}
})();

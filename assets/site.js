(function(){
var d=document,root=d.documentElement;root.classList.add('js');
var mb=d.getElementById('menuBtn'),nl=d.getElementById('navLinks');
if(mb&&nl){mb.addEventListener('click',function(){var o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',String(o))});
nl.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nl.classList.remove('open');mb.setAttribute('aria-expanded','false')})})}
// scroll reveal
var els=[].slice.call(d.querySelectorAll('.rv'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('in')})}
// lightbox
var lb=d.createElement('div');lb.className='lb';lb.innerHTML='<button class="rb" aria-label="Close photo" type="button"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><img alt=""><p></p>';d.body.appendChild(lb);
var li=lb.querySelector('img'),lp=lb.querySelector('p');
function close(){lb.classList.remove('open')}
lb.addEventListener('click',close);d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
d.querySelectorAll('.gal figure').forEach(function(f){f.addEventListener('click',function(){var im=f.querySelector('img'),c=f.querySelector('figcaption');li.src=im.currentSrc||im.src;li.alt=im.alt;lp.textContent=c?c.textContent:'';lb.classList.add('open')})});
// quote forms -> FormSubmit (every form.q on the page). Addresses are encoded; em() decodes.
function em(s){return atob(s).split('').reverse().join('')}
d.querySelectorAll('[data-em]').forEach(function(a){a.setAttribute('href','mailto:'+em(a.getAttribute('data-em')))});
d.querySelectorAll('[data-emt]').forEach(function(s){s.textContent=em(s.getAttribute('data-emt'))});
var TO=em('bW9jLm9vaGF5QG5haGt6b29tZWs='),MAIL=em('dWEubW9jLnRzZXIydHNlcEBvZm5p');
d.querySelectorAll('form.q').forEach(function(form){var sending=false;
form.addEventListener('submit',function(e){e.preventDefault();if(sending)return;if(!form.checkValidity()){form.reportValidity();return}
function v(n){var x=form.querySelector('[name="'+n+'"]');return x?x.value.trim():''}
if(v('_honey'))return;
var st=form.querySelector('.fstatus');var btn=form.querySelector('button[type="submit"]');
var f={_subject:'New quote request from Pest2Rest',_template:'table',_captcha:'false',service:v('svc'),suburb:v('suburb'),name:v('name'),phone:v('phone'),page:location.pathname};
if(v('email')){f.email=v('email');f._replyto=v('email')}if(v('notes'))f.notes=v('notes');
sending=true;if(btn)btn.disabled=true;if(st)st.textContent='Sending your enquiry...';
fetch('https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(f)}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok||String(j.success)!=='true')throw new Error('send failed')})}).then(function(){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'quote_form_submit',page_path:location.pathname});form.reset();if(st)st.textContent='Thanks, your enquiry has been sent. We will reply with your written quote, usually within business hours. Prefer to talk? Call 0401 042 325.'}).catch(function(){if(st)st.textContent='We could not send your enquiry. Please call 0401 042 325 or email '+MAIL+'.'}).then(function(){sending=false;if(btn)btn.disabled=false})})});

// Pest2Rest extras
var sb=d.getElementById('searchBtn'),hs=d.getElementById('hsearch');
if(sb&&hs){sb.addEventListener('click',function(){var o=hs.hasAttribute('hidden');if(o){hs.removeAttribute('hidden');var i=hs.querySelector('input');if(i)i.focus()}else{hs.setAttribute('hidden','')}sb.setAttribute('aria-expanded',String(o))})}
d.addEventListener('click',function(e){d.querySelectorAll('.dd[open]').forEach(function(x){if(!x.contains(e.target))x.removeAttribute('open')})});
d.addEventListener('keydown',function(e){if(e.key==='Escape')d.querySelectorAll('.dd[open]').forEach(function(x){x.removeAttribute('open')})});
window.dataLayer=window.dataLayer||[];
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="tel:"]');if(a){window.dataLayer.push({event:'call_click',page_path:location.pathname})}});
var marks=d.querySelectorAll('.p2r'),reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function play(){marks.forEach(function(m){m.classList.remove('run');void m.offsetWidth;m.classList.add('run')})}
if(!reduce){(d.fonts&&d.fonts.ready?d.fonts.ready:Promise.resolve()).then(play);marks.forEach(function(m){m.addEventListener('pointerenter',play)})}
var y=d.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();

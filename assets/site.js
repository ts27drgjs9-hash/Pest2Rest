/* Quote forms post to FormSubmit's standard endpoint (formsubmit.co/<address>), which
   emails the enquiry and returns the visitor to this page with ?sent=1. The Google Ads
   conversion (quote_form_submit) is pushed only on that return, and only when this browser
   sent the form just before, so a plain visit to ?sent=1 counts nothing. */
function quoteForms(forms, opts) {
  var KEY = 'quoteSent';
  function statusOf(form) { return form.querySelector('.form-status, .fstatus, #formStatus'); }
  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var hp = form.querySelector('[name="_honey"]');
      if (hp && hp.value) { return; }
      function hidden(n, v) {
        var i = form.querySelector('input[type="hidden"][name="' + n + '"]');
        if (!i) { i = document.createElement('input'); i.type = 'hidden'; i.name = n; form.appendChild(i); }
        i.value = v;
      }
      hidden('_subject', opts.subject);
      hidden('_template', 'table');
      hidden('_captcha', 'false');
      var spot = form.id || (form.closest('[id]') || {}).id;
      hidden('_next', location.origin + location.pathname + '?sent=1' + (spot ? '#' + spot : ''));
      hidden('page', location.pathname);
      var mail = form.querySelector('[name="email"]');
      if (mail && mail.value) { hidden('_replyto', mail.value); }
      var st = statusOf(form);
      if (st) { st.textContent = 'Sending your enquiry...'; }
      var b = form.querySelector('button[type="submit"]');
      if (b) { b.disabled = true; }
      try { sessionStorage.setItem(KEY, '1'); } catch (x) {}
      form.setAttribute('method', 'POST');
      form.setAttribute('action', 'https://formsubmit.co/' + opts.to);
      HTMLFormElement.prototype.submit.call(form);
    });
  });
  if (/[?&]sent=1(&|$)/.test(location.search)) {
    var ok = false;
    try { ok = sessionStorage.getItem(KEY) === '1'; sessionStorage.removeItem(KEY); } catch (x) {}
    if (ok) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'quote_form_submit', page_path: location.pathname });
      forms.forEach(function (form) {
        var st = statusOf(form);
        if (st) { st.textContent = 'Thanks, your enquiry has been sent. We will reply with your written quote, usually within business hours.'; }
      });
    }
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (x) {}
  }
}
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
quoteForms(d.querySelectorAll('form.q'),{to:TO,subject:'New quote request from Pest2Rest'});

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

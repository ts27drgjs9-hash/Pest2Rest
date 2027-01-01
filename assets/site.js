/* Paste your Web3Forms access key between the quotes below (the same key works on every site). */
var FORM_KEY = 'd93ed5fa-c3e8-4cdb-b6fa-906e7ef7a6a4';
/* Quote forms send through Web3Forms (api.web3forms.com) in the background, so the
   visitor never leaves the page. Enquiries go to the inbox that owns FORM_KEY.
   Until a key is pasted, or if a send fails, the visitor stays on the page: with no key
   the form opens their email app with the enquiry filled in, as before; a failed send shows
   the phone number. The Google Ads conversion (quote_form_submit) is pushed only after
   Web3Forms confirms it received the enquiry. */
function quoteForms(forms, opts) {
  function statusOf(form) { return form.querySelector('.form-status, .fstatus, #formStatus'); }
  forms.forEach(function (form) {
    var sending = false;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) { return; }
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var hp = form.querySelector('[name="_honey"]');
      if (hp && hp.value) { return; }
      var fields = {};
      var lines = [];
      new FormData(form).forEach(function (value, key) {
        if (!value || key.charAt(0) === '_') { return; }
        fields[key] = value;
        lines.push(key + ': ' + value);
      });
      var st = statusOf(form);
      var b = form.querySelector('button[type="submit"]');
      if (!opts.key || opts.key.indexOf('PASTE_') === 0) {
        // No form service key yet: open the email app with the enquiry, as the site did before.
        if (st) { st.textContent = 'Your email app should open with your enquiry ready. Press send there to finish, or call ' + opts.phone + '.'; }
        window.location.href = 'mailto:' + opts.fallback + '?subject=' + encodeURIComponent(opts.subject) + '&body=' + encodeURIComponent(lines.join('\n'));
        return;
      }
      fields.access_key = opts.key;
      fields.subject = opts.subject;
      fields.from_name = opts.site + ' website';
      fields.page = location.pathname;
      sending = true;
      if (b) { b.disabled = true; }
      if (st) { st.textContent = 'Sending your enquiry...'; }
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(fields)
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok || j.success !== true) { throw new Error(j.message || ('error ' + r.status)); }
        });
      }).then(function () {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'quote_form_submit', page_path: location.pathname });
        form.reset();
        if (st) { st.textContent = 'Thanks, your enquiry has been sent. We will reply with your written quote, usually within business hours.'; }
      }).catch(function (err) {
        // The form service's reason is shown in brackets so a failed test can be diagnosed.
        var why = err && err.message ? ' (' + String(err.message).slice(0, 120) + ')' : '';
        if (st) { st.textContent = 'We could not send your enquiry just now. Please call ' + opts.phone + '.' + why; }
      }).then(function () {
        sending = false;
        if (b) { b.disabled = false; }
      });
    });
  });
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
// quote forms -> Web3Forms via quoteForms() above. Addresses are encoded; em() decodes.
function em(s){return atob(s).split('').reverse().join('')}
d.querySelectorAll('[data-em]').forEach(function(a){a.setAttribute('href','mailto:'+em(a.getAttribute('data-em')))});
d.querySelectorAll('[data-emt]').forEach(function(s){s.textContent=em(s.getAttribute('data-emt'))});
var MAIL=em('dWEubW9jLnRzZXIydHNlcEBvZm5p');
quoteForms(d.querySelectorAll('form.q'),{key:FORM_KEY,subject:'New quote request from Pest2Rest',site:'Pest2Rest',phone:'0401 042 325',fallback:MAIL});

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

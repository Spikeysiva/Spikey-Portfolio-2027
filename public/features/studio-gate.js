/* Fresh portfolio visits require explicit entry. Internal navigation from the
 * About or Works page returns to the portfolio without replaying the welcome. */
(function () {
  'use strict';
  var root = document.documentElement;
  var admitted = false, gate = null, observer = null, progressReady = false;
  // A deliberate link from a portfolio subpage is already an entry action.
  // Do not use a persistent admission flag: fresh arrivals still see the gate.
  var internalReturn = false;
  try {
    var from = new URL(document.referrer);
    var isReload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
    internalReturn = !isReload && from.origin === location.origin && /^\/(about|works)\/?$/.test(from.pathname);
  } catch (_) {}
  try {
    var marker = JSON.parse(sessionStorage.getItem('spikey-internal-nav') || 'null');
    sessionStorage.removeItem('spikey-internal-nav');
    if (marker && Date.now() - marker.at < 15000 && marker.target === location.pathname + location.search + location.hash &&
        performance.getEntriesByType('navigation')[0]?.type !== 'reload') internalReturn = true;
  } catch (_) {}
  if (internalReturn) {
    root.setAttribute('data-sp-entry', 'entered');
    root.setAttribute('data-sp-internal-return', '');
    return;
  }
  root.setAttribute('data-sp-entry', 'locked');
  var start = Date.now();
  function lock() {
    if (admitted) return;
    root.setAttribute('data-sp-entry', 'locked');
    if (!gate || !document.body) return;
    if (!gate.isConnected) document.body.appendChild(gate);
    if (!gate.open) {
      try { gate.showModal(); }
      catch (_) { gate.setAttribute('open', ''); }
    }
  }
  function unlock(event) {
    if (!event.isTrusted || !progressReady || admitted) return;
    admitted = true;
    if (observer) observer.disconnect();
    root.setAttribute('data-sp-entry', 'entered');
    root.classList.remove('sp-entry-locked');
    root.style.removeProperty('overflow');
    document.body.style.removeProperty('overflow');
    try { gate.close(); } catch (_) {}
    gate.remove();
    var target = null;
    try { target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (_) {}
    requestAnimationFrame(function () {
      if (target) target.scrollIntoView({block:'start',behavior:'instant'});
      else window.scrollTo({top:0,left:0,behavior:'instant'});
    });
  }
  function mount() {
    if (gate) { lock(); return; }
    gate = document.createElement('dialog');
    gate.id = 'sp-studio-gate';
    gate.setAttribute('aria-labelledby','sg-title');
    gate.innerHTML = '<div class="sg-central"><div class="sg-headline"><h1 id="sg-title" class="sg-welcome"><span class="sg-welcome-top">WELCOME TO MY</span><span class="sg-welcome-main">PORTFOLIO</span></h1><span class="sg-year" aria-label="2027">2027</span></div><div class="sg-art"><button type="button" class="sg-mascot" aria-label="Wave to the SPIKEY ghost"><span class="sg-mascot-sprite" aria-hidden="true"></span></button><div class="sg-ribbon"><p class="sg-ribbon-title"><span class="sg-chevron" aria-hidden="true">»</span> DESIGN <span class="sg-outline">THAT</span> CLICKS <span class="sg-chevron" aria-hidden="true">»</span></p></div></div><button class="sg-button" type="button" disabled>Enter studio <span aria-hidden="true">↗</span></button></div><div class="sg-footer"><div class="sg-track"><div class="sg-fill"><span class="sg-ghost" aria-hidden="true"></span></div></div><span class="sg-label">spikey.portfolio <span class="sg-percent" aria-live="polite">0%</span></span></div>';
    var mascot = gate.querySelector('.sg-mascot'), poseTimer;
    mascot.addEventListener('click',function(){
      mascot.classList.remove('sg-wave'); void mascot.offsetWidth; mascot.classList.add('sg-wave');
      mascot.dataset.pose = 'wink'; clearTimeout(poseTimer);
      poseTimer=setTimeout(function(){delete mascot.dataset.pose;mascot.classList.remove('sg-wave')},950);
    });
    var theme = document.createElement('button');
    theme.className = 'spikey-theme sg-theme';
    theme.type = 'button';
    theme.setAttribute('role','switch');
    theme.dataset.soundCustom = 'true';
    theme.innerHTML = `<svg class="spikey-stars" viewBox="0 0 40 24" aria-hidden="true"><path d="M10 4 11.4 8 15.5 9.4 11.4 10.8 10 15 8.6 10.8 4.5 9.4 8.6 8Z" fill="#f9c74e"/><circle cx="22" cy="6.5" r="1.4" fill="#fff"/><circle cx="19" cy="17.5" r="1.2" fill="#a9e6ff"/></svg><svg class="spikey-cloud" viewBox="0 0 40 24" aria-hidden="true"><path d="M10 18H29C32 18 34 15.8 34 13.3C34 11 32.2 9.2 30 9C29.1 6.2 26.5 4.4 23.4 4.4C19.7 4.4 16.8 7.2 16.5 10.7C13.7 10.9 11.5 13 11.5 15.6C11.5 16.5 11.8 17.3 12.2 18Z" fill="#fffdf7" stroke="#111215" stroke-width="1.4"/></svg><span class="spikey-knob"><svg class="spikey-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="white"/>${[0,45,90,135,180,225,270,315].map(deg=>'<line x1="12" y1="3.4" x2="12" y2="5.4" stroke="white" stroke-width="1.9" stroke-linecap="round" transform="rotate('+deg+' 12 12)"/>').join('')}</svg><svg class="spikey-moon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#111215" d="M15.5 15.2A6.2 6.2 0 0 1 8.8 6.4A6.4 6.4 0 1 0 17.6 14.5A6.2 6.2 0 0 1 15.5 15.2Z"/><circle cx="15.8" cy="8.2" r="1.2" fill="#111215" opacity=".55"/></svg></span>`;
    function renderTheme(){
      var dark=root.classList.contains('spikey-dark');
      theme.setAttribute('aria-checked',String(dark));
      theme.setAttribute('aria-label','Switch to '+(dark?'light':'dark')+' mode');
      theme.title=theme.getAttribute('aria-label');
    }
    theme.addEventListener('click',function(){
      var dark=!root.classList.contains('spikey-dark');
      root.classList.toggle('spikey-dark',dark);
      try{localStorage.setItem('spikey-theme',dark?'dark':'light');}catch(_){}
      renderTheme();
      window.dispatchEvent(new CustomEvent('spikey:theme-change',{detail:{dark:dark}}));
    });
    window.addEventListener('spikey:theme-change',renderTheme);
    gate.addEventListener('close',function(){window.removeEventListener('spikey:theme-change',renderTheme);},{once:true});
    gate.prepend(theme);
    renderTheme();
    var button = gate.querySelector('.sg-button'), fill = gate.querySelector('.sg-fill'), percent = gate.querySelector('.sg-percent');
    button.addEventListener('click',unlock);
    gate.addEventListener('cancel',function(e){e.preventDefault()});
    gate.addEventListener('close',function(){if(!admitted) lock()});
    lock();
    observer = new MutationObserver(function(){if(!admitted && (!gate.isConnected || !gate.open || root.getAttribute('data-sp-entry')!=='locked'))lock()});
    observer.observe(document.body,{childList:true});
    observer.observe(root,{attributes:true,attributeFilter:['data-sp-entry']});
    // Font readiness is bounded, but never dismisses the gate.
    Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(),new Promise(function(resolve){setTimeout(resolve,850)})]).then(function(){
      var remaining=Math.max(0,550-(Date.now()-start));
      setTimeout(function(){progressReady=true;fill.style.width='100%';percent.textContent='100%';button.disabled=false;},remaining);
    });
    function tick(){
      if(progressReady||admitted)return;
      var p=Math.min(97,Math.floor((Date.now()-start)/7));
      fill.style.width=p+'%';percent.textContent=p+'%';
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
  // A history restoration is still the same admitted visit. The browser
  // restores scroll position instead of replaying the welcome screen.
})();

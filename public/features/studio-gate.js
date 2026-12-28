/* This script alone controls entry. No session flag, timeout or route can admit
 * a visitor. The timer only enables the button when the presentation is ready. */
(function () {
  'use strict';
  var root = document.documentElement;
  var admitted = false, gate = null, observer = null, progressReady = false;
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
    gate.innerHTML = '<div class="sg-central"><div class="sg-art"><span class="sg-year">2027</span><h1 id="sg-title" class="sg-title"><span class="sg-line"><span class="sg-sticker">WELCOME</span><span class="sg-to-my">TO MY</span></span><span class="sg-main">PORTFOLIO</span></h1><p class="sg-kicker">GRAPHIC DESIGN / 2D MOTION</p></div><button class="sg-button" type="button" disabled>Enter studio <span aria-hidden="true">↗</span></button></div><div class="sg-footer"><span class="sg-label">[ SPIKEY ]</span><div class="sg-track"><div class="sg-fill"><span class="sg-ghost" aria-hidden="true"></span></div></div><span class="sg-label">spikey.portfolio <span class="sg-percent" aria-live="polite">0%</span></span></div>';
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
  window.addEventListener('pageshow',function(e){
    if(e.persisted&&admitted){admitted=false;gate=null;progressReady=false;start=Date.now();mount()}
  });
})();

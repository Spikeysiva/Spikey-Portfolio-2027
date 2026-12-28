(function () {
  "use strict";

  var SERVICES = [
    "LOGO DESIGN",
    "BRAND IDENTITY",
    "BUSINESS CARD DESIGN",
    "BROCHURES & PAMPHLETS",
    "CATALOG DESIGN",
    "VIDEO EDITING",
    "2D ANIMATION",
    "ILLUSTRATION",
    "PACKAGING DESIGN",
    "PRODUCT DESIGN",
    "SOCIAL MEDIA CONTENT"
  ];

  var SOCIALS = [
    {
      id: "facebook",
      label: "Facebook",
      handle: "fb/spikeystudio",
      url: "https://www.facebook.com/",
      className: "sp-social-rail__btn",
      svg:
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3h2.5V21h3Z"/>' +
        "</svg>"
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@spikey.design",
      url: "https://www.instagram.com/",
      className: "sp-social-rail__btn",
      svg:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true">' +
        '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/>' +
        '<circle cx="12" cy="12" r="3.8"/>' +
        '<circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/>' +
        "</svg>"
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/spikeystudio",
      url: "https://www.linkedin.com/",
      className: "sp-social-rail__btn",
      svg:
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M6.8 8.3a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6ZM5.2 9.8h3.1V19H5.2V9.8Zm5.1 0h3v1.3h.1c.4-.8 1.5-1.6 3-1.6 3.2 0 3.8 2.1 3.8 4.8V19h-3.1v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V19h-3.1V9.8Z"/>' +
        "</svg>"
    },
    {
      id: "behance",
      label: "Behance",
      handle: "be.net/spikeystudio",
      url: "https://www.behance.net/",
      className: "sp-social-rail__btn sp-social-rail__btn--behance",
      svg:
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M9.6 11.4c.9-.4 1.4-1.2 1.4-2.2 0-1.9-1.4-2.9-3.6-2.9H3v11.4h4.7c2.4 0 3.9-1.1 3.9-3.3 0-1.4-.7-2.5-2-3Zm-4.3-3h1.8c.9 0 1.5.4 1.5 1.2s-.6 1.2-1.5 1.2H5.3V8.4Zm2 7.2H5.3v-2.7h2.1c1.1 0 1.7.5 1.7 1.4 0 .9-.6 1.3-1.8 1.3ZM15.5 7.4h4.2V8.8h-4.2V7.4Zm2.2 2.4c-2.5 0-4.2 1.8-4.2 4.3 0 2.6 1.6 4.2 4.3 4.2 1.9 0 3.3-.9 3.8-2.4h-2c-.3.5-.9.8-1.7.8-1.2 0-2-.7-2.1-1.9h6c.1-.3.1-.6.1-.9 0-2.4-1.6-4.1-4.2-4.1Zm-1.9 3.3c.2-1 .9-1.7 1.9-1.7 1.1 0 1.8.7 1.9 1.7h-3.8Z"/>' +
        "</svg>"
    }
  ];

  var STAR_SVG =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
    '<path d="M12 1.5C12.7 7.8 16.2 11.3 22.5 12C16.2 12.7 12.7 16.2 12 22.5C11.3 16.2 7.8 12.7 1.5 12C7.8 11.3 11.3 7.8 12 1.5Z"/>' +
    "</svg>";

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return false; });
    }
    return Promise.resolve(false);
  }

  function mountSocialRail() {
    if (document.querySelector(".sp-social-rail")) return;

    var aside = document.createElement("aside");
    aside.className = "sp-social-rail";
    aside.setAttribute("aria-label", "Follow me on social channels");

    var label = document.createElement("span");
    label.className = "sp-social-rail__label";
    label.textContent = "Follow me on:";

    var line = document.createElement("span");
    line.className = "sp-social-rail__line";
    line.setAttribute("aria-hidden", "true");

    var list = document.createElement("ul");
    list.className = "sp-social-rail__list";

    SOCIALS.forEach(function (social) {
      var li = document.createElement("li");
      li.className = "sp-social-rail__item";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = social.className;
      btn.setAttribute("aria-label", social.label + ": copy " + social.handle);
      btn.innerHTML = social.svg;

      var tooltip = document.createElement("span");
      tooltip.className = "sp-social-rail__tooltip";
      tooltip.textContent = social.handle;

      var resetTimer = null;
      btn.addEventListener("click", function () {
        copyText(social.handle).then(function (copied) {
          li.classList.toggle("is-copied", copied);
          tooltip.textContent = copied ? "Copied " + social.handle : social.handle;
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(function () {
            li.classList.remove("is-copied");
            tooltip.textContent = social.handle;
          }, 1500);
        });
      });

      li.appendChild(btn);
      li.appendChild(tooltip);
      list.appendChild(li);
    });

    aside.appendChild(label);
    aside.appendChild(line);
    aside.appendChild(list);
    document.body.appendChild(aside);

    // This rail belongs only to the landing hero and the final footer,
    // rather than floating over the Journey and work sections.
    var scheduled = false;
    var lastVisible = null;
    function updateVisibility() {
      scheduled = false;
      if (!aside.isConnected) return;
      var vh = window.innerHeight;
      var hero = document.getElementById("top");
      var footer = document.querySelector("footer");
      var heroRect = hero ? hero.getBoundingClientRect() : null;
      var footerRect = footer ? footer.getBoundingClientRect() : null;
      var onLanding = heroRect && heroRect.top < vh * .5 && heroRect.bottom > vh * .45;
      var onFooter = footerRect && footerRect.top < vh - 20 && footerRect.bottom > 20;
      var visible = window.matchMedia("(min-width: 1024px)").matches && !!(onLanding || onFooter);
      if (visible !== lastVisible) {
        aside.classList.toggle("is-visible", visible);
        aside.setAttribute("aria-hidden", String(!visible));
        aside.inert = !visible;
        lastVisible = visible;
      }
    }
    function scheduleVisibility() {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(updateVisibility);
    }
    window.addEventListener("scroll", scheduleVisibility, { passive: true });
    window.addEventListener("resize", scheduleVisibility, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(scheduleVisibility).observe(document.documentElement);
    updateVisibility();
  }

  function buildMarqueeGroup(isHiddenDuplicate) {
    var group = document.createElement("div");
    group.className = "sp-services-marquee__group";
    if (isHiddenDuplicate) group.setAttribute("aria-hidden", "true");

    SERVICES.forEach(function (service, idx) {
      var item = document.createElement("span");
      item.className =
        "sp-services-marquee__item " +
        (idx % 2 === 0
          ? "sp-services-marquee__item--bold"
          : "sp-services-marquee__item--muted");
      item.textContent = service;
      group.appendChild(item);

      var star = document.createElement("span");
      star.className =
        "sp-services-marquee__star " +
        (idx % 2 === 0
          ? "sp-services-marquee__star--orange"
          : "sp-services-marquee__star--blue");
      star.setAttribute("aria-hidden", "true");
      star.innerHTML = STAR_SVG;
      group.appendChild(star);
    });

    return group;
  }

  function mountServicesMarquee() {
    var existing = document.getElementById("sp-services-marquee");
    var journey = document.getElementById("journey");
    if (!journey || !journey.parentNode) return;
    if (existing) {
      if (existing.nextElementSibling !== journey) journey.parentNode.insertBefore(existing, journey);
      return;
    }

    var section = document.createElement("div");
    section.id = "sp-services-marquee";
    section.className = "sp-services-marquee";
    section.setAttribute("role", "region");
    section.setAttribute("aria-label", "Services offered. Hover or focus to pause, drag or use arrow keys to browse.");
    section.title = "Drag to browse • hover to pause";
    section.tabIndex = 0;

    var track = document.createElement("div");
    track.className = "sp-services-marquee__track";
    var primaryGroup = buildMarqueeGroup(false);
    track.appendChild(primaryGroup);
    track.appendChild(buildMarqueeGroup(true));
    section.appendChild(track);
    journey.parentNode.insertBefore(section, journey);

    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    var cycle = 0, offset = 0, frame = 0, lastTime = 0;
    var hovered = false, focused = false, dragging = false, visible = true;
    var startX = 0, startOffset = 0, activePointer = null;
    function wrap(value) { return cycle > 0 ? ((value % cycle) + cycle) % cycle : 0; }
    function render() {
      track.style.transform = reduced.matches ? "none" : "translate3d(" + (-offset) + "px,0,0)";
    }
    function running() {
      return section.isConnected && cycle > 0 && visible && !hovered && !focused && !dragging && !reduced.matches;
    }
    function start() {
      if (!frame && running()) { lastTime = 0; frame = window.requestAnimationFrame(tick); }
    }
    function tick(now) {
      frame = 0;
      if (!running()) { lastTime = 0; return; }
      var dt = lastTime ? Math.min(now - lastTime, 64) : 0;
      lastTime = now;
      offset = wrap(offset + dt * .044);
      render();
      frame = window.requestAnimationFrame(tick);
    }

    // Always fill the available width; the motion repeats one complete set.
    function sizeMarquee() {
      if (!section.isConnected) return;
      var width = primaryGroup.getBoundingClientRect().width;
      if (width < 1) return;
      cycle = width;
      offset = wrap(offset);
      var required = Math.max(2, Math.ceil(section.clientWidth / cycle) + 1);
      while (track.children.length < required) track.appendChild(buildMarqueeGroup(true));
      while (track.children.length > required) track.lastElementChild.remove();
      render(); start();
    }

    section.addEventListener("pointerenter", function (event) {
      if (event.pointerType !== "touch") hovered = true;
    });
    section.addEventListener("pointerleave", function () { hovered = false; start(); });
    section.addEventListener("focusin", function () { focused = section.matches(":focus-visible"); if (!focused) start(); });
    section.addEventListener("focusout", function () { focused = false; start(); });
    section.addEventListener("pointerdown", function (event) {
      if (reduced.matches || event.button !== 0 || dragging) return;
      focused = false; dragging = true; activePointer = event.pointerId;
      startX = event.clientX; startOffset = offset;
      section.classList.add("is-dragging");
      try { section.setPointerCapture(event.pointerId); } catch (_) {}
    });
    section.addEventListener("pointermove", function (event) {
      if (!dragging || event.pointerId !== activePointer) return;
      offset = wrap(startOffset - (event.clientX - startX));
      render();
    });
    function stopDrag(event) {
      if (event.pointerId !== activePointer) return;
      dragging = false; activePointer = null;
      section.classList.remove("is-dragging");
      start();
    }
    section.addEventListener("pointerup", stopDrag);
    section.addEventListener("pointercancel", stopDrag);
    section.addEventListener("lostpointercapture", stopDrag);
    section.addEventListener("keydown", function (event) {
      var delta = event.key === "ArrowRight" ? 120 : event.key === "ArrowLeft" ? -120 : 0;
      if (!delta && event.key !== "Home" && event.key !== "End") return;
      event.preventDefault();
      focused = true;
      if (reduced.matches) {
        if (event.key === "Home") section.scrollLeft = 0;
        else if (event.key === "End") section.scrollLeft = section.scrollWidth;
        else section.scrollLeft += delta;
      } else {
        offset = event.key === "Home" ? 0 : event.key === "End" ? wrap(cycle - 160) : wrap(offset + delta);
        render();
      }
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start();
      }).observe(section);
    }
    function motionChanged() {
      if (reduced.matches) { offset = 0; render(); }
      else { section.scrollLeft = 0; sizeMarquee(); start(); }
    }
    if (reduced.addEventListener) reduced.addEventListener("change", motionChanged);
    else if (reduced.addListener) reduced.addListener(motionChanged);
    sizeMarquee();
    window.addEventListener("resize", sizeMarquee, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizeMarquee);
  }

  // Turn the original winding Journey geometry into a vector-editor path.
  // Existing scroll-driven masks, moving transforms and milestones are retained.
  function mountJourneyPen(){
    var journey=document.getElementById("journey");
    if(!journey)return;
    var NS="http://www.w3.org/2000/svg";
    function shape(tag,attrs){
      var el=document.createElementNS(NS,tag);
      Object.keys(attrs).forEach(function(key){el.setAttribute(key,String(attrs[key]));});
      return el;
    }
    journey.querySelectorAll("svg").forEach(function(svg){
      var mask=svg.querySelector("defs mask path"),body=svg.querySelector("g[mask]");
      if(!mask||!body||svg.classList.contains("sp-journey-pen"))return;
      var paths=Array.from(body.children).filter(function(el){return el.tagName.toLowerCase()==="path";});
      if(paths.length!==5||!paths[1].hasAttribute("d"))return;
      var d=paths[1].getAttribute("d"),mobile=svg.viewBox.baseVal.width<500;
      svg.classList.add("sp-journey-pen");if(mobile)svg.classList.add("sp-journey-pen--mobile");
      // Undrawn path and (real) control-point tangents, not decorative circles.
      var guides=shape("g",{"class":"sp-journey-pen-guides","aria-hidden":"true"});
      guides.appendChild(shape("path",{d:d,"class":"sp-journey-pen-base","stroke-width":mobile?1.2:2.1,"stroke-dasharray":mobile?"4 5":"9 10"}));
      var nodes=shape("g",{"class":"sp-journey-pen-nodes","aria-hidden":"true"});
      var commands=Array.from(d.matchAll(/([MC])([^MC]+)/g)).map(function(m){return {type:m[1],v:(m[2].match(/-?\d+(?:\.\d+)?/g)||[]).map(Number)};});
      var half=mobile?3:6,handle=mobile?17:48;
      commands.forEach(function(c,i){
        if(i===0||c.type!=="C") return;
        var v=c.v,x=v[4],y=v[5],incomingX=v[2],incomingY=v[3];
        if(!Number.isFinite(x)||!Number.isFinite(y))return;
        var dx=x-incomingX,dy=y-incomingY,mag=Math.hypot(dx,dy)||1;
        var ux=dx/mag,uy=dy/mag;
        if(i<commands.length-1){
          nodes.appendChild(shape("line",{x1:x-ux*handle,y1:y-uy*handle,x2:x+ux*handle,y2:y+uy*handle,"class":"sp-journey-pen-handle","stroke-width":mobile?.8:1.4}));
          [-1,1].forEach(function(dir){nodes.appendChild(shape("circle",{cx:x+ux*handle*dir,cy:y+uy*handle*dir,r:mobile?1.8:3.4,"class":"sp-journey-pen-grip","stroke-width":mobile?.8:1.4}));});
        }
        nodes.appendChild(shape("rect",{x:x-half,y:y-half,width:half*2,height:half*2,rx:mobile?.5:1,"class":"sp-journey-pen-node","stroke-width":mobile?1:2}));
      });
      svg.insertBefore(guides,body);
      svg.insertBefore(nodes,body.nextSibling);
      // Reuse the animated moving group so the tip tracks the existing reveal.
      var mover=Array.from(svg.children).find(function(el){return el.tagName.toLowerCase()==="g"&&el.querySelector(':scope > circle.animate-ping');});
      if(mover){
        mover.classList.add("sp-journey-pen-mover");
        var nib=shape("g",{"class":"sp-journey-nib","transform":mobile?"scale(.5)":"scale(1)"});
        nib.appendChild(shape("path",{d:"M-10 -37H10L15 -22 0 0 -15 -22Z","class":"sp-journey-nib-body","stroke-width":2.2,"stroke-linejoin":"round"}));
        nib.appendChild(shape("path",{d:"M0 0V-20M-10 -31H10","class":"sp-journey-nib-detail","stroke-width":2.2,"stroke-linecap":"round"}));
        nib.appendChild(shape("circle",{cx:0,cy:-21,r:3.6,"class":"sp-journey-nib-hole"}));
        mover.appendChild(nib);
      }
    });
  }

  // One page-progress rail; two designer-themed skins with a direct toggle.
  function mountScrollRail() {
    if (document.querySelector(".sp-scroll-rail")) return;
    var rail=document.createElement("div");
    rail.className="sp-scroll-rail";rail.setAttribute("role","navigation");
    rail.setAttribute("aria-label","Portfolio section navigator");
    var track=document.createElement("div");
    track.className="sp-scroll-rail__track";track.tabIndex=0;
    track.setAttribute("role","slider");
    track.setAttribute("aria-label","Page scroll progress");
    track.setAttribute("aria-orientation","vertical");
    track.setAttribute("aria-valuemin","0");track.setAttribute("aria-valuemax","100");
    track.title="Click the scale or use arrow keys to scroll";
    var pathData="M34 8 V332",ticks="",regMarks="";
    for(var i=0;i<=50;i++){
      var y=8+324*i/50,major=i%5===0,mid=i%5!==0&&i%2===0;
      ticks+='<line class="sp-rail-tick'+(major?' sp-rail-tick--major':'')+'" x1="'+(major?21:mid?26:29)+'" x2="34" y1="'+y+'" y2="'+y+'"/>';
      if(i%10===0){
        ticks+='<text class="sp-rail-label" x="18" y="'+y+'" dominant-baseline="middle" text-anchor="end">'+i*2+'</text>';
        regMarks+='<g class="sp-reg-target" transform="translate(34 '+y+')"><circle r="5.3"/><path d="M-8 0H8M0 -8V8"/></g>';
      }
    }
    track.innerHTML='<svg viewBox="0 0 48 340" preserveAspectRatio="none" aria-hidden="true"><g class="sp-rail-ruler"><rect class="sp-rail-tape" x="2" y="0" width="36" height="340" rx="5"/>'+ticks+'</g><g class="sp-rail-registration"><path class="sp-reg-crop" d="M12 0H2V12 M12 340H2V328 M45 15V0H38 M45 325V340H38"/><g class="sp-reg-swatches"><rect x="7" y="13" width="5" height="5" fill="#00aeef"/><rect x="7" y="20" width="5" height="5" fill="#ec008c"/><rect x="7" y="27" width="5" height="5" fill="#ffd400"/><rect x="7" y="34" width="5" height="5" fill="var(--spikey-ink,#111)"/></g>'+regMarks+'</g><path class="sp-rail-base" d="'+pathData+'"/><path class="sp-rail-progress" pathLength="1" d="'+pathData+'"/></svg>';
    var progress=track.querySelector(".sp-rail-progress");
    var thumb=document.createElement("div");
    thumb.className="sp-scroll-rail__thumb";thumb.setAttribute("aria-hidden","true");
    thumb.innerHTML='<svg class="sp-rail-ruler-pointer" viewBox="0 0 36 20" aria-hidden="true"><path d="M1 10H32" stroke="currentColor" stroke-width="2.5"/><path d="M19 10 31 3 31 17Z" fill="currentColor" stroke="var(--spikey-paper,#fff)" stroke-width=".8"/></svg><svg class="sp-rail-registration-pointer" viewBox="0 0 28 28" aria-hidden="true"><circle cx="13" cy="13" r="9" fill="none" stroke="#00aeef" stroke-width="1.7"/><circle cx="15" cy="13" r="9" fill="none" stroke="#ec008c" stroke-width="1.7"/><circle cx="14" cy="15" r="9" fill="none" stroke="#e6b900" stroke-width="1.7"/><circle cx="14" cy="14" r="7" fill="var(--spikey-paper,#fff)" stroke="currentColor" stroke-width="1.7"/><path d="M14 1V27M1 14H27" stroke="currentColor" stroke-width="1.6"/><circle cx="14" cy="14" r="2.7" fill="currentColor"/></svg>';
    var number=document.createElement("span");number.className="sp-scroll-rail__percent";thumb.appendChild(number);
    rail.append(track,thumb);
    var toggle=document.createElement("button");
    toggle.type="button";toggle.className="sp-rail-switch";
    toggle.innerHTML='<svg class="sp-rail-switch-ruler" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4zM8 6v5m4-5v3m4-3v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg><svg class="sp-rail-switch-registration" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 2v20M2 12h20" stroke="currentColor" stroke-width="1.6"/></svg><span class="sp-rail-anchor__label"></span>';
    var skin="ruler";
    try{if(localStorage.getItem("spikey-rail-style")==="registration")skin="registration";}catch(_){}
    function setSkin(value){
      skin=value;rail.dataset.style=skin;
      var other=skin==="ruler"?"Print registration":"Ruler";
      toggle.setAttribute("aria-label","Switch to "+other+" scroll indicator");
      toggle.title="Switch to "+other;
      toggle.querySelector("span").textContent=other;
      try{localStorage.setItem("spikey-rail-style",skin);}catch(_){}
    }
    toggle.addEventListener("click",function(){setSkin(skin==="ruler"?"registration":"ruler");});
    rail.appendChild(toggle);setSkin(skin);
    var anchors=[["top","Home"],["journey","Journey"],["work","Work"],["print","Print"],["contact","Contact"]].map(function(item){
      var b=document.createElement("button");b.type="button";b.className="sp-rail-anchor";
      b.setAttribute("aria-label","Go to "+item[1]);b.innerHTML='<span class="sp-rail-anchor__label">'+item[1]+'</span>';
      var rec={element:b,id:item[0],name:item[1],ratio:0};
      b.addEventListener("click",function(){scrollToRatio(rec.ratio);});
      rail.appendChild(b);return rec;
    });
    document.body.appendChild(rail);
    var ticking=false;
    function maxScroll(){return Math.max(1,document.documentElement.scrollHeight-window.innerHeight);}
    function clamp(r){return Math.min(1,Math.max(0,r));}
    function place(el,ratio,x){el.style.left=(x/48*100)+"%";el.style.top=((8+324*clamp(ratio))/340*100)+"%";}
    function update(){
      if(!rail.offsetWidth){ticking=false;return;}
      var maximum=maxScroll(),ratio=clamp(window.scrollY/maximum),pct=Math.round(ratio*100);
      place(thumb,ratio,34);progress.style.strokeDashoffset=String(1-ratio);
      number.textContent=pct+"%";
      track.setAttribute("aria-valuenow",String(pct));track.setAttribute("aria-valuetext",pct+"% of page");
      var active=anchors[0];
      anchors.forEach(function(a){
        var section=document.getElementById(a.id);
        if(!section){a.element.hidden=true;return;}a.element.hidden=false;
        a.ratio=a.id==="top"?0:clamp((section.getBoundingClientRect().top+window.scrollY-75)/maximum);
        place(a.element,a.ratio,44);
        if(a.ratio<=ratio+.003)active=a;
      });
      anchors.forEach(function(a){if(a===active)a.element.setAttribute("aria-current","location");else a.element.removeAttribute("aria-current");});
      ticking=false;
    }
    function requestUpdate(){if(!ticking){ticking=true;window.requestAnimationFrame(update);}}
    function scrollToRatio(ratio){
      var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({top:clamp(ratio)*maxScroll(),behavior:reduce?"auto":"smooth"});
    }
    track.addEventListener("click",function(e){
      var rect=track.getBoundingClientRect();
      scrollToRatio(((e.clientY-rect.top)/rect.height*340-8)/324);
    });
    track.addEventListener("keydown",function(e){
      var r=Number(track.getAttribute("aria-valuenow")||0)/100;
      var offsets={ArrowDown:.05,ArrowUp:-.05,ArrowRight:.05,ArrowLeft:-.05,PageDown:.15,PageUp:-.15};
      if(e.key==="Home")r=0;else if(e.key==="End")r=1;else if(e.key in offsets)r+=offsets[e.key];else return;
      e.preventDefault();scrollToRatio(r);
    });
    window.addEventListener("scroll",requestUpdate,{passive:true});
    window.addEventListener("resize",requestUpdate,{passive:true});
    if("ResizeObserver" in window)new ResizeObserver(requestUpdate).observe(document.documentElement);
    update();
  }

  // HERO: an interactive, depth-sorted software orbit around the existing portrait.
  var HERO_TOOLS = [
    ["Premiere Pro","Pr","#00005b","#9999ff"],
    ["Illustrator","Ai","#330000","#ff9a00"],
    ["CorelDRAW",'<svg viewBox="0 0 24 24"><path d="M12 2c-5 0-8 4-8 8 0 5 3.3 8.5 8 12 4.7-3.5 8-7 8-12 0-4-3-8-8-8Zm0 3c2.6 2.5 3 7.8 0 13-3-5.2-2.6-10.5 0-13Z" fill="currentColor" fill-rule="evenodd"/></svg>',"#093b19","#72e88a"],
    ["DaVinci Resolve",'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#252a31" stroke="#8b929e" stroke-width=".8"/><path d="M12 10.5C9 10.5 7 8.6 8.2 5.8c1.1-2.5 6.5-2.5 7.6 0 1.2 2.8-.8 4.7-3.8 4.7Z" fill="#21a7df"/><path d="M10.7 12c1.5 2.6.8 5.4-2.2 5.8-2.7.4-5.4-4.3-3.8-6.5 1.8-2.5 4.5-1.9 6 .7Z" fill="#ef4444"/><path d="M13.3 12c-1.5 2.6-.8 5.4 2.2 5.8 2.7.4 5.4-4.3 3.8-6.5-1.8-2.5-4.5-1.9-6 .7Z" fill="#f9cc37"/></svg>',"#181b20","#ffffff"],
    ["GitHub",'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.49.09.67-.21.67-.47v-1.8c-2.73.6-3.3-1.15-3.3-1.15-.45-1.13-1.09-1.43-1.09-1.43-.89-.61.07-.6.07-.6.98.07 1.5 1.01 1.5 1.01.88 1.49 2.29 1.06 2.85.81.09-.63.34-1.06.62-1.3-2.18-.25-4.46-1.09-4.46-4.85 0-1.07.38-1.95 1.01-2.64-.1-.25-.44-1.25.1-2.6 0 0 .83-.26 2.7 1.01a9.4 9.4 0 0 1 4.92 0c1.88-1.27 2.71-1.01 2.71-1.01.54 1.35.2 2.35.1 2.6.63.69 1.01 1.57 1.01 2.64 0 3.77-2.29 4.6-4.48 4.84.35.31.67.9.67 1.82v2.64c0 .26.18.57.68.47A9.8 9.8 0 0 0 12 2.2Z"/></svg>',"#181717","#ffffff"],
    ["Docker",'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 12h16c.5-1.3 1.4-2.2 2.4-2.8l.6 1.9 2 .4c-1 2-2 2.5-3.7 2.5-1.5 4.2-5.1 6-9.5 6C5.3 20 2 17 2 12Z"/><path d="M5 8h3v3H5zm4 0h3v3H9zm4 0h3v3h-3zm0-4h3v3h-3zM1 8h3v3H1z"/></svg>',"#0b1b32","#2496ed"],
    ["Vercel",'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 4 22 21H2Z"/></svg>',"#000000","#ffffff"],
    ["React",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25"><ellipse cx="12" cy="12" rx="10.5" ry="4.4"/><ellipse cx="12" cy="12" rx="10.5" ry="4.4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10.5" ry="4.4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/></svg>',"#20232a","#61dafb"],
    ["Photoshop","Ps","#001e36","#31a8ff"],
    ["After Effects","Ae","#00005b","#9999ff"],
    ["Lightroom","Lr","#001e36","#31a8ff"]
  ];

  function mountToolOrbit() {
    var hero = document.getElementById("top");
    var portrait = hero && hero.querySelector('img[src*="portrait-cut/"]');
    if (!portrait || hero.querySelector(".sp-tool-orbit")) return;
    var imageWrap = portrait.parentElement.parentElement;
    var stage = imageWrap && imageWrap.parentElement;
    if (!stage) return;
    var oldTitle = Array.from(hero.querySelectorAll("p")).find(function(p){return p.textContent.trim()==="Tools";});
    var oldCard = oldTitle && oldTitle.closest('div[class~="w-[220px]"]');
    if (oldCard) {oldCard.classList.add("sp-legacy-tools");oldCard.setAttribute("aria-hidden","true");oldCard.inert=true;}
    imageWrap.classList.add("sp-orbit-portrait");
    var orbit=document.createElement("div");
    orbit.className="sp-tool-orbit";
    orbit.setAttribute("role","group");
    orbit.setAttribute("aria-label","Design and development tools");
    stage.appendChild(orbit);
    var buttons=[], selected=null, paused=false, focused=false, visible=true, phase=.3, stamp=0, raf=0;
    var reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    HERO_TOOLS.forEach(function(tool){
      var button=document.createElement("button");
      button.type="button";button.className="sp-tool-badge";
      button.setAttribute("aria-label","Inspect "+tool[0]);button.setAttribute("aria-pressed","false");
      button.style.setProperty("--badge-bg",tool[2]);button.style.setProperty("--badge-ink",tool[3]);
      var mark=document.createElement("span");mark.className="sp-tool-mark";mark.setAttribute("aria-hidden","true");
      if(tool[1].startsWith("<svg"))mark.innerHTML=tool[1];else mark.textContent=tool[1];
      var label=document.createElement("span");label.className="sp-tool-name";label.textContent=tool[0];label.setAttribute("aria-hidden","true");
      button.append(mark,label);orbit.appendChild(button);buttons.push(button);
      button.addEventListener("pointerenter",function(e){if(e.pointerType!=="touch")paused=true;});
      button.addEventListener("pointerleave",function(){paused=false;start();});
      button.addEventListener("focus",function(){focused=button.matches(":focus-visible");});
      button.addEventListener("blur",function(){focused=false;start();});
      button.addEventListener("click",function(){
        if(selected)selected.setAttribute("aria-pressed","false");
        selected=selected===button?null:button;
        if(selected)selected.setAttribute("aria-pressed","true");
      });
    });
    // Match the reference ellipse: its major axis rises 16 degrees to the right.
    var cx=0,cy=0,rx=0,ry=0;
    var orbitTilt=-16*Math.PI/180, tiltCos=Math.cos(orbitTilt), tiltSin=Math.sin(orbitTilt);
    function measure() {
      if(!orbit.isConnected)return;
      var p=portrait.getBoundingClientRect(),s=stage.getBoundingClientRect();
      if(p.width<1||p.height<1)return;
      cx=p.left-s.left+p.width/2;cy=p.top-s.top+p.height*.57;
      var mobile=stage.clientWidth<650;
      rx=Math.max(30,Math.min(p.width*(mobile?.68:.62),stage.clientWidth/2-(mobile?21:32)));
      ry=rx*.324;
      orbit.style.setProperty("--tool-size",Math.max(28,Math.min(50,p.width*.10))+"px");
      render();start();
    }
    function render(){
      buttons.forEach(function(button,i){
        var a=phase+2*Math.PI*i/buttons.length;
        var depth=(Math.sin(a)+1)/2;
        var ellipseX=rx*Math.cos(a),ellipseY=ry*Math.sin(a);
        var x=cx+ellipseX*tiltCos-ellipseY*tiltSin;
        var y=cy+ellipseX*tiltSin+ellipseY*tiltCos;
        var scale=.72+depth*.34;
        button.style.left=x+"px";button.style.top=y+"px";
        button.style.transform="translate(-50%,-50%) scale("+scale.toFixed(3)+")";
        // Keep brand colours fully opaque; scale and layering communicate depth.
        button.style.opacity="1";
        button.style.zIndex=depth>.46?"4":"0";
      });
    }
    function running(){return orbit.isConnected&&visible&&!paused&&!focused&&!reduced.matches&&rx>0;}
    function start(){if(!raf&&running()){stamp=0;raf=requestAnimationFrame(tick);}}
    function tick(now){raf=0;if(!running())return;phase=(phase+(stamp?Math.min(now-stamp,64):0)*.00029)%(2*Math.PI);stamp=now;render();raf=requestAnimationFrame(tick);}
    if("ResizeObserver" in window)new ResizeObserver(measure).observe(stage);
    if("IntersectionObserver" in window)new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;start();}).observe(stage);
    if(reduced.addEventListener)reduced.addEventListener("change",function(){render();start();});
    window.addEventListener("resize",measure,{passive:true});portrait.addEventListener("load",measure);
    measure();
  }

  // HERO: convert the original oversized DESIGNER lettering into a small type lab.
  function mountKineticTitle() {
    var hero=document.getElementById("top");
    if(!hero||hero.querySelector(".sp-type-lab"))return;
    var original=Array.from(hero.querySelectorAll("div")).find(function(node){
      return node.classList.contains("tracking-[-0.03em]")&&node.textContent.replace(/\s/g,"")==="DESIGNER";
    });
    if(!original)return;
    var lab=document.createElement("div");lab.className="sp-type-lab";
    var tools=document.createElement("div");tools.className="sp-type-tools";
    var field=document.createElement("label");field.className="sp-type-field";field.textContent="Edit type";
    var input=document.createElement("input");input.type="text";input.maxLength=16;input.value="DESIGNER";input.autocomplete="off";input.setAttribute("aria-label","Edit kinetic headline text");
    field.appendChild(input);tools.appendChild(field);
    var palette=document.createElement("div");palette.className="sp-type-colors";palette.setAttribute("role","group");palette.setAttribute("aria-label","Headline colour");
    var currentColor="auto";
    var choices=[["Default","auto"],["Red","#d40201"],["Blue","#3157d8"],["Lime","#b7d52c"]];
    var swatches=[];
    var row=document.createElement("div");row.className="sp-type-canvas";row.setAttribute("role","group");row.setAttribute("aria-label","Interactive lettering. Drag letters, or focus one and use arrow keys.");
    function setColor(value){
      currentColor=value;
      if(value==="auto")row.style.removeProperty("--type-color");else row.style.setProperty("--type-color",value);
      swatches.forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.color===value));});
    }
    choices.forEach(function(choice){
      var b=document.createElement("button");b.type="button";b.className="sp-type-swatch";b.dataset.color=choice[1];
      if(choice[1]!=="auto")b.style.setProperty("--swatch",choice[1]);
      b.setAttribute("aria-label",choice[0]+" headline colour");b.title=choice[0];b.addEventListener("click",function(){setColor(choice[1]);});
      palette.appendChild(b);swatches.push(b);
    });
    var custom=document.createElement("label");custom.className="sp-type-custom";custom.title="Custom headline colour";custom.textContent="+";
    var color=document.createElement("input");color.type="color";color.value="#d40201";color.setAttribute("aria-label","Choose custom headline colour");custom.appendChild(color);
    color.addEventListener("input",function(){setColor(color.value);custom.style.setProperty("--picked",color.value);});
    palette.appendChild(custom);tools.appendChild(palette);
    var reset=document.createElement("button");reset.type="button";reset.className="sp-type-reset";reset.textContent="Reset";reset.title="Reset text, colour and letter positions";
    tools.appendChild(reset);
    var hint=document.createElement("span");hint.className="sp-type-hint";hint.textContent="Drag the letters";tools.appendChild(hint);
    lab.append(tools,row);original.before(lab);original.classList.add("sp-original-title");original.setAttribute("aria-hidden","true");
    var reduced=window.matchMedia("(prefers-reduced-motion: reduce)"),letters=[];
    function fit(){
      var count=Math.max(1,Array.from(input.value||"DESIGNER").length);
      var base=Math.min(248,Math.max(57.6,window.innerWidth*.155));
      row.style.fontSize=(base*Math.min(1,8/count))+"px";
      var all=letters.reduce(function(sum,letter){return sum+letter.node.offsetWidth;},0);
      if(all>row.clientWidth&&row.clientWidth>0)row.style.fontSize=(parseFloat(row.style.fontSize)*(row.clientWidth-8)/all)+"px";
    }
    function apply(letter){letter.node.style.transform="translate3d("+letter.x+"px,"+letter.y+"px,0) rotate("+Math.max(-24,Math.min(24,letter.x*.12))+"deg)";}
    function cancel(letter){if(letter.frame)cancelAnimationFrame(letter.frame);letter.frame=0;}
    function spring(letter){
      cancel(letter);letter.node.classList.remove("is-grabbed");
      if(reduced.matches){letter.x=letter.y=0;apply(letter);return;}
      var vx=0,vy=0,previous=0;
      function step(now){
        if(!letter.node.isConnected)return;
        var dt=previous?Math.min((now-previous)/16.667,2):1;previous=now;
        vx=(vx-letter.x*.075*dt)*Math.pow(.80,dt);vy=(vy-letter.y*.075*dt)*Math.pow(.80,dt);
        letter.x+=vx*dt;letter.y+=vy*dt;apply(letter);
        if(Math.abs(letter.x)+Math.abs(letter.y)+Math.abs(vx)+Math.abs(vy)<.65){letter.x=letter.y=0;apply(letter);letter.frame=0;return;}
        letter.frame=requestAnimationFrame(step);
      }
      letter.frame=requestAnimationFrame(step);
    }
    function rebuild(){
      letters.forEach(cancel);letters=[];row.replaceChildren();
      var value=input.value||"DESIGNER";
      Array.from(value).forEach(function(character){
        var node=document.createElement(character===" "?"span":"button");
        node.className="sp-type-letter";node.textContent=character===" "?"\u00a0":character;
        var letter={node:node,x:0,y:0,frame:0,pointer:null};letters.push(letter);
        row.appendChild(node);if(character===" ")return;
        node.type="button";node.setAttribute("aria-label","Move letter "+character);
        var dx=0,dy=0;
        node.addEventListener("pointerdown",function(event){
          if(event.button!==0||letter.pointer!==null)return;event.preventDefault();
          cancel(letter);letter.pointer=event.pointerId;dx=event.clientX-letter.x;dy=event.clientY-letter.y;
          node.classList.add("is-grabbed");node.focus({preventScroll:true});
          try{node.setPointerCapture(event.pointerId);}catch(_){}
        });
        node.addEventListener("pointermove",function(event){
          if(letter.pointer!==event.pointerId)return;
          letter.x=Math.max(-160,Math.min(160,event.clientX-dx));letter.y=Math.max(-100,Math.min(100,event.clientY-dy));apply(letter);
        });
        function release(event){if(letter.pointer!==event.pointerId)return;letter.pointer=null;spring(letter);}
        node.addEventListener("pointerup",release);node.addEventListener("pointercancel",release);node.addEventListener("lostpointercapture",release);
        node.addEventListener("keydown",function(event){
          var changes={ArrowLeft:[-18,0],ArrowRight:[18,0],ArrowUp:[0,-18],ArrowDown:[0,18]};
          if(event.key in changes){event.preventDefault();cancel(letter);letter.x=Math.max(-160,Math.min(160,letter.x+changes[event.key][0]));letter.y=Math.max(-100,Math.min(100,letter.y+changes[event.key][1]));node.classList.add("is-grabbed");apply(letter);}
          else if(event.key===" "||event.key==="Enter"){event.preventDefault();cancel(letter);letter.y=-35;apply(letter);spring(letter);}
        });
        node.addEventListener("keyup",function(event){if(event.key.startsWith("Arrow"))spring(letter);});
        node.addEventListener("blur",function(){if(letter.pointer===null)spring(letter);});
      });
      fit();
    }
    input.addEventListener("input",rebuild);
    reset.addEventListener("click",function(){input.value="DESIGNER";custom.style.removeProperty("--picked");color.value="#d40201";setColor("auto");rebuild();});
    window.addEventListener("resize",fit,{passive:true});
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
    setColor("auto");rebuild();
  }

  // Compact, theme-aware availability tag replaces the original large status card.
  function mountAvailabilityBadge(){
    var hero=document.getElementById("top");
    if(!hero)return;
    function badge(extraClass){
      var a=document.createElement("a");
      a.className="sp-availability "+extraClass;
      a.href="#contact";
      a.setAttribute("aria-label","Available for work — let's collaborate");
      a.innerHTML='<span class="sp-availability__pulse" aria-hidden="true"></span><span class="sp-availability__copy"><span class="sp-availability__status">AVAILABLE FOR WORK</span><span class="sp-availability__action">Let’s collaborate</span></span><span class="sp-availability__arrow" aria-hidden="true">↗</span>';
      a.addEventListener("click",function(e){
        if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
        var section=document.getElementById("contact");
        if(!section)return;
        e.preventDefault();
        var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({top:Math.max(0,section.getBoundingClientRect().top+window.scrollY-75),behavior:reduced?"auto":"smooth"});
      });
      return a;
    }
    var old=hero.querySelector('div[class~="w-[290px]"]');
    if(old&&old.parentElement&&!hero.querySelector(".sp-availability--desktop")){
      old.classList.add("sp-legacy-status");old.setAttribute("aria-hidden","true");old.inert=true;
      old.after(badge("sp-availability--desktop"));
    }
    var mobile=hero.querySelector('div[class~="pb-10"][class~="lg:hidden"]');
    var hire=mobile&&mobile.querySelector('a[href="#contact"]');
    if(hire&&!hero.querySelector(".sp-availability--mobile")){
      hire.classList.add("sp-legacy-status");hire.setAttribute("aria-hidden","true");hire.inert=true;
      hire.before(badge("sp-availability--mobile"));
    }
  }

  function init() {
    window.addEventListener("resize",mountJourneyPen,{passive:true});
    function mountAll() {
      mountSocialRail();
      mountScrollRail();
      mountServicesMarquee();
      mountJourneyPen();
      mountToolOrbit();
      mountKineticTitle();
      mountAvailabilityBadge();
    }
    // Mount after the original compiled React page has hydrated. If hydration
    // replaces a generated element, restore only the missing enhancement.
    window.setTimeout(function () {
      mountAll();
      if ("MutationObserver" in window) {
        var observer = new MutationObserver(mountAll);
        observer.observe(document.body, { childList: true });
        var main = document.querySelector("main");
        if (main) observer.observe(main, { childList: true });
        window.setTimeout(function () { observer.disconnect(); }, 12000);
      }
    }, 900);
  }

  if (document.readyState === "complete") init();
  else window.addEventListener("load", init, { once: true });

})();

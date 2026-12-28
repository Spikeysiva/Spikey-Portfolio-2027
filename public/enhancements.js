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

  // Graduated ruler: live page progress and clickable section markers.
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
    var pathData="M34 8 V332",ticks="";
    for(var i=0;i<=50;i++){
      var y=8+324*i/50,major=i%5===0,mid=i%5!==0&&i%2===0;
      ticks+='<line class="sp-rail-tick'+(major?' sp-rail-tick--major':'')+'" x1="'+(major?21:mid?26:29)+'" x2="34" y1="'+y+'" y2="'+y+'"/>';
      if(i%10===0){
        ticks+='<text class="sp-rail-label" x="18" y="'+y+'" dominant-baseline="middle" text-anchor="end">'+i*2+'</text>';
      }
    }
    track.innerHTML='<svg viewBox="0 0 48 340" preserveAspectRatio="none" aria-hidden="true"><g class="sp-rail-ruler"><rect class="sp-rail-tape" x="2" y="0" width="36" height="340" rx="5"/>'+ticks+'</g><path class="sp-rail-base" d="'+pathData+'"/><path class="sp-rail-progress" pathLength="1" d="'+pathData+'"/></svg>';
    var progress=track.querySelector(".sp-rail-progress");
    var thumb=document.createElement("div");
    thumb.className="sp-scroll-rail__thumb";thumb.setAttribute("aria-hidden","true");
    thumb.innerHTML='<svg class="sp-rail-ruler-pointer" viewBox="0 0 36 20" aria-hidden="true"><path d="M1 10H32" stroke="currentColor" stroke-width="2.5"/><path d="M19 10 31 3 31 17Z" fill="currentColor" stroke="var(--spikey-paper,#fff)" stroke-width=".8"/></svg>';
    var number=document.createElement("span");number.className="sp-scroll-rail__percent";thumb.appendChild(number);
    rail.append(track,thumb);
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

  // Temporary side-by-side interactive concepts for the existing Capsitech
  // showcase. Both use the same original files already in the portfolio.
  function mountCapsitechComparison(){
    var section=document.getElementById("capsitech");
    if(!section||section.querySelector(".sp-caps-comparison"))return;
    var layout=section.firstElementChild;
    if(!layout||layout.children.length<2)return;
    var old=layout.children[0],intro=layout.children[1];
    if(!old.querySelector('img[src*="/work/folders/capsitech"]'))return;
    var files=[
      {src:"/work/splash-screens/06.webp",name:"Game splash screen"},
      {src:"/work/splash-screens/02.webp",name:"Game splash screen"},
      {src:"/work/gamewise/11.webp",name:"GameWise promotional creative"},
      {src:"/work/capsitech-hiring/01.webp",name:"Capsitech hiring creative"},
      {src:"/work/gamewise/02.webp",name:"GameWise social creative"}
    ];
    var comparison=document.createElement("div");
    comparison.className="sp-caps-comparison";
    comparison.setAttribute("role","group");
    comparison.setAttribute("aria-label","Compare Capsitech showcase concepts");
    var dialog=document.createElement("dialog");
    dialog.className="sp-caps-dialog";
    dialog.setAttribute("aria-label","Project artwork preview");
    var dialogInner=document.createElement("div");dialogInner.className="sp-caps-dialog-inner";
    var dialogTitle=document.createElement("p");dialogTitle.className="sp-caps-dialog-title";
    var dialogClose=document.createElement("button");dialogClose.type="button";dialogClose.className="sp-caps-dialog-close";dialogClose.textContent="Close ×";
    var dialogImage=document.createElement("img");dialogImage.alt="";
    var dialogHead=document.createElement("div");dialogHead.className="sp-caps-dialog-head";dialogHead.append(dialogTitle,dialogClose);
    dialogInner.append(dialogHead,dialogImage);dialog.appendChild(dialogInner);
    var openedFrom=null;
    function showArtwork(file,trigger){
      openedFrom=trigger||document.activeElement;
      dialogImage.src=file.src;dialogImage.alt=file.name;dialogTitle.textContent=file.name;
      if(!dialog.open)dialog.showModal();
      dialogClose.focus();
    }
    dialogClose.addEventListener("click",function(){dialog.close();});
    dialog.addEventListener("click",function(e){if(e.target===dialog)dialog.close();});
    dialog.addEventListener("close",function(){if(openedFrom&&openedFrom.isConnected)openedFrom.focus({preventScroll:true});});
    function button(text,cls){
      var b=document.createElement("button");b.type="button";b.textContent=text;if(cls)b.className=cls;return b;
    }
    function buildConcept(type,num,title,positions){
      var panel=document.createElement("article");panel.className="sp-caps-concept sp-caps-concept--"+type;
      var top=document.createElement("div");top.className="sp-caps-concept-header";
      var heading=document.createElement("h3");heading.className="sp-caps-concept-title";
      var n=document.createElement("span");n.className="sp-caps-concept-number";n.textContent=num;
      heading.append(n,document.createTextNode(" "+title));
      var reset=button("Reset","sp-caps-button sp-caps-button--reset");
      reset.setAttribute("aria-label","Reset "+title+" artwork");
      top.append(heading,reset);
      var board=document.createElement("div");board.className="sp-caps-board sp-caps-board--"+type;
      board.setAttribute("aria-label",title+" artwork canvas");
      if(type==="artboard"){
        var guides=document.createElement("div");guides.className="sp-caps-guides";guides.setAttribute("aria-hidden","true");
        guides.innerHTML='<div class="sp-caps-artboard-sheet"></div><div class="sp-caps-guide sp-caps-guide--x"></div><div class="sp-caps-guide sp-caps-guide--y"></div><div class="sp-caps-clip"><i></i></div><span class="sp-caps-xy">X / Y</span>';
        board.appendChild(guides);
      }else{
        var props=document.createElement("div");props.className="sp-caps-desk-props";props.setAttribute("aria-hidden","true");
        props.innerHTML='<div class="sp-caps-desk-paper"></div><div class="sp-caps-desk-swatch"><i></i><i></i><i></i><i></i><i></i></div><div class="sp-caps-pencil"></div><div class="sp-caps-desk-clip"><i></i></div><div class="sp-caps-phone"><div class="sp-caps-phone-screen"><span></span><img src="/work/app-icons/05.webp" alt="" draggable="false"/><b>Zumpa Jump</b><i></i></div></div>';
        board.appendChild(props);
      }
      var selected=2,z=8,items=[],drag=null;
      var info=document.createElement("div");info.className="sp-caps-concept-controls";
      var hint=document.createElement("p");hint.className="sp-caps-hint";hint.textContent="Drag the artwork · click to select";
      var view=button("View artwork ↗","sp-caps-button sp-caps-button--view");
      info.append(hint,view);
      function place(item){
        item.el.style.setProperty("--sp-caps-x",item.x+"%");
        item.el.style.setProperty("--sp-caps-y",item.y+"%");
        item.el.style.setProperty("--sp-caps-rotation",item.rotation+"deg");
        item.el.style.zIndex=String(item.z);
      }
      function select(index,engage){
        selected=index;
        if(engage){board.dataset.engaged="true";items[index].z=++z;place(items[index]);}
        items.forEach(function(item,i){
          item.el.setAttribute("aria-pressed",String(i===index));
          item.el.classList.toggle("is-selected",i===index);
        });
        view.setAttribute("aria-label","View "+files[index].name+" in "+title);
      }
      function clamp(v,min,max){return Math.min(max,Math.max(min,v));}
      function shift(item,x,y){
        item.x=clamp(x,16,84);item.y=clamp(y,24,76);place(item);
      }
      files.forEach(function(file,i){
        var p=positions[i];
        var card=button("","sp-caps-card");card.setAttribute("aria-label",file.name+" "+(i+1));card.title="Drag "+file.name;
        var img=document.createElement("img");img.src=file.src;img.alt=file.name;img.draggable=false;img.loading="lazy";img.decoding="async";
        var handles=document.createElement("span");handles.className="sp-caps-card-handles";handles.setAttribute("aria-hidden","true");
        for(var k=0;k<8;k++)handles.appendChild(document.createElement("i"));
        card.append(img,handles);
        var item={el:card,x:p[0],y:p[1],rotation:p[2],z:p[3]};items.push(item);place(item);board.appendChild(card);
        card.addEventListener("pointerdown",function(e){
          if(e.button!==0||drag)return;
          select(i,true);
          var box=board.getBoundingClientRect();
          if(!box.width||!box.height)return;
          drag={id:e.pointerId,item:item,startX:e.clientX,startY:e.clientY,x:item.x,y:item.y,width:box.width,height:box.height,moved:false};
          card.setPointerCapture(e.pointerId);
        });
        card.addEventListener("pointermove",function(e){
          if(!drag||drag.id!==e.pointerId||drag.item!==item)return;
          var dx=e.clientX-drag.startX,dy=e.clientY-drag.startY;
          if(!drag.moved&&Math.hypot(dx,dy)<4)return;
          drag.moved=true;board.classList.add("is-dragging");
          shift(item,drag.x+dx/drag.width*100,drag.y+dy/drag.height*100);
        });
        function endDrag(e){
          if(!drag||drag.id!==e.pointerId||drag.item!==item)return;
          drag=null;board.classList.remove("is-dragging");
          if(card.hasPointerCapture(e.pointerId))card.releasePointerCapture(e.pointerId);
        }
        card.addEventListener("pointerup",endDrag);card.addEventListener("pointercancel",endDrag);card.addEventListener("lostpointercapture",endDrag);
        card.addEventListener("click",function(){if(selected!==i||!board.dataset.engaged)select(i,true);});
        card.addEventListener("dblclick",function(){showArtwork(file,card);});
        card.addEventListener("keydown",function(e){
          var vectors={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]};
          if(e.key in vectors){e.preventDefault();select(i,true);var v=vectors[e.key];shift(item,item.x+v[0],item.y+v[1]);}
          else if(e.key==="Enter"){e.preventDefault();select(i,true);showArtwork(file,card);}
        });
      });
      reset.addEventListener("click",function(){
        items.forEach(function(item,i){
          var p=positions[i];item.x=p[0];item.y=p[1];item.rotation=p[2];item.z=p[3];place(item);
        });
        z=8;delete board.dataset.engaged;select(2,false);
      });
      view.addEventListener("click",function(){showArtwork(files[selected],view);});
      select(2,false);
      panel.append(top,board,info);
      return panel;
    }
    function buildFilmstrip(){
      var panel=document.createElement("article");panel.className="sp-caps-concept sp-caps-concept--filmstrip";
      var top=document.createElement("div");top.className="sp-caps-concept-header";
      var heading=document.createElement("h3");heading.className="sp-caps-concept-title";
      var n=document.createElement("span");n.className="sp-caps-concept-number";n.textContent="06";
      heading.append(n,document.createTextNode(" Interactive Filmstrip"));
      var reset=button("Reset","sp-caps-button sp-caps-button--reset");reset.setAttribute("aria-label","Reset Interactive Filmstrip");top.append(heading,reset);
      var stage=document.createElement("div");stage.className="sp-caps-film-stage";
      stage.setAttribute("aria-label","Interactive filmstrip artwork carousel");
      var prev=button("‹","sp-caps-film-arrow sp-caps-film-arrow--prev"),next=button("›","sp-caps-film-arrow sp-caps-film-arrow--next");
      prev.setAttribute("aria-label","Previous filmstrip artwork");next.setAttribute("aria-label","Next filmstrip artwork");
      var cards=[],active=2,gesture=null,ignoreClickUntil=0;
      var info=document.createElement("div");info.className="sp-caps-concept-controls sp-caps-film-controls";
      var status=document.createElement("span");status.className="sp-caps-film-status";status.setAttribute("aria-live","polite");
      var range=document.createElement("input");range.type="range";range.min="1";range.max=String(files.length);range.step="1";range.className="sp-caps-film-range";range.setAttribute("aria-label","Filmstrip artwork");
      var view=button("View artwork ↗","sp-caps-button sp-caps-button--view");
      var foot=document.createElement("div");foot.className="sp-caps-film-foot";foot.append(status,range);
      info.append(foot,view);
      function render(focus){
        cards.forEach(function(card,i){
          var d=i-active;
          if(d>Math.floor(files.length/2))d-=files.length;
          if(d<-Math.floor(files.length/2))d+=files.length;
          card.dataset.offset=String(d);
          card.style.setProperty("--film-x",(50+d*15.4)+"%");
          card.style.setProperty("--film-scale",String(d===0?1:Math.abs(d)===1?.82:.67));
          card.style.setProperty("--film-rotate",(d===0?0:d>0?-13:13)+"deg");
          card.style.zIndex=String(5-Math.abs(d));
          card.setAttribute("aria-pressed",String(i===active));card.tabIndex=i===active?0:-1;
        });
        range.value=String(active+1);
        range.style.setProperty("--film-progress",(active/(files.length-1)*100)+"%");
        range.setAttribute("aria-valuetext",String(active+1)+" of "+files.length+": "+files[active].name);
        status.textContent=String(active+1).padStart(2,"0")+" / "+String(files.length).padStart(2,"0")+"  ·  "+files[active].name;
        view.setAttribute("aria-label","View "+files[active].name+" in Interactive Filmstrip");
        if(focus)cards[active].focus({preventScroll:true});
      }
      function go(index,focus){
        active=((index%files.length)+files.length)%files.length;render(focus);
      }
      files.forEach(function(file,i){
        var card=button("","sp-caps-film-card");card.setAttribute("aria-label",file.name+" "+(i+1));card.title="Select "+file.name;
        var img=document.createElement("img");img.src=file.src;img.alt=file.name;img.draggable=false;img.loading="lazy";img.decoding="async";card.appendChild(img);
        card.addEventListener("click",function(){if(Date.now()<ignoreClickUntil)return;if(i===active)showArtwork(file,card);else go(i,false);});
        card.addEventListener("keydown",function(e){
          if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();go(active+(e.key==="ArrowLeft"?-1:1),true);}
          else if(e.key==="Home"||e.key==="End"){e.preventDefault();go(e.key==="Home"?0:files.length-1,true);}
        });
        cards.push(card);stage.appendChild(card);
      });
      stage.append(prev,next);
      prev.addEventListener("click",function(){go(active-1,false);});
      next.addEventListener("click",function(){go(active+1,false);});
      reset.addEventListener("click",function(){go(2,false);});
      range.addEventListener("input",function(){go(Number(range.value)-1,false);});
      view.addEventListener("click",function(){showArtwork(files[active],view);});
      stage.addEventListener("pointerdown",function(e){
        if(e.button!==0||e.target.closest(".sp-caps-film-arrow")||gesture)return;
        gesture={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dragged:false};
      });
      stage.addEventListener("pointermove",function(e){
        if(!gesture||gesture.id!==e.pointerId)return;
        var dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
        if(!gesture.dragged&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){
          gesture.dragged=true;stage.setPointerCapture(e.pointerId);stage.classList.add("is-dragging");
        }
        if(gesture.dragged){gesture.dx=dx;stage.style.setProperty("--film-drag",Math.max(-80,Math.min(80,dx))+"px");}
      });
      function finish(e){
        if(!gesture||gesture.id!==e.pointerId)return;
        var g=gesture;gesture=null;stage.classList.remove("is-dragging");stage.style.setProperty("--film-drag","0px");
        if(g.dragged){
          ignoreClickUntil=Date.now()+250;
          if(e.type==="pointerup"&&Math.abs(g.dx)>22)go(active+(g.dx<0?1:-1),false);
          if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);
        }
      }
      stage.addEventListener("pointerup",finish);stage.addEventListener("pointercancel",finish);stage.addEventListener("lostpointercapture",finish);
      stage.addEventListener("pointerleave",function(e){if(gesture&&!gesture.dragged)finish(e);});
      panel.append(top,stage,info);render(false);return panel;
    }
    comparison.append(
      buildConcept("artboard","01","Creative Artboard",[[23,54,-12,2],[37,45,-7,3],[52,49,2,6],[67,47,7,4],[80,55,12,2]]),
      buildConcept("desk","05","Creative Desk",[[27,51,-13,2],[38,48,-8,3],[50,49,-2,6],[62,48,8,4],[74,52,15,2]]),
      buildFilmstrip()
    );
    old.classList.add("sp-caps-legacy-folder");old.inert=true;old.setAttribute("aria-hidden","true");
    intro.classList.add("sp-caps-intro");layout.classList.add("sp-caps-layout");
    layout.appendChild(comparison);section.appendChild(dialog);
    if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      comparison.classList.add("sp-caps-reveal");
      var observer=new IntersectionObserver(function(entries){
        if(entries[0].isIntersecting){comparison.classList.add("is-visible");observer.disconnect();}
      },{threshold:.08});
      observer.observe(comparison);
    }
  }

  // Keep the original professional-work disclaimer without a full-screen
  // interruption between the print gallery and Contact.
  function mountFooterNote(){
    var footer=document.querySelector("#contact footer");
    if(!footer||footer.querySelector(".sp-footer-note"))return;
    var original=document.querySelector("#thank-you p:last-child");
    var note=document.createElement("p");
    note.className="sp-footer-note";
    var label=document.createElement("strong");
    label.textContent="Portfolio disclaimer";
    var copy=document.createElement("span");
    copy.textContent=(original&&original.textContent.trim())||"These designs were created during my professional experience and are presented solely as portfolio samples to demonstrate my design skills, creative approach, and visual execution.";
    note.append(label,copy);
    footer.insertBefore(note,footer.lastElementChild);
  }

  function init() {
    window.addEventListener("resize",mountJourneyPen,{passive:true});
    function mountAll() {
      mountFooterNote();
      mountCapsitechComparison();
      mountSocialRail();
      mountScrollRail();
      mountServicesMarquee();
      mountJourneyPen();
      mountToolOrbit();
      mountKineticTitle();
      mountAvailabilityBadge();
    }
    if(window.location.hash==="#capsitech"){
      var started=Date.now();
      function openComparison(){
        var cap=document.getElementById("capsitech"),introOverlay=document.querySelector(".intro");
        if(!cap)return;
        if(introOverlay&&getComputedStyle(introOverlay).display!=="none"&&Date.now()-started<4500){
          window.setTimeout(openComparison,180);return;
        }
        if(window.location.hash==="#capsitech"&&window.scrollY<30)cap.scrollIntoView({block:"start",behavior:"instant"});
      }
      window.setTimeout(openComparison,1100);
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

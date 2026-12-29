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
        // Crop the existing authentic SPIKEY sticker sprite in an SVG viewport.
        // The original motion transform still moves this mascot along the same curve.
        var size=mobile?60:112;
        var ghost=shape("svg",{"class":"sp-journey-ghost","x":-size/2,"y":-size*.83,"width":size,"height":size,"viewBox":"512 0 512 512","overflow":"hidden","aria-hidden":"true"});
        var cropId="sp-journey-ghost-crop-"+(mobile?"mobile":"desktop");
        var defs=shape("defs",{}),crop=shape("clipPath",{id:cropId,clipPathUnits:"userSpaceOnUse"});
        crop.appendChild(shape("rect",{x:512,y:0,width:512,height:512}));
        defs.appendChild(crop);ghost.appendChild(defs);
        ghost.appendChild(shape("image",{"href":"/work/spikey-studio/sticker-lab-sprites.webp","x":0,"y":0,"width":1536,"height":1024,"clip-path":"url(#"+cropId+")"}));
        mover.appendChild(ghost);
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
    var anchors=[["top","Home"],["work","Work"],["play-store","Services"],["contact","Contact"]].map(function(item){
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
        button.style.transform="translate3d("+x+"px,"+y+"px,0) translate(-50%,-50%) scale("+scale.toFixed(3)+")";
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

  // Keep the mascot attached to the portrait rather than the viewport.
  function mountShoulderGhost(){
    var portrait=document.querySelector('#top img[src*="portrait-cut/"]');
    if(!portrait)return;
    var wrap=portrait.parentElement;
    if(wrap.querySelector(".sp-shoulder-ghost"))return;
    var ghost=document.createElement("button");
    ghost.type="button";ghost.className="sp-shoulder-ghost";
    ghost.setAttribute("aria-label","Say hello to the shoulder ghost");
    ghost.title="Say hello!";
    ghost.innerHTML='<span aria-hidden="true"></span>';
    wrap.appendChild(ghost);
    var timer,pose=0;
    ghost.addEventListener("click",function(){
      pose=(pose+1)%3;ghost.dataset.pose=String(pose);
      ghost.classList.remove("sp-shoulder-hop");void ghost.offsetWidth;ghost.classList.add("sp-shoulder-hop");
      clearTimeout(timer);timer=setTimeout(function(){ghost.classList.remove("sp-shoulder-hop")},650);
    });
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
    var palette=document.createElement("div");palette.className="sp-type-colors";palette.setAttribute("role","group");palette.setAttribute("aria-label","Designer, Journey and footer colours");palette.title="Changes Designer, Journey and the footer sticker";
    var currentColor="auto",storedColor="auto";
    try{storedColor=localStorage.getItem("spikey-title-color")||"auto";}catch(_){}
    if(storedColor!=="auto"&&!/^#[0-9a-f]{6}$/i.test(storedColor))storedColor="auto";
    var choices=[["Default","auto"],["Red","#d40201"],["Blue","#3157d8"],["Lime","#b7d52c"]];
    var swatches=[];
    var row=document.createElement("div");row.className="sp-type-canvas";row.setAttribute("role","group");row.setAttribute("aria-label","Interactive lettering. Drag letters, or focus one and use arrow keys.");
    function setColor(value){
      currentColor=value;
      var root=document.documentElement;
      root.classList.toggle("sp-heading-custom",value!=="auto");
      if(value==="auto"){
        row.style.removeProperty("--type-color");
        root.style.removeProperty("--sp-heading-color");
      }else{
        row.style.setProperty("--type-color",value);
        root.style.setProperty("--sp-heading-color",value);
      }
      try{localStorage.setItem("spikey-title-color",value);}catch(_){}
      swatches.forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.color===value));});
    }
    choices.forEach(function(choice){
      var b=document.createElement("button");b.type="button";b.className="sp-type-swatch";b.dataset.color=choice[1];
      if(choice[1]!=="auto")b.style.setProperty("--swatch",choice[1]);
      b.setAttribute("aria-label",choice[0]+" title colour");b.title=choice[0];b.addEventListener("click",function(){setColor(choice[1]);});
      palette.appendChild(b);swatches.push(b);
    });
    var custom=document.createElement("label");custom.className="sp-type-custom";custom.title="Custom title colour";custom.textContent="+";
    var color=document.createElement("input");color.type="color";color.value="#d40201";color.setAttribute("aria-label","Choose custom title colour");custom.appendChild(color);
    color.addEventListener("input",function(){setColor(color.value);custom.style.setProperty("--picked",color.value);});
    palette.appendChild(custom);var paletteLabel=document.createElement("span");paletteLabel.className="sp-type-palette-label";paletteLabel.textContent="Titles";paletteLabel.title="Applies to Designer, Journey and the footer sticker";tools.appendChild(paletteLabel);tools.appendChild(palette);
    var reset=document.createElement("button");reset.type="button";reset.className="sp-type-reset";reset.textContent="Reset";reset.title="Reset text, colour and letter positions";
    tools.appendChild(reset);
    var hint=document.createElement("span");hint.className="sp-type-hint";hint.textContent="Drag the letters";tools.appendChild(hint);
    var graphic=Array.from(hero.querySelectorAll("p")).find(function(node){return node.textContent.trim().toLowerCase()==="graphic";});
    if(graphic){graphic.classList.add("sp-graphic-kicker");graphic.before(tools);lab.append(row);}
    else lab.append(tools,row);
    original.before(lab);original.classList.add("sp-original-title");original.setAttribute("aria-hidden","true");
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
    if(storedColor!=="auto"&&!choices.some(function(choice){return choice[1]===storedColor;})){color.value=storedColor;custom.style.setProperty("--picked",storedColor);}
    setColor(storedColor);rebuild();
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

  // Final Capsitech showcase: a frameless filmstrip of the original artwork.
  function mountCapsitechFilmstrip(){
    var section=document.getElementById("capsitech");
    if(!section||section.querySelector(".sp-caps-filmstrip"))return;
    var layout=section.firstElementChild;
    if(!layout||layout.children.length<2)return;
    var old=layout.children[0],intro=layout.children[1];
    if(!old.querySelector('img[src*="/work/folders/capsitech"]'))return;
    var files=[
      {src:"/work/splash-screens/06.webp",name:"Zumpa Jump splash screen",width:332,height:500},
      {src:"/work/splash-screens/02.webp",name:"Arctic Waddle splash screen",width:332,height:500},
      {src:"/work/gamewise/11.webp",name:"GameWise promotional creative",width:1080,height:1350},
      {src:"/work/capsitech-hiring/01.webp",name:"Capsitech hiring creative",width:900,height:1600},
      {src:"/work/gamewise/02.webp",name:"GameWise social creative",width:1080,height:1350}
    ];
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
    function buildFilmstrip(){
      var panel=document.createElement("div");panel.className="sp-caps-filmstrip";
      panel.setAttribute("role","group");panel.setAttribute("aria-label","Capsitech project showcase");
      var stage=document.createElement("div");stage.className="sp-caps-film-stage";
      stage.setAttribute("aria-label","Interactive filmstrip artwork carousel");
      var prev=button("‹","sp-caps-film-arrow sp-caps-film-arrow--prev"),next=button("›","sp-caps-film-arrow sp-caps-film-arrow--next");
      prev.setAttribute("aria-label","Previous filmstrip artwork");next.setAttribute("aria-label","Next filmstrip artwork");
      var cards=[],active=2,gesture=null,ignoreClickUntil=0;
      var info=document.createElement("div");info.className="sp-caps-film-controls";
      var status=document.createElement("span");status.className="sp-caps-film-status";status.setAttribute("aria-live","polite");
      var range=document.createElement("input");range.type="range";range.min="1";range.max=String(files.length);range.step="1";range.className="sp-caps-film-range";range.setAttribute("aria-label","Filmstrip artwork");
      info.append(status,range);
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
        status.textContent=String(active+1).padStart(2,"0")+" / "+String(files.length).padStart(2,"0");
        status.setAttribute("aria-label",String(active+1)+" of "+files.length+": "+files[active].name);
        if(focus)cards[active].focus({preventScroll:true});
      }
      function go(index,focus){
        active=((index%files.length)+files.length)%files.length;render(focus);
      }
      files.forEach(function(file,i){
        var card=button("","sp-caps-film-card");card.setAttribute("aria-label",file.name+" "+(i+1));card.title="Select "+file.name;
        var img=document.createElement("img");img.src=file.src;img.alt=file.name;img.width=file.width;img.height=file.height;img.draggable=false;img.loading="lazy";img.decoding="async";card.appendChild(img);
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
      range.addEventListener("input",function(){go(Number(range.value)-1,false);});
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
      panel.append(stage,info);render(false);return panel;
    }
    var filmstrip=buildFilmstrip();
    old.classList.add("sp-caps-legacy-folder");old.inert=true;old.setAttribute("aria-hidden","true");
    intro.classList.add("sp-caps-intro");layout.classList.add("sp-caps-layout");
    layout.insertBefore(filmstrip,intro);section.appendChild(dialog);
    if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      filmstrip.classList.add("sp-caps-reveal");
      var observer=new IntersectionObserver(function(entries){
        if(entries[0].isIntersecting){filmstrip.classList.add("is-visible");observer.disconnect();}
      },{threshold:.08});
      observer.observe(filmstrip);
    }
  }

  // Keep the existing animated branding article and replace its content in place.
  function mountSpikeyBranding(){
    var anchor=document.querySelector("#krotox");
    if(!anchor)return;
    var article=anchor.closest("article");
    if(!article)return;
    var root="/work/spikey-studio/";
    var first=!article.classList.contains("sp-branding-adapted");
    article.id="spikey-branding";
    article.classList.remove("sp-branding-legacy");
    article.classList.add("sp-branding-adapted");
    article.inert=false;
    article.removeAttribute("aria-hidden");
    anchor.setAttribute("aria-label","Spikey Studio — brand identity");
    function replaceText(from,to){
      var walker=document.createTreeWalker(article,NodeFilter.SHOW_TEXT);
      var node;
      while((node=walker.nextNode()))if(node.nodeValue.trim()===from)node.nodeValue=node.nodeValue.replace(from,to);
    }
    [
      ["A collection of ideas, visuals and creative explorations — the brand identity of a creator-first game engine.","A collection of ideas, visuals and creative explorations — the identity of Spikey Studio."],
      ["Build · Play · Create","Imagine · Design · Create"],
      ["Krotox","Spikey Studio"],
      ["Game engine logo creation","Creative studio logo creation"],
      ["Krotox is a game engine for creators. Its mascot, Kroxi, lives inside the O of the wordmark — so the logo still reads as Krotox when the character is all you see.","Spikey Studio is a personal creative brand. Its curious ghost mascot peeks over a custom red wordmark, with a sweeping K that ends in a vector anchor."],
      ["Kroxi","Spikey"],
      ["Digital creature","Creative ghost"],
      ["Facial expression inspired by the Toothless character","Spikey in offline mode"],
      ["logo final ↑","logo final ↑"]
    ].forEach(function(pair){replaceText(pair[0],pair[1]);});
    // Clean up the legacy intro ornament without changing the surrounding branding layout.
    article.querySelectorAll("p").forEach(function(p){
      if(p.textContent.trim().indexOf("A collection of ideas, visuals and creative explorations")===0)p.classList.add("sp-brand-intro-copy-hidden");
    });
    var oldWifi=article.querySelector('path[d^="M2 9a15 15"]');
    if(oldWifi){
      var mini=oldWifi.closest("svg").parentElement.parentElement.parentElement;
      mini.classList.add("sp-brand-mini-ghost");
      mini.replaceChildren(document.createElement("span"));
      mini.setAttribute("aria-hidden","true");
    }
    function swap(img,file,alt,width,height){
      if(!img)return;
      img.removeAttribute("srcset");img.removeAttribute("sizes");
      img.src=root+file;img.alt=alt;
      if(width)img.width=width;if(height)img.height=height;
      img.style.removeProperty("background-image");
      img.style.removeProperty("background-size");
      img.style.removeProperty("background-position");
      img.style.removeProperty("background-repeat");
    }
    function bySource(path){return article.querySelector('img[src="'+path+'"]');}
    var screen=bySource("/work/krotox-brand/screen.webp");
    if(screen){
      var canvas=screen.closest(".scanlines"),frame=canvas.parentElement;
      canvas.classList.remove("scanlines");canvas.classList.add("sp-design-canvas");
      frame.classList.add("sp-design-frame");
      var toolbar=canvas.nextElementSibling;
      if(toolbar){toolbar.classList.add("sp-design-toolbar");}
      if(frame.nextElementSibling)frame.nextElementSibling.classList.add("sp-tv-feet");
      swap(screen,"ghost-wordmark.webp","Spikey Studio",1536,1024);
    }
    // A single SVG filter tints the STUDIO band without a second moving image.
    if(!document.getElementById("sp-studio-ink")){
      var defs=document.createElementNS("http://www.w3.org/2000/svg","svg");
      defs.setAttribute("width","0");defs.setAttribute("height","0");defs.setAttribute("aria-hidden","true");
      defs.style.cssText="position:absolute;pointer-events:none";
      defs.innerHTML='<defs><filter id="sp-studio-ink" x="0" y="0" width="1" height="1" filterUnits="objectBoundingBox" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB"><feFlood x=".245" y=".835" width=".355" height=".08" flood-color="black" result="region"/><feComposite in="SourceGraphic" in2="region" operator="out" result="outside"/><feComposite in="SourceGraphic" in2="region" operator="in" result="studio"/><feColorMatrix in="studio" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="ink"/><feMerge><feMergeNode in="outside"/><feMergeNode in="ink"/></feMerge></filter></defs>';
      document.body.appendChild(defs);
    }
    var finalLogo=bySource("/work/krotox-brand/wordmark.webp");
    if(finalLogo){
      var logoStage=finalLogo.parentElement.parentElement;
      logoStage.classList.add("sp-final-logo-section");
      swap(finalLogo,"ghost-wordmark-transparent.webp","Spikey Studio final logo",1536,1024);
      // Responsive magnetic artwork: restrained depth and light, no scroll hijacking.
      if(!logoStage.dataset.spInteractive){
        logoStage.dataset.spInteractive="true";
        var resetLogo=function(){
          logoStage.classList.remove("sp-logo-active");
          logoStage.style.setProperty("--logo-rx","0deg");
          logoStage.style.setProperty("--logo-ry","0deg");
          logoStage.style.setProperty("--logo-x","0px");
          logoStage.style.setProperty("--logo-y","0px");
        };
        logoStage.addEventListener("pointermove",function(event){
          if(event.pointerType==="touch"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
          var b=logoStage.getBoundingClientRect();
          var x=Math.max(-1,Math.min(1,((event.clientX-b.left)/b.width-.5)*2));
          var y=Math.max(-1,Math.min(1,((event.clientY-b.top)/b.height-.5)*2));
          logoStage.classList.add("sp-logo-active");
          logoStage.style.setProperty("--logo-rx",(-y*5)+"deg");
          logoStage.style.setProperty("--logo-ry",(x*7)+"deg");
          logoStage.style.setProperty("--logo-x",(x*12)+"px");
          logoStage.style.setProperty("--logo-y",(y*9)+"px");
          logoStage.style.setProperty("--logo-glow-x",((x+1)*50)+"%");
          logoStage.style.setProperty("--logo-glow-y",((y+1)*50)+"%");
        },{passive:true});
        logoStage.addEventListener("pointerleave",resetLogo,{passive:true});
        logoStage.addEventListener("pointercancel",resetLogo,{passive:true});
        logoStage.addEventListener("pointerdown",function(event){
          if(event.pointerType!=="touch"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
          logoStage.classList.add("sp-logo-active");
          window.setTimeout(resetLogo,500);
        },{passive:true});
      }
    }
    var sketch=bySource("/work/krotox-brand/sketch.webp");
    if(sketch){
      var concept=sketch.closest("figure");
      swap(sketch,"concept-red-wordmark.webp","Spikey Studio angular red wordmark",1536,1024);
      if(concept){
        concept.classList.add("sp-brand-concept-pair");
        var second=document.createElement("img");
        second.loading="lazy";second.decoding="async";
        swap(second,"concept-ghost-wordmark.webp","Spikey Studio rounded ghost logo",1536,1024);
        concept.appendChild(second);
      }
    }
    swap(bySource("/work/krotox-brand/sheet.webp"),"ghost-wordmark.webp","Selected Spikey Studio wordmark and mascot",1536,1024);
    var merch=bySource("/work/krotox-brand/merch.webp");
    if(merch){
      var merchBlock=merch.parentElement.parentElement;
      merchBlock.style.setProperty("display","none","important");
      merchBlock.setAttribute("aria-hidden","true");
    }
    var picture=article.querySelector('picture source[srcset="/work/krotox-brand/dragon-look.webp"]');
    if(picture)picture.srcset=root+"offline-ghost.webp";
    var ghost=bySource("/work/krotox-brand/dragon-look.gif");
    if(ghost){
      swap(ghost,"offline-ghost.webp","Spikey ghost wearing red headphones and holding a coffee mug in offline mode",1024,1024);
      ghost.parentElement.classList.add("sp-ghost-reference");
    }
    // Seven illustrated sticker expressions in the original gallery.
    var cards=article.querySelectorAll('ul li:has(img[src*="/work/krotox/t/"])');
    var poses=["Default","Happy","Thinking","Wink","Surprised","Sleepy","Excited"];
    cards.forEach(function(card,i){
      var img=card.querySelector("img"),label=card.querySelector("p");
      if(i>=poses.length){card.classList.add("sp-unused-expression");return;}
      var index=i+1;
      swap(img,"ghost-stickers.webp",poses[i]+" ghost expression",1774,887);
      img.parentElement.classList.add("sp-expression-crop");
      img.style.setProperty("--pose-width","400%");
      img.style.setProperty("--pose-height","200%");
      img.style.setProperty("--pose-left",(-(index%4)*100)+"%");
      img.style.setProperty("--pose-top",(-Math.floor(index/4)*100)+"%");
      label.textContent=poses[i];
      card.parentElement.classList.add("sp-expression-grid");
    });
    // Keep both original type and palette locations within their animated wrappers.
    var type=bySource("/work/krotox-brand/type.webp");
    if(type){
      swap(type,"ghost-wordmark.webp","Spikey Studio custom lettering",1536,1024);
      type.classList.add("sp-type-art");
    }
    var palette=bySource("/work/krotox-brand/palette.webp");
    if(palette){
      var panel=document.createElement("div");
      panel.className="sp-original-palette";
      panel.setAttribute("role","img");
      panel.setAttribute("aria-label","Spikey colour palette: signal red, ink black, warm ivory and ghost grey");
      panel.innerHTML='<span style="--swatch:#e50909">#E50909</span><span style="--swatch:#141414;color:white">#141414</span><span style="--swatch:#faf6ed">#FAF6ED</span><span style="--swatch:#d9dce1">#D9DCE1</span>';
      palette.replaceWith(panel);
    }
    // Preserve existing glow/number/cable motion; only replace lime accents.
    article.querySelectorAll("[style]").forEach(function(el){
      var value=el.getAttribute("style");
      if(/#9eda23|#f2ffd9/i.test(value))el.setAttribute("style",value.replace(/#9eda23/gi,"#e50909").replace(/#f2ffd9/gi,"#ffddd8"));
    });
    article.querySelectorAll('[stroke="#9eda23"]').forEach(function(el){el.setAttribute("stroke","#e50909");});
    article.querySelectorAll('[fill="#9eda23"]').forEach(function(el){el.setAttribute("fill","#e50909");});
    if(first&&(location.hash==="#spikey-branding"||location.hash==="#krotox")){
      window.setTimeout(function(){if(location.hash==="#spikey-branding"||location.hash==="#krotox")anchor.scrollIntoView({block:"start",behavior:"instant"});},1100);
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

  var PIN_SERVICES = [
    { num: "01", title: "Logo Design", desc: "Distinctive wordmarks, monograms and mascot marks built to stay crisp from favicons to billboards.", img: "/work/spikey-studio/ghost-wordmark.webp", x: "41%", y: "3%", rot: "-4deg", pinX: "80%" },
    { num: "02", title: "Brand Identity", desc: "Complete visual systems covering colour palettes, typography, guidelines and real-world brand applications.", img: "/work/brand-manuals/t/01.webp", x: "61%", y: "6%", rot: "3.5deg", pinX: "76%" },
    { num: "03", title: "Business Card Design", desc: "Print-ready cards with thoughtful hierarchy, clean typography and finishing specs that leave a mark.", img: "/work/zylograf/t/01.webp", x: "80%", y: "2.5%", rot: "-3deg", pinX: "68%" },
    { num: "04", title: "Brochures & Pamphlets", desc: "Structured bi-fold, tri-fold and campaign handouts designed for fast reading and high conversion.", img: "/work/izee-print/t/06.webp", x: "3.5%", y: "39%", rot: "3.8deg", pinX: "64%" },
    { num: "05", title: "Catalog Design", desc: "Editorial product catalogs and lookbooks with consistent grids, clear pricing layouts and press-ready exports.", img: "/work/brand-manuals/t/03.webp", x: "27%", y: "35%", rot: "-3.2deg", pinX: "48%" },
    { num: "06", title: "Video Editing", desc: "Sharp cuts, pacing, colour grading and sound polish for reels, promos, brand films and creator content.", img: "/work/gamewise/t/01.webp", x: "52%", y: "37%", rot: "2.8deg", pinX: "52%" },
    { num: "07", title: "2D Animation", desc: "Expressive motion graphics, logo stings, title sequences and explainer visuals that bring brands to life.", img: "/work/spikey-studio/offline-ghost.webp", x: "77%", y: "34%", rot: "-4.2deg", pinX: "74%" },
    { num: "08", title: "Illustration", desc: "Custom vector artwork, characters, stickers and editorial graphics tailored to your brand voice.", img: "/work/spikey-studio/headphone-ghost.webp", x: "7%", y: "69%", rot: "-3.6deg", pinX: "58%" },
    { num: "09", title: "Packaging Design", desc: "Shelf-ready boxes, pouches and label systems crafted with accurate dielines and bold visual appeal.", img: "/work/natural-purely/t/01.webp", x: "31%", y: "67%", rot: "3.4deg", pinX: "46%" },
    { num: "10", title: "Product Design", desc: "Clean marketplace listings, mockups and visual presentations engineered to showcase products clearly.", img: "/work/lumina/t/01.webp", x: "56%", y: "69%", rot: "-2.9deg", pinX: "56%" },
    { num: "11", title: "Social Media Content", desc: "Scroll-stopping posts, carousels, ad creatives and campaign calendars tailored for consistent brand growth.", img: "/work/izee-social/t/01.webp", x: "79%", y: "66%", rot: "4.1deg", pinX: "64%" }
  ];

  var pinUid = 0;
  function makePushpinSvg() {
    pinUid += 1;
    var h = "spPinH" + pinUid;
    var c = "spPinC" + pinUid;
    return (
      '<svg viewBox="0 0 36 36" width="100%" height="100%" aria-hidden="true">' +
      '<defs>' +
      '<radialGradient id="' + h + '" cx="34%" cy="30%" r="70%">' +
      '<stop offset="0%" stop-color="#ff6b6b"/>' +
      '<stop offset="45%" stop-color="#d40201"/>' +
      '<stop offset="100%" stop-color="#7c0000"/>' +
      '</radialGradient>' +
      '<radialGradient id="' + c + '" cx="38%" cy="34%" r="70%">' +
      '<stop offset="0%" stop-color="#f02424"/>' +
      '<stop offset="70%" stop-color="#9e0000"/>' +
      '<stop offset="100%" stop-color="#5c0000"/>' +
      '</radialGradient>' +
      '</defs>' +
      '<ellipse cx="18" cy="23" rx="9" ry="7.5" fill="url(#' + c + ')"/>' +
      '<path d="M14 14 L22 14 L20.5 22 L15.5 22 Z" fill="#9a0000"/>' +
      '<circle cx="17.5" cy="12" r="9.5" fill="url(#' + h + ')"/>' +
      '<ellipse cx="14.2" cy="8.5" rx="3.3" ry="2.2" transform="rotate(-24 14.2 8.5)" fill="rgba(255,255,255,0.62)"/>' +
      '</svg>'
    );
  }

  function scrollToContact(e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var contact = document.getElementById("contact");
    if (!contact) return;
    e.preventDefault();
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: Math.max(0, contact.getBoundingClientRect().top + window.scrollY - 75), behavior: reduced ? "auto" : "smooth" });
  }

  function mountServicesSection() {
    var section = document.getElementById("play-store");
    if (!section || section.querySelector(".sp-pin-section")) return;

    var outer = document.createElement("div");
    outer.className = "sp-pin-section";

    var board = document.createElement("div");
    board.className = "sp-pin-board";
    board.setAttribute("role", "region");
    board.setAttribute("aria-label", "Services interactive pinboard");

    var svgNS = "http://www.w3.org/2000/svg";
    var stringsSvg = document.createElementNS(svgNS, "svg");
    stringsSvg.setAttribute("class", "sp-pin-strings");
    stringsSvg.setAttribute("aria-hidden", "true");

    var anchor = document.createElement("div");
    anchor.className = "sp-pin-anchor";
    anchor.innerHTML =
      '<h2 class="sp-pin-sticker-title">SERVICES</h2>' +
      '<p class="sp-pin-sub">Drag any polaroid · Click to inspect</p>';

    var masterPin = document.createElement("span");
    masterPin.className = "sp-pushpin sp-pushpin--master";
    masterPin.innerHTML = makePushpinSvg();
    anchor.appendChild(masterPin);

    var controls = document.createElement("div");
    controls.className = "sp-pin-controls";
    var resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "sp-pin-reset";
    resetBtn.textContent = "Reset Board";
    var bookLink = document.createElement("a");
    bookLink.className = "sp-pin-book";
    bookLink.href = "#contact";
    bookLink.innerHTML = '<span>Book a Service</span><span aria-hidden="true">↗</span>';
    bookLink.addEventListener("click", scrollToContact);
    controls.append(bookLink, resetBtn);

    var cardsWrap = document.createElement("div");
    cardsWrap.className = "sp-pin-cards";

    // Service details dialog
    var dialog = document.createElement("dialog");
    dialog.className = "sp-pin-dialog";
    dialog.setAttribute("aria-labelledby", "sp-pin-dialog-title");
    var dInner = document.createElement("div");
    dInner.className = "sp-pin-dialog__inner";
    var dTop = document.createElement("div");
    dTop.className = "sp-pin-dialog__top";
    var dKicker = document.createElement("span");
    dKicker.className = "sp-pin-dialog__kicker";
    var dClose = document.createElement("button");
    dClose.type = "button";
    dClose.className = "sp-pin-dialog__close";
    dClose.textContent = "Close ×";
    dTop.append(dKicker, dClose);
    var dImg = document.createElement("img");
    dImg.className = "sp-pin-dialog__img";
    var dTitle = document.createElement("h3");
    dTitle.className = "sp-pin-dialog__title";
    dTitle.id = "sp-pin-dialog-title";
    var dDesc = document.createElement("p");
    dDesc.className = "sp-pin-dialog__desc";
    var dCta = document.createElement("a");
    dCta.className = "sp-pin-dialog__cta";
    dCta.href = "#contact";
    dCta.innerHTML = '<span>Request this service</span><span aria-hidden="true">↗</span>';
    dCta.addEventListener("click", function (e) {
      dialog.close();
      scrollToContact(e);
    });
    dClose.addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dInner.append(dTop, dImg, dTitle, dDesc, dCta);
    dialog.appendChild(dInner);

    var opener = null;
    dialog.addEventListener("close", function () {
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    });

    function openService(svc, trigger) {
      opener = trigger;
      dKicker.textContent = "SERVICE · " + svc.num + " / 11";
      dImg.src = svc.img;
      dImg.alt = svc.title;
      dTitle.textContent = svc.title;
      dDesc.textContent = svc.desc;
      dialog.showModal();
      dClose.focus();
    }

    var cardNodes = [];
    var cardPins = [];
    var shadowLines = [];
    var mainLines = [];
    var pinHeads = [];
    var stringsGroup = document.createElementNS(svgNS, "g");
    var headsGroup = document.createElementNS(svgNS, "g");
    stringsSvg.append(stringsGroup, headsGroup);

    var offsets = PIN_SERVICES.map(function () { return { x: 0, y: 0 }; });
    var rafId = 0;

    // Shared radial gradients for crisp 3D glossy red push-pins in SVG painter's order
    var svgDefs = document.createElementNS(svgNS, "defs");
    svgDefs.innerHTML =
      '<radialGradient id="spSvgPinHead" cx="34%" cy="30%" r="70%">' +
      '<stop offset="0%" stop-color="#ff6b6b"/>' +
      '<stop offset="45%" stop-color="#d40201"/>' +
      '<stop offset="100%" stop-color="#7c0000"/>' +
      '</radialGradient>' +
      '<radialGradient id="spSvgPinCollar" cx="38%" cy="34%" r="70%">' +
      '<stop offset="0%" stop-color="#f02424"/>' +
      '<stop offset="70%" stop-color="#9e0000"/>' +
      '<stop offset="100%" stop-color="#5c0000"/>' +
      '</radialGradient>' +
      '<filter id="spSvgPinShadow" x="-40%" y="-40%" width="200%" height="200%">' +
      '<feDropShadow dx="2" dy="4" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.38"/>' +
      '</filter>';
    stringsSvg.insertBefore(svgDefs, stringsGroup);

    function createPinHead(r) {
      var g = document.createElementNS(svgNS, "g");
      g.setAttribute("filter", "url(#spSvgPinShadow)");
      g.innerHTML =
        '<ellipse cx="0" cy="' + (r * 0.45) + '" rx="' + (r * 0.78) + '" ry="' + (r * 0.65) + '" fill="url(#spSvgPinCollar)"/>' +
        '<circle cx="0" cy="' + (-r * 0.25) + '" r="' + r + '" fill="url(#spSvgPinHead)"/>' +
        '<ellipse cx="' + (-r * 0.34) + '" cy="' + (-r * 0.58) + '" rx="' + (r * 0.34) + '" ry="' + (r * 0.22) + '" transform="rotate(-24 ' + (-r * 0.34) + ' ' + (-r * 0.58) + ')" fill="rgba(255,255,255,0.65)"/>';
      return g;
    }
    var masterHead = createPinHead(11.5);
    headsGroup.appendChild(masterHead);

    function drawStrings() {
      rafId = 0;
      if (!board.isConnected) return;
      var bRect = board.getBoundingClientRect();
      if (bRect.width < 1 || bRect.height < 1) return;
      stringsSvg.setAttribute("viewBox", "0 0 " + bRect.width + " " + bRect.height);
      var mRect = masterPin.getBoundingClientRect();
      var mx = mRect.left - bRect.left + mRect.width / 2;
      var my = mRect.top - bRect.top + mRect.height / 2;
      masterHead.setAttribute("transform", "translate(" + mx.toFixed(1) + "," + my.toFixed(1) + ")");

      cardPins.forEach(function (pin, i) {
        var pRect = pin.getBoundingClientRect();
        var px = pRect.left - bRect.left + pRect.width / 2;
        var py = pRect.top - bRect.top + pRect.height / 2;
        var dx = px - mx;
        var dy = py - my;
        var sag = Math.min(28, Math.hypot(dx, dy) * 0.045);
        var cx = (mx + px) / 2;
        var cy = (my + py) / 2 + sag;
        var d = "M" + mx.toFixed(1) + "," + my.toFixed(1) + " Q" + cx.toFixed(1) + "," + cy.toFixed(1) + " " + px.toFixed(1) + "," + py.toFixed(1);
        var dShadow = "M" + (mx + 2).toFixed(1) + "," + (my + 5).toFixed(1) + " Q" + (cx + 2).toFixed(1) + "," + (cy + 7).toFixed(1) + " " + (px + 2).toFixed(1) + "," + (py + 5).toFixed(1);
        mainLines[i].setAttribute("d", d);
        shadowLines[i].setAttribute("d", dShadow);
        pinHeads[i].setAttribute("transform", "translate(" + px.toFixed(1) + "," + py.toFixed(1) + ")");
      });
    }

    function scheduleStrings() {
      if (!rafId) rafId = window.requestAnimationFrame(drawStrings);
    }

    function setFocused(idx) {
      board.classList.toggle("has-focus", idx !== null);
      mainLines.forEach(function (l, i) { l.classList.toggle("is-active", i === idx); });
      shadowLines.forEach(function (l, i) { l.classList.toggle("is-active", i === idx); });
      cardNodes.forEach(function (c, i) { c.classList.toggle("is-active", i === idx); });
    }

    PIN_SERVICES.forEach(function (svc, idx) {
      var sLine = document.createElementNS(svgNS, "path");
      sLine.setAttribute("class", "sp-pin-string-shadow");
      var mLine = document.createElementNS(svgNS, "path");
      mLine.setAttribute("class", "sp-pin-string");
      stringsGroup.append(sLine, mLine);
      shadowLines.push(sLine);
      mainLines.push(mLine);
      var pHead = createPinHead(9.5);
      headsGroup.appendChild(pHead);
      pinHeads.push(pHead);

      var card = document.createElement("button");
      card.type = "button";
      card.className = "sp-pin-card";
      card.style.setProperty("--x", svc.x);
      card.style.setProperty("--y", svc.y);
      card.style.setProperty("--rot", svc.rot);
      card.style.setProperty("--pin-x", svc.pinX);
      card.setAttribute("aria-label", svc.num + " " + svc.title + " — click for details");

      var pin = document.createElement("span");
      pin.className = "sp-pushpin";
      pin.innerHTML = makePushpinSvg();

      var photo = document.createElement("span");
      photo.className = "sp-pin-card__photo";
      var img = document.createElement("img");
      img.src = svc.img;
      img.alt = svc.title;
      img.loading = "lazy";
      img.decoding = "async";
      photo.appendChild(img);

      var cap = document.createElement("span");
      cap.className = "sp-pin-card__caption";
      var num = document.createElement("span");
      num.className = "sp-pin-card__num";
      num.textContent = svc.num;
      var title = document.createElement("span");
      title.className = "sp-pin-card__title";
      title.textContent = svc.title;
      cap.append(num, title);

      card.append(pin, photo, cap);

      card.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "touch") setFocused(idx);
      });
      card.addEventListener("pointerleave", function () {
        if (!card.classList.contains("is-dragging")) setFocused(null);
      });
      card.addEventListener("focus", function () { setFocused(idx); });
      card.addEventListener("blur", function () { setFocused(null); });
      card.addEventListener("transitionend", scheduleStrings);

      // Smooth drag-and-reposition on desktop, preserving click-to-inspect
      var drag = null;
      var draggedMoved = false;
      card.addEventListener("pointerdown", function (e) {
        if (e.button !== 0 || !window.matchMedia("(min-width: 960px)").matches) return;
        drag = { id: e.pointerId, startX: e.clientX, startY: e.clientY, baseX: offsets[idx].x, baseY: offsets[idx].y };
        draggedMoved = false;
        card.setPointerCapture(e.pointerId);
      });
      card.addEventListener("pointermove", function (e) {
        if (!drag || drag.id !== e.pointerId) return;
        var dx = e.clientX - drag.startX;
        var dy = e.clientY - drag.startY;
        if (!draggedMoved && Math.hypot(dx, dy) > 6) {
          draggedMoved = true;
          card.classList.add("is-dragging");
          setFocused(idx);
        }
        if (draggedMoved) {
          offsets[idx].x = drag.baseX + dx;
          offsets[idx].y = drag.baseY + dy;
          card.style.translate = offsets[idx].x + "px " + offsets[idx].y + "px";
          scheduleStrings();
        }
      });
      function endDrag(e) {
        if (!drag || drag.id !== e.pointerId) return;
        if (card.hasPointerCapture(e.pointerId)) card.releasePointerCapture(e.pointerId);
        card.classList.remove("is-dragging");
        drag = null;
        scheduleStrings();
      }
      card.addEventListener("pointerup", endDrag);
      card.addEventListener("pointercancel", endDrag);
      card.addEventListener("click", function () {
        if (draggedMoved) { draggedMoved = false; return; }
        openService(svc, card);
      });

      cardsWrap.appendChild(card);
      cardNodes.push(card);
      cardPins.push(pin);
    });

    resetBtn.addEventListener("click", function () {
      offsets.forEach(function (o, i) {
        o.x = 0;
        o.y = 0;
        cardNodes[i].style.translate = "";
      });
      setFocused(null);
      window.setTimeout(scheduleStrings, 30);
    });

    board.append(stringsSvg, anchor, controls, cardsWrap);
    outer.append(board, dialog);
    section.appendChild(outer);

    window.addEventListener("resize", scheduleStrings, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(scheduleStrings).observe(board);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleStrings);
    window.setTimeout(scheduleStrings, 60);
    window.setTimeout(scheduleStrings, 400);
  }


  // Replace the second branding article visually, leaving the original React nodes intact.
  function mountStickerLab(){
    var oldIntro=document.querySelector("#capsibug");
    if(!oldIntro)return;
    var article=oldIntro.closest("article");
    if(!article||article.querySelector(".sp-sticker-lab"))return;
    var lab=document.createElement("section");
    lab.id="sticker-lab";
    lab.className="sp-sticker-lab";
    lab.setAttribute("aria-label","Spikey Studio — Sticker Lab interactive branding");
    lab.innerHTML="<div class=\"header\"><p class=\"eyebrow\"><b>02</b> / BRANDING</p><h2>Sticker Lab</h2><p class=\"hint\"><span aria-hidden=\"true\">✥</span> Drag the stickers</p></div>\n<div class=\"stage\" aria-label=\"Interactive sticker playground\">\n<button class=\"sticker logo\" aria-label=\"Spikey Studio logo sticker, drag or use arrow keys\" style=\"--sprite-x:0%;--sprite-y:0%\"><span class=\"sprite\"></span></button>\n<button class=\"sticker happy\" aria-label=\"Happy ghost sticker, drag or use arrow keys\" style=\"--sprite-x:50%;--sprite-y:0%\"><span class=\"sprite\"></span></button>\n<button class=\"sticker thinking\" aria-label=\"Thinking ghost sticker, drag or use arrow keys\" style=\"--sprite-x:100%;--sprite-y:0%\"><span class=\"sprite\"></span></button>\n<button class=\"sticker artist\" aria-label=\"Artist ghost sticker, drag or use arrow keys\" style=\"--sprite-x:50%;--sprite-y:100%\"><span class=\"sprite\"></span></button>\n<button class=\"sticker wink\" aria-label=\"Winking ghost sticker, drag or use arrow keys\" style=\"--sprite-x:0%;--sprite-y:100%\"><span class=\"sprite\"></span></button>\n</div><div class=\"controls\"><button type=\"button\" class=\"sp-sticker-reset\">↺ Reset</button></div>";
    article.classList.add("sp-sticker-adapted");
    article.appendChild(lab);
    
const stage=lab.querySelector('.stage'), stickers=[...stage.querySelectorAll('.sticker')];let z=5;
for(const s of stickers){let x=0,y=0,startX=0,startY=0,oldX=0,oldY=0,active=null;
 const update=()=>{s.style.setProperty('--dx',x+'px');s.style.setProperty('--dy',y+'px')};
 const confine=()=>{const b=stage.getBoundingClientRect(),a=s.getBoundingClientRect(),margin=30; if(a.right<b.left+margin)x+=b.left+margin-a.right;if(a.left>b.right-margin)x-=a.left-b.right+margin;if(a.bottom<b.top+margin)y+=b.top+margin-a.bottom;if(a.top>b.bottom-margin)y-=a.top-b.bottom+margin;update()};
 s.addEventListener('pointerdown',e=>{if(e.button!==0)return;active=e.pointerId;startX=e.clientX;startY=e.clientY;oldX=x;oldY=y;s.style.zIndex=++z;s.classList.add('dragging');s.setPointerCapture(active);e.preventDefault();});
 s.addEventListener('pointermove',e=>{if(e.pointerId!==active)return;x=oldX+e.clientX-startX;y=oldY+e.clientY-startY;update();confine()});
 function end(e){if(e.pointerId!==active)return;active=null;s.classList.remove('dragging')};s.addEventListener('pointerup',end);s.addEventListener('pointercancel',end);s.addEventListener('lostpointercapture',end);
 s.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;e.preventDefault();const step=e.shiftKey?20:8;x+=d[0]*step;y+=d[1]*step;update();confine();s.style.zIndex=++z;});
 s.reset=()=>{x=0;y=0;update();s.style.removeProperty('z-index');s.classList.remove('dragging')};
}
lab.querySelector('.sp-sticker-reset').addEventListener('click',()=>{stickers.forEach(s=>s.reset());z=5});
window.addEventListener('resize',()=>stickers.forEach(s=>s.reset()));

    if(location.hash==="#capsibug"||location.hash==="#sticker-lab"){
      window.setTimeout(function(){if(location.hash==="#capsibug"||location.hash==="#sticker-lab")lab.scrollIntoView({block:"start",behavior:"instant"});},1100);
    }
  }

  // I — collectible career cards, selected by the portfolio owner.
  function mountJourneyCards(){
    var section=document.getElementById("journey");
    if(!section||section.querySelector(".sp-journey-deck"))return;
    var stages=[
      {date:"2021–2023",title:"Freelancing & Learning",tags:"Packaging · Amazon listings · Gaming thumbnails",description:"Packaging for Natural Purely, Amazon product design for Zapiq and thumbnails for gaming creators including 8Bit Mafia, 8Bit Luci, Yeah Noob Gamer and Nexolt.",photos:[["/work/natural-purely/01.webp","Natural Purely packaging artwork"],["/work/natural-purely/02.webp","Natural Purely packaging artwork"]]},
      {date:"2023–2024",title:"Nexolt Visuals",tags:"Social campaigns · Branding",description:"Part-time / remote. Created social media campaigns and branding materials for clients.",photos:[["/journey/nexolt.webp","Nexolt career milestone illustration"]],note:"PART TIME / REMOTE"},
      {date:"JAN–DEC 2025",title:"Mediagarh",tags:"Print · Ads · Brand manuals",description:"Handled client projects across print, social, ads and brand manuals. Recognised with a company-sponsored trip to Malaysia for outstanding performance.",photos:[["/work/izee-print/02.webp","IZee print campaign"],["/work/brand-manuals/01.webp","Brand manual portfolio artwork"]],stamp:true},
      {date:"DEC 2025–PRESENT",title:"Capsitech / GameWise",tags:"Play Store creatives · Game icons · UI visuals",description:"Designing game icons, Play Store creatives, UI visuals, branding and marketing materials for mobile games.",photos:[["/work/game-banners/01.webp","Arctic Waddle store artwork"],["/work/app-icons/05.webp","GameWise mobile game icon"]]}
    ];

    var wrap=document.createElement("div");wrap.className="sp-journey-deck";
    wrap.innerHTML='<header class="sp-jheader"><h2 aria-label="JOURNEY">JOURNEY</h2><button class="sp-journey-title-ghost" type="button" aria-label="Wave to the Journey ghost"><img src="/work/spikey-studio/journey-hug-ghost.webp" alt="" decoding="async"><span aria-hidden="true"></span></button></header><div class="sp-deck-stage"><svg class="sp-deck-orbit" aria-hidden="true"><path class="sp-deck-orbit-guide" fill="none" pathLength="100"></path><path class="sp-deck-orbit-spin" fill="none" pathLength="100"></path></svg><div class="sp-deck-cards" role="group" aria-label="Collectible career cards"></div><div class="sp-deck-ghost-track"><button type="button" class="sp-deck-ghost" aria-label="Wave to the SPIKEY ghost"></button></div></div><div class="sp-deck-picker" role="group" aria-label="Select a career card"></div><div class="sp-deck-controls"><button type="button" class="sp-deck-prev" aria-label="Previous card">←</button><button type="button" class="sp-deck-flip">↻ Flip card</button><button type="button" class="sp-deck-next" aria-label="Next card">→</button></div><p class="sp-deck-hint">Select a card, then flip to reveal the story.</p>';
    var cards=wrap.querySelector(".sp-deck-cards"),picker=wrap.querySelector(".sp-deck-picker"),flip=wrap.querySelector(".sp-deck-flip");
    var cardButtons=[],pickButtons=[],active=2,flipped=false;
    var shortNames=["Freelancing","Nexolt","Mediagarh","GameWise"];
    function el(tag,cls,txt){var x=document.createElement(tag);if(cls)x.className=cls;if(txt!=null)x.textContent=txt;return x;}
    function button(cls,txt){var x=el("button",cls,txt);x.type="button";return x;}
    stages.forEach(function(stage,i){
      var card=button("sp-deck-card"),inner=el("span","sp-deck-inner"),front=el("span","sp-deck-face sp-deck-front"),back=el("span","sp-deck-face sp-deck-back");
      var photo=el("img");photo.src=stage.photos[0][0];photo.alt=stage.photos[0][1];photo.loading="lazy";photo.decoding="async";
      front.append(el("span","sp-deck-date",stage.date),photo,el("strong","sp-deck-title",stage.title),el("span","sp-deck-corner"));
      back.append(el("span","sp-deck-date",stage.date),el("strong","sp-deck-back-title",stage.title),el("span","sp-deck-copy",stage.description),el("small","sp-deck-tags",stage.tags));
      inner.append(front,back);card.appendChild(inner);cards.appendChild(card);cardButtons.push(card);
      card.addEventListener("click",function(){select(i,i===active?!flipped:false)});
      var pick=button("sp-deck-pick",shortNames[i]);pick.addEventListener("click",function(){select(i,false)});picker.appendChild(pick);pickButtons.push(pick);
    });
    function select(i,showBack){
      active=i;flipped=!!showBack;
      cardButtons.forEach(function(card,n){
        var selected=n===active,back=selected&&flipped;
        card.setAttribute("aria-pressed",String(selected));card.dataset.flipped=String(back);
        card.setAttribute("aria-label",stages[n].title+" career card"+(back?", details visible":""));
        card.querySelector(".sp-deck-front").setAttribute("aria-hidden",String(back));
        card.querySelector(".sp-deck-back").setAttribute("aria-hidden",String(!back));
      });
      pickButtons.forEach(function(pick,n){pick.setAttribute("aria-pressed",String(n===active))});
      flip.textContent=flipped?"↻ Show artwork":"↻ Flip card";
    }
    flip.addEventListener("click",function(){select(active,!flipped)});
    wrap.querySelector(".sp-deck-prev").addEventListener("click",function(){select((active+3)%4,false)});
    wrap.querySelector(".sp-deck-next").addEventListener("click",function(){select((active+1)%4,false)});
    var titleGhost=wrap.querySelector(".sp-journey-title-ghost"),titleGhostTimer;
    titleGhost.addEventListener("click",function(){
      clearTimeout(titleGhostTimer);
      titleGhost.classList.remove("is-waving");void titleGhost.offsetWidth;titleGhost.classList.add("is-waving");
      titleGhostTimer=setTimeout(function(){titleGhost.classList.remove("is-waving")},1000);
    });
    var ghost=wrap.querySelector(".sp-deck-ghost"),pose=0;
    ghost.addEventListener("click",function(){pose=(pose+1)%3;ghost.dataset.pose=String(pose);ghost.classList.remove("is-hopping");void ghost.offsetWidth;ghost.classList.add("is-hopping")});
    section.appendChild(wrap);section.classList.remove("sp-journey-scrapbook");section.classList.add("sp-journey-collectibles");
    select(2,false);
    // Both the moving dashes and the ghost follow this exact responsive ellipse.
    var stage=wrap.querySelector(".sp-deck-stage"),orbit=wrap.querySelector(".sp-deck-orbit"),ghostTrack=wrap.querySelector(".sp-deck-ghost-track");
    function layoutOrbit(){
      var w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
      var mobile=w<700,angle=-19,rad=angle*Math.PI/180,rx=w*(mobile?.41:.45);
      var ghostRadius=ghostTrack.offsetWidth/2,ryMax=Math.max(32,h/2-ghostRadius-14);
      var ry=Math.min(rx*(mobile?.82:.58),Math.sqrt(Math.max(900,ryMax*ryMax-Math.pow(rx*Math.sin(rad),2)))/Math.cos(rad));
      var cx=w/2,cy=h/2;
      function point(t){return [cx+rx*Math.cos(t)*Math.cos(rad)-ry*Math.sin(t)*Math.sin(rad),cy+rx*Math.cos(t)*Math.sin(rad)+ry*Math.sin(t)*Math.cos(rad)].map(function(n){return n.toFixed(2)}).join(" ")}
      var start=point(Math.PI*.67),opposite=point(Math.PI*1.67),arc=" A "+rx.toFixed(2)+" "+ry.toFixed(2)+" "+angle+" 0 1 ";
      var d="M "+start+arc+opposite+arc+start+" Z";
      orbit.setAttribute("viewBox","0 0 "+w+" "+h);
      orbit.querySelectorAll("path").forEach(function(path){path.setAttribute("d",d)});
      ghostTrack.style.offsetPath='path("'+d+'")';
    }
    layoutOrbit();
    if("ResizeObserver" in window){var orbitObserver=new ResizeObserver(layoutOrbit);orbitObserver.observe(stage);}
    else window.addEventListener("resize",layoutOrbit,{passive:true});
    if("IntersectionObserver" in window){
      var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){wrap.classList.toggle("sp-deck-visible",entry.isIntersecting)})},{threshold:0.04});
      observer.observe(wrap.querySelector(".sp-deck-stage"));
    }else wrap.classList.add("sp-deck-visible");
  }

  // F — a die-cut goodbye sticker, plus useful links and a responsive mascot.
  function mountFooterFarewell(){
    var footer=document.querySelector("#contact footer");
    if(!footer||footer.querySelector(".sp-farewell"))return;
    var old=footer.firstElementChild;
    if(!old)return;old.classList.add("sp-old-marquee");
    var wrap=document.createElement("div");wrap.className="sp-farewell";
    wrap.innerHTML='<div class="sp-farewell-art"><h2 class="sp-farewell-title" aria-label="Until next time."><span data-text="UNTIL">UNTIL</span><span data-text="NEXT TIME.">NEXT TIME.</span></h2><button type="button" class="sp-farewell-ghost" aria-label="Wave goodbye to the SPIKEY ghost" title="Wave goodbye!"><span aria-hidden="true"></span></button></div><div class="sp-farewell-links"><a href="/works/">Work</a><a href="#contact">Contact</a><a href="#top">Top ↑</a></div>';
    footer.insertBefore(wrap,old);footer.classList.add("sp-farewell-ready");
    var ghost=wrap.querySelector(".sp-farewell-ghost"),delay;
    ghost.addEventListener("click",function(){
      ghost.classList.remove("is-waving");void ghost.offsetWidth;ghost.classList.add("is-waving");
      ghost.dataset.pose="wink";clearTimeout(delay);delay=setTimeout(function(){delete ghost.dataset.pose;ghost.classList.remove("is-waving")},950);
    });
  }

  function mountWorkMenu(){
    var nav=document.querySelector("nav");
    if(nav){
      var journey=nav.querySelector('a[href="#journey"]');
      if(journey){journey.href="/about/";journey.textContent="About";}
      var list=nav.querySelector("ul");
      if(list&&!list.querySelector(".sp-home-menu")){
        var li=document.createElement("li");li.className="sp-home-menu";
        var a=document.createElement("a");a.href="#top";a.className="sweep pb-0.5";a.textContent="Home";li.appendChild(a);list.insertBefore(li,list.firstChild);
      }
    }
    var heroWork=document.querySelector('#top a[aria-label="See selected work"]');
    if(heroWork){
      heroWork.href="/works/";
      var arrow=heroWork.querySelector("span > span");if(arrow)arrow.textContent="↗";
    }
    document.querySelectorAll('nav a[href="#work"]').forEach(function(link){
      if(link.textContent.trim().toLowerCase()==="work"||link.textContent.trim().toLowerCase()==="works"){
        link.href="/works/";
      }
    });
  }

  function mountHeroAboutLink(){
    var hero=document.getElementById("top");if(!hero)return;
    function makeLink(extra){
      var a=document.createElement("a");a.className="sp-hero-about-link "+extra;a.href="/about/";a.setAttribute("aria-label","About me — Explore my story");
      a.innerHTML='<span class="sp-hero-about-ghost" aria-hidden="true"></span><span class="sp-hero-about-copy"><strong>ABOUT ME</strong><small>My story</small></span><span class="sp-hero-about-arrow" aria-hidden="true">↗</span>';
      return a;
    }
    var mail=hero.querySelector('a[aria-label="Email spikey"]');
    var capsule=mail&&mail.closest('div.rounded-full');
    if(capsule&&!hero.querySelector(".sp-hero-about-link--desktop"))capsule.insertAdjacentElement("afterend",makeLink("sp-hero-about-link--desktop"));
    var mobile=hero.querySelector(".sp-availability--mobile");
    if(mobile&&!hero.querySelector(".sp-hero-about-link--mobile"))mobile.insertAdjacentElement("afterend",makeLink("sp-hero-about-link--mobile"));
  }

  function mountOptionAHeadings() {
    var social = document.querySelector("#social h2");
    if (social) {
      social.classList.add("sp-option-a-social", "sp-lettering-original");
      if (!social.nextElementSibling?.classList.contains("sp-social-display")) {
        var display = document.createElement("div");
        display.className = "sp-social-display";
        display.setAttribute("aria-hidden", "true");
        display.innerHTML = '<span>SOCIAL MEDIA</span> <span class="sp-social-accent">CREATIVE</span>';
        social.insertAdjacentElement("afterend", display);
      }
    }
    var contact = document.querySelector("#contact h2");
    if (contact) { contact.classList.add("sp-option-a-contact"); contact.setAttribute("aria-label","Let’s make something that clicks."); }
  }

  function mountContactStickerDesk() {
    var section = document.getElementById("contact");
    var heading = section && section.querySelector("h2.sp-option-a-contact");
    var form = section && section.querySelector("form");
    if (!heading || !form || section.querySelector(".sp-contact-desk-stage")) return;
    var aside = heading.parentElement;
    var grid = form.parentElement;
    if (aside.parentElement !== grid) return;
    grid.classList.add("sp-contact-desk-grid");
    aside.classList.add("sp-contact-desk-aside");
    form.classList.add("sp-contact-desk-form");
    heading.classList.add("sp-lettering-original");

    var display = document.createElement("div");
    display.className = "sp-contact-desk-title";
    display.setAttribute("aria-hidden", "true");
    display.innerHTML = '<span>LET’S MAKE</span><span>SOMETHING THAT <em>CLICKS.</em></span>';
    grid.parentElement.insertBefore(display, grid);

    var stage = document.createElement("div");
    stage.className = "sp-contact-desk-stage";
    stage.innerHTML = '<button class="sp-contact-desk-ghost" type="button" aria-label="SPIKEY ghost: click to change expression, drag or use arrow keys to move"><span class="sp-contact-ghost-art" aria-hidden="true"></span><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i></button><div class="sp-contact-ghost-tools"><span>Drag or tap the ghost</span><button type="button" class="sp-contact-ghost-reset" aria-label="Reset ghost position">↺ Reset</button></div>';
    heading.insertAdjacentElement("afterend", stage);
    var note = aside.querySelector(":scope > p");
    if (note) note.classList.add("sp-contact-desk-note");
    var ghost = stage.querySelector(".sp-contact-desk-ghost");
    var reset = stage.querySelector(".sp-contact-ghost-reset");
    var x = 0, y = 0, pose = 0, active = null, moved = false, timer, suppressClick = false;
    function position() {
      var maxX = Math.max(0, (stage.clientWidth - ghost.offsetWidth) / 2 - 12);
      var maxY = Math.max(0, (stage.clientHeight - 42 - ghost.offsetHeight) / 2 - 8);
      x = Math.max(-maxX, Math.min(maxX,x));
      y = Math.max(-maxY, Math.min(maxY,y));
      ghost.style.setProperty("--ghost-x",x+"px");
      ghost.style.setProperty("--ghost-y",y+"px");
    }
    function react() {
      pose = (pose+1)%3;
      ghost.dataset.pose = String(pose);
      ghost.classList.remove("sp-ghost-pop");
      void ghost.offsetWidth;
      ghost.classList.add("sp-ghost-pop");
      clearTimeout(timer);
      timer = setTimeout(function(){ghost.classList.remove("sp-ghost-pop");},680);
    }
    ghost.addEventListener("pointerdown",function(e){
      if(e.button!==0)return;
      moved=false;suppressClick=false;
      active={id:e.pointerId,sx:e.clientX,sy:e.clientY,x:x,y:y};
      ghost.setPointerCapture(e.pointerId);
      ghost.classList.add("sp-ghost-grabbed");
    });
    ghost.addEventListener("pointermove",function(e){
      if(!active||active.id!==e.pointerId)return;
      var dx=e.clientX-active.sx,dy=e.clientY-active.sy;
      if(Math.hypot(dx,dy)>5)moved=true;
      if(moved){x=active.x+dx;y=active.y+dy;position();}
    });
    function end(e){
      if(!active||active.id!==e.pointerId)return;
      suppressClick=moved;active=null;
      ghost.classList.remove("sp-ghost-grabbed");
      if(ghost.hasPointerCapture(e.pointerId))ghost.releasePointerCapture(e.pointerId);
    }
    ghost.addEventListener("pointerup",end);
    ghost.addEventListener("pointercancel",end);
    ghost.addEventListener("lostpointercapture",end);
    ghost.addEventListener("click",function(e){
      if(suppressClick&&e.detail!==0){suppressClick=false;return;}
      suppressClick=false;react();
    });
    ghost.addEventListener("keydown",function(e){
      var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
      if(!d&&e.key!=="Home")return;
      e.preventDefault();
      if(e.key==="Home"){x=0;y=0;}else{var n=e.shiftKey?20:8;x+=d[0]*n;y+=d[1]*n;}
      position();
    });
    reset.addEventListener("click",function(){x=0;y=0;pose=0;ghost.dataset.pose="0";position();});
    if("ResizeObserver" in window)new ResizeObserver(position).observe(stage);
  }

  function init() {
    if(document.body.classList.contains("sp-about-page")){
      mountJourneyCards();
      return;
    }
    if(document.getElementById("journey")){
      document.documentElement.classList.add("sp-journey-moved");
      if(location.hash==="#journey"){location.replace("/about/#journey");return;}
    }
    function mountAll() {
      mountWorkMenu();
      mountKineticTitle();
      mountToolOrbit();
      mountShoulderGhost();
      mountAvailabilityBadge();
      mountHeroAboutLink();
      mountFooterNote();
      mountFooterFarewell();
      mountSpikeyBranding();
      mountStickerLab();
      mountServicesSection();
      mountOptionAHeadings();
      mountContactStickerDesk();
      mountSocialRail();
      mountScrollRail();
      mountServicesMarquee();
    }
    // Mount after the original compiled React page has hydrated. If hydration
    // replaces a generated element, restore only the missing enhancement.
    function afterHydration() {
      if(document.querySelector(".intro") && performance.now()<8000){window.setTimeout(afterHydration,80);return;}
      mountAll();
      // The initial browser hash jump can happen before the React page and the
      // interactive Services board finish mounting. Re-align only on a return
      // from an internal portfolio page, and never override manual scrolling.
      if (document.documentElement.hasAttribute("data-sp-internal-return") && location.hash) {
        var requestedHash = location.hash;
        var cancelled = false;
        function cancelJump(){cancelled=true;}
        ["wheel","touchstart","pointerdown","keydown"].forEach(function(event){
          window.addEventListener(event,cancelJump,{once:true,passive:true});
        });
        function jumpToRequestedSection(){
          if(cancelled || requestedHash!==location.hash)return;
          var target;
          try{target=document.getElementById(decodeURIComponent(requestedHash.slice(1)));}catch(_){}
          if(target)target.scrollIntoView({block:"start",behavior:"instant"});
        }
        requestAnimationFrame(jumpToRequestedSection);
        var afterLoad=function(){window.setTimeout(jumpToRequestedSection,500);};
        if(document.readyState==="complete") afterLoad();
        else window.addEventListener("load",afterLoad,{once:true});
      }
      if ("MutationObserver" in window) {
        var requested=false;
        var observer = new MutationObserver(function(){if(requested)return;requested=true;requestAnimationFrame(function(){requested=false;mountAll();});});
        observer.observe(document.body, { childList: true });
        var main = document.querySelector("main");
        if (main) observer.observe(main, { childList: true });
        window.setTimeout(function retireObserver() {
          observer.disconnect();
        }, 12000);
      }
    }
    window.setTimeout(afterHydration,180);
  }

  if (document.readyState !== "loading") init();
  else document.addEventListener("DOMContentLoaded", init, { once: true });

})();


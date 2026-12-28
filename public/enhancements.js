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

  // A vector drawing tool: the red nib follows the scroll progress along
  // a Bezier path, with real section anchors and keyboard navigation.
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
    track.title="Click the path or use arrow keys to scroll";
    var pathData="M24 8 C43 38 41 63 24 89 S6 140 24 170 S42 221 24 251 S6 303 24 332";
    track.innerHTML='<svg viewBox="0 0 48 340" preserveAspectRatio="none" aria-hidden="true"><path class="sp-rail-base" d="'+pathData+'"/><path class="sp-rail-progress" pathLength="1" d="'+pathData+'"/></svg>';
    var path=track.querySelector(".sp-rail-base"),progress=track.querySelector(".sp-rail-progress");
    var thumb=document.createElement("div");
    thumb.className="sp-scroll-rail__thumb";thumb.setAttribute("aria-hidden","true");
    thumb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h12l1 6-4 9-3 5-3-5-4-9 1-6Z" fill="currentColor" stroke="var(--spikey-paper,#fff)" stroke-width="1.1" stroke-linejoin="round"/><path d="M12 20v-8" stroke="var(--spikey-paper,#fff)" stroke-width="1.3"/><circle cx="12" cy="10" r="2.1" fill="var(--spikey-paper,#fff)"/><path d="M6 6h12" stroke="var(--spikey-paper,#fff)" stroke-width="1"/></svg>';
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
    var ticking=false,totalLength=0;
    function maxScroll(){return Math.max(1,document.documentElement.scrollHeight-window.innerHeight);}
    function clamp(r){return Math.min(1,Math.max(0,r));}
    function pointAt(ratio){
      var total=totalLength||(totalLength=path.getTotalLength()),y=8+324*clamp(ratio),lo=0,hi=total;
      if(!total)return {x:24,y:y,length:ratio};
      for(var i=0;i<14;i++){var mid=(lo+hi)/2;if(path.getPointAtLength(mid).y<y)lo=mid;else hi=mid;}
      var length=(lo+hi)/2,p=path.getPointAtLength(length);
      return {x:p.x,y:p.y,length:length/total};
    }
    function place(el,p){el.style.left=(p.x/48*100)+"%";el.style.top=(p.y/340*100)+"%";}
    function update(){
      if(!rail.offsetWidth){ticking=false;return;}
      var maximum=maxScroll(),ratio=clamp(window.scrollY/maximum),pct=Math.round(ratio*100),p=pointAt(ratio);
      place(thumb,p);progress.style.strokeDashoffset=String(1-p.length);
      number.textContent=pct+"%";
      track.setAttribute("aria-valuenow",String(pct));track.setAttribute("aria-valuetext",pct+"% of page");
      var active=anchors[0];
      anchors.forEach(function(a){
        var section=document.getElementById(a.id);
        if(!section){a.element.hidden=true;return;}a.element.hidden=false;
        a.ratio=a.id==="top"?0:clamp((section.getBoundingClientRect().top+window.scrollY-75)/maximum);
        place(a.element,pointAt(a.ratio));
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

  // Independent title effects: vector inspection and a simulated design-team cursor layer.
  // The implementation uses DOM text ranges, SVG typography and pointer events; it does
  // not replace the original animated heading markup or depend on a paid component.
  var TITLE_TARGETS = [
    "main h1:not(.sr-only)","main h2","main h3","main h4",
    "main p.font-display.font-bold","main p.font-display.font-semibold",
    "main span.font-display.font-bold","#top .sp-type-canvas",
    "#top > div:first-child > p.text-center.font-display",
    ".spikey-print-spine-label"
  ].join(",");

  function mountTitleEffects() {
    if(document.querySelector(".sp-title-effects-layer"))return;
    var layer=document.createElement("div");layer.className="sp-title-effects-layer";layer.setAttribute("aria-hidden","true");
    var NS="http://www.w3.org/2000/svg";
    function svg(tag,attrs){var n=document.createElementNS(NS,tag);Object.keys(attrs||{}).forEach(function(k){n.setAttribute(k,attrs[k]);});return n;}
    var vector=svg("svg",{"class":"sp-title-vector","aria-hidden":"true"});
    var outline=svg("text",{"fill":"none","stroke-linejoin":"round","stroke-linecap":"round"});
    var frame=svg("rect",{"fill":"none","class":"sp-title-vector-frame"});
    var handles=Array.from({length:4},function(){return svg("rect",{"class":"sp-title-vector-handle"});});
    var measure=svg("text",{"class":"sp-title-vector-measure","text-anchor":"start"});
    vector.append(outline,frame,measure);handles.forEach(function(n){vector.appendChild(n);});
    layer.appendChild(vector);
    var selection=document.createElement("div");selection.className="sp-title-group-frame";layer.appendChild(selection);

    // Role names are theatrical design-tool labels, not a claim of live collaborators.
    var collaborators=[
      ["SPIKEY","#d40201","Type locked"],
      ["TYPE","#2859c9","Nice rhythm"],
      ["GRID","#34373c","Aligned"],
      ["MOTION","#a82b65","In motion"]
    ];
    var cursors=collaborators.map(function(person,i){
      var node=document.createElement("div");node.className="sp-title-cursor";node.style.setProperty("--cursor-tone",person[1]);node.style.setProperty("--cursor-seq",i);
      var arrow=svg("svg",{"viewBox":"0 0 24 24","width":"20","height":"20"});arrow.appendChild(svg("path",{"d":"M4 2 19 14 12.5 15.5 9.5 22 4 2Z","fill":"currentColor","stroke":"white","stroke-width":"1.2","stroke-linejoin":"round"}));
      var tag=document.createElement("span");tag.className="sp-title-cursor-label";tag.textContent=person[0];
      var note=document.createElement("span");note.className="sp-title-cursor-note";note.textContent=person[2];
      node.append(arrow,tag,note);layer.appendChild(node);return node;
    });
    document.body.appendChild(layer);

    var target=null,active=null,restoreMask=null,pending=0,lastPoint=null,hideTimer=0,noteTimer=0,pressInfo=null,tapCount=0,tapTime=0,noteIndex=0;
    var probe=document.createElement("canvas").getContext("2d");
    var reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    function candidate(el) {
      if(!(el instanceof Element))return null;
      var h=el.closest(TITLE_TARGETS);
      if(!h||h.closest(".sp-original-title,.sp-legacy-tools,[hidden]")||h.getClientRects().length===0)return null;
      return h;
    }
    function candidateAt(el,x,y) {
      var h=candidate(el);
      // The Journey road is an aria-hidden SVG above the typography. Look
      // through that decoration without changing its existing pointer behavior.
      if(!h&&el instanceof Element&&el.closest("svg[aria-hidden=true]")&&document.elementsFromPoint){
        var stack=document.elementsFromPoint(x,y);
        for(var i=0;i<stack.length;i++){h=candidate(stack[i]);if(h)break;}
      }
      return h;
    }
    function registerHeadings(){
      document.querySelectorAll("main h2,main h3,main h4").forEach(function(h){if(!h.hasAttribute("tabindex")&&!h.closest(".sp-original-title"))h.tabIndex=0;});
    }
    registerHeadings();window.setTimeout(registerHeadings,1600);
    function textGlyphs(h){
      var walker=document.createTreeWalker(h,NodeFilter.SHOW_TEXT),node,out=[];
      while((node=walker.nextNode())){
        var parent=node.parentElement;
        if(!parent||parent.closest("svg,script,style,.sp-title-effects-layer")||!node.data.trim())continue;
        var cs=getComputedStyle(parent);
        if(cs.visibility==="hidden"||cs.display==="none"||Number(cs.opacity)===0)continue;
        var start=0;
        Array.from(node.data).forEach(function(ch){
          var end=start+ch.length;
          if(!/\s/u.test(ch)){
            var range=document.createRange();range.setStart(node,start);range.setEnd(node,end);
            var r=range.getBoundingClientRect();
            if(r.width>1&&r.height>1){out.push({node:node,start:start,ch:ch,host:parent,rect:r,style:cs});}
          }
          start=end;
        });
      }
      return out;
    }
    function bounds(glyphs){
      var l=Infinity,t=Infinity,r=-Infinity,b=-Infinity;
      glyphs.forEach(function(g){l=Math.min(l,g.rect.left);t=Math.min(t,g.rect.top);r=Math.max(r,g.rect.right);b=Math.max(b,g.rect.bottom);});
      return {left:l,top:t,right:r,bottom:b,width:r-l,height:b-t};
    }
    function distance(r,x,y){var dx=Math.max(r.left-x,0,x-r.right),dy=Math.max(r.top-y,0,y-r.bottom);return Math.hypot(dx,dy);}
    function restore(){if(restoreMask){restoreMask();restoreMask=null;}active=null;}
    function maskGlyph(g){
      // A single-glyph leaf can become transparent directly. For a longer
      // original text node, a rectangular CSS mask keeps the untouched letters
      // and their React-managed layout in place.
      var host=g.host,only=host.childNodes.length===1&&Array.from(g.node.data.trim()).length===1;
      if(only){
        host.classList.add("sp-title-glyph-hidden");
        restoreMask=function(){host.classList.remove("sp-title-glyph-hidden");};
        return;
      }
      var box=host.getBoundingClientRect(),ow=host.offsetWidth||box.width,oh=host.offsetHeight||box.height;
      if(!box.width||!box.height)return;
      var sx=ow/box.width,sy=oh/box.height;
      var x=(g.rect.left-box.left)*sx-.35,y=(g.rect.top-box.top)*sy-.7;
      var w=g.rect.width*sx+.7,h=g.rect.height*sy+1.4;
      var props={"mask-image":"linear-gradient(#000,#000),linear-gradient(#000,#000)","mask-repeat":"no-repeat,no-repeat","mask-size":"100% 100%,"+w+"px "+h+"px","mask-position":"0 0,"+x+"px "+y+"px","mask-origin":"border-box,border-box","mask-clip":"border-box,border-box","mask-composite":"exclude"};
      var previous=Object.keys(props).map(function(k){return[k,host.style.getPropertyValue(k),host.style.getPropertyPriority(k)];});
      Object.keys(props).forEach(function(k){host.style.setProperty(k,props[k],"important");});
      restoreMask=function(){previous.forEach(function(p){if(p[1])host.style.setProperty(p[0],p[1],p[2]);else host.style.removeProperty(p[0]);});};
    }
    function displayGlyph(g) {
      if(!active||active.node!==g.node||active.start!==g.start){restore();maskGlyph(g);active={node:g.node,start:g.start};}
      var r=g.rect,cs=g.style,raw=parseFloat(cs.fontSize)||30,letter=g.ch;
      if(cs.textTransform==="uppercase")letter=letter.toLocaleUpperCase();
      else if(cs.textTransform==="lowercase")letter=letter.toLocaleLowerCase();
      var asc=raw*.8,des=raw*.2,inkAsc=asc,inkDes=0,inkLeft=0,inkRight=r.width;
      if(probe){try{probe.font=cs.fontStyle+" "+cs.fontWeight+" "+raw+"px "+cs.fontFamily;var m=probe.measureText(letter);asc=m.fontBoundingBoxAscent||asc;des=m.fontBoundingBoxDescent||des;inkAsc=m.actualBoundingBoxAscent||inkAsc;inkDes=m.actualBoundingBoxDescent||0;inkLeft=m.actualBoundingBoxLeft||0;inkRight=m.actualBoundingBoxRight||inkRight;}catch(_){}}
      var factor=Math.max(.5,Math.min(2.2,r.height/(asc+des)));
      var size=raw*factor,pad=Math.max(5,size*.035),w=r.width+2*pad,h=r.height+2*pad;
      vector.setAttribute("viewBox","0 0 "+w+" "+h);
      vector.style.left=(r.left-pad)+"px";vector.style.top=(r.top-pad)+"px";vector.style.width=w+"px";vector.style.height=h+"px";
      outline.textContent=letter;outline.setAttribute("x",pad);outline.setAttribute("y",pad+asc*factor);
      outline.setAttribute("font-family",cs.fontFamily);outline.setAttribute("font-size",size);outline.setAttribute("font-weight",cs.fontWeight);outline.setAttribute("font-style",cs.fontStyle);
      outline.setAttribute("stroke","currentColor");outline.setAttribute("stroke-width",Math.max(.8,size*.010));outline.setAttribute("stroke-dasharray",Math.max(1.6,size*.022)+" "+Math.max(1.2,size*.016));
      var fx=pad-inkLeft*factor-2,fy=pad+(asc-inkAsc)*factor-2;
      var fw=(inkLeft+inkRight)*factor+4,fh=(inkAsc+inkDes)*factor+4;
      frame.setAttribute("x",fx);frame.setAttribute("y",fy);frame.setAttribute("width",fw);frame.setAttribute("height",fh);
      var handle=Math.max(3,Math.min(6,size*.045));
      [[fx,fy],[fx+fw,fy],[fx,fy+fh],[fx+fw,fy+fh]].forEach(function(pt,i){handles[i].setAttribute("x",pt[0]-handle/2);handles[i].setAttribute("y",pt[1]-handle/2);handles[i].setAttribute("width",handle);handles[i].setAttribute("height",handle);});
      measure.textContent=size>=30?Math.round(fw-4)+" × "+Math.round(fh-4):"";
      measure.setAttribute("x",fx+2);measure.setAttribute("y",fy-6);
      vector.classList.add("is-on");
      // Show the artboard dimensions above, without affecting the original heading.
    }
    function placeCursors(b){
      var width=window.innerWidth, vh=window.innerHeight;
      var anchors=[[b.left-19,b.top-27],[b.right-28,b.top-24],[b.left+b.width*.28,b.bottom+8],[b.right-24,b.bottom+4]];
      anchors.forEach(function(pt,i){
        var x=Math.max(8,Math.min(width-82,pt[0])),y=Math.max(8,Math.min(vh-57,pt[1]));
        cursors[i].style.left=x+"px";cursors[i].style.top=y+"px";
      });
      layer.classList.add("is-active");
    }
    function clear(){
      restore();target=null;lastPoint=null;vector.classList.remove("is-on");layer.classList.remove("is-active");selection.classList.remove("is-on");
      cursors.forEach(function(n){n.classList.remove("has-note");});
      if(hideTimer){clearTimeout(hideTimer);hideTimer=0;}if(noteTimer){clearTimeout(noteTimer);noteTimer=0;}
    }
    function renderAt(h,x,y,force){
      if(!h||!h.isConnected){clear();return;}
      var glyphs=textGlyphs(h);if(!glyphs.length){clear();return;}
      var closest=null,best=Infinity;
      glyphs.forEach(function(g){var d=distance(g.rect,x,y);if(d<best){closest=g;best=d;}});
      if(!closest||(!force&&best>Math.max(12,parseFloat(closest.style.fontSize)*.17))){clear();return;}
      if(target!==h){clear();target=h;}
      var b=bounds(glyphs);placeCursors(b);
      // Vertical text retains its original styling; horizontal text receives
      // a dashed vector outline on the exact letter under the pointer.
      if(!h.classList.contains("sp-type-canvas")&&closest.style.writingMode==="horizontal-tb"&&!h.querySelector(".is-grabbed"))displayGlyph(closest);
      else{restore();vector.classList.remove("is-on");}
      return b;
    }
    function onMove(event){
      if(event.pointerType==="touch")return;
      var h=candidateAt(event.target,event.clientX,event.clientY);
      if(!h){if(target)clear();return;}
      if(h.querySelector(".is-grabbed")){restore();vector.classList.remove("is-on");return;}
      lastPoint={h:h,x:event.clientX,y:event.clientY};
      if(!pending)pending=requestAnimationFrame(function(){pending=0;if(lastPoint)renderAt(lastPoint.h,lastPoint.x,lastPoint.y,false);});
    }
    function activate(h,x,y,touch){
      var b=renderAt(h,x,y,true);if(!b)return;
      var now=Date.now();tapCount=now-tapTime<1100?tapCount+1:1;tapTime=now;
      if(noteTimer)clearTimeout(noteTimer);
      cursors.forEach(function(n){n.classList.remove("has-note");});cursors[noteIndex++%cursors.length].classList.add("has-note");
      if(tapCount>=4||touch){
        selection.style.left=(b.left-4)+"px";selection.style.top=(b.top-4)+"px";selection.style.width=(b.width+8)+"px";selection.style.height=(b.height+8)+"px";selection.classList.add("is-on");tapCount=0;
      }
      noteTimer=setTimeout(function(){selection.classList.remove("is-on");cursors.forEach(function(n){n.classList.remove("has-note");});},1400);
      if(touch){if(hideTimer)clearTimeout(hideTimer);hideTimer=setTimeout(clear,1800);}
    }
    document.addEventListener("pointermove",onMove,{passive:true});
    document.addEventListener("pointerdown",function(e){
      var h=candidateAt(e.target,e.clientX,e.clientY);pressInfo=h?{h:h,x:e.clientX,y:e.clientY}:null;
      if(h&&h.classList.contains("sp-type-canvas")){restore();vector.classList.remove("is-on");}
    },{passive:true});
    document.addEventListener("pointerup",function(e){
      var p=pressInfo;pressInfo=null;if(!p||Math.hypot(e.clientX-p.x,e.clientY-p.y)>8)return;
      activate(p.h,e.clientX,e.clientY,e.pointerType==="touch");
    },{passive:true});
    document.addEventListener("pointercancel",function(){pressInfo=null;clear();},{passive:true});
    document.addEventListener("focusin",function(e){
      var h=candidate(e.target);if(!h||!e.target.matches(":focus-visible"))return;
      var r=e.target.getBoundingClientRect();renderAt(h,r.left+r.width/2,r.top+r.height/2,true);
    });
    document.addEventListener("focusout",function(e){if(target&&candidate(e.relatedTarget)!==target)clear();});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")clear();});
    document.addEventListener("pointerout",function(e){if(!e.relatedTarget)clear();},{passive:true});
    window.addEventListener("scroll",clear,{passive:true});window.addEventListener("resize",clear,{passive:true});
    if(reduced.matches)layer.classList.add("sp-title-reduced");
    if(reduced.addEventListener)reduced.addEventListener("change",function(){layer.classList.toggle("sp-title-reduced",reduced.matches);});
  }

  function init() {
    function mountAll() {
      mountSocialRail();
      mountScrollRail();
      mountServicesMarquee();
      mountToolOrbit();
      mountKineticTitle();
      mountTitleEffects();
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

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

  var SMILEY_SVG =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<circle cx="9" cy="10" r="1.7" fill="#FFFFFF"/>' +
    '<circle cx="15" cy="10" r="1.7" fill="#FFFFFF"/>' +
    '<path d="M7.6 14.3C8.7 16.1 10.2 17 12 17C13.8 17 15.3 16.1 16.4 14.3" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>' +
    "</svg>";

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {});
    }
    return Promise.resolve();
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
        copyText(social.handle).then(function () {
          li.classList.add("is-copied");
          tooltip.textContent = "Copied " + social.handle;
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
    var hero = document.getElementById("top");
    if (!hero || !hero.parentNode) return;
    if (existing) return;

    var section = document.createElement("div");
    section.id = "sp-services-marquee";
    section.className = "sp-services-marquee";
    section.setAttribute("role", "region");
    section.setAttribute("aria-label", "Services offered");

    var track = document.createElement("div");
    track.className = "sp-services-marquee__track";
    track.appendChild(buildMarqueeGroup(false));
    track.appendChild(buildMarqueeGroup(true));

    section.appendChild(track);

    if (hero.nextSibling) {
      hero.parentNode.insertBefore(section, hero.nextSibling);
    } else {
      hero.parentNode.appendChild(section);
    }
  }

  function mountScrollRail() {
    if (document.querySelector(".sp-scroll-rail")) return;

    var rail = document.createElement("div");
    rail.className = "sp-scroll-rail";
    rail.setAttribute("role", "progressbar");
    rail.setAttribute("aria-label", "Page scroll progress");
    rail.setAttribute("aria-valuemin", "0");
    rail.setAttribute("aria-valuemax", "100");
    rail.setAttribute("aria-valuenow", "0");
    rail.title = "Click to jump";

    var track = document.createElement("div");
    track.className = "sp-scroll-rail__track";

    var thumb = document.createElement("div");
    thumb.className = "sp-scroll-rail__thumb";
    thumb.innerHTML = SMILEY_SVG;

    track.appendChild(thumb);
    rail.appendChild(track);
    document.body.appendChild(rail);

    var ticking = false;
    function update() {
      var doc = document.documentElement;
      var maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      var ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      var pct = Math.round(ratio * 100);
      thumb.style.top = ratio * 100 + "%";
      rail.setAttribute("aria-valuenow", String(pct));
      ticking = false;
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    rail.addEventListener("click", function (event) {
      var rect = rail.getBoundingClientRect();
      var ratio = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      var doc = document.documentElement;
      var target = ratio * Math.max(0, doc.scrollHeight - window.innerHeight);
      window.scrollTo({ top: target, behavior: "smooth" });
    });

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    update();
  }

  function init() {
    mountSocialRail();
    mountScrollRail();

    // Wait briefly so Next.js finishes hydrating <main> without any mismatch
    window.setTimeout(function () {
      mountServicesMarquee();
      var main = document.querySelector("main");
      if (main && "MutationObserver" in window) {
        var obs = new MutationObserver(function () {
          if (!document.getElementById("sp-services-marquee")) {
            mountServicesMarquee();
          }
        });
        obs.observe(main, { childList: true });
        window.setTimeout(function () {
          obs.disconnect();
        }, 4000);
      }
    }, 120);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

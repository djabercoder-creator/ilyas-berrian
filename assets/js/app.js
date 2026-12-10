/* ============================================================================
   إلياس بريان — منطق الصفحة
   يعتمد على assets/js/config.js لكل المحتوى.
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.SITE;
  if (!CFG) {
    console.error("SITE config غير موجود.");
    return;
  }

  var $ = function (selector, context) { return (context || document).querySelector(selector); };
  var $$ = function (selector, context) { return Array.prototype.slice.call((context || document).querySelectorAll(selector)); };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealObserver = null;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function intlPhone(value) {
    var digits = String(value || "").replace(/\D/g, "");
    return digits.charAt(0) === "0" ? "+213" + digits.slice(1) : "+" + digits;
  }

  function telHref(value) {
    return "tel:" + intlPhone(value);
  }

  var icons = {
    mic: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2a3.5 3.5 0 0 0-3.5 3.5v6a3.5 3.5 0 1 0 7 0v-6A3.5 3.5 0 0 0 12 2Z" stroke="currentColor" stroke-width="1.6"/><path d="M19 11.5a7 7 0 0 1-14 0M12 18.5V22M8 22h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    stage: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.2 13.9 8l4.8 1.9-4.8 1.9L12 16.6l-1.9-4.8L5.3 9.9 10.1 8 12 3.2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m18.5 15.5.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" fill="currentColor"/><path d="m5.5 3 .6 1.4 1.4.6-1.4.6L5.5 7l-.6-1.4L3.5 5l1.4-.6L5.5 3Z" fill="currentColor" opacity=".7"/></svg>',
    plan: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.6"/><path d="M9.5 2h5v3h-5V2ZM9 10h6M9 14h6M9 18h3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };

  /* ------------------------------------------------------------------ STATIC */
  function applyStatic() {
    document.title = CFG.meta.title;

    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", CFG.meta.description);
    var ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", CFG.meta.title);
    var ogDesc = $('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", CFG.meta.description);

    $$("[data-brand-name]").forEach(function (node) { node.textContent = CFG.brand.name; });
    $$("[data-name]").forEach(function (node) { node.textContent = CFG.brand.name; });
    if (CFG.brand.photo) {
      $$("[data-photo]").forEach(function (img) { img.src = CFG.brand.photo; });
    }
    $$("[data-role]").forEach(function (node) { node.textContent = CFG.brand.role; });
    $$("[data-tagline]").forEach(function (node) { node.textContent = CFG.brand.tagline; });
    $$("[data-intro]").forEach(function (node) { node.textContent = CFG.brand.intro; });
    $$("[data-value]").forEach(function (node) { node.textContent = CFG.brand.value; });
    $$("[data-since]").forEach(function (node) { node.textContent = CFG.brand.sinceFull; });
    $$("[data-activity]").forEach(function (node) { node.textContent = CFG.brand.activity; });
    $$("[data-footer-note]").forEach(function (node) { node.textContent = CFG.labels.footerNote; });

    $$("[data-call]").forEach(function (link) { link.href = telHref(CFG.contact.phone); });
    $$("[data-call-label]").forEach(function (node) { node.textContent = CFG.labels.call; });
    $$("[data-phone]").forEach(function (node) { node.textContent = CFG.contact.phoneDisplay || CFG.contact.phone; });

    var facebook = CFG.socials.filter(function (s) { return s.id === "facebook" && s.url; })[0];
    if (facebook) {
      $$("[data-facebook]").forEach(function (link) {
        link.href = facebook.url;
        link.setAttribute("aria-label", facebook.label + " — " + facebook.handle + " (يفتح في نافذة جديدة)");
      });
      $$("[data-facebook-label]").forEach(function (node) { node.textContent = CFG.labels.facebook || facebook.label; });
    }

    $$("[data-services-kicker]").forEach(function (n) { n.textContent = CFG.labels.servicesKicker; });
    $$("[data-services-title]").forEach(function (n) { n.textContent = CFG.labels.servicesTitle; });
    $$("[data-works-kicker]").forEach(function (n) { n.textContent = CFG.labels.worksKicker; });
    $$("[data-works-title]").forEach(function (n) { n.textContent = CFG.labels.worksTitle; });
    $$("[data-works-text]").forEach(function (n) { n.textContent = CFG.labels.worksText; });
    $$("[data-about-kicker]").forEach(function (n) { n.textContent = CFG.labels.aboutKicker; });
    $$("[data-about-title]").forEach(function (n) { n.textContent = CFG.labels.aboutTitle; });
    $$("[data-contact-kicker]").forEach(function (n) { n.textContent = CFG.labels.contactKicker; });
    $$("[data-contact-title]").forEach(function (n) { n.textContent = CFG.labels.contactTitle; });
    $$("[data-contact-text]").forEach(function (n) { n.textContent = CFG.labels.contactText; });

    var year = $("[data-year]");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------ STATS */
  function renderHighlights() {
    var host = $("[data-stats]");
    if (!host) return;
    host.textContent = "";

    (CFG.highlights || []).forEach(function (item, index) {
      var box = el("div", "stat");
      box.style.setProperty("--d", index * 60 + "ms");
      var value = el("span", "stat-value", item.value);
      value.dir = "ltr";
      box.appendChild(value);
      box.appendChild(el("span", "stat-label", item.label));
      host.appendChild(box);
    });
  }

  /* ------------------------------------------------------------------ SERVICES */
  function renderServices() {
    var host = $("[data-services]");
    if (!host) return;
    host.textContent = "";

    (CFG.services || []).forEach(function (service, index) {
      var card = el("article", "service-card reveal");
      card.style.setProperty("--d", index * 80 + "ms");

      var iconBox = el("div", "service-icon");
      iconBox.innerHTML = icons[service.icon] || icons.mic;

      card.appendChild(iconBox);
      card.appendChild(el("h3", null, service.title));
      card.appendChild(el("p", null, service.text));
      host.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------ WORKS */
  function renderWorks() {
    var host = $("[data-works]");
    if (!host) return;
    host.textContent = "";

    var works = CFG.works || [];
    if (!works.length) {
      var section = host.closest("#works");
      if (section) section.hidden = true;
      return;
    }

    works.forEach(function (work, index) {
      var card = el("article", "work-card reveal");
      card.style.setProperty("--d", index * 80 + "ms");

      var media = el("div", "work-media");
      if (work.portrait) media.classList.add("is-portrait");
      var video = document.createElement("video");
      video.controls = true;
      video.preload = "metadata";
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      if (work.poster) video.poster = work.poster;
      video.setAttribute("aria-label", work.title + (work.caption ? " — " + work.caption : ""));

      var source = document.createElement("source");
      source.src = work.src;
      source.type = work.type || "video/mp4";
      video.appendChild(source);
      video.appendChild(document.createTextNode("متصفحك لا يدعم تشغيل الفيديو."));
      media.appendChild(video);

      var meta = el("div", "work-meta");
      if (work.title) meta.appendChild(el("h3", null, work.title));
      if (work.caption) meta.appendChild(el("p", null, work.caption));

      card.appendChild(media);
      card.appendChild(meta);
      host.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------ REVEAL */
  function observeReveals() {
    if (!("IntersectionObserver" in window) || reduceMotion) {
      $$(".reveal").forEach(function (node) { node.classList.add("is-in"); });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }

    $$(".reveal:not(.is-in)").forEach(function (node) {
      revealObserver.observe(node);
    });
  }

  /* ------------------------------------------------------------------ HEADER */
  function onScroll() {
    var header = $(".site-header");
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  /* ------------------------------------------------------------------ INIT */
  function init() {
    applyStatic();
    renderHighlights();
    renderServices();
    renderWorks();
    observeReveals();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

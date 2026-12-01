/* ===== Abhinay Narige: extra animations (loads after the original JS) ===== */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initProgress() {
    var bar = document.createElement("div");
    bar.className = "ab-progress";
    document.body.appendChild(bar);
    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initHeaderPill() {
    var hd = document.querySelector("header.header-three");
    if (!hd) return;
    window.addEventListener("scroll", function () {
      hd.classList.toggle("ab-scrolled", window.scrollY > 40);
    }, { passive: true });
  }

  function initCardGlow() {
    document.querySelectorAll(".ab-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }

  function initMagnetic() {
    document.querySelectorAll(".ab-magnetic").forEach(function (el) {
      var xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
      var yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.3);
        yTo((e.clientY - r.top - r.height / 2) * 0.3);
      });
      el.addEventListener("mouseleave", function () { xTo(0); yTo(0); });
    });
  }

  function initParallax() {
    var hero = document.querySelector(".ab-hero");
    var fig = document.querySelector(".ab-portrait__figure");
    if (!hero || !fig) return;
    var xTo = gsap.quickTo(fig, "x", { duration: 0.9, ease: "power3" });
    var yTo = gsap.quickTo(fig, "y", { duration: 0.9, ease: "power3" });
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      xTo(((e.clientX - r.left) / r.width - 0.5) * 30);
      yTo(((e.clientY - r.top) / r.height - 0.5) * 18);
    });
    hero.addEventListener("mouseleave", function () { xTo(0); yTo(0); });
  }

  function initHero() {
    var tl = gsap.timeline({ delay: 3.1, defaults: { ease: "power4.out" } });
    tl.from(".ab-hero__letter", { yPercent: 120, rotateX: -80, opacity: 0, duration: 1.1, stagger: 0.07 })
      .from(".ab-portrait__bg", { opacity: 0, duration: 1.4 }, "-=0.8")
      .from(".ab-portrait__figure", { y: 80, opacity: 0, scale: 0.92, duration: 1.2 }, "<")
      .from(".ab-card", { y: 60, opacity: 0, duration: 1, stagger: 0.15, clearProps: "transform" }, "-=0.9")
      .from(".ab-list li, .ab-stat", { x: -20, opacity: 0, duration: 0.7, stagger: 0.08 }, "-=0.6")
      .from(".ab-cta .ab-btn", { y: 20, opacity: 0, duration: 0.7, stagger: 0.1, clearProps: "transform" }, "<0.3");
    tl.eventCallback("onComplete", function () { initParallax(); initMagnetic(); });

    if (window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.to(".ab-hero__title", {
        yPercent: -25, ease: "none",
        scrollTrigger: { trigger: ".ab-hero", start: "top top", end: "bottom top", scrub: true }
      });
    }
  }

  function boot() {
    initProgress();
    initHeaderPill();
    initCardGlow();
    if (!reduce && window.gsap) initHero();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
/* ===== About section animations ===== */
(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function initAbout() {
    if (!window.gsap || !window.ScrollTrigger || !document.querySelector(".ab-about")) return;
    gsap.registerPlugin(ScrollTrigger);
    var once = function (el) { return { trigger: el, start: "top 82%", once: true }; };

    gsap.from(".ab-about__head > *", { y: 50, opacity: 0, duration: 1, stagger: 0.15, ease: "power4.out", scrollTrigger: once(".ab-about__head") });

    gsap.fromTo(".ab-about__photo",
      { clipPath: "inset(0 0 100% 0 round 28px)" },
      { clipPath: "inset(0 0 0% 0 round 28px)", duration: 1.4, ease: "power4.inOut", scrollTrigger: once(".ab-about__photo") });
    gsap.from(".ab-about__photo img", { scale: 1.3, duration: 1.8, ease: "power3.out", scrollTrigger: once(".ab-about__photo") });
    gsap.to(".ab-about__photo img", { yPercent: -6, ease: "none",
      scrollTrigger: { trigger: ".ab-about__photo", start: "top bottom", end: "bottom top", scrub: true } });

    gsap.from(".ab-about__text > p, .ab-about__sub", { y: 40, opacity: 0, duration: 0.9, stagger: 0.14, ease: "power3.out", scrollTrigger: once(".ab-about__text") });
    gsap.from(".ab-tag", { y: 24, scale: 0.9, opacity: 0, duration: 0.6, stagger: 0.05, ease: "back.out(1.6)", scrollTrigger: once(".ab-tags") });
    gsap.from(".ab-about__actions .ab-btn", { y: 20, opacity: 0, duration: 0.7, stagger: 0.1, clearProps: "transform", scrollTrigger: once(".ab-about__actions") });
    gsap.from(".ab-about__focus .ab-card", { y: 60, opacity: 0, duration: 1, stagger: 0.18, ease: "power3.out", clearProps: "transform", scrollTrigger: once(".ab-about__focus") });

    var photo = document.querySelector(".ab-about__photo");
    if (photo) {
      var rx = gsap.quickTo(photo, "rotationY", { duration: 0.6, ease: "power3" });
      var ry = gsap.quickTo(photo, "rotationX", { duration: 0.6, ease: "power3" });
      gsap.set(photo, { transformPerspective: 900 });
      photo.addEventListener("mousemove", function (e) {
        var r = photo.getBoundingClientRect();
        rx(((e.clientX - r.left) / r.width - 0.5) * 8);
        ry(-((e.clientY - r.top) / r.height - 0.5) * 8);
      });
      photo.addEventListener("mouseleave", function () { rx(0); ry(0); });
    }
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initAbout);
  else initAbout();
})();

/* ===== Expertise animations ===== */
(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function initExpertise() {
    if (!window.gsap || !window.ScrollTrigger || !document.querySelector(".ab-expertise")) return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".ab-expertise .ab-sechead > *", { y: 40, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
      scrollTrigger: { trigger: ".ab-sechead", start: "top 85%", once: true } });

    gsap.from(".ab-xcard", { y: 80, opacity: 0, duration: 1, stagger: 0.15, ease: "power4.out", clearProps: "transform",
      scrollTrigger: { trigger: ".ab-xgrid", start: "top 85%", once: true } });

    gsap.from(".ab-xcard .ab-tag", { y: 16, opacity: 0, duration: 0.5, stagger: 0.025, ease: "power2.out",
      scrollTrigger: { trigger: ".ab-xgrid", start: "top 70%", once: true } });

    document.querySelectorAll(".ab-xcard").forEach(function (card) {
      gsap.set(card, { transformPerspective: 900 });
      var rx = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3" });
      var ry = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3" });
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        rx(((e.clientX - r.left) / r.width - 0.5) * 8);
        ry(-((e.clientY - r.top) / r.height - 0.5) * 8);
      });
      card.addEventListener("mouseleave", function () { rx(0); ry(0); });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initExpertise);
  else initExpertise();
})();

/* ===== Projects: filter + reveal + tilt ===== */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initProjects() {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".ab-pcard"));
    if (!cards.length) return;
    var hasGsap = !!window.gsap && !reduce;

    document.querySelectorAll(".ab-filter").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".ab-filter").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var f = btn.getAttribute("data-filter");
        var shown = [];
        cards.forEach(function (c) {
          var ok = f === "all" || c.getAttribute("data-cat") === f;
          c.style.display = ok ? "" : "none";
          if (ok) shown.push(c);
        });
        if (hasGsap) gsap.fromTo(shown, { opacity: 0, y: 30, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity" });
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      });
    });

    if (!hasGsap) return;
    if (window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.from(".ab-projects .ab-sechead > *, .ab-filters", { y: 40, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ".ab-projects .ab-sechead", start: "top 85%", once: true } });
      ScrollTrigger.batch(".ab-pcard", {
        start: "top 90%", once: true,
        onEnter: function (els) { gsap.from(els, { y: 70, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power4.out", clearProps: "transform,opacity" }); }
      });
    }
    cards.forEach(function (card) {
      gsap.set(card, { transformPerspective: 1000 });
      var rx = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3" });
      var ry = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3" });
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        rx(((e.clientX - r.left) / r.width - 0.5) * 6);
        ry(-((e.clientY - r.top) / r.height - 0.5) * 6);
      });
      card.addEventListener("mouseleave", function () { rx(0); ry(0); });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initProjects);
  else initProjects();
})();

/* ===== Projects v2: image reveal + staggered content ===== */
(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function initProjectsV2() {
    if (!window.gsap || !window.ScrollTrigger || !document.querySelector(".ab-pcard")) return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.batch(".ab-pcard", {
      start: "top 90%", once: true,
      onEnter: function (cards) {
        cards.forEach(function (card, i) {
          var tl = gsap.timeline({ delay: i * 0.1 });
          tl.fromTo(card.querySelector(".ab-pmedia"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: "power4.inOut", clearProps: "clipPath" })
            .from(card.querySelector(".ab-pmedia img"), { scale: 1, duration: 1.2, ease: "power3.out" }, "<")
            .from(card.querySelectorAll(".ab-pbody h3, .ab-pbody p, .ab-pfoot"), { y: 18, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power2.out" }, "-=0.6")
            .from(card.querySelectorAll(".ab-tag"), { scale: 0.85, opacity: 0, duration: 0.4, stagger: 0.03, ease: "back.out(1.6)" }, "-=0.5");
        });
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initProjectsV2);
  else initProjectsV2();
})();

/* ===== ScrollTrigger refresh after load ===== */
(function () {
  "use strict";
  window.addEventListener("load", function () {
    if (!window.ScrollTrigger) return;
    [300, 1500, 3500].forEach(function (t) { setTimeout(function () { ScrollTrigger.refresh(); }, t); });
  });
})();

/* ===== Abhinay: animated project covers ===== */
(function () {
  try {
    var o = '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">';
    var c = '</svg>';
    function bars(n, x0, gap, w, cy, h) {
      var s = '', i;
      for (i = 0; i < n; i++) {
        s += '<rect class="a-bar ' + (i % 2 ? 'a-fv' : 'a-fb') + '" style="animation-delay:' + (i * 0.09).toFixed(2) + 's" x="' + (x0 + i * gap) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + (w / 2) + '"/>';
      }
      return s;
    }
    var ART = {
      op: o + [
        '<g class="a-box"><rect x="48" y="104" width="72" height="48" rx="6"/><rect x="128" y="84" width="64" height="68" rx="6"/><rect x="200" y="112" width="72" height="40" rx="6"/><rect x="88" y="40" width="60" height="56" rx="6"/><rect x="156" y="40" width="70" height="36" rx="6"/></g>',
        '<rect class="a-fb a-blink" style="fill-opacity:.35" x="128" y="84" width="64" height="68" rx="6"/>',
        '<rect class="a-fv a-blink" style="fill-opacity:.3;animation-delay:1.1s" x="48" y="104" width="72" height="48" rx="6"/>',
        '<ellipse class="a-ln a-bl a-ping" cx="160" cy="110" rx="18" ry="6"/>',
        '<g class="a-float"><path class="a-fw" d="M160 62a14 14 0 0 1 14 14c0 11-14 26-14 26s-14-15-14-26a14 14 0 0 1 14-14z"/><circle class="a-fb" cx="160" cy="76" r="5"/></g>'
      ].join('') + c,
      mr: o + [
        '<g class="a-float"><path class="a-box" d="M118 88h84l8 70a8 8 0 0 1-8 8h-84a8 8 0 0 1-8-8z"/><path class="a-ln a-bl" d="M138 88v-8a22 22 0 0 1 44 0v8"/><path class="a-ln" d="M140 118q20 16 40 0"/></g>',
        '<circle class="a-fv a-drop" cx="84" cy="60" r="6"/>',
        '<rect class="a-fb a-drop" style="animation-delay:.9s" x="236" y="56" width="12" height="12" rx="3"/>',
        '<circle class="a-fw a-drop" style="animation-delay:1.7s" cx="258" cy="86" r="4"/>',
        '<rect class="a-fv a-drop" style="animation-delay:2.2s" x="60" y="92" width="10" height="10" rx="3"/>'
      ].join('') + c,
      sc: o + [
        '<path class="a-ln" d="M44 150C100 150 104 62 164 62S244 138 276 52"/>',
        '<path class="a-ln a-bl a-dash" d="M44 150C100 150 104 62 164 62S244 138 276 52"/>',
        '<circle class="a-fw" cx="44" cy="150" r="6"/>',
        '<rect class="a-fb" x="268" y="44" width="16" height="16" rx="4"/>',
        '<circle class="a-ln a-bl a-ping" cx="276" cy="52" r="14"/>',
        '<circle class="a-fv a-move a-r1" r="7"/>'
      ].join('') + c,
      sd: o + [
        '<path class="a-ln" d="M108 200L146 36"/><path class="a-ln" d="M212 200L174 36"/>',
        '<path class="a-ln a-bl a-dash" d="M160 200L160 36"/>',
        '<circle class="a-ln a-vi a-ping" cx="160" cy="100" r="30"/>',
        '<circle class="a-ln a-vi a-ping" style="animation-delay:1.2s" cx="160" cy="100" r="30"/>',
        '<polygon class="a-fw a-float" points="160,72 177,108 160,99 143,108"/>'
      ].join('') + c,
      opai: o + [
        '<g class="a-bub"><rect class="a-box" x="48" y="42" width="150" height="34" rx="12"/><rect class="a-fb" style="fill-opacity:.6" x="62" y="55" width="92" height="8" rx="4"/></g>',
        '<g class="a-bub" style="animation-delay:.9s"><rect class="a-box" x="122" y="88" width="150" height="34" rx="12"/><rect class="a-fv" style="fill-opacity:.6" x="136" y="101" width="112" height="8" rx="4"/></g>',
        '<g class="a-bub" style="animation-delay:1.8s"><rect class="a-box" x="48" y="134" width="72" height="30" rx="12"/><circle class="a-fw a-blink" cx="68" cy="149" r="4"/><circle class="a-fw a-blink" style="animation-delay:.3s" cx="84" cy="149" r="4"/><circle class="a-fw a-blink" style="animation-delay:.6s" cx="100" cy="149" r="4"/></g>'
      ].join('') + c,
      mrai: o + [
        '<circle class="a-ln a-vi a-dash" cx="160" cy="100" r="82"/>',
        bars(21, 40, 12, 6, 100, 90)
      ].join('') + c,
      rh: o + [
        '<g class="a-ln a-bl a-dash"><path d="M160 100L60 50"/><path style="animation-delay:.3s" d="M160 100L60 150"/><path d="M160 100L260 50"/><path style="animation-delay:.3s" d="M160 100L260 150"/><path d="M160 100L160 28"/></g>',
        '<circle class="a-fw" cx="60" cy="50" r="7"/><circle class="a-fv" cx="60" cy="150" r="7"/><circle class="a-fv" cx="260" cy="50" r="7"/><circle class="a-fw" cx="260" cy="150" r="7"/><circle class="a-fb" cx="160" cy="28" r="7"/>',
        '<circle class="a-ln a-bl a-ping" cx="160" cy="100" r="24"/>',
        '<rect class="a-box" x="138" y="80" width="44" height="40" rx="8"/><rect class="a-fb a-blink" x="148" y="92" width="24" height="6" rx="3"/><rect class="a-fv a-blink" style="animation-delay:.7s" x="148" y="104" width="24" height="6" rx="3"/>'
      ].join('') + c,
      df: o + [
        '<ellipse class="a-ln" cx="160" cy="100" rx="42" ry="56"/>',
        '<circle class="a-fw" cx="145" cy="92" r="4"/><circle class="a-fw" cx="175" cy="92" r="4"/>',
        '<path class="a-ln" d="M148 122q12 8 24 0"/>',
        '<g class="a-ln a-bl" style="stroke-width:2.4"><path d="M96 52V36H112"/><path d="M224 36H240V52"/><path d="M96 148V164H112"/><path d="M224 164H240V148"/></g>',
        '<rect class="a-fb a-scan" x="96" y="99" width="144" height="2"/>'
      ].join('') + c,
      cf: o + [
        '<g class="a-ln"><path d="M60 60L130 140"/><path d="M130 140L190 70"/><path d="M190 70L260 130"/><path d="M190 70L250 40"/><path d="M60 60L190 70"/></g>',
        '<path class="a-ln a-vi a-dash" d="M40 176L90 166L130 172L180 150L230 160L280 130"/>',
        '<circle class="a-fw" cx="60" cy="60" r="7"/><circle class="a-fv" cx="130" cy="140" r="7"/><circle class="a-fw" cx="260" cy="130" r="7"/><circle class="a-fb" cx="250" cy="40" r="7"/>',
        '<circle class="a-ln a-ping" style="stroke:#ffb020" cx="190" cy="70" r="14"/>',
        '<circle class="a-fa" cx="190" cy="70" r="9"/>'
      ].join('') + c
    };
    function pick(t) {
      t = t.toLowerCase();
      var ai = /\bai\b|assistant/.test(t);
      if (t.indexOf('sendvy') > -1) return t.indexOf('driver') > -1 ? 'sd' : 'sc';
      if (t.indexOf('openplot') > -1) return ai ? 'opai' : 'op';
      if (t.indexOf('marvin') > -1) return ai ? 'mrai' : 'mr';
      if (t.indexOf('raith') > -1) return 'rh';
      if (t.indexOf('deepfake') > -1) return 'df';
      if (t.indexOf('fraud') > -1) return 'cf';
      return null;
    }
    function run() {
      document.querySelectorAll('.ab-pcard').forEach(function (card) {
        var h = card.querySelector('h3');
        var m = card.querySelector('.ab-pmedia');
        if (!h || !m || m.querySelector('.ab-art')) return;
        var k = pick(h.textContent);
        if (!k || !ART[k]) return;
        var d = document.createElement('div');
        d.className = 'ab-art';
        d.innerHTML = ART[k];
        m.insertBefore(d, m.firstChild);
        m.classList.add('has-art');
      });
    }
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
  } catch (e) { console.warn('project covers skipped:', e); }
})();

/* ===== Abhinay: real project photos replace animated covers when the file exists ===== */
(function () {
  try {
    function swap() {
      document.querySelectorAll('.ab-pcard').forEach(function (card) {
        var m = card.querySelector('.ab-pmedia');
        var im = m && m.querySelector('img');
        if (!m || !im) return;
        var src = im.getAttribute('src');
        if (!src) return;
        var probe = new Image();
        probe.onload = function () {
          var a = m.querySelector('.ab-art');
          if (a) a.remove();
          m.classList.remove('has-art');
          m.classList.add('has-photo');
        };
        probe.src = src;
      });
    }
    if (document.readyState === 'complete') { swap(); } else { window.addEventListener('load', swap); }
  } catch (e) { console.warn('project photos skipped:', e); }
})();

/* ===== Abhinay: project details panel ===== */
(function () {
  try {
    /* Fill these in as the owner sends details. Leave a field empty until then. */
    var DETAILS = window.AB_DETAILS = {
      'openplot': {
        overview: 'OpenPlot is a real estate marketplace iOS application that connects property buyers and sellers, allowing users to discover, buy, sell and rent properties.',
        role: '',
        features: [
          'Developed native iOS screens using Swift and UIKit, including reusable UI components and collection views.',
          'Integrated REST APIs using URLSession to retrieve property listings, search results and property details, with JSON decoding and error handling.',
          'Implemented property listing workflows, allowing users to add property information, pricing, location and images.',
          'Developed favourites, unfavourite and block/report functionality to improve property management and user experience.',
          'Implemented local draft saving and retrieval using Core Data, allowing users to resume incomplete property listings.'
        ],
        tech: ['Swift','UIKit','MVC Architecture','URLSession','REST API Integration','Codable','JSON Parsing','Core Data','UICollectionView','UITableView','Auto Layout','XIB','Storyboard','Firebase Cloud Messaging','Push Notifications','Deep Linking','Git','GitHub','Xcode','CocoaPods','Debugging','Memory Management'],
        links: []
      },
      'marvin ruchulu': {
        overview: 'Marvin Ruchulu is a food e-commerce iOS application that allows customers to explore and purchase traditional homemade pickles, sweets, snacks and other food products through an online shopping platform.',
        role: '',
        features: [
          'Developed native iOS interfaces using SwiftUI and MVVM architecture, creating reusable components for product browsing and shopping experiences.',
          'Integrated REST APIs to manage product catalogues, categories, product details and customer information.',
          'Implemented shopping cart and order management workflows to provide a smooth product purchasing experience.',
          'Integrated Cashfree payment gateway to support secure online payment processing.',
          'Implemented Firebase services and push notifications to improve customer engagement and order-related communication.'
        ],
        tech: ['Swift','SwiftUI','MVVM Architecture','Async/Await','REST API Integration','URLSession','Codable','JSON Parsing','Firebase','Firebase Cloud Messaging','Push Notifications','Cashfree Payment Gateway','State Management','Reusable Components','Git','GitHub','Xcode','Debugging','Error Handling'],
        links: []
      },
      'sendvy customer': {
        overview: 'SendVy Customer is a global parcel delivery iOS application that allows customers to book shipments and manage parcel deliveries across multiple countries where SendVy operates, with separate delivery operations in each supported country.',
        role: '',
        features: [
          'Designed and developed customer-facing iOS screens using SwiftUI, focusing on reusable components and a consistent application experience.',
          'Implemented parcel booking workflows to collect sender, receiver, pickup and delivery information.',
          'Developed shipment management and tracking interfaces to help customers monitor their parcel delivery status.',
          'Integrated backend services using REST APIs and asynchronous networking to manage customer, shipment and delivery information.',
          'Implemented push notification support and structured navigation to improve shipment updates and customer communication.'
        ],
        tech: ['Swift','SwiftUI','MVVM Architecture','Async/Await','REST APIs','URLSession','Codable','JSON Parsing','Dependency Injection','Protocol-Oriented Programming','Firebase Cloud Messaging','Push Notifications','Reusable Components','Git','GitHub','Xcode','Error Handling','Debugging'],
        links: []
      },
      'sendvy driver': {
        overview: 'SendVy Driver is a delivery management iOS application designed for delivery partners operating in supported countries. It allows drivers to manage assigned shipments, handle parcel pickups and drop-offs, track delivery activities and monitor their earnings.',
        role: '',
        features: [
          'Designed driver-focused iOS interfaces using SwiftUI and MVVM architecture, with reusable UI components and modular code organization.',
          'Implemented driver workflows for viewing and managing assigned delivery requests.',
          'Developed pickup and drop-off workflows to manage parcel delivery activities and shipment status updates.',
          'Integrated REST APIs using asynchronous networking to retrieve driver information, delivery assignments and shipment details.',
          'Implemented Firebase Cloud Messaging support for push notifications and structured navigation for efficient driver operations.'
        ],
        tech: ['Swift','SwiftUI','MVVM Architecture','Async/Await','REST API Integration','URLSession','Codable','JSON Parsing','Dependency Injection','Protocol-Oriented Programming','Firebase Cloud Messaging','Push Notifications','Reusable Components','Git','GitHub','Xcode','Error Handling','Debugging'],
        links: []
      },
      'openplot ai assistant': {
        overview: 'OpenPlot AI is an AI-powered real estate assistant designed to simplify property discovery and property listing creation. It allows users to search for properties through natural language and uploaded images, identify relevant property information and create property listings with minimal manual input.',
        role: '',
        features: [
          'Designed an AI-powered conversational assistant to understand user queries and provide relevant property search results.',
          'Planned image-based property discovery to analyze uploaded property images and find visually relevant listings.',
          'Designed an automated property listing workflow to extract details from uploaded images and user descriptions, reducing manual data entry.',
          'Integrated the existing OpenPlot backend APIs as the source of property information, with an AI retrieval approach for answering property-related queries.',
          'Explored local LLM integration and multilingual voice interaction to support English, Telugu and Hindi conversations.'
        ],
        tech: ['Python','Swift','UIKit','REST APIs','Large Language Models (LLMs)','Ollama','Qwen3','Retrieval-Augmented Generation (RAG)','LangChain','FAISS','Vector Search','Hugging Face','OpenAI API','Faster-Whisper','Speech-to-Text (STT)','Text-to-Speech (TTS)','OpenCV','Image Processing','FastAPI','JSON','API Integration','Local AI Deployment'],
        links: []
      },
      'marvin ruchulu ai assistant': {
        overview: 'Marvin AI is an AI-powered cooking assistant designed to help users discover and prepare traditional Telugu recipes. It aims to identify ingredients from uploaded images, recommend suitable recipes and provide step-by-step cooking instructions through conversational text and voice interactions.',
        role: '',
        features: [
          'Designed a conversational AI assistant to understand cooking-related questions and provide contextual recipe recommendations.',
          'Planned image-based ingredient recognition to identify available ingredients and suggest suitable Telugu dishes.',
          'Designed personalized recipe recommendations based on available ingredients, food preferences and user requirements.',
          'Developed the proposed multilingual interaction flow to provide cooking instructions and recipe guidance in Telugu, Hindi and English.',
          'Explored LLM integration and voice-based interactions to create a more accessible and interactive cooking experience.'
        ],
        tech: ['Python','Swift','SwiftUI','MVVM','Large Language Models (LLMs)','Ollama','Qwen3','LangChain','Hugging Face','OpenAI API','Computer Vision','OpenCV','Image Processing','Retrieval-Augmented Generation (RAG)','FAISS','Faster-Whisper','Speech-to-Text','Text-to-Speech','REST APIs','FastAPI','JSON','Async/Await'],
        links: []
      },
      'raithhub': {
        overview: 'RaithHub is a farmer-first digital marketplace designed to connect farmers, buyers and agricultural service providers. It provides a platform to buy and sell livestock, agricultural products, farm machinery, land and farming-related services.',
        role: '',
        features: [
          'Designed a native iOS application concept using SwiftUI, focusing on a simple and farmer-friendly user interface.',
          'Planned livestock marketplace functionality for buying and selling cows, bulls, goats and other farm animals.',
          'Designed agricultural machinery and equipment categories to help farmers discover and trade tractors, vehicles and farming tools.',
          'Structured marketplace categories for agricultural products, farm land, services and farming-related job opportunities.',
          'Planned property-style listing workflows, search, category browsing and location-based discovery to simplify buying and selling.'
        ],
        tech: ['Swift','SwiftUI','MVVM Architecture','Async/Await','REST API Integration','URLSession','Codable','JSON Parsing','Dependency Injection','Protocol-Oriented Programming','Reusable Components','State Management','MapKit','Core Location','Git','GitHub','Xcode','UI Design','Application Architecture'],
        links: []
      },
      'deepfake detection': {
        overview: 'Deepfake Detection is an AI-based media verification project designed to identify manipulated and AI-generated media. It uses deep learning techniques to analyze digital content and distinguish authentic media from fabricated content.',
        role: '',
        features: [
          'Developed a deep learning-based approach using Convolutional Neural Networks (CNN) to analyze visual patterns and identify manipulated media.',
          'Explored Recurrent Neural Networks (RNN) and Long Short-Term Memory (LSTM) to analyze sequential information and detect inconsistencies across video frames.',
          'Implemented image and video preprocessing techniques to prepare media data for model training and evaluation.',
          'Worked on model training and evaluation using authentic and manipulated media datasets to assess detection performance.',
          'Designed a detection workflow to classify media as real or potentially manipulated based on model predictions.'
        ],
        tech: ['Python','Machine Learning','Deep Learning','CNN','RNN','LSTM','TensorFlow','Keras','OpenCV','NumPy','Pandas','Scikit-learn','Matplotlib','Image Processing','Video Frame Extraction','Data Preprocessing','Model Training','Model Evaluation','Jupyter Notebook'],
        links: []
      },
      'credit card fraud detection': {
        overview: 'Credit Card Fraud Detection is a machine learning project designed to identify suspicious credit card transactions and distinguish fraudulent transactions from legitimate transactions using historical transaction data.',
        role: '',
        features: [
          'Analyzed transaction datasets using data processing and exploratory data analysis techniques to understand transaction patterns.',
          'Performed data preprocessing, cleaning and feature preparation to improve dataset quality before model training.',
          'Implemented machine learning classification techniques to distinguish fraudulent transactions from legitimate transactions.',
          'Evaluated model performance using classification metrics such as precision, recall, F1-score and confusion matrix.',
          'Analyzed prediction results to understand fraudulent transaction patterns and improve fraud detection reliability.'
        ],
        tech: ['Python','Machine Learning','Supervised Learning','Classification Algorithms','Pandas','NumPy','Scikit-learn','Matplotlib','Seaborn','Data Cleaning','Data Preprocessing','Exploratory Data Analysis (EDA)','Feature Engineering','Model Training','Model Evaluation','Precision','Recall','F1-Score','Confusion Matrix','Jupyter Notebook'],
        links: []
      }
    };
    var panel, active = null;
    function norm(t) { return (t || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
    function el(tag, cls, text) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    }
    function block(title, child, wide) {
      var b = el('div', 'ab-pd-block' + (wide ? ' ab-pd-block--wide' : ''));
      b.appendChild(el('h4', '', title));
      b.appendChild(child);
      return b;
    }
    function refresh() {
      if (window.ScrollTrigger) { setTimeout(function () { ScrollTrigger.refresh(); }, 60); }
    }
    function close() {
      if (!panel) return;
      panel.hidden = true;
      panel.classList.remove('is-in');
      if (active) { active.classList.remove('is-active'); active.setAttribute('aria-expanded', 'false'); }
      active = null;
      refresh();
    }
    function fill(card) {
      var h = card.querySelector('h3'), p = card.querySelector('.ab-pbody p'), st = card.querySelector('.ab-pstatus');
      var title = h ? h.textContent.trim() : '';
      var d = DETAILS[norm(title)] || {};
      panel.textContent = '';
      var x = el('button', 'ab-pd-close', 'Close \u2715');
      x.type = 'button';
      x.addEventListener('click', close);
      panel.appendChild(x);
      if (st) panel.appendChild(el('span', 'ab-pd-badge', st.textContent.trim()));
      panel.appendChild(el('h3', 'ab-pd-title', title));
      var lead = d.overview || (p ? p.textContent.trim() : '');
      if (lead) panel.appendChild(el('p', 'ab-pd-lead', lead));
      var grid = el('div', 'ab-pd-grid');
      var has = false;
      if (d.role) { grid.appendChild(block('My role', el('p', '', d.role))); has = true; }
      if (d.features && d.features.length) {
        var ul = el('ul');
        d.features.forEach(function (f) { ul.appendChild(el('li', '', f)); });
        grid.appendChild(block('Key contributions', ul, true)); has = true;
      }
      var tags = [].slice.call(card.querySelectorAll('.ab-tag')).map(function (t) { return t.textContent.trim(); });
      var techList = (d.tech && d.tech.length) ? d.tech : tags;
      if (techList.length) {
        var tw = el('div', 'ab-tags');
        techList.forEach(function (t) { tw.appendChild(el('span', 'ab-tag', t)); });
        grid.appendChild(block('Technologies', tw, true)); has = true;
      }
      panel.appendChild(grid);
      if (!(d.overview || d.role || (d.features && d.features.length))) {
        panel.appendChild(el('p', 'ab-pd-note', 'Detailed information for this project will be added here.'));
      }
      var links = [];
      var pl = card.querySelector('.ab-plink');
      if (pl && pl.getAttribute('href')) {
        var lt = pl.childNodes[0] ? pl.childNodes[0].textContent.trim() : 'View project';
        links.push({ label: lt, url: pl.getAttribute('href') });
      }
      (d.links || []).forEach(function (l) { links.push(l); });
      if (links.length) {
        var lw = el('div', 'ab-pd-links');
        links.forEach(function (l) {
          var a = el('a', '', l.label + ' \u2197');
          a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
          lw.appendChild(a);
        });
        panel.appendChild(lw);
      }
    }
    function open(card) {
      if (active) active.classList.remove('is-active');
      active = card;
      card.classList.add('is-active');
      card.setAttribute('aria-expanded', 'true');
      fill(card);
      panel.hidden = false;
      panel.classList.remove('is-in');
      void panel.offsetWidth;
      panel.classList.add('is-in');
      refresh();
      setTimeout(function () {
        var sm = window.ScrollSmoother && ScrollSmoother.get && ScrollSmoother.get();
        if (sm) { sm.scrollTo(panel, true, 'top 110px'); }
        else { panel.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      }, 120);
    }
    function init() {
      var grid = document.querySelector('.ab-pgrid');
      if (!grid || document.getElementById('ab-pdetail')) return;
      var hint = el('p', 'ab-phint', 'Select any project to view its details.');
      grid.parentNode.insertBefore(hint, grid);
      panel = el('section', 'ab-pdetail');
      panel.id = 'ab-pdetail';
      panel.hidden = true;
      panel.setAttribute('aria-live', 'polite');
      grid.parentNode.insertBefore(panel, grid.nextSibling);
      document.querySelectorAll('.ab-pcard').forEach(function (card) {
        card.classList.add('has-details');
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-expanded', 'false');
        card.addEventListener('click', function (e) {
          if (e.target.closest('a')) return;
          if (active === card) { close(); } else { open(card); }
        });
        card.addEventListener('keydown', function (e) {
          if (e.target !== card) return;
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (active === card) { close(); } else { open(card); } }
        });
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
      document.addEventListener('click', function () {
        setTimeout(function () { if (active && active.offsetParent === null) close(); }, 450);
      });
    }
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
  } catch (e) { console.warn('project details skipped:', e); }
})();

/* ===== Abhinay: project details polish (gap below the lowest card) ===== */
(function () {
  try {
    function gap() {
      var panel = document.getElementById('ab-pdetail');
      var grid = document.querySelector('.ab-pgrid');
      if (!panel || !grid) return;
      var maxB = 0;
      grid.querySelectorAll('.ab-pcard').forEach(function (c) {
        var b = c.getBoundingClientRect().bottom;
        if (b > maxB) maxB = b;
      });
      var extra = Math.max(0, maxB - grid.getBoundingClientRect().bottom);
      panel.style.marginTop = Math.round(extra + 40) + 'px';
    }
    function init() {
      document.querySelectorAll('.ab-pcard').forEach(function (c) {
        c.addEventListener('click', function () { setTimeout(gap, 30); });
      });
    }
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
  } catch (e) { console.warn('project details polish skipped:', e); }
})();

/* ===== Abhinay: card technologies (chips come from each project's own list) ===== */
(function () {
  try {
    var MAX = 8; /* how many chips to show on a card; the rest go to "+N more" */
    function norm(t) { return (t || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
    function run() {
      var D = window.AB_DETAILS || {};
      document.querySelectorAll('.ab-pcard').forEach(function (card) {
        var h = card.querySelector('h3');
        var wrap = card.querySelector('.ab-pbody .ab-tags');
        if (!h || !wrap) return;
        var d = D[norm(h.textContent)];
        if (!d || !d.tech || !d.tech.length) return;
        var proto = wrap.querySelector('.ab-tag');
        var tagName = proto ? proto.tagName : 'SPAN';
        wrap.textContent = '';
        d.tech.slice(0, MAX).forEach(function (t) {
          var s = document.createElement(tagName);
          s.className = 'ab-tag';
          s.textContent = t;
          wrap.appendChild(s);
        });
        if (d.tech.length > MAX) {
          var m = document.createElement(tagName);
          m.className = 'ab-tag ab-tag--more';
          m.textContent = '+' + (d.tech.length - MAX) + ' more';
          wrap.appendChild(m);
        }
      });
      if (window.ScrollTrigger) { setTimeout(function () { ScrollTrigger.refresh(); }, 100); }
    }
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
  } catch (e) { console.warn('card technologies skipped:', e); }
})();
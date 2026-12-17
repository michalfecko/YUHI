/* yuhi — locale detection, language switch, menu, reveal */
(function () {
  "use strict";

  var dict = window.YUHI_I18N || {};
  var STORAGE_KEY = "yuhi-lang";
  var SUPPORTED = ["sk", "en"];
  var root = document.documentElement;

  root.classList.add("js");

  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) { return null; }
  }

  /* 1) ?lang= in URL  2) saved choice  3) browser languages (sk / cs -> SK)  4) EN */
  function detectLang() {
    var param = new URLSearchParams(location.search).get("lang");
    if (param && SUPPORTED.indexOf(param) > -1) { store(STORAGE_KEY, param); return param; }

    var saved = store(STORAGE_KEY);
    if (saved && SUPPORTED.indexOf(saved) > -1) return saved;

    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < langs.length; i++) {
      var code = String(langs[i]).toLowerCase().slice(0, 2);
      if (code === "sk" || code === "cs") return "sk";
      if (code === "en") return "en";
    }
    return "en";
  }

  function t(key, lang) {
    var entry = dict[key];
    return entry ? (entry[lang] != null ? entry[lang] : entry.sk) : null;
  }

  function apply(lang) {
    root.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"), lang);
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-html"), lang);
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var v = t(parts[1], lang);
        if (v != null) el.setAttribute(parts[0], v);
      });
    });
    /* mailto links with a translated subject */
    document.querySelectorAll("[data-mail]").forEach(function (el) {
      var subject = t(el.getAttribute("data-mail-subject"), lang) || "";
      el.href = "mailto:" + el.getAttribute("data-mail") + (subject ? "?subject=" + encodeURIComponent(subject) : "");
    });

    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
  }

  var current = detectLang();
  apply(current);

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      current = b.getAttribute("data-lang");
      store(STORAGE_KEY, current);
      apply(current);
    });
  });

  /* Mobile menu */
  var toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Reveal on scroll */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Shoot spaces reel: scroll-driven stack, the frame in focus is largest */
  (function initReel() {
    var reel = document.querySelector(".reel");
    if (!reel) return;
    var stage = reel.querySelector(".reel__stage");
    var track = reel.querySelector(".reel__frames");
    var frames = [].slice.call(reel.querySelectorAll(".reel__frame"));
    var spaces = [].slice.call(reel.querySelectorAll(".reel__space"));
    var shots = [].slice.call(reel.querySelectorAll(".reel__shot"));
    var header = document.querySelector(".site-header");
    var mobile = window.matchMedia("(max-width: 860px)");
    var N = frames.length;
    var RATIO = 16 / 10;
    var STEP = 0.55;          /* scroll distance per frame, as a share of the stage height */
    var stageH = 0, trackW = 0, trackH = 0, step = 1, active = null, activeFrame = -1, ticking = false;

    function headerH() { return header ? header.offsetHeight : 0; }
    function size(d) { /* width factor by distance from focus */
      d = Math.abs(d);
      return d <= 1 ? 1 - 0.34 * d : d <= 2 ? 0.66 - 0.18 * (d - 1) : 0.48;
    }

    function setActive(space) {
      if (space === active) return;
      active = space;
      spaces.forEach(function (el) { el.classList.toggle("is-active", el.getAttribute("data-space") === space); });
    }

    function render() {
      ticking = false;
      var p = (headerH() - reel.getBoundingClientRect().top) / step;
      p = Math.min(Math.max(p, 0), N - 1);
      var gap = mobile.matches ? 12 : 16;
      var maxW = Math.min(trackW * (mobile.matches ? 0.86 : 1), trackH * 0.5 * RATIO);
      var tops = [], hs = [], ws = [], y = 0, i;
      for (i = 0; i < N; i++) {
        ws[i] = maxW * size(i - p);
        hs[i] = ws[i] / RATIO;
        tops[i] = y;
        y += hs[i] + gap;
      }
      var k = Math.floor(p), k2 = Math.min(k + 1, N - 1), f = p - k;
      var focus = (tops[k] + hs[k] / 2) * (1 - f) + (tops[k2] + hs[k2] / 2) * f;
      var offset = trackH / 2 - focus;
      for (i = 0; i < N; i++) {
        frames[i].style.width = ws[i] + "px";
        frames[i].style.transform = "translate3d(-50%," + (tops[i] + offset) + "px,0)";
      }
      var fi = Math.round(p);
      setActive(frames[fi].getAttribute("data-space"));
      if (fi !== activeFrame) { /* showcase photo for the frame in focus */
        activeFrame = fi;
        shots.forEach(function (sh) { sh.classList.toggle("is-active", Number(sh.getAttribute("data-frame")) === fi); });
      }
    }

    function measure() {
      stageH = stage.offsetHeight;
      trackW = track.offsetWidth;
      trackH = track.offsetHeight;
      step = stageH * STEP;
      reel.style.height = (stageH + (N - 1) * step) + "px";
      render();
    }

    function requestRender() {
      if (!ticking) { ticking = true; requestAnimationFrame(render); }
    }

    window.addEventListener("scroll", requestRender, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    measure();
  })();

  /* Projects slideshow: snap carousel with dots, click a peeking card to go to it */
  (function initWorks() {
    var track = document.querySelector(".works__track");
    if (!track) return;
    var cards = [].slice.call(track.querySelectorAll(".work"));
    var dots = [].slice.call(document.querySelectorAll(".works__dots button"));
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var current = 0, ticking = false;

    function padLeft() { return parseFloat(getComputedStyle(track).paddingLeft) || 0; }

    function nearest() {
      var left = track.scrollLeft;
      if (left >= track.scrollWidth - track.clientWidth - 2) return cards.length - 1;
      var best = 0, bestD = Infinity;
      cards.forEach(function (c, i) {
        var d = Math.abs(c.offsetLeft - padLeft() - left);
        if (d < bestD) { bestD = d; best = i; }
      });
      return best;
    }

    function update() {
      ticking = false;
      var i = nearest();
      if (i === current) return;
      current = i;
      cards.forEach(function (c, k) { c.classList.toggle("is-active", k === i); });
      dots.forEach(function (d, k) {
        if (k === i) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
      });
    }

    function goTo(i) {
      i = Math.max(0, Math.min(cards.length - 1, i));
      track.scrollTo({ left: cards[i].offsetLeft - padLeft(), behavior: reduce.matches ? "auto" : "smooth" });
    }

    track.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    track.addEventListener("scrollend", update);
    window.addEventListener("resize", function () { current = -1; update(); });
    dots.forEach(function (d, i) { d.addEventListener("click", function () { goTo(i); }); });
    /* a peeking card scrolls into place first; the card in place opens the lightbox */
    cards.forEach(function (c, i) {
      var btn = c.querySelector(".work__open");
      if (!btn) return;
      btn.addEventListener("click", function () {
        if (i !== current) { goTo(i); return; }
        var title = c.querySelector(".work__text p");
        openLightbox(btn, title ? title.textContent : "");
      });
      btn.addEventListener("focus", function () { if (i !== current) goTo(i); });
    });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current - 1); }
    });
  })();

  /* Phones: a booking button that stays within thumb reach once the hero is scrolled past */
  (function initMobileBook() {
    var src = document.querySelector(".site-header a[data-mail]");
    if (!src) return;
    var btn = src.cloneNode(true);
    btn.className = "btn btn--cobalt mobile-book";
    document.body.appendChild(btn);
    var hero = document.querySelector(".hero");
    var bar = document.querySelector(".cta-bar");
    var ticking = false;
    function update() {
      ticking = false;
      var show = hero ? window.scrollY > hero.offsetHeight * 0.7 : window.scrollY > 120;
      if (bar) { var r = bar.getBoundingClientRect(); if (r.top < window.innerHeight && r.bottom > 0) show = false; }
      document.body.classList.toggle("show-book", show);
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  })();

  /* Big hero logo that shrinks into the navbar while scrolling */
  (function initDock() {
    var dock = document.querySelector(".dock-logo");
    var hero = document.querySelector(".hero");
    var target = document.querySelector(".site-header .brand .logo");
    if (!dock || !hero || !target) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var phone = window.matchMedia("(max-width: 760px)");          /* phones: logo stays in the navbar only */
    var RATIO = 110 / 335, ticking = false;

    function render() {
      ticking = false;
      if (reduce.matches || phone.matches) { dock.style.display = "none"; document.body.classList.remove("is-docking"); return; }
      dock.style.display = "";
      var t = target.getBoundingClientRect();
      var vw = window.innerWidth;
      /* the big logo sits in the free band between the top of the hero and the headline */
      var title = hero.querySelector(".hero__title");
      var bandTop = hero.offsetTop + 24;
      var bandBottom = title ? title.getBoundingClientRect().top + window.scrollY - 32 : hero.offsetTop + hero.offsetHeight * 0.7;
      var band = Math.max(bandBottom - bandTop, 80);
      var bigW = Math.min(vw * 0.7, 820, band / RATIO);
      var startX = (vw - bigW) / 2;
      var startY = bandTop + (band - bigW * RATIO) / 2;
      var p = Math.min(Math.max(window.scrollY / (hero.offsetHeight * 0.5), 0), 1);
      p = 1 - Math.pow(1 - p, 3);                               /* ease-out */
      var w = bigW + (t.width - bigW) * p;
      var x = startX + (t.left - startX) * p;
      var y = startY + (t.top - startY) * p;
      var done = p >= 1;
      /* lay out at the big size and only ever scale down, so the vector stays sharp */
      dock.style.width = bigW + "px";
      dock.style.transform = "translate3d(" + x + "px," + y + "px,0) scale(" + (w / bigW) + ")";
      dock.style.visibility = done ? "hidden" : "visible";
      document.body.classList.toggle("is-docking", !done);
    }
    function request() { if (!ticking) { ticking = true; requestAnimationFrame(render); } }
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    window.addEventListener("load", request);
    render();
  })();

  /* Floor plan: hover or focus a numbered marker to see a photo of that part of the studio */
  (function initPlanPeek() {
    var spots = [].slice.call(document.querySelectorAll(".plan__hot"));
    if (!spots.length) return;
    var peek = document.createElement("div");
    peek.className = "plan-peek";
    peek.setAttribute("aria-hidden", "true");
    peek.innerHTML = '<img alt=""><span></span>';
    document.body.appendChild(peek);
    var img = peek.querySelector("img"), label = peek.querySelector("span"), open = null;

    function show(spot) {
      open = spot;
      img.src = spot.getAttribute("data-photo");
      var key = spot.getAttribute("data-key");
      var entry = dict[key];
      label.textContent = entry ? (entry[root.lang] || entry.sk) : "";
      var r = spot.getBoundingClientRect();
      var w = peek.offsetWidth || 280, h = peek.offsetHeight || 220;
      var x = Math.min(Math.max(r.left + r.width / 2 - w / 2, 12), window.innerWidth - w - 12);
      var y = r.top - h - 14;
      if (y < 84) y = r.bottom + 14;
      peek.style.left = x + "px";
      peek.style.top = y + "px";
      peek.classList.add("is-on");
    }
    function hide() { open = null; peek.classList.remove("is-on"); }
    spots.forEach(function (s) {
      s.addEventListener("mouseenter", function () { show(s); });
      s.addEventListener("mouseleave", hide);
      s.addEventListener("focus", function () { show(s); });
      s.addEventListener("blur", hide);
      s.addEventListener("click", function () { if (open === s) hide(); else show(s); });
    });
    window.addEventListener("scroll", hide, { passive: true });
  })();

  /* Availability calendar link opens the calendar in the lightbox (delegated: the link lives in translated HTML) */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-embed]");
    if (!btn) return;
    e.preventDefault();
    if (!btn.getAttribute("data-embed")) {               /* no calendar link yet: fall back to a booking email */
      var mail = document.querySelector('[data-mail="info@yuhi.sk"]');
      window.location.href = mail ? mail.href : "mailto:info@yuhi.sk";
      return;
    }
    openLightbox(btn, btn.getAttribute("data-title") || btn.textContent);
  });

  /* Lightbox: YouTube video (data-video="ID"), photo gallery (data-gallery='["a.webp","b.webp"]') or a page (data-embed="URL") */
  function openLightbox(opener, title) {
    var box = document.querySelector(".lightbox");
    if (!box || typeof box.showModal !== "function") {
      var vid = opener.getAttribute("data-video");
      if (vid) window.open("https://www.youtube.com/watch?v=" + vid, "_blank", "noopener");
      return;
    }
    var stage = box.querySelector(".lightbox__stage");
    var titleEl = box.querySelector(".lightbox__title");
    var countEl = box.querySelector(".lightbox__count");
    var video = opener.getAttribute("data-video");
    var embed = opener.getAttribute("data-embed");
    var gallery = [];
    try { gallery = JSON.parse(opener.getAttribute("data-gallery") || "[]"); } catch (e) { gallery = []; }
    var index = 0;

    function showImage(i) {
      index = (i + gallery.length) % gallery.length;
      stage.innerHTML = "";
      var img = document.createElement("img");
      img.src = gallery[index];
      img.alt = title + " (" + (index + 1) + "/" + gallery.length + ")";
      stage.appendChild(img);
      countEl.textContent = (index + 1) + " / " + gallery.length;
    }

    stage.innerHTML = "";
    titleEl.textContent = title;
    countEl.textContent = "";
    box.classList.toggle("lightbox--gallery", !video && !embed && gallery.length > 0);
    box.classList.toggle("lightbox--embed", !!embed);

    if (embed) {
      var page = document.createElement("iframe");
      page.src = embed;
      page.title = title;
      stage.appendChild(page);
    } else if (video) {
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(video) + "?autoplay=1&rel=0&modestbranding=1";
      frame.title = title;
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      stage.appendChild(frame);
    } else if (gallery.length) {
      showImage(0);
    } else {
      return;
    }

    function onKey(e) {
      if (!gallery.length || video) return;
      if (e.key === "ArrowRight") { e.preventDefault(); showImage(index + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); showImage(index - 1); }
    }
    var startX = null;
    function onTouchStart(e) { startX = e.touches[0].clientX; }
    function onTouchEnd(e) {
      if (startX === null || video || !gallery.length) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) showImage(index + (dx < 0 ? 1 : -1));
      startX = null;
    }
    function onClick(e) {
      if (e.target === box) box.close();                       /* click on the dark backdrop */
      if (e.target.closest(".lightbox__close")) box.close();
      if (e.target.closest(".lightbox__nav--next")) showImage(index + 1);
      if (e.target.closest(".lightbox__nav--prev")) showImage(index - 1);
    }
    function onClose() {
      stage.innerHTML = "";                                    /* stops the video */
      document.documentElement.classList.remove("lb-open");
      box.removeEventListener("keydown", onKey);
      box.removeEventListener("click", onClick);
      box.removeEventListener("touchstart", onTouchStart);
      box.removeEventListener("touchend", onTouchEnd);
      box.removeEventListener("close", onClose);
      opener.focus();
    }

    box.addEventListener("keydown", onKey);
    box.addEventListener("click", onClick);
    box.addEventListener("touchstart", onTouchStart, { passive: true });
    box.addEventListener("touchend", onTouchEnd);
    box.addEventListener("close", onClose);
    document.documentElement.classList.add("lb-open");
    box.showModal();
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

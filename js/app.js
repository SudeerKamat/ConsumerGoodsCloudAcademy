/* =====================================================================
   CG Cloud Academy — shared behavior
   One source of truth for the sidebar nav (rendered into .drawer on
   every page), plus scroll reveal, scroll-spy TOC, tabs, copy-code,
   progress tracking, search, quiz engine, and glossary filter.
   Vanilla JS, no dependencies.
   ===================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Icons (inline SVG path markup) -------------------------------- */
  var I = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z"/><path d="M8 3v16"/>',
    idea: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.3 1 2.1V16h6v-.4c0-.8.4-1.5 1-2.1A6 6 0 0 0 12 3z"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    schema: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/><path d="M7 10v3a1 1 0 0 0 1 1h6"/>',
    store: '<path d="M4 9h16l-1.2-4.4A1 1 0 0 0 17.8 4H6.2a1 1 0 0 0-1 .6z"/><path d="M5 9v10h14V9"/><path d="M9 19v-5h6v5"/>',
    visit: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18M9 15l2 2 4-4"/>',
    cart: '<circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M2 3h3l2.2 12.4A1 1 0 0 0 8.2 16H18l2-8H6"/>',
    box: '<path d="M12 3 3 7v10l9 4 9-4V7z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
    tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    mobile: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5"/><path d="m6.5 6.5 3 3M14.5 14.5l3 3M17.5 6.5l-3 3M9.5 14.5l-3 3"/>',
    agent: '<path d="M12 3a3 3 0 0 1 3 3v1h2a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3h2V6a3 3 0 0 1 3-3z"/><circle cx="9.5" cy="13.5" r="1"/><circle cx="14.5" cy="13.5" r="1"/><path d="M12 3V1"/>',
    code: '<path d="m8 16-4-4 4-4"/><path d="m16 8 4 4-4 4"/><path d="m13 4-2 16"/>',
    wrench: '<path d="M15 7a4 4 0 0 0-5.4 4.6l-6 6 2.8 2.8 6-6A4 4 0 0 0 15 7z"/><path d="m14 8 3-3"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m9.5 14.5 1.6-4 4-1.6-1.6 4z"/>',
    hike: '<path d="M4 20 9 9l3 4 3-8 5 15"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.2a2.4 2.4 0 1 1 3.4 2.2c-.7.4-1 .9-1 1.6M12 16.5h.01"/>',
    glossary: '<path d="M4 19V5a2 2 0 0 1 2-2h13v14H6a2 2 0 0 0-2 2z"/><path d="M6 17h13"/>'
  };

  /* ---- Single source of truth for the sidebar ----------------------- */
  var NAV = [
    { title: "Get started", items: [
      { t: "Overview", u: "index.html", i: "home" },
      { t: "Foundations tour", u: "foundations.html", i: "map" },
      { t: "Introduction", u: "introduction.html", i: "book" },
      { t: "Key Concepts", u: "concepts.html", i: "idea" }
    ]},
    { title: "Core concepts", items: [
      { t: "Data Model", u: "data-model.html", i: "schema" },
      { t: "Object Reference", u: "objects.html", i: "schema" },
      { t: "Retail Execution", u: "retail-execution.html", i: "store" },
      { t: "Visit Management", u: "visit-management.html", i: "visit" },
      { t: "Order Management", u: "order-management.html", i: "cart" },
      { t: "Assortment", u: "assortment.html", i: "box" },
      { t: "Trade Promotions", u: "promotions.html", i: "tag" }
    ]},
    { title: "Advanced", items: [
      { t: "Mobile & Offline", u: "mobile-offline.html", i: "mobile" },
      { t: "Einstein for CG", u: "einstein.html", i: "spark" },
      { t: "Agentforce for CG", u: "agentforce.html", i: "agent" }
    ]},
    { title: "Build", items: [
      { t: "Offline Dev Guide", u: "mobile-offline-dev-guide.html", i: "code" },
      { t: "Implementation", u: "implementation.html", i: "wrench" },
      { t: "Architect Guide", u: "architect-guide.html", i: "compass" }
    ]},
    { title: "Practice", items: [
      { t: "Trailhead", u: "trailhead.html", i: "hike" },
      { t: "Quizzes", u: "quiz.html", i: "quiz" },
      { t: "Glossary", u: "glossary.html", i: "glossary" }
    ]}
  ];

  // Pages that count toward the progress bar (the learning + build chapters).
  var PAGES = [
    "introduction.html", "concepts.html", "data-model.html", "retail-execution.html",
    "visit-management.html", "order-management.html", "assortment.html",
    "promotions.html", "mobile-offline.html", "einstein.html", "agentforce.html",
    "mobile-offline-dev-guide.html", "implementation.html", "architect-guide.html"
  ];

  var SEARCH_INDEX = [
    { t: "Overview", u: "index.html", k: "home start path" },
    { t: "Foundations tour", u: "foundations.html", k: "map summary basics" },
    { t: "Introduction", u: "introduction.html", k: "what is cg cloud business actors" },
    { t: "Key Concepts", u: "concepts.html", k: "beginner basics sku facing planogram void must stock perfect store examples vocabulary" },
    { t: "Data Model", u: "data-model.html", k: "objects fapp vaoi account visit order product definition instance schema" },
    { t: "Object Reference", u: "objects.html", k: "objects fields relationships lookups retailstore visit retailvisitkpi storeproduct assortment schema api names verified" },
    { t: "Retail Execution", u: "retail-execution.html", k: "perfect store kpi assessment void compliance planogram" },
    { t: "Visit Management", u: "visit-management.html", k: "action plan task survey route lifecycle" },
    { t: "Order Management", u: "order-management.html", k: "penny perfect pricing returns invoice orderitem" },
    { t: "Assortment", u: "assortment.html", k: "must stock void distribution planning" },
    { t: "Trade Promotions", u: "promotions.html", k: "tpm budget promotion claim roi lift" },
    { t: "Mobile & Offline", u: "mobile-offline.html", k: "briefcase sync conflict rep ux" },
    { t: "Einstein for CG", u: "einstein.html", k: "image recognition visit recommendation forecast" },
    { t: "Agentforce for CG", u: "agentforce.html", k: "ai agent copilot topics actions prompt builder assistant field rep use cases implementation" },
    { t: "Offline Developer Guide", u: "mobile-offline-dev-guide.html", k: "sdk lwc draft offline apex mobilesync end to end steps code" },
    { t: "Implementation", u: "implementation.html", k: "setup enable configure deploy phases hands on" },
    { t: "Architect Guide", u: "architect-guide.html", k: "patterns anti-patterns scale security design" },
    { t: "Trailhead", u: "trailhead.html", k: "modules badges superbadge trail" },
    { t: "Quizzes", u: "quiz.html", k: "test practice questions score" },
    { t: "Glossary", u: "glossary.html", k: "terms definitions acronyms" }
  ];

  /* ---- Render the sidebar (overwrites any static markup) ------------- */
  function renderNav() {
    var drawer = document.querySelector(".drawer");
    if (!drawer) return;
    var here = (location.pathname.split("/").pop() || "index.html");
    var html = "";
    NAV.forEach(function (group) {
      html += '<div class="drawer__group-title">' + group.title + "</div>";
      group.items.forEach(function (it) {
        var active = it.u === here ? " is-active" : "";
        html += '<a class="drawer__link' + active + '" href="' + it.u + '">' +
                '<svg class="icon" viewBox="0 0 24 24">' + (I[it.i] || "") + "</svg>" + it.t + "</a>";
      });
    });
    drawer.innerHTML = html;
  }

  /* ---- Nav drawer (mobile toggle) ----------------------------------- */
  function initDrawer() {
    var btn = document.querySelector(".appbar__menu-btn");
    var drawer = document.querySelector(".drawer");
    var scrim = document.querySelector(".drawer-scrim");
    if (!btn || !drawer) return;
    function open() { drawer.classList.add("is-open"); if (scrim) scrim.classList.add("is-open"); }
    function close() { drawer.classList.remove("is-open"); if (scrim) scrim.classList.remove("is-open"); }
    btn.addEventListener("click", function () {
      drawer.classList.contains("is-open") ? close() : open();
    });
    if (scrim) scrim.addEventListener("click", close);
    drawer.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---- Scroll reveal ------------------------------------------------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---- Build + scroll-spy the "On this page" rail ------------------- */
  // Generated from each page's <h2> headings so every chapter shows the
  // same rail in the same place — no per-page hand-authoring drift.
  function slugify(s) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "section";
  }
  function headingText(h) {
    var c = h.cloneNode(true);
    c.querySelectorAll(".chip").forEach(function (x) { x.remove(); });
    return c.textContent.trim();
  }
  function initToc() {
    var main = document.querySelector(".main");
    if (!main) return;
    var here = (location.pathname.split("/").pop() || "index.html");
    var EXCLUDE = ["index.html", "quiz.html", "glossary.html", "trailhead.html"];
    var heads = Array.prototype.slice.call(main.querySelectorAll("h2"));
    var toc = main.querySelector(".toc");

    if (EXCLUDE.indexOf(here) !== -1 || heads.length < 2) {
      if (toc) toc.remove();           // keep utility pages clean + aligned
      return;
    }

    // Ensure every heading has a stable id.
    var used = {};
    heads.forEach(function (h) {
      if (!h.id) {
        var base = slugify(headingText(h)), id = base, n = 2;
        while (used[id] || document.getElementById(id)) { id = base + "-" + (n++); }
        h.id = id;
      }
      used[h.id] = true;
    });

    // Create the rail if the page didn't author one, then (re)fill it.
    if (!toc) {
      toc = document.createElement("aside");
      toc.className = "toc";
      toc.setAttribute("aria-label", "On this page");
      var cr = main.querySelector(".crumbs");
      if (cr && cr.nextSibling) main.insertBefore(toc, cr.nextSibling);
      else main.insertBefore(toc, main.firstChild);
    }
    toc.innerHTML = '<div class="toc__title">On this page</div>' +
      heads.map(function (h) { return '<a href="#' + h.id + '">' + headingText(h) + "</a>"; }).join("");

    var links = Array.prototype.slice.call(toc.querySelectorAll("a[href^='#']"));
    var targets = links.map(function (l) { return document.getElementById(l.getAttribute("href").slice(1)); }).filter(Boolean);
    function onScroll() {
      var pos = window.scrollY + parseInt(getComputedStyle(document.documentElement).scrollPaddingTop) + 8;
      var current = targets[0];
      targets.forEach(function (t) { if (t.offsetTop <= pos) current = t; });
      links.forEach(function (l) {
        l.classList.toggle("is-active", current && l.getAttribute("href") === "#" + current.id);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---- Tabs ---------------------------------------------------------- */
  function initTabs() {
    document.querySelectorAll(".tabs").forEach(function (tabs) {
      var btns = tabs.querySelectorAll(".tab-btn");
      var panels = tabs.querySelectorAll(".tab-panel");
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var name = btn.getAttribute("data-tab");
          btns.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
          panels.forEach(function (p) { p.classList.toggle("is-active", p.getAttribute("data-panel") === name); });
        });
      });
    });
  }

  /* ---- Copy code ----------------------------------------------------- */
  function initCopy() {
    document.querySelectorAll(".copy-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var block = btn.closest(".codeblock");
        var code = block && block.querySelector("code");
        if (!code) return;
        var text = code.innerText;
        var done = function () {
          var label = btn.querySelector("[data-label]") || btn;
          var prev = label.textContent;
          label.textContent = "Copied";
          btn.classList.add("is-done");
          setTimeout(function () { label.textContent = prev; btn.classList.remove("is-done"); }, 1600);
        };
        if (navigator.clipboard) { navigator.clipboard.writeText(text).then(done, done); }
        else {
          var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
          ta.select(); try { document.execCommand("copy"); } catch (_) {} document.body.removeChild(ta); done();
        }
      });
    });
  }

  /* ---- Progress tracking -------------------------------------------- */
  var STORE = "cgca:visited";
  function getVisited() { try { return JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (_) { return []; } }
  function markVisited(page) {
    var v = getVisited();
    if (v.indexOf(page) === -1) { v.push(page); try { localStorage.setItem(STORE, JSON.stringify(v)); } catch (_) {} }
  }
  function paintProgress() {
    var v = getVisited().filter(function (p) { return PAGES.indexOf(p) !== -1; });
    var pct = Math.round((v.length / PAGES.length) * 100);
    document.querySelectorAll("[data-progress-text]").forEach(function (el) { el.innerHTML = "<b>" + pct + "%</b> complete"; });
    document.querySelectorAll("[data-progress-bar]").forEach(function (el) { el.style.width = pct + "%"; });
    document.querySelectorAll("[data-progress-stat]").forEach(function (el) { el.textContent = v.length + " / " + PAGES.length; });
  }
  function initProgress() {
    var here = (location.pathname.split("/").pop() || "index.html");
    if (PAGES.indexOf(here) !== -1) markVisited(here);
    paintProgress();
    var reset = document.querySelector("[data-reset-progress]");
    if (reset) reset.addEventListener("click", function (e) {
      e.preventDefault(); try { localStorage.removeItem(STORE); } catch (_) {} paintProgress();
    });
  }

  /* ---- Search (jump to best match) ---------------------------------- */
  function initSearch() {
    var input = document.querySelector(".appbar__search input");
    if (!input) return;
    input.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      var q = input.value.trim().toLowerCase();
      if (!q) return;
      var best = null, bestScore = 0;
      SEARCH_INDEX.forEach(function (item) {
        var hay = (item.t + " " + item.k).toLowerCase(), score = 0;
        q.split(/\s+/).forEach(function (w) { if (w && hay.indexOf(w) !== -1) score++; });
        if (score > bestScore) { bestScore = score; best = item; }
      });
      if (best) location.href = best.u;
    });
  }

  /* ---- Count-up numbers --------------------------------------------- */
  function initCountUp() {
    var nums = document.querySelectorAll("[data-count]");
    if (!nums.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nums.forEach(function (n) { n.textContent = n.getAttribute("data-count") + (n.getAttribute("data-suffix") || ""); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, end = parseFloat(el.getAttribute("data-count")), suffix = el.getAttribute("data-suffix") || "";
        var start = performance.now(), dur = 900;
        function tick(now) {
          var p = Math.min((now - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (end % 1 === 0 ? Math.round(end * eased) : (end * eased).toFixed(1)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* ---- Quiz engine --------------------------------------------------- */
  var QUIZ = [
    { c: "Foundations", q: "CG Cloud is built on top of which core Salesforce product?",
      a: ["Service Cloud", "Sales Cloud", "Marketing Cloud", "Commerce Cloud"], correct: 1 },
    { c: "Data Model", q: "In CG Cloud, what is the difference between a Definition and an instance record?",
      a: ["Nothing — they're aliases", "Definitions are templates configured once; instances are created per visit", "Instances are read-only", "Definitions only exist offline"], correct: 1 },
    { c: "Data Model", q: "Which mnemonic helps recall the core objects?",
      a: ["CRUD", "FAPP-VAOI", "SOQL", "MVC"], correct: 1 },
    { c: "Retail Execution", q: "A 'void' in retail execution means:",
      a: ["A cancelled order", "A must-stock product missing from the shelf", "An empty visit", "A voided invoice"], correct: 1 },
    { c: "Order Management", q: "Penny-Perfect Pricing ensures:",
      a: ["Free shipping", "The printed total matches the invoice to the cent", "Prices never change", "Rounding is ignored"], correct: 1 },
    { c: "Mobile & Offline", q: "The 'briefcase' is:",
      a: ["A physical device", "The scoped package of data downloaded to a rep's device", "A type of order", "An Einstein model"], correct: 1 },
    { c: "Offline Dev", q: "Which is TRUE about Apex in an offline mobile flow?",
      a: ["Apex runs fully offline", "@AuraEnabled Apex requires connectivity", "Apex is faster offline", "Apex replaces the briefcase"], correct: 1 },
    { c: "Offline Dev", q: "Which API queues a draft when the device is offline?",
      a: ["An imperative Apex call", "createRecord (lightning/uiRecordApi)", "A REST callout", "SOQL in Apex"], correct: 1 },
    { c: "Trade Promotions", q: "TPM ROI is fundamentally the relationship between:",
      a: ["Visits and orders", "Promotional spend and measured sales lift", "Reps and stores", "Photos and surveys"], correct: 1 },
    { c: "Architect", q: "The safest default conflict policy, refined with exceptions, is:",
      a: ["First-write-wins", "Last-write-wins", "Always manual", "No policy"], correct: 1 }
  ];
  function initQuiz() {
    var mount = document.getElementById("quiz-mount");
    if (!mount) return;
    var picks = new Array(QUIZ.length).fill(null);
    var html = "";
    QUIZ.forEach(function (item, qi) {
      html += '<div class="card card--outline quiz-q" data-q="' + qi + '">' +
        '<span class="chip chip--core" style="margin-bottom:var(--space-3);">' + item.c + '</span>' +
        '<h4 style="margin-top:0;">' + (qi + 1) + ". " + item.q + '</h4><div class="quiz-opts">';
      item.a.forEach(function (opt, oi) {
        html += '<button class="quiz-opt" type="button" data-q="' + qi + '" data-o="' + oi + '">' + opt + "</button>";
      });
      html += "</div></div>";
    });
    html += '<div class="btn-row"><button class="btn btn--primary" id="quiz-submit" type="button">Check answers</button>' +
            '<button class="btn btn--outline" id="quiz-reset" type="button">Reset</button></div>' +
            '<div id="quiz-result"></div>';
    mount.innerHTML = html;

    mount.querySelectorAll(".quiz-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qi = +btn.getAttribute("data-q"), oi = +btn.getAttribute("data-o");
        picks[qi] = oi;
        mount.querySelectorAll('.quiz-opt[data-q="' + qi + '"]').forEach(function (b) { b.classList.remove("is-picked"); });
        btn.classList.add("is-picked");
      });
    });
    document.getElementById("quiz-submit").addEventListener("click", function () {
      var score = 0;
      QUIZ.forEach(function (item, qi) {
        mount.querySelectorAll('.quiz-opt[data-q="' + qi + '"]').forEach(function (b) {
          var oi = +b.getAttribute("data-o");
          b.classList.remove("is-correct", "is-wrong");
          if (oi === item.correct) b.classList.add("is-correct");
          else if (oi === picks[qi]) b.classList.add("is-wrong");
        });
        if (picks[qi] === item.correct) score++;
      });
      var pct = Math.round((score / QUIZ.length) * 100);
      document.getElementById("quiz-result").innerHTML =
        '<div class="callout ' + (pct >= 70 ? "callout--tip" : "callout--warning") + '"><div class="callout__body">' +
        "<strong>You scored " + score + " / " + QUIZ.length + " (" + pct + "%)</strong>" +
        "<p>" + (pct >= 70 ? "Solid — you're ready for the next chapter." : "Review the highlighted answers and retry.") + "</p></div></div>";
    });
    document.getElementById("quiz-reset").addEventListener("click", function () {
      picks = new Array(QUIZ.length).fill(null);
      mount.querySelectorAll(".quiz-opt").forEach(function (b) { b.classList.remove("is-picked", "is-correct", "is-wrong"); });
      document.getElementById("quiz-result").innerHTML = "";
    });
  }

  /* ---- Glossary filter ---------------------------------------------- */
  function initGlossary() {
    var input = document.getElementById("glossary-search");
    if (!input) return;
    var rows = Array.prototype.slice.call(document.querySelectorAll("[data-term]"));
    var empty = document.getElementById("glossary-empty");
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase(), shown = 0;
      rows.forEach(function (row) {
        var hit = row.getAttribute("data-term").toLowerCase().indexOf(q) !== -1;
        row.style.display = hit ? "" : "none";
        if (hit) shown++;
      });
      if (empty) empty.style.display = shown === 0 ? "" : "none";
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderNav();
    initDrawer();
    initReveal();
    initToc();
    initTabs();
    initCopy();
    initProgress();
    initSearch();
    initCountUp();
    initQuiz();
    initGlossary();
  });
})();

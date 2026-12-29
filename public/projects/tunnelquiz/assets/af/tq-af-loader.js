(function () {
  // Loaded early from <head> and again from the DC helmet: only the first copy runs
  if (window.__tqLdInit) return; window.__tqLdInit = 1;
  (function frame() {
    if (/Preview/i.test(decodeURIComponent(location.pathname || ""))) return;
    var G = 10, st = document.createElement("style");
    st.textContent = "html,body{background:#E9ECEB !important;}body{margin:0 !important;padding:" + G + "px !important;box-sizing:border-box;height:100vh;overflow:hidden;}";
    (document.head || document.documentElement).appendChild(st);
    function apply() {
      var host = document.querySelector("#dc-root > .sc-host") || document.getElementById("dc-root");
      if (!host) return;
      for (var i = 0; i < host.children.length; i++) {
        var el = host.children[i], raw = el.getAttribute("style") || "";
        if (!/100vh/.test(raw)) continue;
        var z = parseFloat(getComputedStyle(el).zoom) || 1, h = "calc((100vh - " + (G * 2) + "px) / " + z + ")";
        if (el.getAttribute("data-tq-h") !== h || el.style.getPropertyPriority("height") !== "important") {
          el.setAttribute("data-tq-h", h);
          el.style.setProperty("height", h, "important");
          el.style.setProperty("min-height", "0", "important");
          el.style.setProperty("border-radius", (14 / z) + "px", "important");
          el.style.setProperty("border", (1 / z) + "px solid #DADADA", "important");
          el.style.setProperty("box-shadow", "0 1px 2px rgba(22,33,30,.04), 0 4px 16px rgba(22,33,30,.06)", "important");
          el.style.setProperty("overflow", "hidden", "important");
          el.style.setProperty("box-sizing", "border-box", "important");
          if (!/background/.test(raw)) el.style.setProperty("background", "#FFFFFF", "important");
        }
      }
    }
    var mo = new MutationObserver(apply);
    function start() { apply(); mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] }); setTimeout(apply, 300); setTimeout(apply, 1500); window.addEventListener("resize", apply); }
    if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  })();
  var ID = "tq-page-loader";
  function css() {
    if (document.getElementById(ID + "-css")) return;
    var s = document.createElement("style");
    s.id = ID + "-css";
    s.textContent =
      "#" + ID + "{position:fixed;top:0;left:0;right:0;bottom:0;width:100vw;height:100vh;box-sizing:border-box;margin:0;z-index:2147483000;background:radial-gradient(60% 50% at 50% 46%,#F0F9F5 0,#FFFFFF 100%) #FFFFFF;display:flex;align-items:center;justify-content:center;font-family:Manrope,system-ui,sans-serif;opacity:1;transition:opacity .32s ease}" +
      "#" + ID + ".out{opacity:0;pointer-events:none}" +
      "#" + ID + " .c{display:flex;flex-direction:column;align-items:center;transform:translateY(0);transition:transform .32s ease}" +
      "#" + ID + ".out .c{transform:translateY(-6px)}" +
      "#" + ID + " .p{position:relative;width:132px;height:132px}" +
      "#" + ID + " .p .h{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,rgba(0,126,101,.16) 0,rgba(0,126,101,0) 68%);animation:tqLdHalo 2.4s ease-in-out infinite}" +
      "#" + ID + " .p .k{position:absolute;inset:22px;border-radius:50%;box-shadow:inset 0 0 0 4px #E6EDEA}" +
      "#" + ID + " .p .a{position:absolute;inset:22px;border-radius:50%;background:conic-gradient(from 0deg,rgba(0,126,101,0) 0deg,rgba(0,126,101,.16) 120deg,#00A383 260deg,#007E65 360deg);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 4px));mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 4px));animation:tqLdSpin 1.1s linear infinite}" +
      "#" + ID + " .p .a::after{content:'';position:absolute;top:0;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:#007E65}" +
      "#" + ID + " .p .w{position:absolute;top:34px;left:34px;width:64px;height:64px;box-sizing:border-box;border-radius:50%;background:#FFFFFF;border:1px solid #DADADA;box-shadow:0 6px 16px -6px rgba(0,126,101,.35);overflow:hidden}" +
      "#" + ID + " .p svg{position:absolute;top:50%;left:50%;margin:-15px 0 0 -15px;overflow:visible}" +
      "#" + ID + " .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
      "@keyframes tqLdSpin{to{transform:rotate(360deg)}}" +
      "@keyframes tqLdHalo{0%,100%{transform:scale(.88);opacity:.6}50%{transform:scale(1.04);opacity:1}}" +
      "@media (prefers-reduced-motion: reduce){#" + ID + " .p .h{animation:none}#" + ID + " .p .a{animation-duration:2.4s}}";
    (document.head || document.documentElement).appendChild(s);
  }
  // Test icons (MCQ, Written, AI Chat, AI Video, Coding) drawn line by line in turn
  var ICONS = [
    ["M6 3.5h12A2.5 2.5 0 0 1 20.5 6v12a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18V6A2.5 2.5 0 0 1 6 3.5Z", "M7 8.5l1.2 1.2L10.5 7.5", "M13 8.5h4", "M7.5 13.5a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0", "M13 13.5h4", "M7.5 17h2.4", "M13 17h2.5"],
    ["M14.5 3.5H7A2.5 2.5 0 0 0 4.5 6v12A2.5 2.5 0 0 0 7 20.5h3.5", "M14.5 3.5l4 4v2.5", "M8 9h5", "M8 12.5h3.5", "M18.6 12.4a1.5 1.5 0 0 1 2.1 2.1l-5.2 5.2-2.9.7.7-2.9Z"],
    ["M6.5 4.5h11a3 3 0 0 1 3 3v7.5a3 3 0 0 1-3 3H12l-4.5 3v-3h-1a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3Z", "M8 9.5h8", "M8 13h5"],
    ["M6 5.5h7A2.5 2.5 0 0 1 15.5 8v8a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 16V8A2.5 2.5 0 0 1 6 5.5Z", "M15.5 10.2l3.6-2.1a.9.9 0 0 1 1.4.8v6.2a.9.9 0 0 1-1.4.8l-3.6-2.1", "M7.2 9.5a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0"],
    ["M5 4h14a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z", "M12 16.5V20", "M8 20h8", "M9.8 8 7.8 10.2l2 2.2", "M14.2 8l2 2.2-2 2.2"]
  ];
  function svg() {
    return '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#007E65" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
      ICONS.map(function (ps, i) { return '<g' + (i ? ' style="display:none"' : '') + '>' + ps.map(function (d) { return '<path d="' + d + '" pathLength="1" style="stroke-dasharray:1 1;stroke-dashoffset:1"></path>'; }).join("") + '</g>'; }).join("") + '</svg>';
  }
  function draw(el) {
    var DRAW = 1100, HOLD = 700, OUT = 450, CYC = DRAW + HOLD + OUT, STAG = 140;
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ease = function (x) { return 1 - Math.pow(1 - x, 3); };
    var gs = el.querySelectorAll(".p g"), shown = -1;
    (function tick() {
      if (!el.parentNode) return;
      var e = Date.now() - el._at, idx = Math.floor(e / CYC) % ICONS.length; e = e % CYC;
      if (shown !== idx) { for (var k = 0; k < gs.length; k++) gs[k].style.display = k === idx ? "" : "none"; shown = idx; }
      var g = gs[idx], ps = g.querySelectorAll("path"), n = ps.length, span = DRAW - STAG * (n - 1);
      for (var i = 0; i < n; i++) {
        var off;
        if (reduce || (e >= DRAW && e < DRAW + HOLD)) off = 0;
        else if (e < DRAW) off = 1 - ease(Math.max(0, Math.min(1, (e - i * STAG) / span)));
        else off = -ease((e - DRAW - HOLD) / OUT);
        ps[i].style.strokeDashoffset = off;
      }
      g.style.opacity = !reduce && e > DRAW + HOLD ? String(1 - ease((e - DRAW - HOLD) / OUT) * 0.6) : "1";
      requestAnimationFrame(tick);
    })();
  }
  var CK = "tqLdCarry";
  function sync(el, at) {
    // Keep spinner/bar phase continuous across page navigations so the loader reads as one uninterrupted screen
    var e = Date.now() - at;
    [[".p .a", 1100], [".p .h", 2400]].forEach(function (p) { var n = el.querySelector(p[0]); if (n) n.style.animationDelay = -(e % p[1]) + "ms"; });
  }
  function show(title, sub, at) {
    css();
    var el = document.getElementById(ID);
    if (!el) {
      el = document.createElement("div");
      el.id = ID;
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      el.innerHTML = '<div class="c"><div class="p" aria-hidden="true"><span class="h"></span><span class="k"></span><span class="a"></span><span class="w">' + svg() + '</span></div><span class="sr"><span class="t"></span> <span class="s"></span></span></div>';
      (document.body || document.documentElement).appendChild(el);
      if (!document.body) document.addEventListener("DOMContentLoaded", function () { if (el.parentNode && el.parentNode !== document.body) document.body.appendChild(el); });
      el._at = at || Date.now();
      sync(el, el._at);
      draw(el);
    }
    clearTimeout(el._rm);
    el.classList.remove("out");
    el.querySelector(".t").textContent = title || "Preparing your interview";
    el.querySelector(".s").textContent = sub || "This only takes a moment.";
    try { sessionStorage.setItem(CK, JSON.stringify({ t: el.querySelector(".t").textContent, s: el.querySelector(".s").textContent, at: el._at, ts: Date.now() })); } catch (e) {}
  }
  function carried() {
    try { var c = JSON.parse(sessionStorage.getItem(CK) || "null"); if (c && Date.now() - c.ts < 10000) return c; } catch (e) {}
    return null;
  }
  // Ready = the design has actually painted (root has content) and the DOM has been quiet for a moment, fonts loaded
  var waiters = [];
  function whenReady(cb, min) {
    if (waiters.length) { waiters.push(cb); return; }
    waiters.push(cb);
    var t0 = Date.now(), last = Date.now(), done = false, mo = null;
    function fire() { if (done) return; done = true; if (mo) mo.disconnect(); requestAnimationFrame(function () { requestAnimationFrame(function () { var w = waiters; waiters = []; w.forEach(function (f) { f(); }); }); }); }
    function painted() { var r = document.getElementById("dc-root"); if (!r) return false; var h = r.querySelector(".sc-host") || r; var c = h.firstElementChild; return !!(c && c.getBoundingClientRect().height > 40); }
    function check() {
      if (done) return;
      var now = Date.now();
      if (now - t0 > 8000) return fire();
      if (now - t0 >= (min || 0) && painted() && now - last > 350 && document.readyState === "complete") {
        var f = document.fonts && document.fonts.status === "loading";
        if (!f || now - t0 > 2500) return fire();
      }
      setTimeout(check, 100);
    }
    function obs() { try { mo = new MutationObserver(function () { last = Date.now(); }); mo.observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {} check(); }
    if (document.body) obs(); else document.addEventListener("DOMContentLoaded", obs);
  }
  function hide(force) {
    if (waiters.length && force !== true) return;
    if (force === true) waiters.length = 0; // a readiness wait is in progress — it will hide when the page has painted
    try { sessionStorage.removeItem(CK); } catch (e) {}
    var el = document.getElementById(ID);
    if (!el) return;
    el.classList.add("out");
    el._rm = setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 360);
  }
  window.TQLoader = { show: show, hide: hide, hideWhenReady: function (min) { whenReady(hide, min); } };
  // Arriving from a page that navigated while its loader was up: continue the same loader immediately (no blank gap, no second loader)
  var cc = carried();
  if (cc) { show(cc.t, cc.s, cc.at); if (!(document.currentScript && document.currentScript.getAttribute("data-auto"))) { whenReady(hide, 500); setTimeout(function () { hide(true); }, 6000); } }
  var auto = document.currentScript && document.currentScript.getAttribute("data-auto");
  // Test pages belong to the end-to-end flow: if one is opened directly (not launched from the flow), start the flow from the beginning.
  if (auto) {
    try {
      var here = decodeURIComponent(location.pathname.split("/").pop() || "");
      var launched = sessionStorage.getItem("tqLaunchFile") || "";
      var qs = new URLSearchParams(location.search);
      if (here && launched !== here && !qs.has("standalone")) {
        var flow = sessionStorage.getItem("tqFlowFile") || "Authentication flow Sample test.dc.html";
        show("Starting your assessment", "Taking you to the beginning.", cc && cc.at);
        location.replace(encodeURI(flow));
        return;
      }
    } catch (e) {}
  }
  if (auto) {
    if (!cc) show(auto, document.currentScript.getAttribute("data-sub"));
    whenReady(hide, 450);
    setTimeout(function () { hide(true); }, 6000);
  }
})();

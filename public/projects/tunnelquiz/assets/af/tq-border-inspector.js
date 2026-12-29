(function () {
  if (window.TQBorderInspector) return;
  var on = false, ui = null, box, tip, panel, list, marks = [], timer, sig = "";
  var Z = 2147483646, PINK = "#FF2DA0";
  function hex(c) {
    var m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    var p = m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat), a = p.length > 3 ? p[3] : 1;
    if (a === 0) return null;
    var h = "#" + p.slice(0, 3).map(function (v) { return Math.round(v).toString(16).padStart(2, "0"); }).join("").toUpperCase();
    return a < 1 ? h + Math.round(a * 255).toString(16).padStart(2, "0").toUpperCase() : h;
  }
  function sides(el) {
    var cs = getComputedStyle(el), out = [];
    ["Top", "Right", "Bottom", "Left"].forEach(function (s) {
      var w = parseFloat(cs["border" + s + "Width"]), st = cs["border" + s + "Style"], h = hex(cs["border" + s + "Color"]);
      if (w > 0 && st !== "none" && st !== "hidden" && h) out.push({ s: s.toLowerCase(), w: w, st: st, h: h });
    });
    return out;
  }
  function mine(el) { return ui && ui.contains(el); }
  function el(tag, css, parent) { var e = document.createElement(tag); e.style.cssText = css; if (parent) parent.appendChild(e); return e; }
  function build() {
    ui = el("div", "position:fixed;inset:0;pointer-events:none;z-index:" + Z + ";font:600 12px/16px Manrope,system-ui,sans-serif;", document.body);
    box = el("div", "position:fixed;display:none;outline:2px solid " + PINK + ";outline-offset:1px;border-radius:2px;", ui);
    tip = el("div", "position:fixed;display:none;background:#16211E;color:#fff;padding:8px 10px;border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.25);display:none;flex-direction:column;gap:4px;max-width:280px;", ui);
    panel = el("div", "position:fixed;left:16px;bottom:16px;width:240px;max-height:60vh;display:flex;flex-direction:column;background:#fff;color:#16211E;border:1px solid #E3E6E5;border-radius:12px;box-shadow:0 12px 32px rgba(22,33,30,.16);pointer-events:auto;overflow:hidden;", ui);
    var hd = el("div", "padding:10px 12px;border-bottom:1px solid #E3E6E5;display:flex;justify-content:space-between;align-items:center;font-weight:700;", panel);
    hd.textContent = "Border colours on screen";
    list = el("div", "overflow-y:auto;padding:6px;display:flex;flex-direction:column;gap:2px;", panel);
  }
  function swatch(h, parent) { return el("span", "width:14px;height:14px;flex-shrink:0;border-radius:4px;background:" + h + ";box-shadow:inset 0 0 0 1px rgba(0,0,0,.15);", parent); }
  function clearMarks() { marks.forEach(function (m) { m.remove(); }); marks = []; }
  function markAll(h) {
    clearMarks();
    document.querySelectorAll("body *").forEach(function (e) {
      if (mine(e)) return;
      if (!sides(e).some(function (x) { return x.h === h; })) return;
      var r = e.getBoundingClientRect(); if (!r.width && !r.height) return;
      marks.push(el("div", "position:fixed;left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px;outline:2px solid " + PINK + ";outline-offset:1px;background:rgba(255,45,160,.08);border-radius:2px;", ui));
    });
  }
  function scan() {
    var map = {};
    document.querySelectorAll("body *").forEach(function (e) {
      if (mine(e)) return;
      var r = e.getBoundingClientRect(); if (!r.width && !r.height) return;
      var seen = {};
      sides(e).forEach(function (x) { if (!seen[x.h]) { seen[x.h] = 1; map[x.h] = (map[x.h] || 0) + 1; } });
    });
    var rows = Object.keys(map).sort(function (a, b) { return map[b] - map[a]; });
    var s = rows.map(function (h) { return h + map[h]; }).join();
    if (s === sig) return; sig = s;
    list.innerHTML = "";
    if (!rows.length) { el("div", "padding:8px;color:#60716B;font-weight:500;", list).textContent = "No borders on this screen."; return; }
    rows.forEach(function (h) {
      var row = el("div", "display:flex;align-items:center;gap:8px;padding:6px;border-radius:6px;cursor:default;", list);
      swatch(h, row);
      el("span", "flex:1;font-variant-numeric:tabular-nums;", row).textContent = h;
      el("span", "color:#60716B;font-weight:500;", row).textContent = map[h] + "\u00d7";
      row.onmouseenter = function () { row.style.background = "#F5F7F6"; markAll(h); };
      row.onmouseleave = function () { row.style.background = ""; clearMarks(); };
    });
  }
  function move(ev) {
    var t = ev.target;
    if (!t || mine(t)) { box.style.display = tip.style.display = "none"; return; }
    var e = t, ss = [];
    while (e && e !== document.body && !(ss = sides(e)).length) e = e.parentElement;
    if (!ss.length) { box.style.display = tip.style.display = "none"; return; }
    var r = e.getBoundingClientRect();
    box.style.cssText += ";display:block;left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px;";
    var groups = {};
    ss.forEach(function (x) { var k = x.h + "|" + x.w + "px " + x.st; (groups[k] = groups[k] || []).push(x.s); });
    tip.innerHTML = "";
    Object.keys(groups).forEach(function (k) {
      var p = k.split("|"), row = el("div", "display:flex;align-items:center;gap:8px;", tip);
      swatch(p[0], row);
      el("span", "", row).textContent = p[0];
      el("span", "color:#B9C2BE;font-weight:500;", row).textContent = p[1] + (groups[k].length < 4 ? " \u00b7 " + groups[k].join(", ") : "");
    });
    tip.style.display = "flex";
    var x = ev.clientX + 14, y = ev.clientY + 16, tw = tip.offsetWidth, th = tip.offsetHeight;
    if (x + tw > innerWidth - 8) x = ev.clientX - tw - 14;
    if (y + th > innerHeight - 8) y = ev.clientY - th - 16;
    tip.style.left = x + "px"; tip.style.top = y + "px";
  }
  function hide() { box.style.display = tip.style.display = "none"; }
  window.TQBorderInspector = function (v) {
    v = !!v; if (v === on) return; on = v;
    if (on) {
      if (!document.body) return;
      build(); sig = ""; scan(); timer = setInterval(scan, 1000);
      document.addEventListener("mousemove", move, true);
      document.addEventListener("mouseleave", hide, true);
    } else {
      clearInterval(timer); clearMarks();
      document.removeEventListener("mousemove", move, true);
      document.removeEventListener("mouseleave", hide, true);
      if (ui) ui.remove(); ui = null;
    }
  };
})();

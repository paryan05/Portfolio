import React from "react";

const PIP_CSS = "@keyframes tqPipFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5%)}}@keyframes tqPipBlob{0%,100%{border-radius:52% 48% 47% 53%/60% 57% 43% 40%}33%{border-radius:49% 51% 51% 49%/56% 61% 39% 44%}66%{border-radius:54% 46% 49% 51%/61% 54% 46% 39%}}@keyframes tqPipBounce{0%,100%{transform:translateY(0) scale(1,1)}22%{transform:translateY(0) scale(1.1,.88)}52%{transform:translateY(-18%) scale(.94,1.07)}78%{transform:translateY(0) scale(1.04,.96)}}@keyframes tqPipJump{0%,100%{transform:translateY(0) scale(1)}10%{transform:translateY(1%) scale(1.08,.9)}26%{transform:translateY(-15%) scale(.95,1.06)}44%{transform:translateY(0) scale(1)}}@keyframes tqPipSway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg) translateY(-2%)}}@keyframes tqPipNod{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(2.5%) rotate(-2deg)}60%{transform:translateY(-1%) rotate(1deg)}}@keyframes tqPipBob{0%,100%{transform:translateY(0)}25%{transform:translateY(-2%)}50%{transform:translateY(0)}75%{transform:translateY(-1.5%)}}@keyframes tqPipSink{0%,100%{transform:rotate(-6deg) translateY(3%)}50%{transform:rotate(-4deg) translateY(5%)}}@keyframes tqPipBreathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.05,.95)}}@keyframes tqPipWobble{0%,100%{transform:rotate(0)}25%{transform:rotate(-9deg) translateX(-3%)}75%{transform:rotate(9deg) translateX(3%)}}@keyframes tqPipShadowF{0%,100%{transform:scaleX(1);opacity:.55}50%{transform:scaleX(.82);opacity:.32}}@keyframes tqPipShadowB{0%,22%,78%,100%{transform:scaleX(1.06);opacity:.6}52%{transform:scaleX(.6);opacity:.2}}@keyframes tqPipSpin{to{transform:rotate(360deg)}}@keyframes tqPipWave{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(18deg)}}@keyframes tqPipShake{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}@keyframes tqPipFlap{0%,100%{transform:rotate(0)}50%{transform:rotate(-16deg)}}@keyframes tqPipFlapR{0%,100%{transform:rotate(0)}50%{transform:rotate(16deg)}}@keyframes tqPipGesture{0%,100%{transform:rotate(0)}40%{transform:rotate(-24deg)}70%{transform:rotate(-8deg)}}@keyframes tqPipTalk{0%,100%{transform:scaleY(.3)}18%{transform:scaleY(1)}36%{transform:scaleY(.45)}58%{transform:scaleY(.9)}78%{transform:scaleY(.35)}}@keyframes tqPipSparkFloat{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-16%) rotate(14deg)}}@keyframes tqPipSparkPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.24)}}@keyframes tqPipTwinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.35) rotate(45deg)}}@keyframes tqPipSparkSpin{0%{transform:rotate(0) scale(1)}50%{transform:rotate(180deg) scale(1.15)}100%{transform:rotate(360deg) scale(1)}}@keyframes tqPipRipple{0%{transform:scale(.5);opacity:.8}100%{transform:scale(2.8);opacity:0}}@keyframes tqPipZ{0%{transform:translate(0,0) scale(.5);opacity:0}25%{opacity:1}100%{transform:translate(70%,-170%) scale(1.1);opacity:0}}@keyframes tqPipPop{0%,100%{transform:scale(.6) rotate(-8deg);opacity:0}20%,70%{transform:scale(1) rotate(8deg);opacity:1}}@keyframes tqPipConf{0%{transform:translate(0,0) rotate(0) scale(.5);opacity:0}12%{opacity:1}100%{transform:translate(var(--x),var(--y)) rotate(var(--r)) scale(1);opacity:0}}@keyframes tqPipSweat{0%{transform:translateY(0) rotate(45deg);opacity:0}20%,75%{opacity:1}100%{transform:translateY(70%) rotate(45deg);opacity:0}}@keyframes tqPipBubble{from{opacity:0;transform:translateY(8px) scale(.9)}to{opacity:1;transform:none}}@keyframes tqPipWavy{0%,100%{transform:rotate(-14deg) scaleX(1)}50%{transform:rotate(14deg) scaleX(.8)}}";

/** Pip's brand palette. The mascot is an illustration, so its colours live here and not in the UI tokens. */
const PC = { ink: "#06120F", white: "#FFFFFF", mint: "#2FBF94", mintSoft: "#7FD9BE", teal: "#1FA3A0", sky: "#8FDDF0", gold: "#F6CF7E", pink: "#F2A7B6", cheek: "rgba(242,150,170,.85)", amber: "#D99A2B", deep: "#00664F", line: "#E3E6E5", text: "#16211E" };
const ABS = { position: "absolute" };
const PLAY = "var(--tq-play,running)";
const CONF_COLORS = [PC.mint, PC.sky, PC.gold, PC.pink, PC.mintSoft, PC.teal];
const MOUTHS = ["tiny", "smile", "grin", "o", "hmm", "frown", "speak", "wavy"];

/** What each mood changes from the base look. */
const MOODS = {
  idle: { look: "glance" },
  watching: { look: "pointer" },
  thinking: { body: "tqPipSway 2.8s ease-in-out infinite", shadow: "tqPipShadowF 2.8s ease-in-out infinite", lx: 0.8, ly: -0.9, eyeS: "scale(.92)", mouth: "hmm", orbit: 1, spark: "tqPipSparkSpin 1.4s linear infinite" },
  listening: { body: "tqPipNod 2.4s ease-in-out infinite", lx: 0.1, ly: -0.35, eyeS: "scale(1.06)", mouth: "tiny", ripple: 1, spark: "tqPipSparkPulse 1.6s ease-in-out infinite" },
  speaking: { body: "tqPipBob 1.6s ease-in-out infinite", mouth: "speak", armRA: "tqPipGesture 1.8s ease-in-out infinite", spark: "tqPipSparkPulse .9s ease-in-out infinite" },
  happy: { body: "tqPipBounce 1.1s cubic-bezier(.3,0,.3,1) infinite", shadow: "tqPipShadowB 1.1s cubic-bezier(.3,0,.3,1) infinite", open: 0, up: 1, upS: 1, cheeks: 1, mouth: "smile", armL: "rotate(60deg)", armR: "rotate(-60deg)", armLA: "tqPipFlapR .55s ease-in-out infinite", armRA: "tqPipFlap .55s ease-in-out infinite", spark: "tqPipTwinkle .9s ease-in-out infinite" },
  celebrate: { body: "tqPipBounce .8s cubic-bezier(.3,0,.3,1) infinite", shadow: "tqPipShadowB .8s cubic-bezier(.3,0,.3,1) infinite", open: 0, up: 1, upS: 1, cheeks: 1, mouth: "grin", armL: "rotate(128deg)", armR: "rotate(-128deg)", armLA: "tqPipShake .4s ease-in-out infinite", armRA: "tqPipShake .4s ease-in-out infinite", conf: 1, spark: "tqPipTwinkle .6s ease-in-out infinite" },
  wave: { lx: 0.25, ly: 0, mouth: "smile", cheeks: 0.6, armR: "rotate(-128deg)", armRA: "tqPipWave .8s ease-in-out infinite" },
  surprised: { body: "tqPipJump 2.2s cubic-bezier(.3,0,.3,1) infinite", eyeS: "scale(1.24)", brow: 1, browL: "translateY(-70%)", browR: "translateY(-70%)", mouth: "o", armL: "rotate(75deg)", armR: "rotate(-75deg)", bang: 1, bangA: "tqPipPop 2.2s ease-in-out infinite", spark: "tqPipSparkPulse .5s ease-in-out 2" },
  concerned: { body: "tqPipSink 3.4s ease-in-out infinite", shadow: "tqPipShadowF 3.4s ease-in-out infinite", lx: -0.4, ly: 0.7, eyeS: "scaleY(.84)", brow: 1, browL: "rotate(-16deg) translateY(30%)", browR: "rotate(16deg) translateY(30%)", mouth: "frown", armL: "rotate(12deg)", armR: "rotate(-12deg)", sweat: 1, sweatA: "tqPipSweat 2.4s ease-in infinite", sparkOp: 0.35 },
  sleepy: { body: "tqPipBreathe 4.2s ease-in-out infinite", shadow: "tqPipShadowF 4.2s ease-in-out infinite", open: 0, down: 1, mouth: "none", armL: "rotate(8deg)", armR: "rotate(-8deg)", z: 1, sparkOp: 0.25, sparkFloat: "tqPipSparkFloat 6s ease-in-out infinite" },
  dizzy: { body: "tqPipWobble 1s ease-in-out infinite", open: 0, dizzy: 1, mouth: "wavy", armLA: "tqPipShake .3s ease-in-out infinite", armRA: "tqPipShake .3s ease-in-out infinite", spark: "tqPipSparkSpin .6s linear infinite" },
};
const BASE = { body: "tqPipFloat 4s ease-in-out infinite", shadow: "tqPipShadowF 4s ease-in-out infinite", eyeS: "scale(1)", open: 1, up: 0, upS: 0.6, down: 0, dizzy: 0, brow: 0, browL: "none", browR: "none", cheeks: 0, mouth: "tiny", armL: "rotate(14deg) translateX(28%)", armR: "rotate(-14deg) translateX(-28%)", armLA: "none", armRA: "none", spark: "none", sparkFloat: "tqPipSparkFloat 3.4s ease-in-out infinite", sparkOp: 1, orbit: 0, ripple: 0, z: 0, bang: 0, bangA: "none", sweat: 0, sweatA: "none", conf: 0 };

const EYE_BALL = "radial-gradient(75% 75% at 40% 32%, #1E3F37 0%, " + PC.ink + " 70%)";
const BODY_BG = "radial-gradient(130% 100% at 30% 0%, #FFFFFF 0%, #F4FBF8 26%, rgba(244,251,248,0) 56%), radial-gradient(60% 55% at 20% 80%, #2FBF94 0%, rgba(47,191,148,0) 70%), radial-gradient(56% 50% at 58% 84%, #1FA3A0 0%, rgba(31,163,160,0) 70%), radial-gradient(50% 50% at 92% 46%, #8FDDF0 0%, rgba(143,221,240,0) 70%), radial-gradient(42% 30% at 44% 104%, #F6CF7E 0%, rgba(246,207,126,0) 75%), linear-gradient(180deg, #F2FBF7, #BFE9DA)";
const TONGUE = { ...ABS, left: "22%", right: "22%", bottom: "-30%", height: "70%", borderRadius: "50%", background: PC.pink };

/** Pip, the TunnelQuiz AI mascot. Twelve moods, a speech bubble, eyes that follow the pointer, blinking, poke reactions and a nap after nine idle seconds. */
export class Pip extends React.Component {
  state = { burst: null, sleeping: false, hover: false };
  el = {};
  setRef = (k) => (el) => { this.el[k] = el; };
  rootRef = this.setRef("root"); leanRef = this.setRef("lean"); squishRef = this.setRef("squish"); faceRef = this.setRef("face");
  eyeLRef = this.setRef("eyeL"); eyeRRef = this.setRef("eyeR"); blinkLRef = this.setRef("blinkL"); blinkRRef = this.setRef("blinkR");
  componentDidMount() {
    this.reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.cur = { x: 0, y: 0 }; this.tgt = { x: 0, y: 0 };
    this.lastMove = Date.now();
    this.onMove = (e) => {
      this.lastMove = Date.now(); this.px = e.clientX; this.py = e.clientY;
      if (this.state.sleeping) this.wake();
      if (this.lookMode() === "pointer") this.aimPointer();
    };
    window.addEventListener("pointermove", this.onMove, { passive: true });
    this.blinkLoop(); this.glanceLoop();
    this.idleT = setInterval(() => {
      if (this.props.alive && !this.state.sleeping && !this.state.burst && Date.now() - this.lastMove > 9000) this.setState({ sleeping: true });
    }, 1000);
    this.aimMood();
  }
  componentDidUpdate(pp, ps) {
    if (pp.mood !== this.props.mood || ps.burst !== this.state.burst || ps.sleeping !== this.state.sleeping || pp.follow !== this.props.follow) this.aimMood();
  }
  componentWillUnmount() {
    window.removeEventListener("pointermove", this.onMove);
    clearTimeout(this.bT); clearTimeout(this.gT); clearTimeout(this.burstT); clearTimeout(this.sqT); clearInterval(this.idleT);
    if (this.raf) cancelAnimationFrame(this.raf);
  }
  still() { return this.reduce || this.props.motion === false; }
  mood() { return this.state.burst || (this.state.sleeping ? "sleepy" : (this.props.mood || "idle")); }
  lookMode() {
    const m = this.mood(), t = MOODS[m] || {};
    if (this.props.follow === true && (m === "idle" || m === "wave" || m === "speaking")) return "pointer";
    return t.look || "fixed";
  }
  aimMood() {
    const mode = this.lookMode(), t = MOODS[this.mood()] || {};
    if (mode === "pointer" && this.px != null) return this.aimPointer();
    if (mode === "fixed") { this.tgt = { x: t.lx || 0, y: t.ly || 0 }; this.run(); }
    if (mode === "glance") { this.tgt = { x: 0, y: 0 }; this.run(); }
  }
  aimPointer() {
    const r = this.el.root && this.el.root.getBoundingClientRect();
    if (!r) return;
    const dx = this.px - (r.left + r.width / 2), dy = this.py - (r.top + r.height * 0.42);
    const k = Math.max(r.width * 1.6, 220);
    this.tgt = { x: Math.max(-1, Math.min(1, dx / k)), y: Math.max(-1, Math.min(1, dy / k)) };
    this.run();
  }
  run() {
    if (this.raf) return;
    const step = () => {
      const c = this.cur, t = this.tgt, e = this.el;
      const f = this.still() ? 1 : 0.16;
      c.x += (t.x - c.x) * f; c.y += (t.y - c.y) * f;
      const eye = "translate(" + (c.x * 24).toFixed(2) + "%," + (c.y * 16).toFixed(2) + "%)";
      if (e.eyeL) e.eyeL.style.transform = eye;
      if (e.eyeR) e.eyeR.style.transform = eye;
      if (e.face) e.face.style.transform = "translate(" + (c.x * 4).toFixed(2) + "%," + (c.y * 3).toFixed(2) + "%)";
      if (e.lean) e.lean.style.transform = "translateX(" + (c.x * 2).toFixed(2) + "%) rotate(" + (c.x * 4).toFixed(2) + "deg)";
      if (Math.abs(t.x - c.x) + Math.abs(t.y - c.y) > 0.002) this.raf = requestAnimationFrame(step); else this.raf = 0;
    };
    this.raf = requestAnimationFrame(step);
  }
  blinkLoop() {
    this.bT = setTimeout(() => {
      const t = MOODS[this.mood()] || {};
      if (!this.still() && t.open !== 0 && t.dizzy !== 1) {
        this.blink();
        if (Math.random() < 0.2) setTimeout(() => this.blink(), 190);
      }
      this.blinkLoop();
    }, 2200 + Math.random() * 3600);
  }
  blink() {
    const { blinkL, blinkR } = this.el;
    [blinkL, blinkR].forEach((b) => { if (b) b.style.transform = "scaleY(.08)"; });
    setTimeout(() => [blinkL, blinkR].forEach((b) => { if (b) b.style.transform = ""; }), 90);
  }
  glanceLoop() {
    this.gT = setTimeout(() => {
      if (this.lookMode() === "glance" && !this.still()) {
        const r = Math.random();
        this.tgt = r < 0.35 ? { x: 0, y: 0 } : { x: (Math.random() * 2 - 1) * 0.9, y: (Math.random() * 2 - 1) * 0.6 };
        this.run();
      }
      this.glanceLoop();
    }, 1400 + Math.random() * 2400);
  }
  squish(tf, fast) {
    const q = this.el.squish; if (!q || this.still()) return;
    q.style.transition = fast ? "transform .12s ease-out" : "transform .7s cubic-bezier(.3,1.9,.4,1)";
    q.style.transform = tf;
  }
  doBurst(m, ms) {
    clearTimeout(this.burstT);
    this.setState({ burst: m });
    this.burstT = setTimeout(() => this.setState({ burst: null }), ms);
  }
  wake() { this.setState({ sleeping: false }); this.doBurst("surprised", 1000); }
  interactive() { return this.props.interactive !== false; }
  down = () => {
    if (!this.interactive()) return;
    this.squish("scale(1.14,.82)", true);
    clearTimeout(this.sqT);
    this.sqT = setTimeout(() => this.squish(this.state.hover ? "scale(1.04)" : "", false), 140);
    const now = Date.now();
    this.pokes = (this.pokes || []).filter((t) => now - t < 2500).concat(now);
    this.lastMove = now;
    if (this.state.sleeping) return this.wake();
    if (this.pokes.length >= 5) { this.pokes = []; this.doBurst("dizzy", 2600); }
    else if (this.state.burst !== "dizzy") this.doBurst(this.props.mood === "happy" ? "celebrate" : "happy", 1400);
  };
  up = () => { if (this.interactive()) this.squish(this.state.hover ? "scale(1.04)" : "", false); };
  enter = () => { if (!this.interactive()) return; this.setState({ hover: true }); this.squish("scale(1.04)", false); };
  leave = () => { if (!this.interactive()) return; this.setState({ hover: false }); this.squish("", false); };
  render() {
    const s = Math.max(16, Number(this.props.size) || 120);
    const m = this.mood();
    const raw = Object.assign({}, BASE, MOODS[m] || {});
    if (this.state.hover && m !== "sleepy" && m !== "dizzy" && raw.open === 1 && raw.eyeS === "scale(1)") raw.eyeS = "scale(1.08)";
    const L = {};
    Object.keys(raw).forEach((k) => { L[k] = typeof raw[k] === "number" ? (raw[k] === 0 ? "0.001" : String(raw[k])) : raw[k]; });
    const mo = {}, moS = {};
    MOUTHS.forEach((k) => { mo[k] = raw.mouth === k ? "1" : "0.001"; moS[k] = raw.mouth === k ? "1" : "0.4"; });
    const p = (n) => Math.max(0.5, Math.round(s * n) / 100);
    const say = this.props.say || "";
    const confetti = s >= 56 ? Array.from({ length: 14 }, (_, i) => {
      const a = (-160 + (i / 13) * 140) * Math.PI / 180, d = s * (0.55 + (i % 3) * 0.14);
      return { x: Math.round(Math.cos(a) * d) + "px", y: Math.round(Math.sin(a) * d + s * 0.35) + "px", r: (i % 2 ? 1 : -1) * (200 + i * 30) + "deg", w: Math.max(3, Math.round(s * (i % 3 ? 0.035 : 0.05))), h: Math.max(3, Math.round(s * (i % 3 ? 0.06 : 0.05))), br: i % 3 ? "2px" : "50%", bg: CONF_COLORS[i % CONF_COLORS.length], d: (-(i % 5) * 0.28).toFixed(2) + "s" };
    }) : [];
    const detail = s >= 56;
    const rim = Math.max(1.2, Math.round(s * 0.014 * 10) / 10), rimS = Math.max(1, Math.round(s * 0.01 * 10) / 10);
    const ink = Math.max(1.5, Math.round(s * 0.03 * 10) / 10), inkS = Math.max(1.5, Math.round(s * 0.024 * 10) / 10);
    const arcH = Math.round(s * 0.14);
    const dot = Math.max(4, Math.round(s * 0.055)), dotH = Math.max(2, Math.round(s * 0.0275));
    const zA = Math.round(s * 0.13), zB = Math.round(s * 0.1), bang = Math.round(s * 0.2);
    const play = { animationPlayState: PLAY };
    const eyeBox = (left, top, rot, side) => (
      <div style={{ ...ABS, left, top, width: "19%", height: "28%", transform: "rotate(" + rot + "deg)" }}>
        <div ref={side === "L" ? this.eyeLRef : this.eyeRRef} style={{ ...ABS, inset: 0 }}>
          <span style={{ ...ABS, left: "-4%", right: "-4%", top: "-24%", height: ink, borderRadius: "var(--radius-full)", background: PC.ink, opacity: L.brow, transform: side === "L" ? L.browL : L.browR, transition: "opacity .25s ease, transform .35s cubic-bezier(.3,1.5,.5,1)" }} />
          <div style={{ ...ABS, inset: 0, opacity: L.open, transform: L.eyeS, transition: "opacity .18s ease, transform .4s cubic-bezier(.3,1.6,.5,1)" }}>
            <div ref={side === "L" ? this.blinkLRef : this.blinkRRef} style={{ ...ABS, inset: 0, transition: "transform 70ms ease" }}>
              <div style={{ ...ABS, inset: 0, borderRadius: "50%", background: EYE_BALL, boxShadow: "0 0 0 " + rim + "px " + PC.white + ", inset 0 -" + p(1) + "px " + p(2) + "px rgba(127,217,190,.4)" }}>
                <span style={{ ...ABS, top: "14%", right: "16%", width: "30%", height: "21%", borderRadius: "50%", background: PC.white }} />
                <span style={{ ...ABS, bottom: "20%", left: "22%", width: "12%", height: "9%", borderRadius: "50%", background: "rgba(255,255,255,.6)" }} />
              </div>
            </div>
          </div>
          <span style={{ ...ABS, left: "-8%", right: "-8%", top: "22%", height: arcH, borderRadius: "50%", border: ink + "px solid transparent", borderTopColor: PC.ink, opacity: L.up, transform: "scale(" + L.upS + ")", transition: "opacity .18s ease, transform .4s cubic-bezier(.3,1.6,.5,1)" }} />
          <span style={{ ...ABS, left: "-8%", right: "-8%", top: "4%", height: arcH, borderRadius: "50%", border: ink + "px solid transparent", borderBottomColor: PC.ink, opacity: L.down, transition: "opacity .3s ease" }} />
          <span style={{ ...ABS, left: 0, right: 0, top: "14%", height: arcH, borderRadius: "50%", border: ink + "px solid " + PC.ink, [side === "L" ? "borderRightColor" : "borderLeftColor"]: "transparent", opacity: L.dizzy, animation: "tqPipSpin .7s linear infinite" + (side === "L" ? "" : " reverse"), ...play }} />
        </div>
      </div>
    );
    const arm = (side) => {
      const left = side === "L";
      return (
        <div aria-hidden="true" style={{ ...ABS, [left ? "left" : "right"]: "-6%", top: "48%", width: "19%", height: "30%", transformOrigin: left ? "78% 14%" : "22% 14%", transform: left ? L.armL : L.armR, transition: "transform .5s cubic-bezier(.3,1.5,.5,1)" }}>
          <span style={{ ...ABS, inset: 0, transformOrigin: left ? "78% 14%" : "22% 14%", borderRadius: "var(--radius-full)", background: left ? "linear-gradient(180deg, #F2FBF7 0%, #8FDDC6 55%, #22A88E 100%)" : "linear-gradient(180deg, #F2FBF7 0%, #9EDDEB 55%, #1FA3A0 100%)", boxShadow: "0 0 0 " + rim + "px " + PC.white + ", inset 0 -" + p(2) + "px " + p(3) + "px rgba(0,90,70,.25)", animation: left ? L.armLA : L.armRA, ...play }} />
        </div>
      );
    };
    const orb = (delay, color, glow, op) => (
      <span style={{ ...ABS, inset: 0, animation: "tqPipSpin 2.2s cubic-bezier(.5,.1,.5,.9) " + delay + " infinite", ...play }}><span style={{ ...ABS, top: 0, left: "50%", width: dot, height: dot, marginLeft: -dotH, borderRadius: "50%", background: color, boxShadow: "0 0 " + p(6) + "px " + glow, ...(op ? { opacity: op } : {}) }} /></span>
    );
    const zz = (size, delay) => <span style={{ ...ABS, left: 0, bottom: 0, fontSize: size, lineHeight: 1, animation: "tqPipZ 3s ease-out " + delay + " infinite", ...play }}>z</span>;
    return (
      <div ref={this.rootRef} role="img" aria-label={this.props.label || "Pip, the TunnelQuiz mascot, " + m} onPointerDown={this.down} onPointerUp={this.up} onPointerEnter={this.enter} onPointerLeave={this.leave} style={{ "--tq-play": this.props.motion === false ? "paused" : "inherit", position: "relative", width: s, height: s, flexShrink: 0, cursor: this.interactive() ? "pointer" : "default", WebkitTapHighlightColor: "transparent", userSelect: "none", touchAction: "manipulation", ...this.props.style }}>
        <style>{PIP_CSS}</style>
        {say && (
          <div style={{ ...ABS, left: "50%", bottom: "100%", zIndex: 5, transform: "translateX(-50%)", paddingBottom: "var(--space-12)", pointerEvents: "none" }}>
            <div style={{ position: "relative", width: "max-content", maxWidth: "var(--width-240)", padding: "var(--space-8) var(--space-12)", borderRadius: "var(--radius-xl)", background: PC.white, border: "var(--border-width-1) solid " + PC.line, boxShadow: "0 10px 24px -12px rgba(6,18,15,.35)", font: "600 var(--fs-sm)/var(--lh-sm) var(--font-sans)", color: PC.text, textAlign: "center", textWrap: "balance", animation: "tqPipBubble .35s cubic-bezier(.2,1.4,.4,1) both" }}>{say}<span style={{ ...ABS, left: "50%", bottom: "calc(var(--space-6) * -1)", width: "var(--space-12)", height: "var(--space-12)", marginLeft: "calc(var(--space-6) * -1)", background: PC.white, borderRight: "var(--border-width-1) solid " + PC.line, borderBottom: "var(--border-width-1) solid " + PC.line, transform: "rotate(45deg)" }} /></div>
          </div>
        )}
        <span aria-hidden="true" style={{ ...ABS, left: "22%", right: "22%", bottom: "3%", height: "7%", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(0,77,60,.42), rgba(0,77,60,0))", animation: L.shadow, ...play }} />
        <div style={{ ...ABS, inset: "13% 11% 12%", transformOrigin: "50% 100%", animation: L.body, ...play }}>
          <div ref={this.leanRef} style={{ ...ABS, inset: 0, transformOrigin: "50% 100%" }}>
            <div ref={this.squishRef} style={{ ...ABS, inset: 0, transformOrigin: "50% 100%" }}>
              {detail && arm("L")}
              {detail && arm("R")}
              <div style={{ ...ABS, inset: 0, overflow: "hidden", isolation: "isolate", animation: "tqPipBlob 10s ease-in-out infinite", ...play, background: BODY_BG, boxShadow: "0 0 0 " + rim + "px " + PC.white + ", inset 0 -" + p(5) + "px " + p(10) + "px rgba(0,90,70,.26), inset 0 " + p(3) + "px " + p(5) + "px rgba(255,255,255,.95), 0 " + p(8) + "px " + p(18) + "px -" + p(5) + "px rgba(0,90,70,.5), 0 0 " + p(20) + "px rgba(127,217,190,.35)" }}>
                <span aria-hidden="true" style={{ ...ABS, inset: "-35%", zIndex: -1, background: "conic-gradient(from 0deg, rgba(127,217,190,0), rgba(143,221,240,.65), rgba(246,207,126,.5), rgba(47,191,148,.65), rgba(127,217,190,0))", filter: "blur(" + p(8) + "px)", WebkitMaskImage: "linear-gradient(180deg, transparent 38%, #000 78%)", maskImage: "linear-gradient(180deg, transparent 38%, #000 78%)", animation: "tqPipSpin 14s linear infinite", ...play }} />
                <span aria-hidden="true" style={{ ...ABS, left: "14%", top: "6%", width: "36%", height: "16%", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,255,255,.95), rgba(255,255,255,0))", transform: "rotate(-20deg)" }} />
                <span aria-hidden="true" style={{ ...ABS, left: "20%", top: "12%", width: "6%", height: "4%", borderRadius: "50%", background: PC.white, transform: "rotate(-20deg)" }} />
                <div ref={this.faceRef} style={{ ...ABS, inset: 0 }}>
                  {eyeBox("24%", "24%", -8, "L")}
                  {eyeBox("55%", "18%", -5, "R")}
                  <span aria-hidden="true" style={{ ...ABS, left: "15%", top: "53%", width: "16%", height: "9%", borderRadius: "50%", background: "radial-gradient(closest-side, " + PC.cheek + ", rgba(242,150,170,0))", opacity: L.cheeks, transition: "opacity .3s ease" }} />
                  <span aria-hidden="true" style={{ ...ABS, left: "67%", top: "47%", width: "16%", height: "9%", borderRadius: "50%", background: "radial-gradient(closest-side, " + PC.cheek + ", rgba(242,150,170,0))", opacity: L.cheeks, transition: "opacity .3s ease" }} />
                  <span aria-hidden="true" style={{ ...ABS, left: "44%", top: "57%", width: "11%", height: "5%", border: inkS + "px solid " + PC.ink, borderTop: "none", borderRadius: "0 0 50% 50% / 0 0 100% 100%", opacity: mo.tiny, transition: "opacity .2s ease" }} />
                  <span aria-hidden="true" style={{ ...ABS, left: "41%", top: "56%", width: "17%", height: "10%", borderRadius: "0 0 var(--radius-full) var(--radius-full)", background: PC.ink, overflow: "hidden", opacity: mo.smile, transform: "scale(" + moS.smile + ")", transformOrigin: "50% 0", transition: "opacity .18s ease, transform .4s cubic-bezier(.3,1.6,.5,1)" }}><span style={TONGUE} /></span>
                  <span aria-hidden="true" style={{ ...ABS, left: "37%", top: "55%", width: "25%", height: "13%", borderRadius: "8% 8% var(--radius-full) var(--radius-full)", background: PC.ink, overflow: "hidden", opacity: mo.grin, transform: "scale(" + moS.grin + ")", transformOrigin: "50% 0", transition: "opacity .18s ease, transform .4s cubic-bezier(.3,1.6,.5,1)" }}><span style={{ ...TONGUE, left: "20%", right: "20%" }} /></span>
                  <span aria-hidden="true" style={{ ...ABS, left: "45%", top: "56%", width: "8%", height: "11%", borderRadius: "50%", background: PC.ink, opacity: mo.o, transform: "scale(" + moS.o + ")", transition: "opacity .18s ease, transform .4s cubic-bezier(.3,1.6,.5,1)" }} />
                  <span aria-hidden="true" style={{ ...ABS, left: "48%", top: "58%", width: "8%", height: inkS, borderRadius: "var(--radius-full)", background: PC.ink, transform: "rotate(-12deg)", opacity: mo.hmm, transition: "opacity .2s ease" }} />
                  <span aria-hidden="true" style={{ ...ABS, left: "43%", top: "59%", width: "13%", height: "6%", border: inkS + "px solid " + PC.ink, borderBottom: "none", borderRadius: "50% 50% 0 0 / 100% 100% 0 0", opacity: mo.frown, transition: "opacity .2s ease" }} />
                  <span aria-hidden="true" style={{ ...ABS, left: "43%", top: "55%", width: "13%", height: "10%", borderRadius: "45%", background: PC.ink, overflow: "hidden", transformOrigin: "50% 30%", opacity: mo.speak, animation: "tqPipTalk .9s ease-in-out infinite", ...play, transition: "opacity .2s ease" }}><span style={{ ...TONGUE, left: "20%", right: "20%" }} /></span>
                  <span aria-hidden="true" style={{ ...ABS, left: "44%", top: "58%", width: "12%", height: inkS, borderRadius: "var(--radius-full)", background: PC.ink, opacity: mo.wavy, animation: "tqPipWavy .5s ease-in-out infinite", ...play, transition: "opacity .2s ease" }} />
                </div>
              </div>
              <span aria-hidden="true" style={{ ...ABS, right: "6%", top: "10%", width: "8%", height: "11%", borderRadius: "50% 0 50% 50%", background: "linear-gradient(135deg, #DDF4FB, #8FDDF0)", boxShadow: "0 0 0 " + rimS + "px " + PC.white, opacity: L.sweat, animation: L.sweatA, ...play }} />
              {detail && (
                <>
                  <div aria-hidden="true" style={{ ...ABS, left: "60%", top: "-26%", width: "19%", height: "19%", opacity: L.sparkOp, transition: "opacity .4s ease", filter: "drop-shadow(0 0 " + p(3) + "px rgba(127,217,190,.95)) drop-shadow(0 0 " + p(1) + "px rgba(255,255,255,.9))" }}>
                    <span style={{ ...ABS, inset: 0, borderRadius: "50%", border: rimS + "px solid rgba(127,217,190,.8)", opacity: L.ripple, animation: "tqPipRipple 1.6s ease-out infinite", ...play }} />
                    <span style={{ ...ABS, inset: 0, borderRadius: "50%", border: rimS + "px solid rgba(143,221,240,.7)", opacity: L.ripple, animation: "tqPipRipple 1.6s ease-out .8s infinite", ...play }} />
                    <div style={{ ...ABS, inset: 0, animation: L.sparkFloat, ...play }}>
                      <span style={{ ...ABS, inset: 0, background: "linear-gradient(135deg, #B8F0DC 0%, #7FD9BE 30%, #8FDDF0 65%, #F6CF7E 100%)", clipPath: "polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%)", animation: L.spark, ...play }} />
                    </div>
                  </div>
                  <div aria-hidden="true" style={{ ...ABS, inset: "-18%", pointerEvents: "none", opacity: L.orbit, transition: "opacity .3s ease" }}>
                    {orb("0s", PC.mint, PC.mintSoft)}
                    {orb("-.25s", PC.sky, PC.sky, 0.85)}
                    {orb("-.5s", PC.gold, PC.gold, 0.75)}
                  </div>
                  <div aria-hidden="true" style={{ ...ABS, right: "-8%", top: "-16%", width: "30%", height: "30%", pointerEvents: "none", opacity: L.z, transition: "opacity .3s ease", fontFamily: "var(--font-sans)", fontWeight: 800, color: PC.deep }}>
                    {zz(zA, "0s")}{zz(zB, "1s")}{zz(zA, "2s")}
                  </div>
                  <span aria-hidden="true" style={{ ...ABS, left: "4%", top: "-18%", fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: bang, lineHeight: 1, color: PC.amber, opacity: L.bang, animation: L.bangA, ...play }}>!</span>
                  <div aria-hidden="true" style={{ ...ABS, left: "50%", top: "10%", width: 0, height: 0, opacity: L.conf, transition: "opacity .2s ease" }}>
                    {confetti.map((c, i) => <span key={i} style={{ "--x": c.x, "--y": c.y, "--r": c.r, ...ABS, left: 0, top: 0, width: c.w, height: c.h, borderRadius: c.br, background: c.bg, animation: "tqPipConf 1.5s cubic-bezier(.2,.7,.3,1) " + c.d + " infinite", ...play }} />)}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
}

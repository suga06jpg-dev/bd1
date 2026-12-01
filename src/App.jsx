import React, { useEffect, useMemo, useRef, useState } from "react";
import { config as C } from "./assets.config.js";

const STAGES = ["intro","love","tree","roses","from","polaroids","door","gallery","puzzle","letter"];
const AUTO = { love: 4200, tree: 4500, roses: 3500, from: 4000, polaroids: 18500 };

export default function App() {
  const [i, setI] = useState(0);
  const s = STAGES[i];
  const next = () => setI(v => Math.min(v + 1, STAGES.length - 1));
  useEffect(() => { if (AUTO[s]) { const t = setTimeout(next, AUTO[s]); return () => clearTimeout(t); } }, [s]);

  // Background music: always on (no mute button). Starts on the first tap (the arrow shot),
  // pauses ONLY while the voice note plays, then comes back.
  const music = useRef(null), started = useRef(false), voiceOn = useRef(false);
  const startMusic = () => { started.current = true; const a = music.current; if (a && !voiceOn.current) { a.volume = 0.8; a.play().catch(() => {}); } };
  useEffect(() => {
    const on = () => { voiceOn.current = true; music.current?.pause(); };
    const off = () => { voiceOn.current = false; if (started.current) music.current?.play().catch(() => {}); };
    const kick = () => { const a = music.current; if (started.current && !voiceOn.current && a && a.paused) a.play().catch(() => {}); };
    window.addEventListener("voice-play", on); window.addEventListener("voice-stop", off); window.addEventListener("pointerdown", kick);
    return () => { window.removeEventListener("voice-play", on); window.removeEventListener("voice-stop", off); window.removeEventListener("pointerdown", kick); };
  }, []);

  return (
    <>
      <audio ref={music} src={C.music} loop preload="auto" />
      <div className={"stage st-" + s} key={s}>
        {s === "intro" && <Intro onShoot={startMusic} onGo={next} />}
        {s === "love" && <Love />}
        {s === "tree" && <Tree />}
        {s === "roses" && <Roses />}
        {s === "from" && <From />}
        {s === "polaroids" && <Polaroids />}
        {s === "door" && <Door onGo={next} />}
        {s === "gallery" && <Gallery onDone={next} />}
        {s === "puzzle" && <Puzzle onDone={next} />}
        {s === "letter" && <Letter />}
      </div>
    </>
  );
}

function Intro({ onShoot, onGo }) {
  const arena = useRef(null), arrow = useRef(null), heart = useRef(null), drag = useRef(null);
  const [pull, setPull] = useState(0);
  const [phase, setPhase] = useState("aim"); // aim -> flying -> hit
  const [fly, setFly] = useState(0);
  const MAX = 46;
  const down = e => { if (phase !== "aim") return; e.currentTarget.setPointerCapture?.(e.pointerId); drag.current = e.clientY; };
  const move = e => { if (drag.current === null || phase !== "aim") return; setPull(Math.max(0, Math.min(MAX, e.clientY - drag.current))); };
  const shoot = () => {
    if (phase !== "aim") return;
    drag.current = null;
    onShoot && onShoot(); // start the music inside the user gesture
    const ar = arrow.current.getBoundingClientRect(), hr = heart.current.getBoundingClientRect();
    const dist = ar.top - (hr.top + hr.height * 0.4);
    setFly(-dist); setPull(0); setPhase("flying");
    setTimeout(() => setPhase("hit"), 520);
    setTimeout(onGo, 2000);
  };
  const burst = useMemo(() => Array.from({ length: 16 }, (_, k) => { const an = (k / 16) * Math.PI * 2; return { x: Math.cos(an) * (90 + (k % 3) * 30), y: Math.sin(an) * (90 + (k % 3) * 30), e: ["💖","💗","💕","🩷"][k % 4] }; }), []);
  const tf = phase === "aim" ? `translateX(-50%) translateY(${pull}px)` : `translateX(-50%) translateY(${fly}px)`;
  return (
    <div className="center">
      <p className="small">Cupid's little game 💘</p>
      <div className="arena" ref={arena} onPointerDown={down} onPointerMove={move} onPointerUp={shoot} onPointerCancel={shoot}>
        <div ref={heart} className={"target " + (phase === "hit" ? "burst" : "")}>💖</div>
        {phase === "hit" && burst.map((b, k) => <span key={k} className="spark" style={{ "--x": b.x + "px", "--y": b.y + "px" }}>{b.e}</span>)}
        <div ref={arrow} className={"arrow " + phase} style={{ transform: tf }}>
          <div className="ahead">❤️</div><div className="shaft" /><div className="fletch"><i /><i /></div>
        </div>
        <svg className="bow" viewBox="0 0 220 110" aria-label="bow">
          <path d="M12 70 Q110 -30 208 70" fill="none" stroke="#8a4b2a" strokeWidth="7" strokeLinecap="round" />
          <path d={`M12 70 L110 ${70 + pull} L208 70`} fill="none" stroke="#c2185b" strokeWidth="2" style={{ transition: pull ? "none" : "d .15s" }} />
          <circle cx="110" cy="27" r="6" fill="#e0a21b" />
        </svg>
      </div>
      <p className="hand">{phase === "aim" ? "pull the bow down & let go to shoot the heart 🏹" : phase === "hit" ? "you got me 💘" : "…"}</p>
    </div>
  );
}
function Love() {
  return <div className="center"><p className="small">this one is for you…</p><h1 className="script huge">I Love You</h1><div className="line" /><p className="small">to the best thing that ever happened to me</p></div>;
}
function Tree() {
  const hearts = useMemo(() => {
    const out = [];
    while (out.length < 150) {
      const x = Math.random() * 3 - 1.5, y = Math.random() * 3 - 1.5;
      if (Math.pow(x*x + y*y - 1, 3) - x*x*y*y*y <= 0) out.push({ x, y, d: Math.random() * 2.5, e: ["💗","💖","🩷","💕"][out.length % 4] });
    }
    return out;
  }, []);
  return (
    <div className="center">
      <div className="tree">{hearts.map((h, k) => <span key={k} className="th" style={{ left: 50 + h.x * 30 + "%", top: 42 - h.y * 28 + "%", animationDelay: h.d + "s" }}>{h.e}</span>)}<div className="trunk" /></div>
      <div className="tag"><small>made for you, by hand</small><b>I love you</b><small>and every ordinary day with you</small></div>
    </div>
  );
}
function Roses() {
  return <div className="roses">{Array.from({ length: 140 }, (_, k) => <span key={k} style={{ animationDelay: (k % 14) * 0.12 + "s" }}>{["🌹","🌸","🌷","🤍"][k % 4]}</span>)}</div>;
}
function From() {
  return <div className="center"><h1 className="script big red">From me to you.</h1><p className="serif">This is how much I love you.</p><p className="hand">🧑‍🤝‍🧑 {C.fromName} 💞 {C.herName}</p></div>;
}
function Polaroids() {
  const rot = [-6, 4, -3, 6, -5, 3, -4, 5, -2, 4];
  const [ph, setPh] = useState(0); // 0 photos drop -> 1 happy birthday -> 2 window / first crush
  useEffect(() => {
    const a = setTimeout(() => setPh(1), 4300), b = setTimeout(() => setPh(2), 10800);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  const last = C.polaroids[C.polaroids.length - 1];
  const floaters = useMemo(() => Array.from({ length: 14 }, (_, k) => ({ l: (k * 7.3 + 3) % 96, d: (k % 7) * 0.7, e: ["💖","✨","💗","🎀","💕","🌸","🥰"][k % 7] })), []);
  return (
    <>
      <div className="polawrap">{C.polaroids.map((p, k) => (
        <figure key={k} className={"pola" + (ph === 2 && k === C.polaroids.length - 1 ? " lit" : "")} style={{ "--r": rot[k] + "deg", animationDelay: k * 0.3 + "s" }}><img src={p.src} alt="memory" /></figure>))}</div>
      {ph >= 1 && <div className={"pmsg " + (ph === 1 ? "m1" : "m2")} key={ph}>
        {floaters.map((f, k) => <span key={k} className="fl" style={{ left: f.l + "%", animationDelay: f.d + "s" }}>{f.e}</span>)}
        {ph === 1 ? <div className="mbox">
          <p className="mtop">🎂 🎉 🎁</p>
          <h1 className="script mhb">Happy Birthday Honeyyyyy 💖</h1>
          <p className="msub">a small gift from your <b>Suga</b> 🎁🥰✨</p>
        </div> : <div className="mbox">
          <p className="msub">you should know… 🥹💭</p>
          <p className="mq">this last pic of you sitting by your window 🪟<br />the moment I got my <b>first crush</b> on you 💘😍</p>
          <figure className="pola spot"><img src={last.src} alt="by the window" /></figure>
          <p className="mtop">💕 🌷 💕</p>
        </div>}
      </div>}
    </>
  );
}
function Door({ onGo }) {
  return <div className="center dark"><p className="small gold">a museum of us</p><h2 className="serif">{C.fromName} built you a <i className="gold">museum.</i></h2><p className="small">Three rooms. Open them in order.</p>
    <button className="door" onClick={onGo}><span className="knob" /></button><p className="hand">tap the door</p></div>;
}
// Room 1: a museum window. Photos hang from one long thread (tiny clothes-pegs) and drift past, one after another.
function Gallery({ onDone }) {
  const [open, setOpen] = useState(null);
  const dur = C.photos.length * 5.5;
  const pass = copy => C.photos.map((p, n) => (
    <div className="hang" key={copy + n} aria-hidden={copy ? true : undefined}>
      <svg className="thread" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 4 Q50 36 100 4" vectorEffect="non-scaling-stroke" /></svg>
      <figure className="hung" style={{ animationDelay: -(n * 0.9) + "s" }} onClick={() => setOpen(p)}>
        <i className="peg" /><img src={p.src} alt={p.cap} /><figcaption>{p.cap}</figcaption>
      </figure>
    </div>));
  return (
    <div className="room wide"><small className="tagline">ROOM 1 · THE WINDOW OF US</small><h2 className="serif">Our <span className="gold">photos</span></h2>
      <div className="window">
        <span className="nail l" /><span className="nail r" />
        <div className="sky"><span className="cloud c1" /><span className="cloud c2" /><span className="cloud c3" /></div>
        <div className="enter"><div className="track" style={{ animationDuration: dur + "s" }}>{pass("a")}{pass("b")}</div></div>
        <div className="curtain l" /><div className="curtain r" />
        <div className="sill">🪴 💐 🕯️</div>
      </div>
      <p className="small">tap any photo to see it big 💗</p>
      <button className="btn" onClick={onDone}>Next room →</button>
      {open && <div className="lightbox" onClick={() => setOpen(null)}><img src={open.src} alt={open.cap} /></div>}
    </div>
  );
}
function Puzzle({ onDone }) {
  const [ratio, setRatio] = useState(0.5);
  const [tiles, setTiles] = useState(() => shuffle());
  const [sel, setSel] = useState(null);
  const solved = tiles.every((t, n) => t === n);
  useEffect(() => { const im = new Image(); im.onload = () => setRatio(im.naturalWidth / im.naturalHeight); im.src = C.puzzle; }, []);
  const click = n => {
    if (solved) return;
    if (sel === null) return setSel(n);
    const t = [...tiles]; [t[sel], t[n]] = [t[n], t[sel]]; setTiles(t); setSel(null);
  };
  return (
    <div className="room"><small className="tagline">ROOM 2 · THE RESTORATION</small><h2 className="serif">This photo fell <span className="gold">apart.</span></h2><p className="small">Tap two pieces to swap them.</p>
      <div className="puzzle" style={{ aspectRatio: ratio }}>
        {tiles.map((t, n) => (
          <div key={n} className={"tile" + (sel === n ? " sel" : "")} onClick={() => click(n)}
            style={{ backgroundImage: `url(${C.puzzle})`, backgroundSize: "300% 300%", backgroundPosition: `${(t % 3) * 50}% ${Math.floor(t / 3) * 50}%`, gap: solved ? 0 : undefined }} />))}
      </div>
      {solved ? <><p className="hand">Restored 💖</p><button className="btn" onClick={onDone}>Open the last room →</button></> : <button className="ghost" onClick={() => setTiles(shuffle())}>Shuffle again</button>}
    </div>
  );
}
function shuffle() {
  let t; do { t = [...Array(9).keys()]; for (let n = 8; n > 0; n--) { const r = Math.floor(Math.random() * (n + 1)); [t[n], t[r]] = [t[r], t[n]]; } } while (t.every((v, n) => v === n));
  return t;
}
function Letter() {
  const [open, setOpen] = useState(false);
  return (
    <div className="room"><Party /><small className="tagline">ROOM 3 · THE LOVE LETTER 🎀</small>
      {!open ? <><button className="envelope" onClick={() => setOpen(true)} aria-label="open letter">✉️</button><p className="hand">tap to open</p></> : <TypedLetter />}
    </div>
  );
}
// Letter is "written" live, character by character, with a blinking pen cursor.
function TypedLetter() {
  const paras = useMemo(() => [...C.letter.map(l => Array.from(l)), Array.from("— " + C.fromName)], []);
  const flat = useMemo(() => paras.flat(), [paras]);
  const total = flat.length;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= total) { setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }), 300); return; }
    const c = flat[n - 1] || "";
    const d = (".!?…".includes(c) ? 380 : ",".includes(c) ? 160 : 34) + Math.random() * 22;
    const t = setTimeout(() => setN(v => v + 1), n === 0 ? 700 : d);
    return () => clearTimeout(t);
  }, [n]);
  let off = 0;
  return (
    <div className="letter">
      <span className="tape" /><span className="bow">🎀</span>
      <h3 className="script lhead">Happy Birthday, {C.herName}! 🎉</h3>
      <p className="ldear">💌 dear {C.herName}, 💌</p>
      {paras.map((p, k) => {
        const start = off; off += p.length;
        const shown = Math.max(0, Math.min(p.length, n - start));
        const active = n >= start && n < off && n < total;
        return (
          <p key={k} className={k === paras.length - 1 ? "sig" : ""}>
            <span>{p.slice(0, shown).join("")}</span>{active && <span className="caret" />}
            <span style={{ visibility: "hidden" }}>{p.slice(shown).join("")}</span>
          </p>
        );
      })}
      {n >= total && <div className="rise-in voicebox"><p className="vlabel">🎧 a special voice note for you 💖🎶</p><VoicePlayer /><p className="vfoot">🎂 ✨ 🎈 🥳 🎁 💅 🍰 🎀</p></div>}
    </div>
  );
}
// Auto-detects /assets/voice.mp3. Missing file => friendly placeholder, no error.
function VoicePlayer() {
  const a = useRef(null);
  const [ok, setOk] = useState(null); const [play, setPlay] = useState(false);
  const [t, setT] = useState(0); const [d, setD] = useState(0);
  useEffect(() => {
    let live = true;
    fetch(C.voice, { method: "HEAD", cache: "no-store" })
      .then(r => live && setOk(r.ok && (r.headers.get("content-type") || "").startsWith("audio") || r.ok && r.headers.get("content-type") === "application/octet-stream"))
      .catch(() => live && setOk(false));
    return () => { live = false; };
  }, []);
  useEffect(() => () => { window.dispatchEvent(new Event("voice-stop")); }, []);
  const fmt = x => isFinite(x) ? Math.floor(x / 60) + ":" + String(Math.floor(x % 60)).padStart(2, "0") : "0:00";
  if (ok === null) return <div className="player muted">Loading…</div>;
  if (!ok) return <div className="player muted">There's a special message waiting for you ❤️</div>;
  const toggle = () => { const el = a.current; if (el.paused) el.play(); else el.pause(); };
  return (
    <div className="player">
      <audio ref={a} src={C.voice} preload="metadata" onPlay={() => { setPlay(true); window.dispatchEvent(new Event("voice-play")); }} onPause={() => { setPlay(false); window.dispatchEvent(new Event("voice-stop")); }} onEnded={() => { setPlay(false); window.dispatchEvent(new Event("voice-stop")); }}
        onTimeUpdate={e => setT(e.target.currentTime)} onLoadedMetadata={e => setD(e.target.duration)} onError={() => setOk(false)} />
      <button className="pbtn" onClick={toggle}>{play ? "❚❚" : "▶"}</button>
      <div className="pmid"><b>Hear {C.fromName} say it</b>
        <input type="range" min="0" max={d || 1} step="0.1" value={t} onChange={e => (a.current.currentTime = +e.target.value)} style={{ "--p": (d ? (t / d) * 100 : 0) + "%" }} /></div>
      <span className="time">{fmt(t)} / {fmt(d)}</span>
    </div>
  );
}

// Girly party backdrop for the letter room: bunting, balloons, confetti, sparkles.
function Party() {
  const conf = useMemo(() => Array.from({ length: 46 }, (_, k) => ({ l: (k * 37) % 100, d: (k % 12) * 0.55, t: 6 + (k % 5), c: ["#ff7aa8","#ffd1e3","#ffc94d","#c9a7ff","#8fe3ff","#fff"][k % 6], w: 6 + (k % 4) * 3, r: k % 3 === 0 })), []);
  const bal = useMemo(() => ["🎈","🎈","🎈","🎈","🎈"].map((e, k) => ({ e, l: 6 + k * 21, d: k * 1.3, t: 11 + (k % 3) * 2 })), []);
  return (
    <div className="party" aria-hidden="true">
      <div className="bunting">{Array.from({ length: 16 }, (_, k) => <i key={k} style={{ "--c": ["#ff7aa8","#ffd1e3","#ffc94d","#c9a7ff","#8fe3ff"][k % 5] }} />)}</div>
      {conf.map((c, k) => <b key={k} className="conf" style={{ left: c.l + "%", animationDelay: c.d + "s", animationDuration: c.t + "s", background: c.c, width: c.w, height: c.r ? c.w : c.w * 1.8, borderRadius: c.r ? "50%" : 2 }} />)}
      {bal.map((b, k) => <span key={k} className="ball" style={{ left: b.l + "%", animationDelay: b.d + "s", animationDuration: b.t + "s" }}>{b.e}</span>)}
      <span className="corner a">🎂</span><span className="corner b">🪩</span><span className="corner c">🎀</span><span className="corner d">🥂</span>
    </div>
  );
}

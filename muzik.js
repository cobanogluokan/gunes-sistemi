/* Güneş Sistemi 3B — arka plan müziği eklentisi
 *
 * Ana uygulamanın hiçbir dosyasına dokunmaz; index.html'e eklenen tek bir satırla yüklenir:
 *   <script type="module" src="muzik.js"></script>
 *
 * Müzik bir ses dosyası değildir: tarayıcıda Web Audio API ile gerçek zamanlı üretilir
 * (indirme yok, telif yok, hiç tekrar etmez).
 *   - Yavaşça birbirine dönüşen geniş akorlardan bir "pad" katmanı (D lidya/majör rengi)
 *   - Pentatonik dizide seyrek, yankılı çan sesleri
 *   - Derin bir alt ses ve hafif bir "güneş rüzgârı" hışırtısı
 * Bir gezegene gidildiğinde müzik o gezegene özgü tonaliteye ve renge yumuşakça geçer;
 * uçuş başında hafif bir esinti, varışta kısa bir çan arpeji duyulur.
 *
 * Tarayıcı kuralları gereği ses ancak ilk dokunuş/tıklama/tuşla başlayabilir; müzik bu ilk
 * etkileşimde birkaç saniyede yükselerek başlar. Açıp kapatmak için müzik düğmesi ya da M tuşu.
 * Tercih tarayıcıda hatırlanır (localStorage "gs3b.music").
 */

const STORE_KEY = 'gs3b.music';
const VOLUME = 0.95;

const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// D3 (=50) noktasına göre yarım ton aralıkları. Akorların çoğu üstte ortak tonları (F#4, C#5) paylaşır;
// geçişler bu yüzden yumuşak duyulur.
const CHORDS = [
  [0, 7, 14, 16, 23],   // Dmaj9
  [-3, 4, 12, 19, 23],  // Bm9
  [-7, 0, 9, 16, 23],   // Gmaj7(#11)
  [-5, 2, 9, 16, 23],   // A6/9
  [2, 9, 12, 19, 28],   // Em11
];
const NEXT = [[1, 2, 3], [2, 4, 0], [3, 0, 4], [0, 1, 4], [2, 3, 0]];
const PENTA = [0, 2, 4, 7, 9]; // D E F# A B
// Gezegene göre tonalite kayması (yarım ton) ve tını parlaklığı (filtre); uydular gezegenlerininkini kullanır
const MOOD = {
  home: [0, 1.0], sun: [0, 1.15], mercury: [4, 1.2], venus: [2, 1.1], earth: [0, 1.0], mars: [-2, 0.95],
  jupiter: [-4, 0.92], saturn: [-5, 0.86], uranus: [3, 0.8], neptune: [-3, 0.74],
};

function impulse(c, seconds, r) {
  // Yapay yankı: üstel sönen, zamanla koyulaşan stereo gürültü (kısa bir ön gecikmeyle)
  const rate = c.sampleRate, len = Math.floor(rate * seconds), pre = Math.floor(rate * 0.025);
  const buf = c.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch); let y = 0;
    for (let i = pre; i < len; i++) {
      const x = (i - pre) / (len - pre);
      const a = 0.2 + 0.75 * x;                       // kuyruğa doğru daha koyu
      y += (r() * 2 - 1 - y) * (1 - a);
      d[i] = y * Math.pow(1 - x, 1.4) * Math.exp(-x * 3.2);
    }
  }
  return buf;
}

function pinkNoise(c, seconds, r) {
  // Kesintisiz döngü için başı ve sonu harmanlanmış pembe gürültü
  const rate = c.sampleRate, L = Math.floor(rate * seconds), N = Math.floor(rate * 0.25);
  const x = new Float32Array(L + N); let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < L + N; i++) {
    const w = r() * 2 - 1;
    b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913;
    x[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18;
  }
  const buf = c.createBuffer(1, L, rate); const d = buf.getChannelData(0);
  for (let i = 0; i < L; i++) d[i] = i < N ? x[i] * (i / N) + x[L + i] * (1 - i / N) : x[i];
  return buf;
}

export class SpaceAmbient {
  constructor(c, dest, seed) {
    this.c = c; this.r = rng(seed ?? ((Math.random() * 2 ** 31) | 0));
    this.key = 0; this.bright = 1; this.chordIdx = 0; this.deg = 3; this.live = new Set();
    this.out = c.createGain(); this.out.gain.value = 0; this.out.connect(dest);
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -20; comp.knee.value = 12; comp.ratio.value = 2.5; comp.attack.value = 0.08; comp.release.value = 0.6;
    const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 36; hp.Q.value = 0.7;
    this.mix = c.createGain();
    this.mix.connect(hp).connect(comp).connect(this.out);
    // yankı
    this.verb = c.createConvolver(); this.verb.buffer = impulse(c, 5.5, this.r);
    const vr = c.createGain(); vr.gain.value = 0.9; this.verb.connect(vr).connect(this.mix);
    // sağ-sol yankılanan gecikme (çanlar için)
    this.dly = c.createGain();
    const dl = c.createDelay(2), dr = c.createDelay(2); dl.delayTime.value = 0.47; dr.delayTime.value = 0.71;
    const fb = c.createGain(); fb.gain.value = 0.34;
    const flp = c.createBiquadFilter(); flp.type = 'lowpass'; flp.frequency.value = 2400;
    const mg = c.createChannelMerger(2);
    this.dly.connect(dl); dl.connect(dr); dr.connect(flp).connect(fb).connect(dl);
    dl.connect(mg, 0, 0); dr.connect(mg, 0, 1);
    const dOut = c.createGain(); dOut.gain.value = 0.45; mg.connect(dOut); dOut.connect(this.mix); dOut.connect(this.verb);
    // kanallar: kuru / yankı / gecikme oranları
    this.pad = this._bus(0.5, 0.75);
    this.bell = this._bus(0.32, 0.95, 0.5, 7500);
    this.low = this._bus(0.85, 0.2);
    this.air = this._bus(0.35, 0.85);
  }
  _bus(dry, wet, delay = 0, lp = 0) {
    const c = this.c, inp = c.createGain(); let src = inp;
    if (lp) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; inp.connect(f); src = f; }
    const d = c.createGain(); d.gain.value = dry; src.connect(d).connect(this.mix);
    const w = c.createGain(); w.gain.value = wet; src.connect(w).connect(this.verb);
    if (delay) { const g = c.createGain(); g.gain.value = delay; src.connect(g).connect(this.dly); }
    return inp;
  }

  start(t) {
    const c = this.c;
    // derin alt ses
    this.drone = [];
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260; lp.Q.value = 0.5;
    const trem = c.createGain(); trem.gain.value = 0.8;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.045; const lg = c.createGain(); lg.gain.value = 0.2; lfo.connect(lg).connect(trem.gain); lfo.start(t);
    const amp = c.createGain(); amp.gain.setValueAtTime(0, t); amp.gain.setTargetAtTime(1, t, 3);
    for (const [m, type, g] of [[38, 'triangle', 0.055], [45, 'sine', 0.03], [50, 'sine', 0.014]]) {
      const o = c.createOscillator(); o.type = type; o.frequency.value = mtof(m + this.key);
      const og = c.createGain(); og.gain.value = g; o.connect(og).connect(lp); o.start(t); this.drone.push([o, m]);
    }
    lp.connect(trem).connect(amp).connect(this.low);
    // güneş rüzgârı
    this.noise = pinkNoise(c, 4, this.r);
    const src = c.createBufferSource(); src.buffer = this.noise; src.loop = true;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 950; bp.Q.value = 0.8;
    const bl = c.createOscillator(); bl.frequency.value = 0.019; const bg = c.createGain(); bg.gain.value = 650; bl.connect(bg).connect(bp.frequency); bl.start(t);
    const ag = c.createGain(); ag.gain.setValueAtTime(0, t); ag.gain.setTargetAtTime(0.05, t, 4);
    const pan = c.createStereoPanner();
    const pl = c.createOscillator(); pl.frequency.value = 0.027; const pg = c.createGain(); pg.gain.value = 0.55; pl.connect(pg).connect(pan.pan); pl.start(t);
    src.connect(bp).connect(ag).connect(pan).connect(this.air); src.start(t);
    this.nextChord = t + 0.1; this.nextBell = t + 4.5;
  }

  fade(v, t, sec) { const g = this.out.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + sec); }

  schedule(until) {
    const now = this.c.currentTime;
    for (const v of this.live) if (v.end < now) this.live.delete(v);
    while (this.nextChord < until) this.nextChord += this._chord(this.nextChord);
    while (this.nextBell < until) this.nextBell += this._bellPhrase(this.nextBell);
  }

  _chord(t) {
    const c = this.c, P = 17, A = 7, R = 9, base = 50 + this.key;
    const notes = CHORDS[this.chordIdx].map((o) => { let m = base + o; while (m < 43) m += 12; while (m > 79) m -= 12; return m; }).sort((a, b) => a - b);
    // hafif koro hareketi: iki testere dalga birbirine ters yönde yavaşça kayar
    const lfo = c.createOscillator(); lfo.frequency.value = 0.1 + this.r() * 0.07;
    const lp1 = c.createGain(); lp1.gain.value = 5; const lp2 = c.createGain(); lp2.gain.value = -5;
    lfo.connect(lp1); lfo.connect(lp2); lfo.start(t); lfo.stop(t + P + R * 1.7);
    const voice = { gains: [], oscs: [lfo], end: t + P + R * 1.7 };
    const flip = this.r() < 0.5 ? 1 : -1;
    notes.forEach((m, i) => {
      const amp = 0.05 * [1, 0.86, 0.74, 0.62, 0.48][i];
      const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.setTargetAtTime(amp, t, A / 3); g.gain.setTargetAtTime(0, t + P, R / 4);
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.45; const fc = 1700 * this.bright;
      lp.frequency.setValueAtTime(fc * 0.5, t); lp.frequency.linearRampToValueAtTime(fc * 1.1, t + P * 0.6); lp.frequency.linearRampToValueAtTime(fc * 0.6, t + P + R);
      const pan = c.createStereoPanner(); pan.pan.value = (i / (notes.length - 1) - 0.5) * 0.9 * flip;
      [[-7, lp1], [7, lp2]].forEach(([det, mod]) => {
        const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = det + (this.r() - 0.5) * 4; mod.connect(o.detune);
        const og = c.createGain(); og.gain.value = 0.5; o.connect(og).connect(lp); o.start(t); o.stop(voice.end); voice.oscs.push(o);
      });
      lp.connect(g).connect(pan).connect(this.pad);
      voice.gains.push(g);
    });
    // cam parıltısı: akorun iki tepe notası iki oktav yukarıda, çok hafif ve yavaşça titreşerek
    notes.slice(-2).forEach((m, i) => {
      const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(m + 24);
      const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.setTargetAtTime(0.011, t + 2, A / 2); g.gain.setTargetAtTime(0, t + P, R / 4);
      const tw = c.createGain(); tw.gain.value = 0.6;
      const tl = c.createOscillator(); tl.frequency.value = 0.18 + this.r() * 0.25; const tg = c.createGain(); tg.gain.value = 0.4;
      tl.connect(tg).connect(tw.gain);
      const pan = c.createStereoPanner(); pan.pan.value = i ? 0.75 : -0.75;
      o.connect(tw).connect(g).connect(pan).connect(this.pad);
      o.start(t); tl.start(t); o.stop(voice.end); tl.stop(voice.end); voice.oscs.push(o, tl); voice.gains.push(g);
    });
    this.live.add(voice);
    this.chordIdx = NEXT[this.chordIdx][Math.floor(this.r() * 3)];
    return P;
  }

  _bell(t, m, amp, pan = 0) {
    const c = this.c, f = mtof(m);
    const p = c.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); p.connect(this.bell);
    // temel ton + oktav + uyumsuz kısmi tonlar: yumuşak bir cam/çan tınısı
    for (const [ratio, a, tau] of [[1, 1, 1.15], [2, 0.22, 0.5], [2.76, 0.1, 0.25], [5.4, 0.045, 0.12]]) {
      const o = c.createOscillator(); o.frequency.value = f * ratio;
      const og = c.createGain(); og.gain.setValueAtTime(0, t); og.gain.linearRampToValueAtTime(a * amp, t + 0.006); og.gain.setTargetAtTime(0, t + 0.006, tau);
      o.connect(og).connect(p); o.start(t); o.stop(t + 6.5);
    }
  }

  _bellPhrase(t) {
    const r = this.r, n = r() < 0.28 ? 2 + Math.floor(r() * 2) : 1;
    let tt = t;
    for (let k = 0; k < n; k++) {
      this.deg = Math.max(0, Math.min(8, this.deg + [-2, -1, -1, 1, 1, 2, 0][Math.floor(r() * 7)]));
      let m = 74 + this.key + 12 * Math.floor(this.deg / 5) + PENTA[this.deg % 5];
      if (m > 92) m -= 12;
      this._bell(tt, m, 0.055 + r() * 0.035, (r() - 0.5) * 1.2);
      tt += 0.2 + r() * 0.25;
    }
    return 2.4 + r() * 3.6 + (r() < 0.15 ? 5 : 0);
  }

  whoosh(t, dur = 3) {
    const c = this.c; if (!this.noise) return;
    const src = c.createBufferSource(); src.buffer = this.noise; src.loop = true;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.3;
    bp.frequency.setValueAtTime(220, t); bp.frequency.exponentialRampToValueAtTime(1500, t + dur * 0.55); bp.frequency.exponentialRampToValueAtTime(420, t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.11, t + dur * 0.5); g.gain.linearRampToValueAtTime(0, t + dur);
    src.connect(bp).connect(g).connect(this.air); src.start(t, this.r() * 3); src.stop(t + dur + 0.1);
  }

  chime(t) {
    let b = 74 + this.key; if (b > 78) b -= 12;
    [0, 7, 12, 16].forEach((o, i) => this._bell(t + i * 0.17, b + o, 0.07 - i * 0.008, -0.45 + i * 0.3));
  }

  setMood(key, bright, t) {
    if (key === this.key && bright === this.bright) return false;
    this.key = key; this.bright = bright;
    for (const [o, m] of this.drone || []) o.frequency.setTargetAtTime(mtof(m + key), t, 2.5);
    // çalan akorları yumuşakça bırak, yeni tonda bir akor kısa süre sonra gelsin
    for (const v of this.live) {
      if (v.end <= t) { this.live.delete(v); continue; }
      for (const g of v.gains) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, 1.6); }
      const end = Math.min(v.end, t + 9);
      for (const o of v.oscs) { try { o.stop(end); } catch (e) { /* zaten durmuş */ } }
      v.end = end;
    }
    this.nextChord = Math.min(this.nextChord, t + 1.2);
    return true;
  }
}

// ---------------- arayüz ve uygulama bağlantısı ----------------
const Music = {
  ctx: null, eng: null, on: false, timer: 0, btn: null, flying: false, mood: 'home',
  pref() { try { const v = localStorage.getItem(STORE_KEY); return v === null ? true : v === '1'; } catch (e) { return true; } },
  save(on) { try { localStorage.setItem(STORE_KEY, on ? '1' : '0'); } catch (e) { /* özel mod */ } },
  ensure() {
    if (this.ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    try { this.ctx = new AC({ latencyHint: 'playback' }); } catch (e) { this.ctx = new AC(); }
    this.eng = new SpaceAmbient(this.ctx, this.ctx.destination);
    this.eng.start(this.ctx.currentTime + 0.05);
    this.timer = setInterval(() => this.tick(), 250);
    return true;
  },
  play() {
    if (!this.ensure()) { this.say('Bu tarayıcı Web Audio desteklemiyor'); return; }
    this.on = true; this.save(true);
    // iPhone: sessiz anahtarı açıkken de çalsın (medya oturumu); eski iOS için sessiz <audio> döngüsü
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* desteklenmiyor */ }
    if (!this.silent) {
      try {
        const a = new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=');
        a.loop = true; a.setAttribute('playsinline', ''); a.volume = 0.01; this.silent = a;
      } catch (e) { /* yok */ }
    }
    if (this.silent) { const q = this.silent.play(); if (q && q.catch) q.catch(() => {}); }
    const p = this.ctx.resume(); if (p && p.catch) p.catch(() => {});
    this.watch(true);
    this.eng.fade(VOLUME, this.ctx.currentTime, 5);
    this.sync(); this.say('Müzik açıldı');
  },
  stop() {
    this.on = false; this.save(false); this.sync(); this.say('Müzik kapatıldı');
    if (!this.ctx) return;
    this.eng.fade(0, this.ctx.currentTime, 1.2);
    setTimeout(() => { if (!this.on && this.ctx) this.ctx.suspend(); }, 1400);
  },
  toggle() { if (this.on && this.ctx && this.ctx.state === 'running') this.stop(); else this.play(); },
  tick() {
    if (!this.on || !this.ctx || this.ctx.state !== 'running') return;
    this.eng.schedule(this.ctx.currentTime + 1.5);
    this.watch(false);
  },
  watch(silent) {
    // ana uygulamanın durumunu yalnızca okur (window.__app); hiçbir şeyi değiştirmez
    const A = window.__app; if (!A || !A.ctrl || !this.eng) return;
    const c = A.ctrl, f = c.flight ? c.flight.b : c.focus;
    let id = 'home';
    if (f) id = f.kind === 'moon' ? f.parent.id : f.kind === 'star' ? ((c.flight && c.flight.home) || c.dist > (f.dispRNat || f.dispR) * 8 ? 'home' : 'sun') : f.id;
    const now = this.ctx.currentTime;
    if (id !== this.mood && MOOD[id]) { this.mood = id; this.eng.setMood(MOOD[id][0], MOOD[id][1], now + 0.05); }
    const flying = !!c.flight;
    if (!silent) {
      if (flying && !this.flying) this.eng.whoosh(now + 0.05, Math.max(2, Math.min(4.5, c.flight.dur || 3)));
      if (!flying && this.flying) this.eng.chime(now + 0.1);
    }
    this.flying = flying;
  },
  sync() {
    if (!this.btn) return;
    const on = this.on;
    this.btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    this.btn.title = on ? 'Müziği kapat (M)' : 'Müziği aç (M)';
  },
  say(t) { const l = document.getElementById('live'); if (l) l.textContent = t; },
};

function setupUI() {
  const st = document.createElement('style');
  st.textContent = `#btnMusic .mx-off{display:none}
#btnMusic[aria-pressed=false] .mx-off{display:inline}
#btnMusic[aria-pressed=false]{color:var(--muted)}
@media (max-width:760px){#btnMusic{position:fixed;top:calc(62px + var(--safe-t,0px));right:calc(10px + var(--safe-r,0px));z-index:6}}`;
  document.head.appendChild(st);
  const tools = document.querySelector('.topbar .tools');
  const b = document.createElement('button');
  b.id = 'btnMusic'; b.type = 'button'; b.className = 'btn icon';
  b.setAttribute('aria-label', 'Arka plan müziği');
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/><path class="mx-off" d="M3 3l18 18"/></svg>';
  if (tools) tools.insertBefore(b, document.getElementById('btnHelp')); else { b.style.cssText = 'position:fixed;top:12px;right:12px;z-index:9'; document.body.appendChild(b); }
  Music.btn = b; Music.sync(); // düğme her zaman gerçek çalma durumunu gösterir
  // ilk etkileşimde (tercih açıksa) müziği başlat
  let unlocked = false;
  b.addEventListener('click', (e) => { e.stopPropagation(); unlocked = true; Music.toggle(); });
  // Safari sesi yalnızca dokunuş bitişinde/tıklamada açar; bu yüzden ses gerçekten başlayana kadar
  // sonraki her etkileşimde yeniden denenir
  const EVS = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];
  const unlock = (e) => {
    if (e.target && e.target.closest && e.target.closest('#btnMusic')) return; // düğme kendi işini yapar
    if (e.type === 'keydown' && (e.key === 'm' || e.key === 'M')) return;
    if (Music.ctx && Music.ctx.state === 'running') { for (const ev of EVS) window.removeEventListener(ev, unlock, true); return; }
    if (unlocked && !Music.on) return;          // kullanıcı kapattıysa zorlama
    unlocked = true;
    if (Music.pref()) Music.play();
  };
  for (const ev of EVS) window.addEventListener(ev, unlock, { capture: true, passive: true });

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'm' && e.key !== 'M') return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.metaKey || e.ctrlKey || e.altKey) return;
    unlocked = true; Music.toggle();
  });
  document.addEventListener('visibilitychange', () => {
    if (!Music.ctx) return;
    if (document.hidden) Music.ctx.suspend(); else if (Music.on) Music.ctx.resume();
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupUI); else setupUI();

// test ve önizleme için: belirli bir tohumla müziğin bir bölümünü çevrimdışı üretir
window.__muzik = {
  Music, SpaceAmbient, MOOD,
  async render(sec = 60, seed = 7, events = []) {
    const sr = 44100, oc = new OfflineAudioContext(2, Math.floor(sr * sec), sr);
    const e = new SpaceAmbient(oc, oc.destination, seed);
    e.start(0.05); e.out.gain.setValueAtTime(0, 0); e.out.gain.linearRampToValueAtTime(VOLUME, 5);
    for (const ev of [...events].sort((a, b) => a.t - b.t)) {
      e.schedule(ev.t);
      if (ev.type === 'fly') { e.whoosh(ev.t, ev.dur || 3); const m = MOOD[ev.to]; e.setMood(m[0], m[1], ev.t + 0.05); }
      if (ev.type === 'arrive') e.chime(ev.t);
    }
    e.schedule(sec);
    return oc.startRendering();
  },
};

/* Güneş Sistemi 3B — Orkestral Uzay Macerası
   index.html bağlantısı: <script type="module" src="./muzik.js"></script>
*/

const TEMPO = 116;
const STEP = 60 / TEMPO / 2;
const STORE = "gs3b.music";

// Her satır bir ölçü: bas ve üç akor sesi.
const CHORDS = [
  [38, 53, 57, 62], [34, 53, 58, 62],
  [41, 53, 57, 60], [36, 52, 55, 60],
  [43, 55, 58, 62], [39, 55, 58, 63],
  [33, 52, 57, 61], [38, 54, 57, 62]
];

// Her nota: ölçü içindeki başlangıç, MIDI perdesi, sekizlik cinsinden süre.
const THEME = [
  [[1, 65, 2], [3, 69, 1], [4, 67, 3]],
  [[0, 65, 3], [4, 62, 2], [7, 64, 1]],
  [[0, 69, 2], [2, 72, 3], [6, 69, 2]],
  [[0, 67, 5], [6, 64, 1]],
  [[1, 70, 2], [3, 69, 1], [4, 74, 3]],
  [[0, 75, 3], [4, 70, 3]],
  [[0, 73, 2], [3, 69, 2], [6, 64, 2]],
  [[0, 66, 2], [2, 69, 2], [4, 74, 4]]
];

const MOOD = {
  home: [0, 1], sun: [0, 1.15], mercury: [4, 1.2],
  venus: [2, 1.1], earth: [0, 1], mars: [-2, 0.95],
  jupiter: [-4, 0.92], saturn: [-5, 0.86],
  uranus: [3, 0.80], neptune: [-3, 0.74]
};

const STRING_PATTERN = [1, 2, 1, 3, 2, 1, 3, 2];
const hz = midi => 440 * 2 ** ((midi - 69) / 12);

let ctx, master, hall, brassWave, noise, button;
let wanted = false;
let flying = false;
let key = 0;
let brightness = 1;
let step = 0;
let next = 0;
let timer, sleepTimer;
let generation = 0;

function preference() {
  try { return localStorage.getItem(STORE) !== "0"; }
  catch { return true; }
}

function syncButton() {
  if (!button) return;
  const playing = Boolean(wanted && ctx?.state === "running");
  button.textContent = playing ? "♫" : "♫̸";
  button.setAttribute("aria-pressed", String(playing));
  button.title = playing ? "Müziği kapat (M)" : "Müziği aç (M)";
}

function prepareAudio() {
  if (ctx) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  ctx = new Audio();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  brassWave = ctx.createPeriodicWave(
    new Float32Array(7),
    Float32Array.from([0, 1, .75, .64, .48, .31, .21])
  );

  // Kısa stereo salon yankısı.
  hall = ctx.createConvolver();
  const length = Math.ceil(ctx.sampleRate * 2.8);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = impulse.getChannelData(channel);
    let smooth = 0;
    for (let i = Math.floor(ctx.sampleRate * .025); i < length; i++) {
      smooth = .6 * smooth + .4 * (Math.random() * 2 - 1);
      data[i] = smooth * (1 - i / length) ** 3;
    }
  }
  hall.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = .4;
  hall.connect(wet).connect(master);

  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const air = noise.getChannelData(0);
  for (let i = 0; i < air.length; i++) air[i] = Math.random() * 2 - 1;
  ctx.onstatechange = syncButton;
}

function note(time, midi, duration, attack, level, position, voice = "brass") {
  const osc = ctx.createOscillator();
  if (voice === "brass") osc.setPeriodicWave(brassWave);
  if (voice === "strings") osc.type = "sawtooth";

  const pitch = hz(midi + key);
  osc.frequency.setValueAtTime(pitch, time);
  if (voice === "drum") {
    osc.frequency.exponentialRampToValueAtTime(pitch * .65, time + .13);
  }

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  const cutoff = (voice === "strings" ? 1150 : 2700) * brightness;
  filter.frequency.setValueAtTime(cutoff * .4, time);
  filter.frequency.linearRampToValueAtTime(cutoff, time + attack);

  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0, time);
  amp.gain.linearRampToValueAtTime(level, time + attack);
  amp.gain.exponentialRampToValueAtTime(.00005, time + duration);
  amp.gain.linearRampToValueAtTime(0, time + duration + .025);

  const pan = ctx.createStereoPanner();
  pan.pan.value = position;
  osc.connect(filter).connect(amp).connect(pan);
  pan.connect(master);
  pan.connect(hall);
  osc.onended = () => [osc, filter, amp, pan].forEach(n => n.disconnect());
  osc.start(time);
  osc.stop(time + duration + .03);
}

function flightSound(time, duration) {
  const src = ctx.createBufferSource();
  src.buffer = noise;
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(300, time);
  filter.frequency.exponentialRampToValueAtTime(1400, time + duration * .55);
  filter.frequency.exponentialRampToValueAtTime(400, time + duration);

  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0, time);
  amp.gain.linearRampToValueAtTime(.09, time + duration * .55);
  amp.gain.linearRampToValueAtTime(0, time + duration);
  src.connect(filter).connect(amp);
  amp.connect(master);
  amp.connect(hall);
  src.onended = () => [src, filter, amp].forEach(n => n.disconnect());
  src.start(time);
  src.stop(time + duration);
}

function watchPlanet(silent = false) {
  const ctrl = window.__app?.ctrl;
  if (!ctrl) return;
  const flight = ctrl.flight;
  const body = flight?.b ?? ctrl.focus;
  let id = body?.id;
  if (body?.kind === "moon") id = body.parent?.id;
  if (body?.kind === "star") {
    const far = ctrl.dist > (body.dispRNat || body.dispR) * 8;
    id = flight?.home || far ? "home" : "sun";
  }
  [key, brightness] = MOOD[id] ?? MOOD.home;

  const time = ctx.currentTime + .025;
  if (!silent && flight && !flying) {
    flightSound(time, Math.min(4.5, Math.max(2, flight.dur || 3)));
  }
  if (!silent && !flight && flying) {
    [69, 76, 81].forEach((pitch, i) =>
      note(time + i * .23, pitch, 2, .04, .035, (i - 1) * .25, "flute")
    );
  }
  flying = Boolean(flight);
}

function tick() {
  if (!wanted || ctx.state !== "running") return;
  watchPlanet();
  const now = ctx.currentTime;
  if (next < now) {
    const missed = Math.ceil((now - next) / STEP);
    step += missed;
    next += missed * STEP;
  }

  while (next < now + .22) {
    const bar = Math.floor(step / 8);
    const beat = step % 8;
    const chord = CHORDS[bar % 8];
    if (beat === 0 || beat === 4) {
      note(next, chord[0], STEP * 2.6, .035, .11, 0);
      note(next, chord[0] - 5, STEP * 1.7, .012, .14, .08, "drum");
    }

    note(next, chord[STRING_PATTERN[beat]], STEP * .91, .023,
      beat % 2 ? .032 : .053, -.45, "strings");

    if (beat === 0) {
      note(next, chord[2], STEP * 7.8, .36, .042, .52, "strings");
    }

    for (const [entry, pitch, length] of THEME[bar % 8]) {
      if (beat !== entry) continue;
      note(next, pitch, STEP * length * .96, .055, .13, -.12);
      if (Math.floor(bar / 8) % 2 || bar % 8 === 7) {
        note(next + .022, pitch - 12, STEP * length * .9, .085, .061, .31);
      }
    }

    step++;
    next += STEP;
  }
}

function fade(value, seconds) {
  const now = ctx.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setTargetAtTime(value, now, seconds / 4);
}

async function change(on, save = true) {
  const request = ++generation;
  wanted = on;
  clearInterval(timer);
  clearTimeout(sleepTimer);
  if (save) {
    try { localStorage.setItem(STORE, on ? "1" : "0"); } catch {}
  }

  try {
    if (on) {
      prepareAudio();
      await ctx.resume();
      if (request !== generation || document.hidden) return;
      next = ctx.currentTime + .035;
      watchPlanet(true);
      tick();
      fade(.68, 1.8);
      timer = setInterval(tick, 80);
    } else if (ctx) {
      fade(0, .45);
      sleepTimer = setTimeout(() => {
        if (!wanted) ctx.suspend().catch(() => {});
      }, 650);
    }
  } catch {
    if (request === generation) {
      wanted = false;
      const live = document.getElementById("live");
      if (live) live.textContent = "Müzik başlatılamadı.";
    }
  } finally {
    syncButton();
  }
}

function setup() {
  button = document.createElement("button");
  button.id = "btnMusic";
  button.type = "button";
  button.className = "btn icon";
  button.setAttribute("aria-label", "Arka plan müziği");

  const tools = document.querySelector(".topbar .tools");
  if (tools) {
    tools.insertBefore(button, tools.querySelector(":scope > #btnHelp"));
  } else {
    button.style.cssText = "position:fixed;right:12px;top:12px;z-index:9";
    document.body.append(button);
  }

  syncButton();
  button.addEventListener("click", () => change(!wanted));

  window.addEventListener("click", event => {
    if (!button.contains(event.target) && !wanted && preference()) change(true);
  });

  window.addEventListener("keydown", event => {
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.target.isContentEditable ||
        event.target.closest?.("input,textarea,select")) return;
    if (event.key.toLowerCase() === "m") change(!wanted);
    else if (!wanted && preference()) change(true);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      generation++;
      clearInterval(timer);
      ctx?.suspend().catch(() => {});
    } else if (wanted) {
      change(true, false);
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setup, { once: true });
} else {
  setup();
}

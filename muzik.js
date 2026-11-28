// Güneş Sistemi 3B • özgün, gerçek zamanlı org müziği
const STORE = 'gs3b.music';
const LEVEL = 0.68;
const STEP = 60 / 68 / 2;
const MOOD = {
  home: [0, 1], sun: [0, 1.15], mercury: [4, 1.2], venus: [2, 1.1],
  earth: [0, 1], mars: [-2, .95], jupiter: [-4, .92], saturn: [-5, .86],
  uranus: [3, .8], neptune: [-3, .74]
};
// Sekiz ölçülük yay: pes pedal üzerinde açılan, sonra çözülen üst sesler.
const SCORE = [
  [38,53,57,64], [38,52,57,62], [34,53,60,64], [41,52,57,60],
  [43,53,58,65], [36,52,55,62], [33,52,55,62], [38,53,57,62]
];
const ARP = [1,2,3,2,1,3,2,3];
const hz = note => 440 * 2 ** ((note - 69) / 12);

export class SpaceAmbient {
  constructor(c, dest, seed = Math.floor(Math.random()*4294967296)) {
    this.c = c;
    this.key = 0;
    this.bright = 1;
    this.step = 0;
    this.out = c.createGain();
    this.out.gain.value = 0;
    this.out.connect(dest);
    this.hall = c.createConvolver();
    const length = Math.round(c.sampleRate * 3.8);
    const impulse = c.createBuffer(2, length, c.sampleRate);
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296 * 2 - 1;
    };
    for (let channel = 0; channel < 2; channel++) {
      const data = impulse.getChannelData(channel);
      let smooth = 0;
      for (let i = Math.floor(.035*c.sampleRate); i < length; i++) {
        smooth = .58*smooth + .42*random();
        data[i] = smooth * (1-i/length)**3;
      }
    }
    this.hall.buffer = impulse;
    const wet = c.createGain();
    wet.gain.value = .46;
    this.hall.connect(wet).connect(this.out);
    this.wind = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const air = this.wind.getChannelData(0);
    for (let i=0; i<air.length; i++) air[i] = random();
    this.pipes = c.createPeriodicWave(new Float32Array(7),
      Float32Array.from([0,1,.44,.16,.12,.035,.045]));
  }
  start(t) { this.next = t; }
  fade(value,t,seconds) {
    this.out.gain.cancelAndHoldAtTime(t);
    this.out.gain.linearRampToValueAtTime(value,t+seconds);
  }
  note(t,midi,duration,attack,level,pan,organ=true) {
    const c = this.c;
    const osc = c.createOscillator();
    if (organ) osc.setPeriodicWave(this.pipes);
    osc.frequency.value = hz(midi+this.key);
    const filter = c.createBiquadFilter();
    filter.frequency.value = (organ ? 1800 : 3200)*this.bright;
    const amp = c.createGain();
    amp.gain.setValueAtTime(0,t);
    amp.gain.linearRampToValueAtTime(level,t+attack);
    amp.gain.exponentialRampToValueAtTime(.00005,t+duration);
    amp.gain.linearRampToValueAtTime(0,t+duration+.03);
    const stereo = c.createStereoPanner();
    stereo.pan.value = pan;
    osc.connect(filter).connect(amp).connect(stereo);
    stereo.connect(this.out);
    stereo.connect(this.hall);
    osc.onended = () => [osc,filter,amp,stereo].forEach(node => node.disconnect());
    osc.start(t);
    osc.stop(t+duration+.04);
  }
  schedule(until) {
    // Sekme veya ana iş parçacığı geciktiğinde eski notaları topluca çalma.
    if (this.next < this.c.currentTime) {
      const missed = Math.ceil((this.c.currentTime-this.next)/STEP);
      this.step += missed;
      this.next += missed*STEP;
    }
    while (this.next < until) {
      const t = this.next, bar = Math.floor(this.step/8);
      const chord = SCORE[bar%8], beat = this.step%8;
      const swell = Math.sin(Math.PI*(bar%16)/16)**2;
      if (beat === 0) {
        this.note(t,chord[0],STEP*10,.55,.105,0);
        chord.slice(1).forEach((n,i) =>
          this.note(t,n,STEP*10,1.15,.044+swell*.02,(i-1)*.48));
      }
      if (beat%2 === 0 || swell > .45) {
        this.note(t,chord[ARP[beat]]+12,STEP*1.85,.035,.031+swell*.022,
          beat%4 < 2 ? -.28 : .28);
      }
      if (bar%4 === 3 && beat === 4)
        this.note(t,chord[3]+12,STEP*6,.65,.043,.16,false);
      this.next += STEP;
      this.step++;
    }
  }
  setMood(key,bright) {
    const changed = key !== this.key || bright !== this.bright;
    this.key = key;
    this.bright = bright;
    return changed;
  }
  whoosh(t,dur=3) {
    const src = this.c.createBufferSource(), bp = this.c.createBiquadFilter();
    src.buffer = this.wind;
    src.loop = true;
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(300,t);
    bp.frequency.exponentialRampToValueAtTime(1300,t+dur*.6);
    bp.frequency.exponentialRampToValueAtTime(410,t+dur);
    const g = this.c.createGain();
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(.09,t+dur*.6);
    g.gain.linearRampToValueAtTime(0,t+dur);
    src.connect(bp).connect(g).connect(this.hall);
    src.onended = () => [src,bp,g].forEach(n=>n.disconnect());
    src.start(t);
    src.stop(t+dur);
  }
  chime(t) {
    [69,76,81].forEach((n,i)=>this.note(t+i*.23,n,2,.04,.035,.25*(i-1),false));
  }
}

let ctx, eng, button, timer, sleepTimer, version=0;
let wanted=false, flying=false;
function preferred() {
  try { return localStorage.getItem(STORE) !== '0'; } catch { return true; }
}
function sync() {
  const active = wanted && ctx?.state === 'running';
  button.setAttribute('aria-pressed',String(Boolean(active)));
  button.title = active ? 'Müziği kapat (M)' : 'Müziği aç (M)';
  button.textContent = active ? '♫' : '♫̸';
}
function watch(silent=false) {
  const ctrl = window.__app?.ctrl;
  if (!ctrl) return;
  const flight = ctrl.flight, body = flight?.b ?? ctrl.focus;
  let id = body?.id;
  if (body?.kind === 'moon') id = body.parent?.id;
  if (body?.kind === 'star')
    id = flight?.home || ctrl.dist > (body.dispRNat || body.dispR)*8 ? 'home' : 'sun';
  eng.setMood(...(MOOD[id] ?? MOOD.home));
  const t = ctx.currentTime+.02;
  if (!silent && flight && !flying) eng.whoosh(t,Math.min(4.5,Math.max(2,flight.dur||3)));
  if (!silent && !flight && flying) eng.chime(t);
  flying = Boolean(flight);
}
function tick() {
  if (!wanted || ctx.state !== 'running') return;
  watch();
  eng.schedule(ctx.currentTime+.22);
}
async function change(on,save=true) {
  const request = ++version;
  wanted = on;
  clearTimeout(sleepTimer);
  clearInterval(timer);
  if (save) try { localStorage.setItem(STORE,on?'1':'0'); } catch {}
  try {
    if (on) {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        ctx = new AC();
        ctx.onstatechange = sync;
      }
      await ctx.resume();
      if (request !== version || document.hidden) return;
      if (!eng) {
        eng = new SpaceAmbient(ctx,ctx.destination);
        eng.start(ctx.currentTime+.02);
      }
      watch(true);
      tick();
      eng.fade(LEVEL,ctx.currentTime,3);
      timer = setInterval(tick,80);
    } else if (ctx) {
      eng?.fade(0,ctx.currentTime,.6);
      sleepTimer = setTimeout(()=>{ if (!wanted) ctx.suspend().catch(()=>{}); },680);
    }
  } catch {
    if (request !== version) return;
    wanted = false;
    const live = document.querySelector('#live');
    if (live) live.textContent = 'Müzik başlatılamadı.';
  } finally { sync(); }
}
const Music = {
  play:()=>change(true), stop:()=>change(false), toggle:()=>change(!wanted),
  get on(){return wanted;}, get ctx(){return ctx;}, get eng(){return eng;}
};
function setup() {
  button = document.createElement('button');
  button.type='button';
  button.id='btnMusic';
  button.className='btn icon';
  button.setAttribute('aria-label','Arka plan müziği');
  const tools = document.querySelector('.topbar .tools');
  if (tools) tools.insertBefore(button,tools.querySelector(':scope > #btnHelp'));
  else {
    button.style.cssText='position:fixed;right:12px;top:12px;z-index:9';
    document.body.append(button);
  }
  sync();
  button.addEventListener('click',Music.toggle);
  window.addEventListener('keydown',event=>{
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey ||
        event.target.closest?.('input,textarea,select,[contenteditable]:not([contenteditable=false])')) return;
    if (event.key.toLowerCase()==='m') { Music.toggle(); return; }
    if (!wanted && preferred()) Music.play();
  });
  function unlock(event) {
    if (!button.contains(event.target) && !wanted && preferred()) Music.play();
  }
  window.addEventListener('click',unlock);
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden) {
      version++;
      clearInterval(timer);
      ctx?.suspend().catch(()=>{});
    } else if (wanted) change(true,false);
  });
}
if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup);
else setup();

window.__muzik = { Music,SpaceAmbient,MOOD,
  async render(sec=60,seed=7,events=[]) {
    const sr=44100, c=new OfflineAudioContext(2,Math.ceil(sr*sec),sr);
    const e=new SpaceAmbient(c,c.destination,seed);
    e.start(.02);
    e.fade(LEVEL,0,3);
    for (const ev of [...events].sort((a,b)=>a.t-b.t)) {
      if (!(ev.t>=0 && ev.t<sec)) continue;
      e.schedule(ev.t);
      if (ev.type==='fly') {
        e.setMood(...(MOOD[ev.to]??MOOD.home));
        e.whoosh(ev.t,Math.max(.1,ev.dur||3));
      } else if (ev.type==='arrive') e.chime(ev.t);
    }
    e.schedule(sec);
    return c.startRendering();
  }
};

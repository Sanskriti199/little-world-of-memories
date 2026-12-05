/* ================= EFFECTS ================= */
/* Reusable effects: floating hearts + click sparkles */
const FX = (() => {
  const layer = document.getElementById('fx');
  const rand = (a, b) => Math.random() * (b - a) + a;

  function heart() {
    const h = document.createElement('span');
    h.className = 'heart';
    const E = [
      '💜', '🩷', '🌸', '✨', '🦋', '☁️', '🍓',
      '🎀', '💗', '💕', '💖', '💌', '🧸', '🌷',
      '🪷', '🌼', '🌺', '🪻', '🫧', '🪽', '⭐',
      '🌙', '☀️', '🪄', '🪞', '🍒', '🍑', '🧁',
      '🍰', '🧋', '🐻', '🐰', '🐣', '🐝', '🕊️',
      '💐', '💝', '🤍', '❤️', '🥹', '🫶', '💟',
      '🩰', '🎧', '🌈', '🪩', '🧿', '💫'
    ]; h.textContent = E[Math.floor(rand(0, E.length))];
    h.style.left = rand(0, 100) + 'vw';
    h.style.fontSize = rand(14, 30) + 'px';
    h.style.setProperty('--dx', rand(-60, 60) + 'px');
    h.style.setProperty('--r', rand(-40, 40) + 'deg');
    h.style.animationDuration = rand(6, 11) + 's';
    layer.appendChild(h);
    h.addEventListener('animationend', () => h.remove());
  }

  function burst(x, y, n = 12) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'spark';
      s.textContent = ['✨', '💜', '🩷', '⭐'][i % 4];
      s.style.left = x + 'px'; s.style.top = y + 'px';
      const a = (Math.PI * 2 * i) / n, d = rand(50, 110);
      s.style.setProperty('--x', Math.cos(a) * d + 'px');
      s.style.setProperty('--y', Math.sin(a) * d + 'px');
      layer.appendChild(s);
      s.addEventListener('animationend', () => s.remove());
    }
  }

  function startHearts(ms = 1400) { return setInterval(heart, ms); }
  return { heart, burst, startHearts };
})();

/* ================= MAIN FLOW ================= */
/* ====== EDIT ALL TEXT HERE ====== */
const CONFIG = {
  // Letter shown after "I'm ready" (REPLACE with your own words anytime)
  letter:
  "Didiiiii! 🥹❤️ I honestly don't think I'll ever be able to thank you enough for everything you've done for me. Especially during this whole placement phase, when things haven't exactly been easy and I've had my fair share of breakdowns, overthinking and losing confidence. You've been there through it all, listening to my endless rants, motivating me, reassuring me and reminding me that I can do better. I know I keep stressing over things, repeating the same worries and sometimes getting way too emotional, but thank you for putting up with all of it. Your support means SO much more to me than I can ever explain. Thank you for believing in me on the days when I struggle to believe in myself. I genuinely feel so lucky to have you by my side. I may not say it enough, but I love you soooo much, Didi. No matter what happens, you'll always have a special place in my heart. And please remember, I'm always there for you too. LOVE YOU THE MOSTTT!! 🥹🎀❤️",
  // Pop-up messages for each click on "No" (Yes grows each time)
  noMessages: [
    "DIDIIII, are you really saying no? 🥺",
    "Waittt, think again naaa 😭",
    "But I made this JUST for youuu 🥹",
    "Didi, mera dil toot jayegaaa 💔",
    "Pleaseee, one tiny YES for me? 🎀",
    "Ab toh YES dabana hi padega hehe 😤💕"
  ],
  noLabels: [
    "Nope 🙃",
    "Are you sure?",
    "Didi pls 🥺",
    "Think againnn!",
    "Still no?? 😭",
    "Okay fine... 💔"
  ],
  yesGrowth: 0.45,
  yesMaxScale: 5,
  musicVolume: 0.6,
  typeSpeed: 22,      // letter typing speed (ms per character), tap the letter to skip
  photos: 19,        // photo-01.jpeg ... photo-19.jpeg in assets/images
  // WRITE your one-liner under each photo here, in order (empty "" = just the number)
  captions: [
    "Diwali fit checks with you will ALWAYS be my favouriteee 🪔💗",   // photo-01
    "Two sundar people, one frame hehe 🎀",   // photo-02
    "Already looking forward to our next little trippp ✈️🥹",   // photo-03
    "Twinning with you is literally my favourite thinggg 🫶",   // photo-04
    "Another day, another favourite fit check hehe ✨",   // photo-05
    "Do you remember this dayyyy? 🥹",   // photo-06
    "Hehe, when EVERYONE was wondering what on earth we were up to 😭",   // photo-07
    "Another fit check because why nottt 💅🏻",   // photo-08
    "Smartyyy since bachpan, and it shows 🤭",   // photo-09
    "MOMOSSSSS! Our forever go-to fooddd 🥟💗",   // photo-10
    "\"Aaj meri gaadi mein baith ja\" poseee 😭🚗",   // photo-11
    "Not to brag, but we do look extra sundar during Diwali hehe 🪔",   // photo-12
    "Oh, how I miss those Nani ke ghar wale dinsss 🥹❤️",   // photo-13
    "Hehehe, this one's a little extra special to me 💗",   // photo-14
    "The way I look at you and smile... says it allll 🥹🫂",   // photo-15
    "Cutie who? Oh, you mean HER?? 🎀",   // photo-16
    "DIVAAAAA. That's the caption. That's the post. 💅🏻✨",   // photo-17
    "OHHH MY GODDDD, LOOK AT USSS 😭💗",   // photo-18
    "Miss youuuu already! See you soooooon, Didi 🥹💕"   // photo-19
],
  // REPLACE: your reasons for "Why you're my fav didi"
  reasons: [
    "You listen to my endless bakbak without complaining 🎧",
    "You stand by me even when things get messy 🥹",
    "You believe in me when I start doubting myself 🌷",
    "You make my placement stress a little less scary 🫂",
    "You never let me feel like I'm alone in this 💗",
    "You're my personal therapist, hehe 🛋️",
    "You tolerate all my random mood swings 😭",
    "You always know what to say when I'm low 💌",
    "You hype me up like nobody else ✨",
    "You remind me that I'm capable of so much more 🌟",
    "You listen to the same stories a hundred times 😂",
    "You give the best advice (even when I don't listen) 🤭",
    "You make even ordinary days feel special 🎀",
    "You're my go-to person for literally EVERYTHING 🫶",
    "You celebrate my tiniest achievements like crazy 🥹",
    "You never make me feel silly for overthinking ☁️",
    "You make me laugh when I feel like crying 😭",
    "You care in a million little ways 💕",
    "You make me feel understood without explaining much 🦋",
    "You're always just one call away 📞",
    "You never give up on me, even when I do 💜",
    "You're my biggest cheerleader, ALWAYS 📣",
    "You make difficult phases feel a little easier 🌈",
    "I can be my completely unfiltered self around you 🤌",
    "You're the sister I can annoy endlessly 😌",
    "You make me feel that everything will eventually be okay 🧿",
    "I know I can count on you, no matter what 🫂",
    "You're one of my biggest blessings 💗",
    "No amount of thank-yous will ever be enough 🥺",
    "Because you're YOU, and that's more than enough 🎀"
  ],

};

const $ = (id) => document.getElementById(id);

/* ====== Music + cassette ====== */
const music = new Audio('assets/music/better-together.mp3'); // REPLACE: your mp3 goes here
music.loop = true; music.volume = CONFIG.musicVolume;
const cassette = $('cassette');
let userPaused = false, wasPlaying = false, fadeTimer;

function fadeTo(v, ms = 800) {
  clearInterval(fadeTimer);
  const from = music.volume, steps = 20; let i = 0;
  fadeTimer = setInterval(() => {
    music.volume = Math.min(1, Math.max(0, from + ((v - from) * ++i) / steps));
    if (i >= steps) clearInterval(fadeTimer);
  }, ms / steps);
}
const syncCassette = () => cassette.classList.toggle('playing', !music.paused);
music.addEventListener('play', syncCassette);
music.addEventListener('pause', syncCassette);
cassette.addEventListener('click', () => {
  if (music.paused) { userPaused = false; music.volume = CONFIG.musicVolume; music.play().catch(() => {}); }
  else { userPaused = true; music.pause(); }
});
function resumeMusic() {
  if (wasPlaying && !userPaused && music.paused) { music.volume = 0; music.play().catch(() => {}); fadeTo(CONFIG.musicVolume, 1200); }
  wasPlaying = false;
}

/* ====== Opening cover ====== */
$('book').addEventListener('click', () => {
  const cover = $('cover');
  if (cover.classList.contains('open')) return;
  cover.classList.add('open');
  music.play().catch(() => {});          // the tap is what lets the browser play audio
  cassette.classList.add('show');
  setTimeout(() => cover.classList.add('gone'), 1500);
  setTimeout(() => cover.remove(), 2000);
});

/* ====== Screen flow ====== */
const hooks = { 's-ready': enterReady };
function goTo(id) {
  const cur = document.querySelector('.screen.active');
  if (cur?.id === 's-ready') { vid.pause(); resumeMusic(); }
  cur?.classList.remove('active');
  $(id).classList.add('active');
  hooks[id]?.();
}
document.querySelectorAll('[data-next]').forEach((b) =>
  b.addEventListener('click', (e) => { FX.burst(e.clientX, e.clientY); goTo(b.dataset.next); })
);

/* ====== Screen 1: Yes / No ====== */
let noCount = 0;
const yes = $('btn-yes'), no = $('btn-no'), modal = $('modal');
no.addEventListener('click', () => {
  $('modal-text').textContent = CONFIG.noMessages[Math.min(noCount, CONFIG.noMessages.length - 1)];
  modal.classList.add('open');
  no.classList.remove('shake'); void no.offsetWidth; no.classList.add('shake');
});
$('modal-ok').addEventListener('click', () => {
  modal.classList.remove('open');
  noCount++;
  yes.style.setProperty('--s', Math.min(1 + noCount * CONFIG.yesGrowth, CONFIG.yesMaxScale));
  no.textContent = CONFIG.noLabels[Math.min(noCount, CONFIG.noLabels.length - 1)];
  no.style.opacity = Math.max(0.35, 1 - noCount * 0.12);
});
yes.addEventListener('click', (e) => {
  FX.burst(e.clientX, e.clientY, 18);
  yes.style.setProperty('--s', 1);
  goTo('s-ready');
});

/* ====== Screen 2: "Are you ready?" video ====== */
const vid = $('vid-ready'), readyBtn = $('btn-ready');
function showReadyBtn() { readyBtn.classList.remove('hidden'); }
function enterReady() {
  readyBtn.classList.add('hidden');
  vid.muted = true;                            // silent video, the song keeps playing
  vid.currentTime = 0; vid.play().catch(() => {});
  setTimeout(() => { if (vid.readyState === 0) showReadyBtn(); }, 2500); // video file missing -> don't get stuck
}
vid.addEventListener('ended', showReadyBtn);

/* Shows a clear message instead of a blank box when a video can't play */
function guardVideo(v, msgEl, onFail) {
  const fail = (txt) => { msgEl.textContent = txt; msgEl.classList.remove('hidden'); onFail && onFail(); };
  v.addEventListener('error', () => fail('Video not found. Put it at ' + v.getAttribute('src')));
  v.addEventListener('loadedmetadata', () => {
    if (!v.videoWidth) fail("This video's format isn't supported by the browser. Convert it to H.264 MP4 (see README).");
  });
  setTimeout(() => { if (v.readyState === 0) fail('Video not loading. Check the file name: ' + v.getAttribute('src')); }, 3000);
}
guardVideo(vid, $('ready-msg'), showReadyBtn);

/* ====== Screen 3: Envelope + letter ====== */
function typeLetter() {
  const el = $('letter-text'), card = $('letter-card'), full = CONFIG.letter;
  let i = 0, tm;
  const done = () => { clearInterval(tm); el.textContent = full; $('btn-letter-next').classList.remove('hidden'); };
  tm = setInterval(() => { el.textContent = full.slice(0, ++i); card.scrollTop = card.scrollHeight; if (i >= full.length) done(); }, CONFIG.typeSpeed);
  card.addEventListener('click', done, { once: true });   // tap to skip
}
$('envelope').addEventListener('click', (e) => {
  const env = $('envelope');
  env.classList.add('open');
  FX.burst(e.clientX, e.clientY, 14);
  $('env-hint').classList.add('gone');
  setTimeout(() => {
    env.classList.add('away');
    $('letter-card').classList.add('show');
    typeLetter();
  }, 1200);
}, { once: true });

/* ====== Screen 4: Memory Thread ====== */
const thread = $('thread'), sTh = $('s-thread');
const pad = (n) => String(n).padStart(2, '0');
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
svg.id = 'thread-svg'; svg.appendChild(path); thread.appendChild(svg);

const lb = $('lightbox');
function openLightbox(src, cap) {
  const img = lb.querySelector('img');
  img.src = src; img.style.display = src ? '' : 'none';
  lb.querySelector('p').textContent = cap;
  lb.classList.add('open');
}
lb.addEventListener('click', () => lb.classList.remove('open'));

for (let i = 1; i <= CONFIG.photos; i++) {
  const f = document.createElement('figure');
  f.className = 'polaroid';
  f.style.setProperty('--rot', ((i % 2 ? -1 : 1) * (2 + Math.random() * 3)).toFixed(1) + 'deg');
  const STK = ['🌸', '🧸', '⭐', '🦋', '🍓', '☁️', '🎀', '🌈'];
  const cap = CONFIG.captions[i - 1] || `${pad(i)} 💗`;
  f.innerHTML = `<i class="pin"></i><span class="stk">${STK[i % STK.length]}</span><div class="ph" data-label="📷 photo-${pad(i)}"><img src="assets/images/photo-${pad(i)}.jpeg" alt=""></div><figcaption></figcaption>`;
  f.querySelector('figcaption').textContent = cap;
  const img = f.querySelector('img');
  const onLoad = () => { if (img.naturalWidth > img.naturalHeight) f.classList.add('wide'); layoutThread(); };   // landscape photos stay landscape
  img.addEventListener('load', onLoad);
  if (img.complete && img.naturalWidth) setTimeout(onLoad, 0);
  img.addEventListener('error', () => { img.remove(); f.querySelector('.ph').classList.add('missing'); });
  f.addEventListener('click', () => openLightbox(img.isConnected ? img.src : '', cap));
  thread.appendChild(f);
}

let pathLen = 0;
function updateThread() {
  const y = sTh.scrollTop + sTh.clientHeight * 0.9 - thread.offsetTop;
  const p = Math.min(1, Math.max(0, y / thread.offsetHeight));
  path.style.strokeDashoffset = pathLen * (1 - p);
}
function layoutThread() {
  const pts = [...thread.querySelectorAll('.polaroid')].map((p) => [p.offsetLeft + p.offsetWidth / 2, p.offsetTop + 10]);
  if (pts.length < 2) return;
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    d += ` Q${(x0 + x1) / 2},${Math.max(y0, y1) + 50} ${x1},${y1}`;   // string sags between pins
  }
  svg.setAttribute('width', thread.offsetWidth); svg.setAttribute('height', thread.offsetHeight);
  path.setAttribute('d', d);
  pathLen = path.getTotalLength(); path.style.strokeDasharray = pathLen;
  updateThread();
}
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { root: sTh, threshold: 0.15 });
thread.querySelectorAll('.polaroid').forEach((p) => io.observe(p));
sTh.addEventListener('scroll', updateThread, { passive: true });
addEventListener('resize', layoutThread);
hooks['s-thread'] = () => { sTh.scrollTop = 0; layoutThread(); };

/* ====== Screen 5: Why you're my fav didi ====== */
const cards = $('cards');
const nCards = CONFIG.reasons.length, cardCols = nCards <= 21 ? 7 : 6;   // landscape columns
cards.style.setProperty('--cols', cardCols);
cards.style.setProperty('--rows', Math.ceil(nCards / cardCols));
CONFIG.reasons.forEach((t, i) => {
  const c = document.createElement('div');
  c.className = 'sticker'; c.textContent = t;
  c.style.setProperty('--rot', ((i % 2 ? 1 : -1) * (1 + Math.random() * 3)).toFixed(1) + 'deg');
  c.style.setProperty('--d', i * 0.07 + 's');
  c.addEventListener('click', (e) => { c.classList.add('liked'); FX.burst(e.clientX, e.clientY, 8); });
  cards.appendChild(c);
});
hooks['s-fav'] = () => { cards.classList.remove('in'); void cards.offsetWidth; cards.classList.add('in'); $('s-fav').scrollTop = 0; };

/* ====== Screen 6: Gift box + confetti ====== */
function confetti() {
  const cv = $('confetti'), ctx = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#6B5FA4', '#8787CE', '#9995E8', '#BF93D0', '#FDB5A5', '#FDD2A3'];
  const ps = Array.from({ length: 170 }, () => ({
    x: innerWidth / 2, y: innerHeight * 0.55, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 16 - 4,
    s: 6 + Math.random() * 6, c: cols[(Math.random() * cols.length) | 0], r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
  }));
  let t = 0;
  (function frame() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ps.forEach((p) => {
      p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
    });
    if (++t < 220) requestAnimationFrame(frame); else ctx.clearRect(0, 0, cv.width, cv.height);
  })();
}
$('gift').addEventListener('click', (e) => {
  $('gift').classList.add('open');
  setTimeout(() => { confetti(); FX.burst(innerWidth / 2, innerHeight / 2, 24); }, 800);
  setTimeout(() => goTo('s-final'), 3200);
});

/* ====== Screen 7: Final video (song fades out, video audio plays, site stops) ====== */
const fvid = $('vid-final');
guardVideo(fvid, $('final-missing'));
hooks['s-final'] = () => {
  userPaused = true; wasPlaying = false;
  fadeTo(0, 1000); setTimeout(() => music.pause(), 1050);
  cassette.classList.remove('show');
  fvid.currentTime = 0;
  fvid.play().catch(() => { $('final-missing').textContent = 'Tap ▶ to play the video 💗'; $('final-missing').classList.remove('hidden'); });
};

/* ====== Init ====== */
/* ====== Cute extras ====== */
// bouncy letters in every heading
document.querySelectorAll('.big').forEach((h) => {
  const t = h.textContent; h.setAttribute('aria-label', t); h.textContent = ''; let n = 0;
  t.split(' ').forEach((word, wi, arr) => {
    const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
    [...word].forEach((c) => { const l = document.createElement('span'); l.className = 'l'; l.textContent = c; l.style.setProperty('--i', n++); w.appendChild(l); });
    h.appendChild(w); if (wi < arr.length - 1) { h.appendChild(document.createTextNode(' ')); n++; }
  });
});
// floating stickers in the background
[['🧸', 3, 12], ['☁️', 88, 7], ['🌈', 91, 36], ['🍓', 3, 46], ['🦋', 92, 64], ['🎀', 5, 78], ['⭐', 48, 3], ['🐰', 87, 88], ['🌷', 14, 92], ['✨', 68, 94]].forEach(([e, x, y], i) => {
  const s = document.createElement('span');
  s.textContent = e; s.style.left = x + '%'; s.style.top = y + '%';
  s.style.fontSize = 1.5 + (i % 3) * 0.5 + 'rem'; s.style.setProperty('--t', 2.6 + (i % 4) * 0.5 + 's'); s.style.setProperty('--dl', -i * 0.4 + 's');
  $('deco').appendChild(s);
});
// sparkle trail (mouse) + tap sparkles (anywhere)
let lastTrail = 0;
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && Date.now() - lastTrail > 70) { lastTrail = Date.now(); FX.burst(e.clientX, e.clientY, 2); } });
addEventListener('pointerdown', (e) => { if (!e.target.closest('button')) FX.burst(e.clientX, e.clientY, 7); });

FX.startHearts();
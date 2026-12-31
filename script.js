// =========================================================
//  ✏️  SIRF YAHAN APNE NAAM, DATE AUR MESSAGES EDIT KARO
// =========================================================
const CONFIG = {
  yourName: 'pglu',          // Apna naam
  partnerName: 'meri gydiya',         // Unka naam
  relationship: 'wife',     // Girlfriend / Boyfriend / Best Friend / Soulmate
  metDate: '2024-06-03',          // YYYY-MM-DD (03 June 2024)

  // Apni 4 photos 'photos/' folder me 1.jpg, 2.jpg, 3.jpg, 4.jpg naam se rakho
  photos: [
    './photos/1.jpg',
    './photos/2.jpg',
    './photos/3.jpg',
    './photos/4.jpg'              // Last page couple photo
  ],

  reasons: [
    'Your smile can fix even my hardest days in seconds.',
    'The way you care about the smallest little things.',
    'And honestly, I dont even know why I love you this much—I just do, and it keeps getting harder to explain."'
  ],

  letter: `My favourite person,

I don't know what the next year has planned for us...

But if I could choose one thing,
I'd choose a lot more moments with you.

More laughs.
More memories.
More random conversations.
More reasons to smile.

And hopefully...

more us. ❤️

Happy New Year.`,

  promises: [
    'More random late-night talks & endless laughter together.',
    'I will listen to everything you say and understand without giving any advice.',
    'Always standing by your side, no matter what comes next.'
  ],

  finalMsg: "Here's to us and every chapter waiting ahead in 2027. ❤️"
};
// =========================================================

const $ = id => document.getElementById(id);
const escapeHtml = s => String(s || '')
  .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
  .replace(/"/g,'&quot;').replace(/'/g,'&#39;');

function fmtDateDisplay(iso){
  const [y, m, d] = (iso || '2024-06-03').split('-').map(Number);
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return `${String(d).padStart(2,'0')} ${months[(m || 1) - 1]} ${y}`;
}
function parseMetDate(iso){
  const [y, m, d] = (iso || '2024-06-03').split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 0, 0, 0);
}

function photoEl(src, label, isCouple){
  const icon = isCouple ? '💑' : '📸';
  return `<div class="img-slot" style="width:100%">
    <img src="${src}" alt="${escapeHtml(label)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
    <div class="photo-ph" style="display:none"><span style="font-size:28px">${icon}</span><span>${escapeHtml(label)}</span></div>
  </div>`;
}

document.title = `A Surprise for ${CONFIG.partnerName} ❤️`;
$('barBrand').textContent = `For ${CONFIG.partnerName} ♡`;

const daysTotal = Math.max(0, Math.floor((Date.now() - parseMetDate(CONFIG.metDate).getTime()) / 86400000));

const slidesHtml = [
  // 1. Envelope
  `<div class="slide" data-slide="0"><div class="env-wrap">
    <p class="slide-kicker">A Special New Year Surprise</p>
    <h2 class="env-name">${escapeHtml(CONFIG.partnerName)} ♡</h2>
    <div class="envelope" id="envCard" role="button" tabindex="0">
      <div class="env-inside"><span style="font-size:24px">💌</span><p>For my favourite ${escapeHtml(CONFIG.relationship.toLowerCase())}</p></div>
      <div class="env-flap"></div><div class="env-seal">❤️</div>
    </div>
    <p class="env-from">With love, ${escapeHtml(CONFIG.yourName)}</p>
    <p class="env-tap" id="envHint">Tap the envelope to open</p>
  </div></div>`,

  // 2. Days Together Live Counter
  `<div class="slide" data-slide="1">
    <div class="slide-head"><p class="slide-kicker">Where Our Story Began</p><h2 class="slide-title">Since We First Met</h2></div>
    <div class="counter-card">
      <p class="counter-date">${escapeHtml(fmtDateDisplay(CONFIG.metDate))} ♡</p>
      <div class="timer-grid">
        <div class="t-box"><div class="t-num" id="cntDays">--</div><div class="t-lbl">Days</div></div>
        <div class="t-box"><div class="t-num" id="cntHrs">--</div><div class="t-lbl">Hours</div></div>
        <div class="t-box"><div class="t-num" id="cntMins">--</div><div class="t-lbl">Mins</div></div>
        <div class="t-box"><div class="t-num" id="cntSecs">--</div><div class="t-lbl">Secs</div></div>
      </div>
      <p class="counter-note">Every single day since we met has been my favourite chapter. Thank you for turning time into memories.</p>
      <p class="counter-sub" id="cntMonths"></p>
    </div>
  </div>`,

  // 3. Polaroids
  `<div class="slide" data-slide="2">
    <div class="slide-head"><p class="slide-kicker">Our Favourite Moments</p><h2 class="slide-title">Little Memories, Big Love</h2></div>
    <div class="mem-grid">
      <figure class="polaroid">${photoEl(CONFIG.photos[0], 'Memory #1', false)}<figcaption class="polaroid-cap">Always glowing</figcaption></figure>
      <figure class="polaroid">${photoEl(CONFIG.photos[1], 'Memory #2', false)}<figcaption class="polaroid-cap">My favourite smile</figcaption></figure>
      <figure class="polaroid">${photoEl(CONFIG.photos[2], 'Memory #3', false)}<figcaption class="polaroid-cap">Forever grateful</figcaption></figure>
    </div>
  </div>`,

  // 4. Flip Cards
  `<div class="slide" data-slide="3">
    <div class="slide-head"><p class="slide-kicker">Just A Few Out Of A Million</p><h2 class="slide-title">3 Reasons I Love You</h2></div>
    <div class="flip-list">${CONFIG.reasons.map((t, i) => `
      <button type="button" class="flip-card"><div class="flip-inner">
        <div class="flip-front"><span>Reason #${i+1}</span><span>Tap to reveal ✨</span></div>
        <div class="flip-back">${escapeHtml(t)}</div>
      </div></button>`).join('')}</div>
    <p class="flip-hint" id="flipHint">Tap each golden card to flip it</p>
  </div>`,

  // 5. 2026 Wrapped
  `<div class="slide" data-slide="4">
    <div class="slide-head"><p class="slide-kicker">Our Year In Review</p><h2 class="slide-title">2026 Wrapped With You</h2></div>
    <div class="wrapped-grid">
      <div class="stat-tile"><div class="stat-emoji">📅</div><div class="stat-val">${daysTotal.toLocaleString()}</div><div class="stat-lbl">Days since we met</div></div>
      <div class="stat-tile"><div class="stat-emoji">😊</div><div class="stat-val">∞</div><div class="stat-lbl">Smiles you gave me</div></div>
      <div class="stat-tile"><div class="stat-emoji">💌</div><div class="stat-val">1</div><div class="stat-lbl">Favourite person forever</div></div>
      <div class="stat-tile"><div class="stat-emoji">❤️</div><div class="stat-val">100%</div><div class="stat-lbl">Of my heart belongs to you</div></div>
    </div>
  </div>`,

  // 6. Love Letter
  `<div class="slide" data-slide="5">
    <div class="slide-head"><p class="slide-kicker">From My Heart</p><h2 class="slide-title">A Letter For You</h2></div>
    <article class="letter-card">
      <div class="letter-body">${escapeHtml(CONFIG.letter)}</div>
      <div class="letter-sign">— Always yours, ${escapeHtml(CONFIG.yourName)} ❤️</div>
    </article>
  </div>`,

  // 7. Promises
  `<div class="slide" data-slide="6">
    <div class="slide-head"><p class="slide-kicker">Just Between Us</p><h2 class="slide-title">My Promises for 2027 ✨</h2></div>
    <div class="promises-card">
      <p class="promises-sub">Tap each promise to seal it with love</p>
      <div class="promise-list">${CONFIG.promises.map((t, i) => `
        <button type="button" class="promise-item">
          <span class="promise-num">${i+1}</span>
          <span class="promise-text">${escapeHtml(t)}</span>
          <span class="promise-badge">🤍</span>
        </button>`).join('')}</div>
      <p class="promises-status" id="promisesStatus">0 of ${CONFIG.promises.length} sealed</p>
    </div>
  </div>`,

  // 8. Cute Question
  `<div class="slide" data-slide="7"><div class="ask-card">
    <div class="ask-emoji">🥺❤️</div>
    <h2 class="ask-q">One quick question, ${escapeHtml(CONFIG.partnerName)}…<br>Will you stay with me in 2027 too?</h2>
    <div class="ask-btns">
      <button type="button" class="yes-btn" id="yesBtn">Yes, Always! ❤️</button>
      <button type="button" class="no-btn" id="noBtn">No</button>
    </div>
    <p class="ask-reply" id="askReply"></p>
  </div></div>`,

  // 9. Sky Lantern
  `<div class="slide" data-slide="8">
    <div class="slide-head"><p class="slide-kicker">Midnight Ritual</p><h2 class="slide-title">Make a 2027 Wish 🏮</h2></div>
    <div class="lantern-card">
      <div class="lantern-stage"><div class="lantern" id="skyLantern">✨</div></div>
      <input type="text" id="wishInput" class="wish-input" placeholder="Type a secret wish for 2027 (optional)" maxlength="100">
      <div><button type="button" class="yes-btn" id="releaseBtn">Release Lantern ✨</button></div>
      <p class="wish-status" id="wishStatus">Tap to send your wish into the stars</p>
    </div>
  </div>`,

  // 10. Couple Photo Finale
  `<div class="slide" data-slide="9"><div class="final-card">
    <div class="couple-frame">${photoEl(CONFIG.photos[3], 'Our Couple Photo', true)}<p class="couple-cap">${escapeHtml(CONFIG.partnerName)} &amp; ${escapeHtml(CONFIG.yourName)}</p></div>
    <p class="final-msg">${escapeHtml(CONFIG.finalMsg)}</p>
    <h2 class="final-hny">Happy New Year 2027! ✨</h2>
    <div class="final-actions">
      <button type="button" class="pill-btn cream" id="replayBtn">🔁 Replay</button>
      <button type="button" class="pill-btn" id="celebrateBtn">🎆 Fireworks</button>
    </div>
  </div></div>`
];

const stage = $('stage');
stage.innerHTML = slidesHtml.join('');

const totalSlides = slidesHtml.length;
let slideIndex = 0;
let envelopeOpen = false;

$('dots').innerHTML = slidesHtml.map((_, i) => `<button type="button" class="dot" data-go="${i}" aria-label="Page ${i+1}"></button>`).join('');
$('dots').querySelectorAll('.dot').forEach(b => b.addEventListener('click', () => goSlide(Number(b.dataset.go))));

// Music setup (auto-hides if audio/music.mp3 is not uploaded)
const audio = $('bgAudio');
const musicToggle = $('musicToggle');
let audioAvailable = true;
audio.addEventListener('canplay', () => {
  if (audioAvailable) musicToggle.style.display = 'inline-flex';
});
audio.addEventListener('error', () => {
  audioAvailable = false;
  musicToggle.style.display = 'none';
});
function tryPlayMusic(){
  if (!audioAvailable) return;
  audio.play().then(() => {
    musicToggle.style.display = 'inline-flex';
    musicToggle.textContent = '⏸ Pause';
  }).catch(() => {});
}
musicToggle.addEventListener('click', () => {
  if (audio.paused) tryPlayMusic();
  else { audio.pause(); musicToggle.textContent = '🎵 Play'; }
});

// Live Counter
function updateCounter(){
  const diff = Math.max(0, Date.now() - parseMetDate(CONFIG.metDate).getTime());
  const sec = Math.floor(diff / 1000);
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  $('cntDays').textContent = String(d).padStart(2, '0');
  $('cntHrs').textContent = String(h).padStart(2, '0');
  $('cntMins').textContent = String(m).padStart(2, '0');
  $('cntSecs').textContent = String(s).padStart(2, '0');
  $('cntMonths').textContent = `That's over ${Math.floor(d / 30.4375)} wonderful months together ✨`;
}
updateCounter();
setInterval(updateCounter, 1000);

// Interactions
const envCard = $('envCard');
const openEnv = () => {
  if (envelopeOpen) { goSlide(1); return; }
  envelopeOpen = true;
  envCard.classList.add('open');
  $('envHint').textContent = 'Opening…';
  tryPlayMusic();
  burstConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 42);
  setTimeout(() => goSlide(1), 760);
};
envCard.addEventListener('click', openEnv);
envCard.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnv(); } });

const flipCards = stage.querySelectorAll('.flip-card');
flipCards.forEach(c => c.addEventListener('click', () => {
  c.classList.toggle('flipped');
  const count = stage.querySelectorAll('.flip-card.flipped').length;
  $('flipHint').textContent = count === flipCards.length ? 'And so many more reasons every day ❤️' : `${count} of ${flipCards.length} revealed`;
}));

const pButtons = stage.querySelectorAll('.promise-item');
pButtons.forEach(btn => btn.addEventListener('click', () => {
  const sealed = btn.classList.toggle('sealed');
  btn.querySelector('.promise-badge').textContent = sealed ? '❤️' : '🤍';
  const count = stage.querySelectorAll('.promise-item.sealed').length;
  if (count === pButtons.length) {
    $('promisesStatus').textContent = 'All promises sealed forever ❤️';
    burstConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 50);
  } else {
    $('promisesStatus').textContent = `${count} of ${pButtons.length} sealed`;
  }
}));

const noBtn = $('noBtn'), yesBtn = $('yesBtn'), askReply = $('askReply');
const noMsgs = ['Nice try! 😉', 'Nope, not allowed! 😜', 'Think again! ❤️', 'Wrong button haha!'];
let noCount = 0;
noBtn.addEventListener('click', () => {
  noBtn.style.transform = `translate(${(Math.random()-0.5)*140}px, ${(Math.random()-0.5)*70}px)`;
  askReply.textContent = noMsgs[noCount++ % noMsgs.length];
});
yesBtn.addEventListener('click', () => {
  askReply.textContent = 'Yay!! Best answer ever — see you in 2027, my love! ❤️';
  noBtn.style.display = 'none';
  burstConfetti(window.innerWidth / 2, window.innerHeight * 0.42, 75);
});

const releaseBtn = $('releaseBtn'), skyLantern = $('skyLantern');
releaseBtn.addEventListener('click', () => {
  const w = $('wishInput').value.trim();
  skyLantern.classList.add('fly');
  burstConfetti(window.innerWidth / 2, window.innerHeight * 0.5, 45);
  $('wishStatus').textContent = w ? `“${w}” — sent to the stars ✨` : 'Your wish is on its way to the stars ✨';
  releaseBtn.textContent = 'Send Another ✨';
  setTimeout(() => skyLantern.classList.remove('fly'), 2300);
});

$('replayBtn').addEventListener('click', () => {
  envelopeOpen = false;
  envCard.classList.remove('open');
  $('envHint').textContent = 'Tap the envelope to open';
  flipCards.forEach(c => c.classList.remove('flipped'));
  $('flipHint').textContent = 'Tap each golden card to flip it';
  pButtons.forEach(b => { b.classList.remove('sealed'); b.querySelector('.promise-badge').textContent = '🤍'; });
  $('promisesStatus').textContent = `0 of ${pButtons.length} sealed`;
  noBtn.style.display = 'inline-block'; noBtn.style.transform = 'none'; askReply.textContent = '';
  $('wishStatus').textContent = 'Tap to send your wish into the stars'; releaseBtn.textContent = 'Release Lantern ✨';
  goSlide(0);
});
$('celebrateBtn').addEventListener('click', () => {
  burstConfetti(window.innerWidth * 0.3, window.innerHeight * 0.32, 60);
  setTimeout(() => burstConfetti(window.innerWidth * 0.7, window.innerHeight * 0.28, 60), 220);
});

function goSlide(idx){
  if (idx < 0 || idx >= totalSlides) return;
  slideIndex = idx;
  stage.querySelectorAll('.slide').forEach((el, i) => el.classList.toggle('active', i === idx));
  $('dots').querySelectorAll('.dot').forEach((el, i) => el.classList.toggle('active', i === idx));
  $('pageChip').textContent = `Page ${idx + 1} of ${totalSlides}`;
  $('prevBtn').disabled = idx === 0;
  $('nextBtn').disabled = idx === totalSlides - 1;
  $('nextBtn').textContent = idx === 0 ? 'Open →' : (idx === totalSlides - 1 ? 'Done ✓' : 'Next →');
  if (idx === totalSlides - 1) burstConfetti(window.innerWidth / 2, window.innerHeight * 0.3, 65);
}
$('prevBtn').addEventListener('click', () => goSlide(slideIndex - 1));
$('nextBtn').addEventListener('click', () => {
  if (slideIndex === 0 && !envelopeOpen) { envCard.click(); return; }
  goSlide(slideIndex + 1);
});
goSlide(0);

// Ambient particles + confetti
const canvas = $('fxCanvas');
const ctx = canvas.getContext('2d');
let cw = 0, ch = 0;
const resize = () => { cw = canvas.width = window.innerWidth; ch = canvas.height = window.innerHeight; };
resize();
window.addEventListener('resize', resize);

const ambient = Array.from({ length: 34 }, () => ({
  x: Math.random() * 1400, y: Math.random() * 900,
  r: 1.2 + Math.random() * 2.4, vy: -(0.18 + Math.random() * 0.42),
  vx: (Math.random() - 0.5) * 0.25, a: 0.14 + Math.random() * 0.32, gold: Math.random() > 0.35
}));
const confetti = [];
function burstConfetti(x, y, count){
  const palette = ['#f9f3e3','#e8c47a','#e65063','#ff9aa8','#ffd98e'];
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2, spd = 2.4 + Math.random() * 5.8;
    confetti.push({ x, y, vx: Math.cos(ang)*spd, vy: Math.sin(ang)*spd - 2.6, s: 4+Math.random()*5, rot: Math.random()*Math.PI, vr: (Math.random()-0.5)*0.24, c: palette[i%palette.length], life: 1 });
  }
}
(function tick(){
  ctx.clearRect(0, 0, cw, ch);
  for (const p of ambient) {
    p.x += p.vx; p.y += p.vy;
    if (p.y < -12) { p.y = ch + 12; p.x = Math.random() * cw; }
    if (p.x < -12) p.x = cw + 12;
    if (p.x > cw + 12) p.x = -12;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.gold ? `rgba(232,196,122,${p.a})` : `rgba(230,80,99,${p.a})`;
    ctx.fill();
  }
  for (let i = confetti.length - 1; i >= 0; i--) {
    const k = confetti[i];
    k.x += k.vx; k.y += k.vy; k.vy += 0.14; k.rot += k.vr; k.life -= 0.012;
    if (k.life <= 0 || k.y > ch + 20) { confetti.splice(i, 1); continue; }
    ctx.save(); ctx.translate(k.x, k.y); ctx.rotate(k.rot); ctx.globalAlpha = k.life;
    ctx.fillStyle = k.c; ctx.fillRect(-k.s/2, -k.s/2, k.s, k.s*0.6); ctx.restore();
  }
  requestAnimationFrame(tick);
})();

/* ============================================================
   PRATIMA DHAMEL — MOTHER'S DAY TRIBUTE  |  script.js
   ============================================================ */

'use strict';

// ── PHOTO DATA ──────────────────────────────────────────────
const PHOTOS = [
  { src: './photo/624593873_3131862213688397_94284349264786751_n.jpg', cap: { en: 'Mummy 💕', np: 'आमा 💕' } },
  { src: './photo/499786033_2864356900438931_829668774750112576_n.jpg', cap: { en: 'Beautiful as always 🌸', np: 'सधैंजस्तै सुन्दर 🌸' } },
  { src: './photo/489242584_2817679358440019_5052395731874715325_n.jpg', cap: { en: 'My favourite person 🌺', np: 'मेरो मनपर्ने मान्छे 🌺' } },
  { src: './photo/491338580_2827123797495575_1237338624478669655_n.jpg', cap: { en: 'Cherished memories 💖', np: 'हाम्रा बहुमूल्य सम्झनाहरू 💖' } },
  { src: './photo/481056002_2777926072415348_7136393446069343512_n.jpg', cap: { en: 'Always smiling 😊', np: 'सधैं मुस्कुराउँदै 😊' } },
  { src: './photo/461599591_2647801938761096_6135387842230801962_n.jpg', cap: { en: 'Our beautiful moments 💕', np: 'हाम्रा सुन्दर क्षणहरू 💕' } },
  { src: './photo/504979689_2887103798164241_1151119192113633326_n.jpg', cap: { en: 'Mummy, so radiant 🌸', np: 'आमा, कति चम्किलो 🌸' } },
  { src: './photo/508004684_2897591103782177_1955879332073661770_n.jpg', cap: { en: 'Forever love 💗', np: 'सदाको माया 💗' } },
  { src: './photo/508173081_2897836030424351_4515284855207929990_n.jpg', cap: { en: 'My whole world 🌺', np: 'मेरो सम्पूर्ण संसार 🌺' } },
  { src: './photo/47352485_2274390879460996_1054347319354327040_n.jpg', cap: { en: 'Her timeless grace 💕', np: 'उहाँको अनन्त सौम्यता 💕' } },
  { src: './photo/34792083_898833933657914_5153555602345033728_n.jpg', cap: { en: 'Always there for me 🌸', np: 'सधैं मेरो साथमा 🌸' } },
  { src: './photo/44488034_2038519303105513_2570598855062061056_n.jpg', cap: { en: 'Precious times 💖', np: 'बहुमूल्य समय 💖' } },
  { src: './photo/504481063_2886604474880840_737879546223895327_n.jpg', cap: { en: 'Mummy 💕', np: 'आमा 💕' } },
  { src: './photo/507202836_2898000300407924_4725176351397681619_n.jpg', cap: { en: 'Priceless 🌺', np: 'अमूल्य 🌺' } },
  { src: './photo/502585728_2879720035569284_1066760069329028719_n.jpg', cap: { en: 'My everything 💗', np: 'मेरो सर्वस्व 💗' } },
  { src: './photo/503441736_2878939572313997_294834704095282966_n.jpg', cap: { en: 'That beautiful smile 😊', np: 'त्यो सुन्दर मुस्कान 😊' } },
  { src: './photo/508107783_2898000277074593_3871696637551963588_n.jpg', cap: { en: 'Love and light 💕', np: 'माया र उज्यालो 💕' } },
  { src: './photo/508131879_2897866297087991_3690787135848622634_n.jpg', cap: { en: 'Mummy 🌸', np: 'आमा 🌸' } },
  { src: './photo/508210866_2898000270407927_5559228011402386743_n.jpg', cap: { en: 'My forever hero 💖', np: 'मेरो सदाको नायिका 💖' } },
];

// ── TIMELINE EVENTS ────────────────────────────────────────────
const TIMELINE_EVENTS = {
  en: [
    { year: "The Beginning", text: "From my first steps to my first words, you were my guiding light. You taught me how to love and how to be kind." },
    { year: "Growing Up", text: "Through school days and childhood dreams, you sacrificed silently to give me a life better than your own." },
    { year: "The Hard Times", text: "When the world was heavy, your embrace was the only shelter I ever needed. Your strength kept me going." },
    { year: "Today & Always", text: "Now and forever, I realize that out of everything I have, being your son is my greatest privilege." }
  ],
  np: [
    { year: "सुरुवात", text: "मेरो पहिलो पाइलादेखि पहिलो शब्दसम्म, तपाईं मेरो मार्गदर्शक हुनुहुन्थ्यो। तपाईंले मलाई माया गर्न र दयालु हुन सिकाउनुभयो।" },
    { year: "हुर्कंदै गर्दा", text: "स्कुलका दिनहरू र बाल्यकालका सपनाहरूमा, तपाईंले मलाई राम्रो जीवन दिन चुपचाप त्याग गर्नुभयो।" },
    { year: "कठिन समय", text: "जब संसार भारी हुन्थ्यो, तपाईंको अँगालो नै मेरो एक मात्र आश्रय थियो। तपाईंको शक्तिले मलाई अघि बढ्न मद्दत गर्यो।" },
    { year: "आज र सधैं", text: "अहिले र सधैंका लागि, मैले महसुस गरेको छु कि मसँग भएका सबै कुराहरूमध्ये, तपाईंको छोरा हुनु मेरो सबैभन्दा ठूलो सौभाग्य हो।" }
  ]
};

// ── JAR REASONS ──────────────────────────────────────────────
const JAR_REASONS = [
  { en: "For always cooking my favorite meals when I come home.", np: "म घर आउँदा सधैं मेरो मनपर्ने खाना पकाइदिनुभएकोमा।" },
  { en: "For your warm hugs that fix everything.", np: "सबै कुरा ठिक गर्ने तपाईंको न्यानो अँगालोको लागि।" },
  { en: "For sacrificing your own dreams so I could chase mine.", np: "मलाई मेरो सपना पूरा गर्न तपाईंले आफ्नो सपना त्याग गर्नुभएकोमा।" },
  { en: "For being my biggest cheerleader in life.", np: "जीवनमा मेरो सबैभन्दा ठूलो प्रेरणा हुनुभएकोमा।" },
  { en: "For your endless patience, even when I was difficult.", np: "म गाह्रो हुँदा पनि तपाईंको असीमित धैर्यताको लागि।" },
  { en: "For teaching me how to be kind and strong.", np: "मलाई दयालु र बलियो हुन सिकाउनुभएकोमा।" },
  { en: "For praying for me every single day.", np: "मेरो लागि हरेक दिन प्रार्थना गर्नुभएकोमा।" },
  { en: "For the way your smile lights up the whole house.", np: "तपाईंको मुस्कानले पूरै घर उज्यालो बनाउने तरिकाको लागि।" },
  { en: "For loving me unconditionally, no matter what.", np: "जे भए पनि मलाई निस्वार्थ माया गर्नुभएकोमा।" },
  { en: "Just for being you—the best mom in the world.", np: "संसारको सर्वश्रेष्ठ आमा हुनुभएकोमा।" }
];

// ── STATE ────────────────────────────────────────────────────
let lang = 'en';
let slideIdx = 0;
let lbIdx = 0;
let slideTimer = null;
let musicPlaying = false;

// ── HTML5 AUDIO PLAYER ──────────────────────────────────────
// Using a freely streamable instrumental love song (public domain / CC)
const bgAudio = new Audio();
bgAudio.src = './photo/Aama आमा - Laxmi (Lyrics Video).mp4';
bgAudio.loop = true;
bgAudio.volume = 0.5;
bgAudio.preload = 'auto';

// ── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildGallery();
  buildTimeline();
  buildSparkles();
  startPetals();
  startSlideshow();
  initScrollReveal();
  initNavbarScroll();
  initCustomCursor();
  initTouchGestures();
  initDoubleTap();
  initDeviceOrientation();
  initJar();
  initParallaxZoom();
  initLoveCounter();
});

// ═══════════════════════════════════════════════════════════
// FALLING PETALS (Canvas)
// ═══════════════════════════════════════════════════════════
function startPetals() {
  const canvas = document.getElementById('petalCanvas');
  const ctx = canvas.getContext('2d');

  let mouse = { x: -1000, y: -1000 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseout', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const SHAPES = ['🌸', '🌺', '💕', '🌷', '❤️', '💗'];
  const COUNT = 35;
  const petals = Array.from({ length: COUNT }, () => spawnPetal(canvas, true));

  function spawnPetal(canvas, random = false) {
    return {
      x: Math.random() * canvas.width,
      y: random ? Math.random() * canvas.height : -30,
      size: Math.random() * 18 + 11,
      baseVy: Math.random() * 1.2 + 0.4,
      baseVx: Math.random() * 0.8 - 0.4,
      vy: 0,
      vx: 0,
      rot: Math.random() * 360,
      rotV: Math.random() * 2.5 - 1.2,
      alpha: Math.random() * 0.5 + 0.4,
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
    };
  }

  (function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petals.forEach(p => {
      // Mouse Interaction
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const interactDist = 150;

      if (dist < interactDist) {
        const force = (interactDist - dist) / interactDist;
        p.vx += (dx / dist) * force * 0.4;
        p.vy += (dy / dist) * force * 0.4;
      }

      // Return to base velocity gently
      p.vx += (p.baseVx - p.vx) * 0.05;
      p.vy += (p.baseVy - p.vy) * 0.05;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.font = `${p.size}px serif`;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillText(p.shape, -p.size / 2, p.size / 2);
      ctx.restore();

      p.y += p.vy;
      p.x += p.vx;
      p.rot += p.rotV;

      if (p.y > canvas.height + 35) Object.assign(p, spawnPetal(canvas));
      if (p.x < -35) p.x = canvas.width + 35;
      if (p.x > canvas.width + 35) p.x = -35;
    });
    requestAnimationFrame(draw);
  })();
}

// ═══════════════════════════════════════════════════════════
// SPARKLES (Wish Section)
// ═══════════════════════════════════════════════════════════
function buildSparkles() {
  const field = document.getElementById('sparkleField');
  if (!field) return;

  const CSS = `@keyframes twinkle {
    0%,100%{opacity:0;transform:scale(.4)}
    50%{opacity:1;transform:scale(1)}
  }`;
  const sheet = document.createElement('style');
  sheet.textContent = CSS;
  document.head.appendChild(sheet);

  const ICONS = ['✨', '⭐', '💫', '🌟', '💖'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('span');
    el.style.cssText = `
      position:absolute;
      font-size:${Math.random() * 14 + 10}px;
      top:${Math.random() * 100}%;
      left:${Math.random() * 100}%;
      animation:twinkle ${Math.random() * 2 + 1.2}s ease-in-out infinite ${Math.random() * 2}s;
      pointer-events:none;
    `;
    el.textContent = ICONS[Math.floor(Math.random() * ICONS.length)];
    field.appendChild(el);
  }
}

// ═══════════════════════════════════════════════════════════
// GALLERY
// ═══════════════════════════════════════════════════════════
function buildGallery() {
  buildSlideshow();
  buildGrid();
  buildPolaroids();
}

function buildSlideshow() {
  const track = document.getElementById('slideshowTrack');
  const dots = document.getElementById('slideDots');
  if (!track || !dots) return;

  PHOTOS.forEach((photo, i) => {
    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.cap.en;
    img.className = 'slide' + (i === 0 ? ' active' : '');
    img.loading = 'lazy';
    img.onclick = () => openLightbox(i);
    track.appendChild(img);

    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Photo ${i + 1}`);
    dot.onclick = () => goToSlide(i);
    dots.appendChild(dot);
  });
}

function buildGrid() {
  const grid = document.getElementById('gridContainer');
  if (!grid) return;
  PHOTOS.forEach((photo, i) => {
    const item = document.createElement('div');
    item.className = 'grid-item';
    item.innerHTML = `<img src="${photo.src}" alt="${photo.cap.en}" loading="lazy">`;
    item.onclick = () => openLightbox(i);
    grid.appendChild(item);
  });
}

function buildPolaroids() {
  const container = document.getElementById('polaroidContainer');
  if (!container) return;
  PHOTOS.forEach((photo, i) => {
    const p = document.createElement('div');
    p.className = 'polaroid';
    p.innerHTML = `
      <img src="${photo.src}" alt="${photo.cap[lang]}" loading="lazy">
      <p class="polaroid-caption">${photo.cap[lang]}</p>`;

    // 3D Tilt Effect
    p.addEventListener('mousemove', (e) => {
      const rect = p.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -12;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 12;

      p.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.08) translateY(-6px)`;
      p.style.zIndex = 10;
      p.style.transition = 'none';
      p.style.boxShadow = 'var(--shadow-lg)';
    });

    p.addEventListener('mouseleave', () => {
      p.style.transform = '';
      p.style.zIndex = '';
      p.style.transition = 'all 0.5s var(--ease)';
      p.style.boxShadow = '';
    });

    p.onclick = () => openLightbox(i);
    container.appendChild(p);
  });
}

// gallery mode switch
window.switchGallery = function (mode) {
  document.querySelectorAll('.gallery-view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.gallery-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(`view-${mode}`).classList.add('active');
  document.getElementById(`tab-${mode}`).classList.add('active');
  mode === 'slideshow' ? startSlideshow() : stopSlideshow();
};

// slideshow controls
function startSlideshow() {
  stopSlideshow();
  slideTimer = setInterval(() => changeSlide(1), 3800);
}
function stopSlideshow() {
  clearInterval(slideTimer);
}
function goToSlide(idx) {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  if (!slides.length) return;

  haptic(30);
  slides[slideIdx].classList.remove('active');
  dots[slideIdx].classList.remove('active');

  slideIdx = (idx + PHOTOS.length) % PHOTOS.length;

  slides[slideIdx].classList.add('active');
  dots[slideIdx].classList.add('active');

  const counter = document.getElementById('slideCounter');
  if (counter) counter.textContent = `${slideIdx + 1} / ${PHOTOS.length}`;
}
window.changeSlide = function (dir) { goToSlide(slideIdx + dir); };

// ═══════════════════════════════════════════════════════════
// LIGHTBOX
// ═══════════════════════════════════════════════════════════
function openLightbox(idx) {
  haptic(30);
  lbIdx = idx;
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  img.src = PHOTOS[idx].src;
  img.alt = PHOTOS[idx].cap[lang];
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}
window.closeLightbox = function () {
  haptic(20);
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
};
window.lightboxNav = function (dir) {
  haptic(30);
  lbIdx = (lbIdx + dir + PHOTOS.length) % PHOTOS.length;
  const img = document.getElementById('lightboxImg');
  img.src = PHOTOS[lbIdx].src;
  img.alt = PHOTOS[lbIdx].cap[lang];
};
// close lightbox with Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') window.closeLightbox();
  if (e.key === 'ArrowLeft') window.lightboxNav(-1);
  if (e.key === 'ArrowRight') window.lightboxNav(1);
});

// ═══════════════════════════════════════════════════════════
// TIMELINE
// ═══════════════════════════════════════════════════════════
function buildTimeline() {
  renderTimeline();
}
function renderTimeline() {
  const list = document.getElementById('timelineContainer');
  if (!list) return;
  list.innerHTML = '';
  TIMELINE_EVENTS[lang].forEach((event, i) => {
    const item = document.createElement('div');
    item.className = 'timeline-event';
    item.innerHTML = `
      <div class="timeline-content">
        <div class="timeline-year">${event.year}</div>
        <div class="timeline-text">${event.text}</div>
      </div>`;
    list.appendChild(item);
    setTimeout(() => {
      if (item.getBoundingClientRect().top < window.innerHeight) {
        item.classList.add('visible');
      }
    }, i * 80);
  });
  observeTimelineItems();
}
function observeTimelineItems() {
  const io = new IntersectionObserver(entries => {
    entries.forEach((e, idx) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), idx * 100);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.timeline-event:not(.visible)').forEach(el => io.observe(el));
}

// ═══════════════════════════════════════════════════════════
// LANGUAGE TOGGLE
// ═══════════════════════════════════════════════════════════
window.toggleLanguage = function () {
  haptic(30);
  lang = lang === 'en' ? 'np' : 'en';

  // nav button label
  document.getElementById('langText').textContent = lang === 'en' ? 'नेपाली' : 'English';

  // static text nodes
  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.id === 'letterBody' && el.dataset.typed) {
      startTypingLetter();
    } else {
      el.textContent = el.getAttribute(`data-${lang}`);
    }
  });

  // gallery tab text (also have data-en)
  document.querySelectorAll('[data-en].gallery-tab').forEach(el => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });

  // polaroid captions
  document.querySelectorAll('.polaroid').forEach((p, i) => {
    const cap = p.querySelector('.polaroid-caption');
    if (cap) cap.textContent = PHOTOS[i]?.cap?.[lang] ?? '';
  });

  // timeline
  renderTimeline();

  document.documentElement.lang = lang === 'en' ? 'en' : 'ne';
};

// ═══════════════════════════════════════════════════════════
// TAP-TO-START OVERLAY + MUSIC PLAYER
// ═══════════════════════════════════════════════════════════

/** Called when user clicks the "Open with Love" button */
window.startExperience = function () {
  const overlay = document.getElementById('tapOverlay');
  overlay.classList.add('hidden');

  // Request Device Orientation permission on iOS 13+
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    DeviceOrientationEvent.requestPermission().catch(console.error);
  }

  // Start music on user gesture (required by all modern browsers)
  bgAudio.play().then(() => {
    musicPlaying = true;
    updateMusicBtn();
  }).catch((err) => {
    console.warn('Audio play failed:', err);
  });
};

/** Music play/pause toggle */
window.toggleMusic = function () {
  haptic(30);
  if (musicPlaying) {
    bgAudio.pause();
    musicPlaying = false;
  } else {
    bgAudio.play().then(() => {
      musicPlaying = true;
      updateMusicBtn();
    }).catch((err) => console.warn('Audio play failed:', err));
  }
  updateMusicBtn();
};

function updateMusicBtn() {
  const icon = document.getElementById('musicIcon');
  const label = document.querySelector('.music-label');
  const btn = document.getElementById('musicBtn');
  if (!icon) return;
  icon.textContent = musicPlaying ? '⏸️' : '🎵';
  if (btn) {
    if (musicPlaying) btn.classList.add('playing');
    else btn.classList.remove('playing');
  }
  if (label) {
    label.setAttribute('data-en', musicPlaying ? 'Pause Music' : 'Play Music');
    label.setAttribute('data-np', musicPlaying ? 'संगीत रोक्नुस्' : 'संगीत बजाउनुस्');
    label.textContent = label.getAttribute(`data-${lang}`);
  }
}

// ═══════════════════════════════════════════════════════════
// SCROLL REVEAL & TYPING EFFECT
// ═══════════════════════════════════════════════════════════
let typeInterval = null;
function startTypingLetter() {
  const lb = document.getElementById('letterBody');
  if (!lb) return;
  const text = lb.getAttribute(`data-${lang}`);
  lb.textContent = '';
  let i = 0;
  if (typeInterval) clearInterval(typeInterval);
  typeInterval = setInterval(() => {
    lb.textContent += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(typeInterval);
  }, 35);
}

function initScrollReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        if (e.target.id === 'letterBody' && !e.target.dataset.typed) {
          e.target.dataset.typed = 'true';
          startTypingLetter();
        }
        if (e.target.classList.contains('wish-card') && !confettiTriggered) {
          triggerConfetti();
        }
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  const lb = document.getElementById('letterBody');
  if (lb) io.observe(lb);
}

// ═══════════════════════════════════════════════════════════
// NAVBAR SCROLL SHADOW
// ═══════════════════════════════════════════════════════════
function initNavbarScroll() {
  const nav = document.getElementById('navbar');
  const progress = document.getElementById('progressBar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
    if (progress) {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      progress.style.width = scrolled + "%";
    }
  }, { passive: true });
}

// ═══════════════════════════════════════════════════════════
// CUSTOM CURSOR & SPARKLES
// ═══════════════════════════════════════════════════════════
function initCustomCursor() {
  if (window.innerWidth <= 768) return; // Disable on mobile/touch

  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);

  window.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });

  window.addEventListener('mousedown', () => cursor.classList.add('clicking'));
  window.addEventListener('mouseup', () => cursor.classList.remove('clicking'));

  window.addEventListener('click', (e) => {
    createClickSparkle(e.clientX, e.clientY);
  });
}

function createClickSparkle(x, y, heartsOnly = false) {
  const count = heartsOnly ? 8 : 5;
  const shapes = heartsOnly ? ['💖', '❤️', '💕', '💗'] : ['💖', '✨', '🌸', '💕'];
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'click-sparkle';
    s.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    document.body.appendChild(s);

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 40 + 20;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    s.style.left = `${x}px`;
    s.style.top = `${y}px`;
    s.style.setProperty('--tx', `${tx}px`);
    s.style.setProperty('--ty', `${ty}px`);

    setTimeout(() => s.remove(), 800);
  }
}

// ═══════════════════════════════════════════════════════════
// CONFETTI BURST (Final Wish)
// ═══════════════════════════════════════════════════════════
let confettiTriggered = false;
function triggerConfetti() {
  if (confettiTriggered) return;
  confettiTriggered = true;

  const count = 60;
  const shapes = ['💖', '🌺', '🌸', '✨'];

  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'confetti-piece';
    s.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    document.body.appendChild(s);

    const angle = Math.random() * Math.PI * 2;
    // More velocity upwards
    const velocity = Math.random() * 20 + 10;
    const tx = Math.cos(angle) * velocity * 15;
    const ty = Math.sin(angle) * velocity * 15 - 300;

    s.style.left = `50%`;
    s.style.top = `80%`;
    s.style.setProperty('--tx', `${tx}px`);
    s.style.setProperty('--ty', `${ty}px`);

    setTimeout(() => s.remove(), 2500);
  }
}

// ═══════════════════════════════════════════════════════════
// MOBILE ENHANCEMENTS (Swipe, Haptic, Double Tap)
// ═══════════════════════════════════════════════════════════
function haptic(pattern = 30) {
  if (navigator.vibrate) navigator.vibrate(pattern);
}

function initTouchGestures() {
  let touchStartX = 0;
  let touchEndX = 0;

  function handleSwipe(dir, type) {
    if (type === 'slideshow') changeSlide(dir);
    if (type === 'lightbox') lightboxNav(dir);
    haptic(40);
  }

  const track = document.getElementById('slideshowTrack');
  if (track) {
    track.addEventListener('touchstart', e => touchStartX = e.changedTouches[0].screenX, { passive: true });
    track.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 40) handleSwipe(1, 'slideshow');
      if (touchEndX - touchStartX > 40) handleSwipe(-1, 'slideshow');
    }, { passive: true });
  }

  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.addEventListener('touchstart', e => touchStartX = e.changedTouches[0].screenX, { passive: true });
    lightbox.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 40) handleSwipe(1, 'lightbox');
      if (touchEndX - touchStartX > 40) handleSwipe(-1, 'lightbox');
    }, { passive: true });
  }
}

function initDoubleTap() {
  let lastTap = 0;
  document.addEventListener('touchstart', (e) => {
    const now = Date.now();
    if (now - lastTap < 300 && e.target && e.target.tagName && e.target.tagName.toLowerCase() === 'img') {
      e.preventDefault();
      haptic([30, 50, 30]);
      createClickSparkle(e.touches[0].clientX, e.touches[0].clientY, true);
    }
    lastTap = now;
  }, { passive: false });
}

// ═══════════════════════════════════════════════════════════
// 3D MAGIC LOCKET & DEVICE ORIENTATION (MOBILE OPTIMIZATION)
// ═══════════════════════════════════════════════════════════
window.openLocket = function () {
  const locket = document.getElementById('locketElement');
  if (locket && !locket.classList.contains('open')) {
    haptic([30, 50, 30]);
    locket.classList.add('open');
    setTimeout(() => {
      const rect = locket.getBoundingClientRect();
      createClickSparkle(rect.left + rect.width / 2, rect.top + rect.height / 2, false);
    }, 400);
  }
};

function initDeviceOrientation() {
  window.addEventListener('deviceorientation', (e) => {
    if (!e.gamma || !e.beta) return;

    // gamma is the left-to-right tilt in degrees, where right is positive
    // beta is the front-to-back tilt in degrees, where front is positive
    let xTilt = e.gamma;
    let yTilt = e.beta - 45; // assume phone is held at 45 degree angle

    // Constrain the tilt to a reasonable range
    xTilt = Math.max(-30, Math.min(30, xTilt));
    yTilt = Math.max(-30, Math.min(30, yTilt));

    // Calculate rotation
    const rotY = (xTilt / 30) * 15; // Max 15deg rotation
    const rotX = -(yTilt / 30) * 15;

    requestAnimationFrame(() => {
      // Apply to hero photo ring
      const heroRing = document.querySelector('.hero-photo-ring');
      if (heroRing) {
        heroRing.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      }

      // Apply to polaroids
      const polaroids = document.querySelectorAll('.polaroid');
      polaroids.forEach(p => {
        // Only apply if we are on a touch device
        if (window.innerWidth <= 768) {
          p.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        }
      });
    });
  }, { passive: true });
}

// ═══════════════════════════════════════════════════════════
// VIRTUAL JAR
// ═══════════════════════════════════════════════════════════
function initJar() {
  const container = document.getElementById('jarStars');
  if (!container) return;

  const colors = ['#ffd1dc', '#fffdd0', '#e0b0ff', '#d4f0f0', '#ffe4e1'];
  for (let i = 0; i < 20; i++) {
    const chit = document.createElement('div');
    chit.className = 'jar-chit';
    chit.style.left = `${Math.random() * 70 + 10}%`;
    chit.style.top = `${Math.random() * 75 + 15}%`;
    chit.style.setProperty('--rot', `${Math.random() * 360}deg`);
    chit.style.animationDelay = `${Math.random() * 2}s`;
    chit.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    container.appendChild(chit);
  }
}

window.drawReason = function () {
  const jar = document.getElementById('jarElement');
  if (!jar) return;

  haptic([30, 50]);

  // Shake animation
  jar.classList.remove('shake');
  void jar.offsetWidth; // trigger reflow
  jar.classList.add('shake');

  // Pick random reason
  const reason = JAR_REASONS[Math.floor(Math.random() * JAR_REASONS.length)];

  setTimeout(() => {
    const modal = document.getElementById('noteModal');
    const text = document.getElementById('noteText');
    text.textContent = reason[lang];
    text.setAttribute('data-en', reason.en);
    text.setAttribute('data-np', reason.np);

    modal.classList.add('active');

    // Sparkles
    const rect = jar.getBoundingClientRect();
    createClickSparkle(rect.left + rect.width / 2, rect.top - 20, false);
  }, 400);
};

window.closeNote = function () {
  const modal = document.getElementById('noteModal');
  if (modal) {
    haptic(20);
    modal.classList.remove('active');
  }
};

// ═══════════════════════════════════════════════════════════
// PARALLAX ZOOM (Apple-like Scroll)
// ═══════════════════════════════════════════════════════════
function initParallaxZoom() {
  const heroWrapper = document.querySelector('.hero-photo-wrapper');
  const heroContent = document.querySelector('.hero-content');

  if (!heroWrapper || !heroContent) return;

  // Remove animation after it finishes so inline transform works smoothly
  heroWrapper.addEventListener('animationend', (e) => {
    if (e.animationName === 'fadeSlideUp') {
      heroWrapper.style.animation = 'none';
      heroWrapper.style.opacity = '1';
    }
  });

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const maxScroll = window.innerHeight;

    if (scrollY < maxScroll) {
      // Scale photo up as we scroll down
      const scale = 1 + (scrollY * 0.0012);
      // Move photo down slightly for parallax effect
      const yOffset = scrollY * 0.25;

      // Apply transform to the wrapper
      heroWrapper.style.transform = `translateY(${yOffset}px) scale(${scale})`;

      // Fade out the entire hero content smoothly
      const contentOpacity = 1 - (scrollY / (maxScroll * 0.6));
      heroContent.style.opacity = Math.max(0, contentOpacity);
    }
  }, { passive: true });
}


// ═══════════════════════════════════════════════════════════
// LIVE LOVE COUNTER
// ═══════════════════════════════════════════════════════════

// ── Change this to Aakash's actual birth date ──────────────
// Format: new Date(YEAR, MONTH-1, DAY)
// Currently set to August 15, 2004
const BIRTH_DATE = new Date(2004, 7, 15);   // month is 0-indexed

// Average resting heart rate (bpm) — used for the heartbeat count
const HEART_BPM = 72;

function initLoveCounter() {
  const elYears = document.getElementById('numYears');
  const elDays = document.getElementById('numDays');
  const elHours = document.getElementById('numHours');
  const elSeconds = document.getElementById('numSeconds');
  const elBeats = document.getElementById('heartbeatCount');

  if (!elYears || !elDays || !elHours || !elSeconds || !elBeats) return;

  // Helper: flash-tick animation on a counter number element
  function tickEl(el) {
    el.classList.remove('tick');
    void el.offsetWidth; // reflow
    el.classList.add('tick');
    setTimeout(() => el.classList.remove('tick'), 160);
  }

  // Format large numbers with commas for readability
  function fmt(n) {
    return n.toLocaleString('en-IN');
  }

  let prevSeconds = -1;
  let prevMinutes = -1;
  let prevHours = -1;

  function updateCounter() {
    const now = new Date();
    const diff = now - BIRTH_DATE;   // milliseconds since birth

    const totalSeconds = Math.floor(diff / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHoursAll = Math.floor(totalMinutes / 60);
    const totalDaysAll = Math.floor(totalHoursAll / 24);

    // Years (integer)
    const years = now.getFullYear() - BIRTH_DATE.getFullYear() -
      (now < new Date(now.getFullYear(),
        BIRTH_DATE.getMonth(),
        BIRTH_DATE.getDate()) ? 1 : 0);

    // Remaining days after full years
    const anniversaryThisYear = new Date(
      now.getFullYear(), BIRTH_DATE.getMonth(), BIRTH_DATE.getDate()
    );
    const refDate = now >= anniversaryThisYear
      ? anniversaryThisYear
      : new Date(now.getFullYear() - 1, BIRTH_DATE.getMonth(), BIRTH_DATE.getDate());
    const daysRemaining = Math.floor((now - refDate) / (1000 * 60 * 60 * 24));

    // Hours within current day
    const hoursRemaining = now.getHours();

    // Seconds within current minute
    const secsRemaining = now.getSeconds();

    // Total heartbeats = totalSeconds × (72 / 60)
    const beats = Math.floor(totalSeconds * (HEART_BPM / 60));

    // Update elements, animate only when value changes
    if (secsRemaining !== prevSeconds) {
      elSeconds.textContent = String(secsRemaining).padStart(2, '0');
      tickEl(elSeconds);
      elBeats.textContent = fmt(beats);
      prevSeconds = secsRemaining;
    }
    if (hoursRemaining !== prevHours) {
      elHours.textContent = String(hoursRemaining).padStart(2, '0');
      tickEl(elHours);
      prevHours = hoursRemaining;
    }
    if (Math.floor(totalSeconds / 60) !== prevMinutes) {
      elDays.textContent = fmt(daysRemaining);
      elYears.textContent = fmt(years);
      tickEl(elDays);
      prevMinutes = Math.floor(totalSeconds / 60);
    }
  }

  // Run immediately, then tick every second
  updateCounter();
  setInterval(updateCounter, 1000);
}

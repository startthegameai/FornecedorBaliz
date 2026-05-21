/* ═══════════════════════════════════════
   BALIZ STORE — teste.js
   ═══════════════════════════════════════ */


/* ── Nav scroll glass ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 28);
}, { passive: true });

/* ── Scroll fade-in ── */
const fadeEls = document.querySelectorAll('.fade-in');
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const siblings = [...entry.target.parentElement.children].filter(c => c.classList.contains('fade-in') && !c.classList.contains('visible'));
    let baseDelay = 0;
    siblings.forEach((sib, i) => {
      setTimeout(() => sib.classList.add('visible'), baseDelay + i * 70);
    });
    if (!entry.target.classList.contains('visible')) {
      entry.target.classList.add('visible');
    }
    fadeObs.unobserve(entry.target);
  });
}, { threshold: .1, rootMargin: '0px 0px -30px 0px' });
fadeEls.forEach(el => fadeObs.observe(el));

/* ── Text scramble ── */
const CHARS = '!@#$%^&*<>?/\\[]{}|0123456789ABCDEFabcdef';

function scramble(el, text, delay = 0) {
  let frame = 0;
  const totalFrames = text.length * 5;
  const queue = text.split('').map((char, i) => ({
    char,
    start: i * 3,
    end:   i * 3 + 8
  }));

  setTimeout(() => {
    function tick() {
      let out = '';
      let done = 0;
      queue.forEach(item => {
        if (frame >= item.end) {
          out += item.char;
          done++;
        } else if (frame >= item.start) {
          out += `<span style="color:rgba(144,97,249,.5)">${CHARS[Math.floor(Math.random() * CHARS.length)]}</span>`;
        } else {
          out += '<span style="opacity:.1">_</span>';
        }
      });
      el.innerHTML = out;
      if (done < queue.length) {
        frame++;
        requestAnimationFrame(tick);
      }
    }
    tick();
  }, delay);
}

// Trigger scramble once when hero is in view
const heroObs = new IntersectionObserver(entries => {
  if (!entries[0].isIntersecting) return;
  scramble(document.getElementById('scramble1'), 'Compre conta de', 400);
  scramble(document.getElementById('scramble2'), 'VALORANT', 600);
  scramble(document.getElementById('scramble3'), 'pelo menor preço.', 900);
  heroObs.disconnect();
}, { threshold: .2 });
const heroEl = document.getElementById('hero');
if (heroEl) heroObs.observe(heroEl);

/* ── Supplier widget (mantido para uso futuro) ── */
if (false) { // desativado — widget removido do hero
const accounts = {
  val: [
    { rank: 'IMMORTAL 2', color: '#b57cf8', skins: 18, vp: 875, price: 21.40 },
    { rank: 'RADIANT',    color: '#ffd700', skins: 34, vp: 1200, price: 58.00 },
    { rank: 'DIAMANTE 3', color: '#60a5fa', skins: 9,  vp: 250,  price: 12.80 },
    { rank: 'PLATINA 1',  color: '#a0d0d0', skins: 5,  vp: 0,    price: 7.50  },
    { rank: 'OURO 2',     color: '#fbbf24', skins: 3,  vp: 100,  price: 5.20  },
    { rank: 'IMMORTAL 1', color: '#b57cf8', skins: 14, vp: 450,  price: 18.90 },
    { rank: 'PLATINA 3',  color: '#a0d0d0', skins: 7,  vp: 150,  price: 9.40  },
  ],
  cs: [
    { rank: 'GLOBAL ELITE',  color: '#ffd700', skins: 22, vp: 0,   price: 31.00 },
    { rank: 'SUPREMO',       color: '#c084fc', skins: 8,  vp: 0,   price: 14.50 },
    { rank: 'MESTRE',        color: '#60a5fa', skins: 4,  vp: 0,   price: 8.20  },
    { rank: 'AK · LEVEL 20', color: '#fbbf24', skins: 14, vp: 0,   price: 18.00 },
  ],
  fn: [
    { rank: 'SEASON 1-3',    color: '#ffd700', skins: 47, vp: 800,  price: 38.00 },
    { rank: '200+ SKINS',    color: '#c084fc', skins: 200,vp: 1500, price: 62.00 },
    { rank: '50+ SKINS',     color: '#60a5fa', skins: 51, vp: 300,  price: 19.00 },
    { rank: '20+ SKINS',     color: '#a0d0d0', skins: 22, vp: 0,    price: 8.50  },
  ]
};

let currentGame = 'val';
let currentAccounts = [...accounts.val].sort(() => Math.random() - .5).slice(0, 3);

function renderAccounts(list) {
  const el = document.getElementById('wAccounts');
  if (!el) return;
  el.innerHTML = list.map(a => `
    <div class="w-acc">
      <div class="w-acc-rank">
        <span class="rank-dot" style="background:${a.color}; box-shadow:0 0 6px ${a.color}40"></span>
        <span class="w-acc-rank-name">${a.rank}</span>
      </div>
      <span class="w-acc-meta">${a.skins} skins · ${a.vp > 0 ? a.vp + 'VP' : '0VP'} · BR</span>
      <span class="w-acc-price">R$ ${a.price.toFixed(2).replace('.', ',')}</span>
    </div>
  `).join('');
}

renderAccounts(currentAccounts);

// Tabs
document.querySelectorAll('.w-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.w-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentGame = tab.dataset.game;
    const pool = accounts[currentGame];
    currentAccounts = [...pool].sort(() => Math.random() - .5).slice(0, 3);
    renderAccounts(currentAccounts);
  });
});

// Auto-refresh bottom account every 3.5s
setInterval(() => {
  const pool = accounts[currentGame];
  const fresh = pool[Math.floor(Math.random() * pool.length)];
  currentAccounts = [currentAccounts[0], currentAccounts[1], fresh];
  // Only replace last row (remove + re-add)
  const el = document.getElementById('wAccounts');
  if (!el) return;
  const rows = el.querySelectorAll('.w-acc');
  if (rows[2]) {
    rows[2].style.opacity = '0';
    rows[2].style.transform = 'translateY(6px)';
    rows[2].style.transition = 'opacity .2s, transform .2s';
    setTimeout(() => {
      renderAccounts(currentAccounts);
    }, 220);
  }
}, 3500);

// Fluctuate count
let baseCount = 847;
setInterval(() => {
  const delta = Math.floor(Math.random() * 5) - 2;
  baseCount = Math.max(800, baseCount + delta);
  const el = document.getElementById('wCount');
  if (el) el.textContent = baseCount + ' contas';
}, 4000);

} // fim if(false) — widget desativado

/* ── Horizontal scroll — 1 card por vez ── */
(function() {
  const pin   = document.querySelector('.h-pin');
  const track = document.getElementById('hTrack');
  const dots  = document.querySelectorAll('.h-dot');
  if (!pin || !track) return;

  const slides = track.children; // intro + 4 cards = 5
  const N = slides.length;       // 5

  let lastIndex = -1;

  function getSlideWidth() {
    return slides[0] ? slides[0].offsetWidth : 0;
  }

  function update() {
    if (window.innerWidth <= 960) return;

    const rect       = pin.getBoundingClientRect();
    const scrollable = pin.offsetHeight - window.innerHeight;
    const raw        = Math.max(0, Math.min(1, -rect.top / scrollable));

    // Qual slide está ativo (0..N-1)
    const exactIdx  = raw * (N - 1);
    const activeIdx = Math.round(exactIdx);

    // Centraliza o slide ativo na viewport
    const sw           = getSlideWidth();
    const gap          = 48;
    const step         = sw + gap;
    const centerOffset = window.innerWidth / 2 - sw / 2;
    const targetX      = centerOffset - activeIdx * step;

    track.style.transform = `translateX(${targetX}px)`;

    // Destaca o slide ativo
    if (activeIdx !== lastIndex) {
      lastIndex = activeIdx;
      Array.from(slides).forEach((el, i) => {
        el.classList.toggle('h-active', i === activeIdx);
      });
      dots.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
    }
  }

  function setup() {
    if (window.innerWidth > 960) {
      // Ativa o primeiro slide imediatamente
      if (slides[0]) slides[0].classList.add('h-active');
      if (dots[0])   dots[0].classList.add('active');
      window.addEventListener('scroll', update, { passive: true });
      update();
    } else {
      // Mobile: remove pin, deixa scroll nativo
      Array.from(slides).forEach(el => {
        el.classList.remove('h-active');
        el.style.opacity = '';
        el.style.transform = '';
      });
    }
  }

  setup();
  window.addEventListener('resize', () => {
    window.removeEventListener('scroll', update);
    setup();
  });
})();

/* ── 3D Tilt on cards ── */
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top)  / rect.height;
    const rx = (y - .5) * -12;
    const ry = (x - .5) * 12;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
    // Radial glow follows mouse on pain cards
    card.style.setProperty('--gx', (x * 100) + '%');
    card.style.setProperty('--gy', (y * 100) + '%');
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .6s cubic-bezier(.4,0,.2,1)';
    setTimeout(() => { card.style.transition = ''; }, 600);
  });
});



/* ── Count-up (stats) ── */
function countUp(el) {
  const target = parseInt(el.dataset.count);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const dur    = 1600;
  const start  = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);
    const v = Math.floor(e * target);
    const fmt = el.hasAttribute('data-nofmt');
    el.textContent = prefix + (fmt ? v : v.toLocaleString('pt-BR')) + suffix;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = prefix + (fmt ? target : target.toLocaleString('pt-BR')) + suffix;
  }
  requestAnimationFrame(tick);
}

const countEls = document.querySelectorAll('[data-count]');
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    countUp(e.target);
    countObs.unobserve(e.target);
  });
}, { threshold: .5 });
countEls.forEach(el => countObs.observe(el));

/* ── FAQ ── */
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item    = btn.closest('.faq-item');
    const answer  = btn.nextElementSibling;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(open => {
      open.classList.remove('open');
      open.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      open.querySelector('.faq-a').style.maxHeight = '0';
    });
    if (!wasOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

/* ── Smooth anchor scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
  });
});

/* ── CTA tracking ── */
document.querySelectorAll('[data-cta]').forEach(el => {
  el.addEventListener('click', () => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'cta_click', { event_label: el.dataset.cta });
    }
  });
});

/* ── YouTube IFrame API — autoplay muted + unmute overlay ── */
(function() {
  var tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  var first = document.getElementsByTagName('script')[0];
  first.parentNode.insertBefore(tag, first);
})();

var ytPlayer;
window.onYouTubeIframeAPIReady = function() {
  if (!document.getElementById('ytPlayer')) return;
  ytPlayer = new YT.Player('ytPlayer', {
    videoId: 'GKL-M7Ye3ho',
    playerVars: {
      autoplay:        1,
      mute:            1,
      rel:             0,
      modestbranding:  1,
      playsinline:     1,
      controls:        1,
      iv_load_policy:  3,
    },
    events: {
      onReady: function(e) { e.target.playVideo(); }
    }
  });
};

/* ── Typewriter — testimonials heading ── */
(function() {
  var el = document.getElementById('testiType');
  if (!el) return;
  var phrases = ['Quem comprou,', 'não volta para lojinhas.'];
  var pi = 0, ci = 0, deleting = false;

  function tick() {
    var phrase = phrases[pi];
    if (!deleting) {
      ci++;
      el.textContent = phrase.slice(0, ci);
      if (ci === phrase.length) {
        deleting = true;
        setTimeout(tick, 2000);
        return;
      }
      setTimeout(tick, 75);
    } else {
      ci--;
      el.textContent = phrase.slice(0, ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 40);
    }
  }
  tick();
})();

/* Unmute on overlay click */
var unmuteEl = document.getElementById('videoUnmute');
if (unmuteEl) {
  unmuteEl.addEventListener('click', function() {
    if (ytPlayer && typeof ytPlayer.unMute === 'function') {
      ytPlayer.seekTo(0);
      ytPlayer.unMute();
      ytPlayer.setVolume(100);
    }
    unmuteEl.classList.add('hidden');
  });
}

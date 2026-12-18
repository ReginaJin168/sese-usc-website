import './style.css';
import {
  site,
  mission,
  community,
  goals,
  departments,
  events,
  team,
  typewriterWords,
  joinSteps,
} from './content.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* ---------------- Icons (stroke icons, 24x24) ---------------- */
const ICONS = {
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
  rocket:
    '<path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.1 2.1 0 0 0-2.9-.1z"/><path d="M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  users:
    '<path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20"/><circle cx="10" cy="8" r="3.5"/><path d="M20 20v-1.5a3.5 3.5 0 0 0-2.6-3.4M15.5 4.6a3.5 3.5 0 0 1 0 6.8"/>',
  megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12"/>',
  handshake:
    '<path d="m11 17 2 2a1.4 1.4 0 0 0 2-2"/><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a2.8 2.8 0 0 0-4 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a3.9 3.9 0 0 1 4.9-.5l.5.3a3.8 3.8 0 0 0 2.8.5L21 6.5"/><path d="m21 3 1 9h-2M3 3 2 12l6.5 6.5a1.4 1.4 0 0 0 2-2M3 4h8"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/>',
  coffee: '<path d="M17 8h1a3 3 0 0 1 0 6h-1"/><path d="M3 8h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6V8z"/><path d="M7 2v2.5M11 2v2.5M15 2v2.5"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4M8 22h8"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0"/>',
  discord:
    '<path d="M8.5 15.5c2.3 1 4.7 1 7 0M7 7.5a14 14 0 0 1 10 0l1.5 2.5c1.3 2.5 1.8 5 1.5 7.5-1.2 1-2.6 1.7-4 2l-1-2M7 7.5 5.5 10C4.2 12.5 3.7 15 4 17.5c1.2 1 2.6 1.7 4 2l1-2"/><circle cx="9" cy="12.5" r="1"/><circle cx="15" cy="12.5" r="1"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
};
const icon = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.star}</svg>`;

/* ---------------- Render content ---------------- */
function render() {
  // Links that use the contact email / join form
  const mailto = `mailto:${site.email}`;
  $$('[data-email-link]').forEach((a) => (a.href = mailto));
  $$('[data-email-text]').forEach((a) => (a.textContent = site.email));
  $$('[data-join-link]').forEach((a) => {
    a.href = site.joinFormUrl;
    if (/^https?:/.test(site.joinFormUrl)) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });
  $('[data-location]').textContent = site.location;

  // USC logo: shown in the About section and the footer, each on a white
  // plate (the file has a white background). Hidden while site.uscLogo is empty.
  if (site.uscLogo) {
    const uscImg = (cls) =>
      `<span class="usc-plate ${cls}"><img class="usc-logo" src="${esc(site.uscLogo)}" alt="University of Southern California" width="601" height="197" loading="lazy" /></span>`;
    $('[data-usc-footer]').innerHTML = uscImg('');
    const navUsc = $('[data-usc-nav]');
    navUsc.className = 'nav__usc';
    navUsc.innerHTML = `<span class="usc-plate usc-plate--sm"><img class="usc-logo" src="${esc(site.uscLogo)}" alt="at USC" width="601" height="197" /></span>`;
    $('[data-usc-about]').innerHTML = `
      ${uscImg('usc-plate--lg')}
      <p>A student-run community at the <strong>University of Southern California</strong>, open to every major and every year.</p>`;
  }
  $('[data-year]').textContent = new Date().getFullYear();

  // Marquee
  const words = ['Engineering', 'Science', 'Business', 'Communication', 'Research', 'Entrepreneurship', 'Careers', 'Community'];
  const run = words.map((w) => `<span>${w}</span>`).join('');
  $('[data-marquee]').innerHTML = run + run; // duplicated for a seamless loop

  // Mission statement — split into words for the scroll highlight
  const highlight = new Set(['emerging', 'research', 'real-world', 'problems']);
  $('[data-words]').innerHTML = mission
    .split(' ')
    .map((w) => `<span class="sw${highlight.has(w.replace(/[.,]/g, '')) ? ' hl' : ''}">${esc(w)}</span>`)
    .join(' ');
  $('[data-community]').textContent = community;

  $('[data-goals]').innerHTML = goals
    .map(
      (g, i) => `
      <article class="card goal reveal" style="--d:${i * 0.08}s">
        <span class="goal__num">0${i + 1}</span>
        <div class="icon-badge">${icon(g.icon)}</div>
        <h3>${esc(g.title)}</h3>
        <p>${esc(g.text)}</p>
      </article>`,
    )
    .join('');

  // Departments around the orbit
  const orbit = $('[data-orbit]');
  orbit.insertAdjacentHTML(
    'beforeend',
    departments
      .map(
        (d, i) => `
      <article class="dept reveal" style="--d:${0.1 + i * 0.1}s" data-index="${i}">
        <div class="dept__icon">${icon(d.icon)}</div>
        <h3>${esc(d.name)}</h3>
        <p>${esc(d.text)}</p>
      </article>`,
      )
      .join(''),
  );

  // Events bento
  const palettes = [
    ['rgba(200,16,46,.55)', 'rgba(255,204,0,.16)', '85%', '10%'],
    ['rgba(255,204,0,.30)', 'rgba(200,16,46,.22)', '90%', '0%'],
    ['rgba(120,90,255,.30)', 'rgba(255,204,0,.12)', '80%', '20%'],
    ['rgba(200,16,46,.40)', 'rgba(60,160,255,.14)', '75%', '5%'],
  ];
  $('[data-events]').innerHTML = events
    .map((e, i) => {
      const [c1, c2, px, py] = palettes[i % palettes.length];
      const art = e.image
        ? `<img src="${esc(e.image)}" alt="" loading="lazy" />`
        : `<div class="ph" style="--c1:${c1};--c2:${c2};--px:${px};--py:${py}"><div class="ph__glyph">${icon(e.icon)}</div></div>`;
      return `
      <article class="card event${e.featured ? ' event--featured' : ''} reveal" style="--d:${i * 0.08}s">
        <div class="event__art">${art}</div>
        <div class="event__body">
          <span class="event__tag">${icon(e.icon)}${esc(e.tag)}</span>
          <h3>${esc(e.title)}</h3>
          <p>${esc(e.text)}</p>
          ${e.featured ? `<a href="#join" class="btn btn--light btn--sm event__cta">Get notified ${icon('arrow')}</a>` : ''}
        </div>
      </article>`;
    })
    .join('');

  // Team
  const tones = [
    ['rgba(200,16,46,.6)', 'rgba(255,204,0,.25)'],
    ['rgba(255,204,0,.35)', 'rgba(200,16,46,.35)'],
    ['rgba(200,16,46,.45)', 'rgba(120,90,255,.3)'],
    ['rgba(255,150,60,.4)', 'rgba(200,16,46,.3)'],
    ['rgba(120,90,255,.35)', 'rgba(255,204,0,.25)'],
  ];
  $('[data-team]').innerHTML = team
    .map((m, i) => {
      const [c1, c2] = tones[i % tones.length];
      const initials = m.name
        .split(/\s+/)
        .map((p) => p[0])
        .join('')
        .slice(0, 2);
      const photo = m.photo
        ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" />`
        : `<div class="member__initials" style="--c1:${c1};--c2:${c2}" aria-hidden="true">${esc(initials)}</div>`;
      const link = m.linkedin
        ? `<a class="member__link" href="${esc(m.linkedin)}" target="_blank" rel="noopener" aria-label="${esc(m.name)} on LinkedIn">${icon('linkedin')}</a>`
        : '';
      return `
      <article class="card member reveal" style="--d:${i * 0.07}s">
        <div class="member__photo">${photo}</div>
        <div class="member__meta">
          <div><h3>${esc(m.name)}</h3><p>${esc(m.role)}</p></div>
          ${link}
        </div>
      </article>`;
    })
    .join('');

  // Join steps
  $('[data-steps]').innerHTML = joinSteps
    .map((s) => `<li><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`)
    .join('');

  // Footer socials
  const s = site.socials;
  const socials = [
    s.instagram && ['instagram', s.instagram, 'Instagram'],
    s.linkedin && ['linkedin', s.linkedin, 'LinkedIn'],
    s.discord && ['discord', s.discord, 'Discord'],
    s.email && ['mail', mailto, 'Email'],
  ].filter(Boolean);
  $('[data-socials]').innerHTML = socials
    .map(
      ([ic, href, label]) =>
        `<a href="${esc(href)}" aria-label="${label}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${icon(ic)}</a>`,
    )
    .join('');
}

/* ---------------- Split headings into words ---------------- */
function splitHeadings() {
  $$('.split').forEach((el) => {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.innerHTML = text
      .split(/\s+/)
      .map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${esc(w)}</span></span>`)
      .join(' ');
  });
}

/* ---------------- Reveal on scroll ---------------- */
function reveals() {
  const els = $$('.reveal, .split');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  );
  els.forEach((el) => io.observe(el));
}

/* ---------------- Nav: scrolled state, mobile menu, active link ---------------- */
function nav() {
  const navEl = $('#nav');
  const burger = $('.nav__burger');
  const menu = $('#mobile-menu');
  const onScroll = () => navEl.classList.toggle('scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setOpen = (open) => {
    navEl.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
  };
  burger.addEventListener('click', () => setOpen(menu.hidden));
  menu.addEventListener('click', (e) => e.target.closest('a') && setOpen(false));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false));
  window.addEventListener('resize', () => window.innerWidth > 860 && setOpen(false));

  const links = $$('.nav__links a');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  ['top', 'about', 'departments', 'events', 'team', 'join'].forEach((id) => io.observe(document.getElementById(id)));
}

/* ---------------- Mission words light up while scrolling ---------------- */
function statementScroll() {
  const el = $('[data-words]');
  const words = $$('.sw', el);
  if (reduceMotion) return words.forEach((w) => w.classList.add('on'));
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 when the paragraph enters at 85% of the viewport, 1 when it reaches 35%
    const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.5)));
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  };
  update();
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
}

/* ---------------- Position departments around the orbit ---------------- */
function layoutOrbit() {
  const orbit = $('[data-orbit]');
  const depts = $$('.dept', orbit);
  const place = () => {
    const r = parseFloat(getComputedStyle(orbit).getPropertyValue('--r')) || 300;
    depts.forEach((d, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / depts.length;
      d.style.setProperty('--dx', `${Math.cos(a) * r * 1.08}px`);
      d.style.setProperty('--dy', `${Math.sin(a) * r * 0.86}px`);
    });
  };
  place();
  window.addEventListener('resize', place);
}

/* ---------------- Card spotlight + team tilt ---------------- */
function pointerEffects() {
  if (reduceMotion || !window.matchMedia('(hover: hover)').matches) return;
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest?.('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
    if (card.classList.contains('member')) {
      card.style.setProperty('--rx', `${(x / r.width - 0.5) * 10}deg`);
      card.style.setProperty('--ry', `${(0.5 - y / r.height) * 10}deg`);
    }
  });
  const hero = $('.hero');
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', `${(e.clientX / r.width - 0.5) * 80}px`);
    hero.style.setProperty('--my', `${(e.clientY / r.height - 0.5) * 60}px`);
  });
}

/* ---------------- Typewriter ---------------- */
function typewriter() {
  const el = $('[data-typewriter]');
  if (reduceMotion) {
    el.textContent = typewriterWords[0];
    return;
  }
  let w = 0;
  let c = 0;
  let deleting = false;
  let started = false;
  const tick = () => {
    const word = typewriterWords[w];
    c += deleting ? -1 : 1;
    el.textContent = word.slice(0, c);
    let delay = deleting ? 45 : 95;
    if (!deleting && c === word.length) {
      deleting = true;
      delay = 1700;
    } else if (deleting && c === 0) {
      deleting = false;
      w = (w + 1) % typewriterWords.length;
      delay = 350;
    }
    setTimeout(tick, delay);
  };
  new IntersectionObserver((entries, io) => {
    if (entries[0].isIntersecting && !started) {
      started = true;
      io.disconnect();
      tick();
    }
  }).observe(el.parentElement);
}

/* ---------------- Hero constellation canvas ---------------- */
function constellation() {
  const canvas = $('.hero__canvas');
  const ctx = canvas.getContext('2d');
  const hero = $('.hero');
  let w, h, dpr, points, raf;
  const mouse = { x: -9999, y: -9999 };

  const init = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth;
    h = hero.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(110, (w * h) / 13000));
    points = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.4 + 0.5,
      gold: Math.random() < 0.18,
    }));
  };

  const LINK = 130;
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of points) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      // gentle pull toward the cursor
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const d = Math.hypot(dx, dy);
      if (d < 180) {
        p.x += dx * 0.004;
        p.y += dy * 0.004;
      }
    }
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      for (let j = i + 1; j < points.length; j++) {
        const b = points[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) {
          const near = Math.hypot(mouse.x - a.x, mouse.y - a.y) < 180;
          ctx.strokeStyle = near
            ? `rgba(255,204,0,${(1 - d / LINK) * 0.35})`
            : `rgba(255,255,255,${(1 - d / LINK) * 0.09})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    for (const p of points) {
      ctx.fillStyle = p.gold ? 'rgba(255,204,0,.85)' : 'rgba(255,255,255,.55)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  };

  init();
  if (reduceMotion) {
    draw();
    cancelAnimationFrame(raf);
    return;
  }
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  hero.addEventListener('pointerleave', () => {
    mouse.x = mouse.y = -9999;
  });
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(init, 150);
  });
  // Pause the animation while the hero is off-screen
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    if (e.isIntersecting) raf = requestAnimationFrame(draw);
  }).observe(hero);
}

render();
splitHeadings();
reveals();
nav();
statementScroll();
layoutOrbit();
pointerEffects();
typewriter();
constellation();

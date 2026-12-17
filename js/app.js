// ═══════════════════════════════════════════════════════════════
//  Human Upgrade — js/app.js (V2)
//  Silky Portal Dive, 24 Fine-Line SVGs, Interactive Constellation,
//  Practice Sheet Drawer, LocalStorage Progress & Gentle Chimes
// ═══════════════════════════════════════════════════════════════

(function () {
  'use strict';

  const STORAGE_KEY = 'human_upgrade_active_v1';
  const BUBBLE_SIZES = [128, 122, 134, 126, 130, 124];

  // ── 24 Bespoke Thin-Stroke (1.35px) SVG Icons ──
  const PRACTICE_SVGS = {
    meditation: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>`,
    psychedelic: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12c0-4.2 3.1-7.5 7-7.5s7 3.3 7 7.5H5z"/><path d="M10 12v6.5a2 2 0 0 0 4 0V12"/><circle cx="9.5" cy="8.5" r=".8" fill="currentColor"/><circle cx="14.5" cy="9" r=".8" fill="currentColor"/></svg>`,
    dialogue: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a7 7 0 0 1 13-3.5M20 13a7 7 0 0 1-13 3.5L4 19l1.2-3.2"/><circle cx="10" cy="12" r=".7" fill="currentColor"/><circle cx="14" cy="12" r=".7" fill="currentColor"/></svg>`,
    cinema: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="10,8.5 16,12 10,15.5"/></svg>`,
    ritual: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2 2.4 2.8 4.4 0 6.5-2.8-2.1-2-4.1 0-6.5z"/><rect x="8.5" y="10.5" width="7" height="9.5" rx="1.5"/><line x1="6" y1="20" x2="18" y2="20"/></svg>`,
    nature: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5c-6.5.5-11.5 5-12 12 7-.5 11.5-5.5 12-12z"/><path d="M7 17c2.5-3 6-6.5 10-9"/><path d="M5 19l2-2"/></svg>`,

    sharing: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5"/></svg>`,
    journal: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="16" rx="2"/><line x1="9.5" y1="8.5" x2="14.5" y2="8.5"/><line x1="9.5" y1="12" x2="14.5" y2="12"/><line x1="9.5" y1="15.5" x2="12.5" y2="15.5"/></svg>`,
    mirror: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="10.5" rx="5.5" ry="7"/><path d="M9.5 8.5l5 4"/><line x1="12" y1="17.5" x2="12" y2="21"/><line x1="9" y1="21" x2="15" y2="21"/></svg>`,
    therapy: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20c4.5-2.4 7-5.5 7-10.2 0-2.5-1.8-4.3-4.1-4.3-1.3 0-2.3.7-2.9 1.7-.6-1-1.6-1.7-2.9-1.7C6.8 5.5 5 7.3 5 9.8c0 4.7 2.5 7.8 7 10.2z"/><path d="M9 12h6M12 9v6"/></svg>`,
    art: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M8 14c1.5-3 3.5-5 8-6"/><circle cx="9.5" cy="9.5" r=".8" fill="currentColor"/><circle cx="15" cy="15" r=".8" fill="currentColor"/></svg>`,
    vulnerability: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19.5s-6.5-4.3-6.5-9.5a3.7 3.7 0 0 1 6.5-2.4 3.7 3.7 0 0 1 6.5 2.4c0 5.2-6.5 9.5-6.5 9.5z"/><circle cx="12" cy="11.2" r="1.4"/></svg>`,

    anatomy: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="6" r="2"/><circle cx="6.5" cy="14" r="2"/><circle cx="17.5" cy="14" r="2"/><circle cx="12" cy="18.5" r="1.8"/><path d="M12 8v8.7M8.2 12.8l2.5-5.3M15.8 12.8l-2.5-5.3M8.4 14.9l2.1 2.4M15.6 14.9l-2.1 2.4"/></svg>`,
    systems: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="8" ry="3.2"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`,
    reading: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 6.5c2.5-1 5.5-.5 8.5 1.5 3-2 6-2.5 8.5-1.5v11.5c-2.5-1-5.5-.5-8.5 1.5-3-2-6-2.5-8.5-1.5V6.5z"/><line x1="12" y1="8" x2="12" y2="19.5"/></svg>`,
    podcasts: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="11" r="2"/><path d="M8.5 14.5a5 5 0 0 1 0-7M15.5 7.5a5 5 0 0 1 0 7M5.5 17a8.8 8.8 0 0 1 0-12M18.5 5a8.8 8.8 0 0 1 0 12M12 13v7"/></svg>`,
    critical: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><polygon points="12,3 20,12 12,21 4,12"/><circle cx="12" cy="12" r="2.2"/></svg>`,
    synthesis: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/></svg>`,

    energy: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><polygon points="13,3 6,13.5 11.5,13.5 11,21 18,10.5 12.5,10.5"/></svg>`,
    sensuality: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20c4.5-3 6.5-6.5 6.5-10.5A6.5 6.5 0 0 0 12 3a6.5 6.5 0 0 0-6.5 6.5C5.5 13.5 7.5 17 12 20z"/><circle cx="12" cy="9.5" r="2.2"/></svg>`,
    yoga: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="6" r="2"/><path d="M7 12.5l5-2.5 5 2.5"/><path d="M5 17.5c2.2-1.8 4.8-2.5 7-2.5s4.8.7 7 2.5"/><line x1="12" y1="10" x2="12" y2="15"/></svg>`,
    strength: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><rect x="3.5" y="9" width="2.5" height="6" rx=".8"/><rect x="18" y="9" width="2.5" height="6" rx=".8"/><rect x="7" y="7.5" width="2" height="9" rx=".7"/><rect x="15" y="7.5" width="2" height="9" rx=".7"/></svg>`,
    cardio: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,13 7.5,13 10,6.5 13.5,17.5 16,12 21,12"/></svg>`,
    recovery: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 14.5A6.5 6.5 0 0 1 9.5 6.5a6.5 6.5 0 1 0 8 8z"/></svg>`
  };

  // ── Subtle Web Audio Harmonic Chimes ──
  const SoundFX = {
    enabled: false,
    ctx: null,
    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled && !this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new Ctx();
      }
      if (this.enabled && this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (this.enabled) this.chime(528, 0.08, 0.25);
      return this.enabled;
    },
    chime(freq = 432, vol = 0.055, dur = 0.24) {
      if (!this.enabled || !this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + dur);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(vol, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
      } catch {}
    }
  };

  // ── State ──
  let isAnimating = false;
  let currentCat = null;
  let currentItemIdx = -1;
  let lastOpenedCard = null;
  let constellationToken = 0;
  const activePractices = loadActivePractices();

  function practiceId(catKey, idx) {
    return `${catKey}:${idx}`;
  }

  function loadActivePractices() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveActivePractices() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...activePractices]));
    } catch {}
    updateProgressUI();
  }

  function updateProgressUI() {
    const total = CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);
    const countEl = document.getElementById('progressCount');
    if (countEl) countEl.textContent = `${activePractices.size} / ${total}`;

    // Refresh home card completion dots
    CATEGORIES.forEach((cat) => {
      const card = document.querySelector(`.card[data-key="${cat.key}"]`);
      if (!card) return;
      const dots = card.querySelectorAll('.card-dot');
      cat.items.forEach((_, idx) => {
        if (dots[idx]) dots[idx].classList.toggle('active', activePractices.has(practiceId(cat.key, idx)));
      });
    });
  }

  function iconMarkup(item, size = 42) {
    if (item.iconImg) {
      return `<img class="bubble-icon-img" src="${item.iconImg}" alt="${item.title}" width="${size}" height="${size}" loading="eager" decoding="async">`;
    }
    if (item.iconKey && PRACTICE_SVGS[item.iconKey]) return PRACTICE_SVGS[item.iconKey];
    return `<span style="font-size:1.35rem">${item.icon || '✦'}</span>`;
  }

  function triggerTitleLineDraw() {
    const line = document.getElementById('catHairline');
    if (!line) return;
    line.classList.remove('drawing');
    void line.offsetWidth;
    line.classList.add('drawing');
  }

  function revealBubblesWithFloat() {
    const token = ++constellationToken;
    const slots = document.querySelectorAll('#subGrid .sub-slot');

    const settleSlot = (slot) => {
      if (token !== constellationToken || slot.classList.contains('leaving') || slot.classList.contains('settled')) {
        return;
      }
      slot.classList.remove('in');
      slot.classList.add('settled', 'interactive', 'floating');
    };

    slots.forEach((slot, i) => {
      slot.classList.remove('floating', 'settled', 'interactive', 'leaving', 'in');
      void slot.offsetWidth;

      const onEnd = (e) => {
        if (e.target !== slot) return;
        if (e.animationName !== 'bubbleEmerge' && e.animationName !== 'bubbleEmergeMobile') return;
        slot.removeEventListener('animationend', onEnd);
        settleSlot(slot);
      };
      slot.addEventListener('animationend', onEnd);
      slot.classList.add('in');

      // Enable hover/click as soon as this bubble reaches its orbit
      const revealDelayMs = (0.10 + i * 0.11) * 1000;
      setTimeout(() => {
        if (token !== constellationToken || slot.classList.contains('leaving')) return;
        slot.classList.add('interactive');
      }, revealDelayMs + 520);
    });

    // Safety fallback if animationend does not fire (e.g. background tab or reduced motion)
    const maxFinishMs = Math.ceil((0.10 + Math.max(0, slots.length - 1) * 0.11 + 0.92) * 1000) + 280;
    setTimeout(() => {
      if (token !== constellationToken) return;
      slots.forEach(settleSlot);
    }, maxFinishMs);
  }

  // ── Build Home Gallery Cards ──
  function buildCards() {
    const grid = document.getElementById('cardGrid');
    grid.innerHTML = '';

    CATEGORIES.forEach((cat) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.dataset.key = cat.key;
      card.style.setProperty('--card-rgb', cat.accentRgb || '214, 182, 118');

      const dotsHTML = cat.items
        .map((_, idx) => `<span class="card-dot${activePractices.has(practiceId(cat.key, idx)) ? ' active' : ''}"></span>`)
        .join('');

      card.innerHTML = `
        <div class="card-bg-img"><img src="${cat.image}" alt="${cat.name}"></div>
        <div class="card-sheen"></div>
        <div class="card-scrim"></div>
        <div class="card-top-badge">
          <span class="card-num">${cat.num}</span>
          <div class="card-dots">${dotsHTML}</div>
        </div>
        <div class="card-footer">
          <h2 class="card-name">${cat.name}</h2>
          <span class="card-sub">${cat.sub}</span>
          <span class="card-cta">Izpētīt ceļu →</span>
        </div>
      `;

      // Magnetic 3D tilt + specular sheen tracking
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 7.5;
        const ry = (px - 0.5) * 9.0;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });

      card.addEventListener('click', (e) => openCat(cat.key, card, e));
      grid.appendChild(card);
    });
  }

  // ── Build Bottom Pillar Dock ──
  function buildPillarDock() {
    const dock = document.getElementById('pillarDock');
    dock.innerHTML = '';
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dock-item';
      btn.dataset.key = cat.key;
      btn.innerHTML = `<span class="dock-num">${cat.num}</span><span>${cat.name}</span>`;
      btn.addEventListener('click', () => switchPillar(cat.key));
      dock.appendChild(btn);
    });
  }

  function applyCategoryTheme(cat) {
    const root = document.documentElement.style;
    root.setProperty('--cat-accent', cat.accent || '#d6b676');
    root.setProperty('--cat-rgb', cat.accentRgb || '214, 182, 118');
    if (window.shaderLayer && window.shaderTints) {
      const t = window.shaderTints[cat.key] || window.shaderTints.home;
      window.shaderLayer.setTint(t[0], t[1], t[2]);
    }
    document.querySelectorAll('.dock-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.key === cat.key);
    });
  }

  // ── Populate Category Screen & Constellation ──
  function populateCatScreen(cat) {
    currentCat = cat;
    closePracticeSheet(false);
    applyCategoryTheme(cat);

    document.getElementById('catEyebrow').textContent = `${cat.num} — HUMAN UPGRADE`;
    document.getElementById('catTitleLarge').textContent = cat.name;
    document.getElementById('catDescLine').textContent = cat.sub;
    document.getElementById('catTagline').textContent = cat.tagline || '';

    const grid = document.getElementById('subGrid');
    grid.innerHTML = '';

    const count = cat.items.length;
    const isDesktop = window.innerWidth > 820;
    const radius = isDesktop ? Math.min(window.innerHeight * 0.32, window.innerWidth * 0.255, 290) : 0;

    cat.items.forEach((item, i) => {
      const slot = document.createElement('div');
      slot.className = 'sub-slot';
      slot.dataset.idx = String(i);

      const floatWrap = document.createElement('div');
      floatWrap.className = 'sub-float';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sub-card';
      btn.dataset.idx = String(i);
      const isActive = activePractices.has(practiceId(cat.key, i));
      if (isActive) btn.classList.add('completed');

      slot.style.setProperty('--bubble-size', `${BUBBLE_SIZES[i % BUBBLE_SIZES.length]}px`);
      if (isDesktop) {
        const angle = (-90 + (i * 360) / count) * (Math.PI / 180);
        const bx = Math.cos(angle) * radius;
        const by = Math.sin(angle) * radius;
        slot.style.setProperty('--bx', `${bx.toFixed(1)}px`);
        slot.style.setProperty('--by', `${by.toFixed(1)}px`);
        slot.dataset.angle = String(angle);
      }

      slot.style.setProperty('--reveal-delay', `${(0.10 + i * 0.11).toFixed(2)}s`);
      slot.style.setProperty('--float-dur', `${(5.2 + (i % 3) * 1.1).toFixed(1)}s`);
      slot.style.setProperty('--float-x', `${(i % 2 === 0 ? 4 : -4)}px`);
      slot.style.setProperty('--float-y', `${(-6 - (i % 3) * 2)}px`);

      btn.innerHTML = `
        ${iconMarkup(item, 42)}
        <div class="sub-title">${item.title}</div>
        ${isActive ? '<span class="bubble-star-badge" title="Aktīvā prakse">✦</span>' : ''}
      `;

      btn.addEventListener('pointerenter', () => pointOrbitBeam(i));
      btn.addEventListener('pointerleave', () => {
        if (currentItemIdx >= 0) pointOrbitBeam(currentItemIdx);
        else clearOrbitBeam();
      });
      btn.addEventListener('click', () => {
        SoundFX.chime(440 + i * 44, 0.05, 0.22);
        openPracticeSheet(i);
      });

      floatWrap.appendChild(btn);
      slot.appendChild(floatWrap);
      grid.appendChild(slot);
    });
  }

  function layoutOrbitNodes() {
    if (!currentCat || window.innerWidth <= 820) return;
    const slots = document.querySelectorAll('#subGrid .sub-slot');
    const radius = Math.min(window.innerHeight * 0.32, window.innerWidth * 0.255, 290);
    slots.forEach((slot, i) => {
      const angle = (-90 + (i * 360) / slots.length) * (Math.PI / 180);
      slot.style.setProperty('--bx', `${(Math.cos(angle) * radius).toFixed(1)}px`);
      slot.style.setProperty('--by', `${(Math.sin(angle) * radius).toFixed(1)}px`);
      slot.style.setProperty('--bubble-size', `${BUBBLE_SIZES[i % BUBBLE_SIZES.length]}px`);
    });
    if (currentItemIdx >= 0) pointOrbitBeam(currentItemIdx);
  }

  function pointOrbitBeam(idx) {
    const beam = document.getElementById('orbitBeam');
    const pulse = document.getElementById('orbitPulse');
    if (!beam || !pulse || !currentCat) return;
    const count = currentCat.items.length;
    const angle = (-90 + (idx * 360) / count) * (Math.PI / 180);
    const svgRadius = 292;
    const x2 = 400 + Math.cos(angle) * svgRadius;
    const y2 = 400 + Math.sin(angle) * svgRadius;
    beam.setAttribute('x2', x2.toFixed(1));
    beam.setAttribute('y2', y2.toFixed(1));
    beam.classList.add('active');
    pulse.setAttribute('cx', x2.toFixed(1));
    pulse.setAttribute('cy', y2.toFixed(1));
    pulse.classList.add('active');
  }

  function clearOrbitBeam() {
    const beam = document.getElementById('orbitBeam');
    const pulse = document.getElementById('orbitPulse');
    if (beam) beam.classList.remove('active');
    if (pulse) pulse.classList.remove('active');
  }

  // ── Practice Focus Sheet ──
  function openPracticeSheet(idx) {
    if (!currentCat) return;
    const item = currentCat.items[idx];
    if (!item) return;

    currentItemIdx = idx;
    document.querySelectorAll('#subGrid .sub-slot').forEach((slot, i) => {
      slot.classList.toggle('is-selected', i === idx);
    });
    document.querySelectorAll('#subGrid .sub-card').forEach((n, i) => {
      n.classList.toggle('selected', i === idx);
    });
    pointOrbitBeam(idx);

    document.getElementById('sheetBadge').textContent = `${currentCat.num} · ${currentCat.name.toUpperCase()}`;
    document.getElementById('sheetIconWrap').innerHTML = iconMarkup(item);
    document.getElementById('sheetTitle').textContent = item.title;
    document.getElementById('sheetDesc').textContent = item.desc;
    document.getElementById('sheetPrompt').textContent = item.prompt || item.desc;
    document.getElementById('sheetCounter').textContent = `${idx + 1} / ${currentCat.items.length}`;

    refreshToggleBtn();

    const sheet = document.getElementById('practiceSheet');
    sheet.classList.add('open');
    sheet.setAttribute('aria-hidden', 'false');
    document.getElementById('catScreen').classList.add('sheet-open');
  }

  function closePracticeSheet(clearSelection = true) {
    const sheet = document.getElementById('practiceSheet');
    sheet.classList.remove('open');
    sheet.setAttribute('aria-hidden', 'true');
    document.getElementById('catScreen').classList.remove('sheet-open');
    if (clearSelection) {
      currentItemIdx = -1;
      document.querySelectorAll('#subGrid .sub-slot').forEach((slot) => slot.classList.remove('is-selected'));
      document.querySelectorAll('#subGrid .sub-card').forEach((n) => n.classList.remove('selected'));
      clearOrbitBeam();
    }
  }

  function refreshToggleBtn() {
    if (!currentCat || currentItemIdx < 0) return;
    const isActive = activePractices.has(practiceId(currentCat.key, currentItemIdx));
    const btn = document.getElementById('sheetToggleBtn');
    const label = document.getElementById('sheetToggleLabel');
    btn.classList.toggle('active', isActive);
    label.textContent = isActive ? 'Aktīva Tava prakse (noņemt)' : 'Atzīmēt kā manu praksi';

    // Update circular bubble active badge
    const card = document.querySelector(`#subGrid .sub-card[data-idx="${currentItemIdx}"]`);
    if (card) {
      card.classList.toggle('completed', isActive);
      let badge = card.querySelector('.bubble-star-badge');
      if (isActive && !badge) {
        badge = document.createElement('span');
        badge.className = 'bubble-star-badge';
        badge.title = 'Aktīvā prakse';
        badge.textContent = '✦';
        card.appendChild(badge);
      } else if (!isActive && badge) {
        badge.remove();
      }
    }
  }

  // ── Category Ambient Particles ──
  function spawnCatParticles() {
    const container = document.getElementById('catParticles');
    container.innerHTML = '';
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      const roll = Math.random();
      p.className = roll > 0.72 ? 'cp cp-gold' : roll > 0.4 ? 'cp cp-glow' : 'cp';
      const sz = 1.5 + Math.random() * 3.5;
      p.style.width = `${sz}px`;
      p.style.height = `${sz}px`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.bottom = `${-10 - Math.random() * 20}%`;
      const dur = 9 + Math.random() * 14;
      p.style.animationDuration = `${dur}s`;
      p.style.animationDelay = `${Math.random() * dur}s`;
      p.style.setProperty('--cp-drift', `${(-40 + Math.random() * 80).toFixed(0)}px`);
      container.appendChild(p);
    }
  }

  // ── SILKY PORTAL DIVE OPEN (~760ms, Zero Black Gap) ──
  function openCat(key, cardEl, ev) {
    if (isAnimating) return;
    const cat = CATEGORIES.find((c) => c.key === key);
    if (!cat) return;

    isAnimating = true;
    lastOpenedCard = cardEl;
    SoundFX.chime(392, 0.065, 0.34);

    const rect = cardEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (window.shaderLayer && window.shaderLayer.triggerWarp) {
      const cx = ev ? ev.clientX : rect.left + rect.width / 2;
      const cy = ev ? ev.clientY : rect.top + rect.height / 2;
      window.shaderLayer.triggerWarp(cx, cy);
    }

    const backdrop = document.createElement('div');
    backdrop.className = 'zoom-backdrop';
    document.body.appendChild(backdrop);

    const clone = document.createElement('div');
    clone.className = 'portal-clone';
    clone.style.top = `${rect.top}px`;
    clone.style.left = `${rect.left}px`;
    clone.style.width = `${rect.width}px`;
    clone.style.height = `${rect.height}px`;
    clone.innerHTML = `<img src="${cat.image}" alt="${cat.name}">`;
    document.body.appendChild(clone);

    const scale = Math.max(vw / rect.width, vh / rect.height) * 0.55;
    const endX = vw / 2 - (rect.left + rect.width / 2);
    const endY = vh / 2 - (rect.top + rect.height / 2);

    cardEl.style.opacity = '0';

    const bgFixed = document.getElementById('catBgFixed');
    bgFixed.style.backgroundImage = `url('${cat.bgImage || cat.image}')`;
    bgFixed.style.opacity = '1';

    populateCatScreen(cat);
    spawnCatParticles();

    const catScreen = document.getElementById('catScreen');
    catScreen.classList.remove('visible');
    catScreen.setAttribute('aria-hidden', 'false');

    const ambientDust = document.getElementById('ambientDust');
    ambientDust.classList.add('zooming');
    document.querySelector('.home-wrap').classList.add('fading-out');

    clone.offsetHeight; // force layout

    backdrop.classList.add('active');
    clone.style.transition = 'transform 0.56s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.45s ease, opacity 0.46s ease';
    requestAnimationFrame(() => {
      catScreen.classList.add('visible');
      clone.style.transform = `translate(${endX}px, ${endY}px) scale(${scale})`;
      clone.style.borderRadius = '0px';
      clone.style.opacity = '0';
      ambientDust.classList.remove('zooming');
      ambientDust.classList.add('settled');
      triggerTitleLineDraw();
      revealBubblesWithFloat();
    });

    setTimeout(() => {
      clone.remove();
      backdrop.remove();
      document.getElementById('home').classList.add('off');
      isAnimating = false;
    }, 620);
  }

  // ── DIRECT PILLAR-TO-PILLAR GLIDE (~420ms) ──
  function switchPillar(key) {
    if (isAnimating || !currentCat || currentCat.key === key) return;
    const cat = CATEGORIES.find((c) => c.key === key);
    if (!cat) return;

    isAnimating = true;
    SoundFX.chime(440, 0.055, 0.28);
    if (window.shaderLayer && window.shaderLayer.triggerWarp) {
      window.shaderLayer.triggerWarp(window.innerWidth / 2, window.innerHeight / 2);
    }

    const bgFixed = document.getElementById('catBgFixed');
    bgFixed.style.opacity = '0.25';

    constellationToken++;
    document.querySelectorAll('#subGrid .sub-slot').forEach((slot) => {
      slot.classList.add('leaving');
      slot.classList.remove('interactive');
    });

    setTimeout(() => {
      const card = document.querySelector(`.card[data-key="${cat.key}"]`);
      if (lastOpenedCard) lastOpenedCard.style.opacity = '';
      if (card) {
        lastOpenedCard = card;
        card.style.opacity = '0';
      }
      bgFixed.style.backgroundImage = `url('${cat.bgImage || cat.image}')`;
      populateCatScreen(cat);
      spawnCatParticles();
      bgFixed.style.opacity = '1';
      requestAnimationFrame(() => {
        triggerTitleLineDraw();
        revealBubblesWithFloat();
      });
      isAnimating = false;
    }, 240);
  }

  // ── REVERSE PORTAL DIVE HOME (~580ms, Zero Black Gap) ──
  function goHome() {
    if (isAnimating) return;
    const catScreen = document.getElementById('catScreen');
    if (!catScreen.classList.contains('visible')) return;

    isAnimating = true;
    constellationToken++;
    closePracticeSheet(true);
    SoundFX.chime(330, 0.05, 0.28);

    const homeScreen = document.getElementById('home');
    const homeWrap = document.querySelector('.home-wrap');
    const bgFixed = document.getElementById('catBgFixed');
    const ambientDust = document.getElementById('ambientDust');

    // Reveal home underneath before reverse portal starts
    homeScreen.classList.remove('off');
    homeWrap.classList.remove('fading-out');

    const card = lastOpenedCard;
    if (card && currentCat) {
      const rect = card.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scale = Math.max(vw / rect.width, vh / rect.height) * 1.04;
      const startX = vw / 2 - (rect.left + rect.width / 2);
      const startY = vh / 2 - (rect.top + rect.height / 2);

      const clone = document.createElement('div');
      clone.className = 'portal-clone';
      clone.style.top = `${rect.top}px`;
      clone.style.left = `${rect.left}px`;
      clone.style.width = `${rect.width}px`;
      clone.style.height = `${rect.height}px`;
      clone.style.borderRadius = '0px';
      clone.style.transform = `translate(${startX}px, ${startY}px) scale(${scale})`;
      clone.innerHTML = `<img src="${currentCat.image}" alt="${currentCat.name}">`;
      document.body.appendChild(clone);

      catScreen.classList.remove('visible');
      catScreen.setAttribute('aria-hidden', 'true');
      bgFixed.style.opacity = '0';

      clone.offsetHeight;
      clone.style.transition = 'transform 0.54s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.45s ease, opacity 0.25s ease';
      requestAnimationFrame(() => {
        clone.style.transform = 'translate(0px, 0px) scale(1)';
        clone.style.borderRadius = '22px';
      });

      setTimeout(() => {
        card.style.opacity = '1';
        clone.style.opacity = '0';
      }, 430);

      setTimeout(() => {
        clone.remove();
        document.getElementById('catParticles').innerHTML = '';
        ambientDust.classList.remove('zooming', 'settled');
        if (window.shaderLayer && window.shaderTints) {
          const t = window.shaderTints.home;
          window.shaderLayer.setTint(t[0], t[1], t[2]);
        }
        currentCat = null;
        isAnimating = false;
      }, 620);
    } else {
      catScreen.classList.remove('visible');
      isAnimating = false;
    }
  }

  // ── Subtle Background Parallax on Sanctuary View ──
  window.addEventListener('pointermove', (e) => {
    if (!currentCat || window.innerWidth <= 820) return;
    const bgFixed = document.getElementById('catBgFixed');
    if (!bgFixed) return;
    const dx = ((e.clientX / window.innerWidth) - 0.5) * -18;
    const dy = ((e.clientY / window.innerHeight) - 0.5) * -14;
    bgFixed.style.setProperty('--px', `${dx.toFixed(1)}px`);
    bgFixed.style.setProperty('--py', `${dy.toFixed(1)}px`);
  }, { passive: true });

  // ── Ambient Dust Spawner ──
  function spawnAmbientDust() {
    const container = document.getElementById('ambientDust');
    for (let i = 0; i < 32; i++) {
      const p = document.createElement('div');
      const roll = Math.random();
      p.className = roll > 0.8 ? 'ad ad-gold' : roll > 0.45 ? 'ad ad-dim' : 'ad';
      const size = 1 + Math.random() * 2.4;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.bottom = `${-10 - Math.random() * 15}%`;
      const dur = 16 + Math.random() * 18;
      p.style.animationDuration = `${dur}s`;
      p.style.animationDelay = `${Math.random() * dur}s`;
      p.style.setProperty('--ad-drift', `${(-28 + Math.random() * 56).toFixed(0)}px`);
      p.style.setProperty('--ad-peak', (0.28 + Math.random() * 0.45).toFixed(2));
      container.appendChild(p);
    }
  }

  // ── Preloader (fast, crisp, max 700ms once ready) ──
  function initLoader() {
    const loader = document.getElementById('loaderScreen');
    const start = Date.now();
    const imgPromises = CATEGORIES.map((cat) => new Promise((res) => {
      const img = new Image();
      img.onload = res;
      img.onerror = res;
      img.src = cat.image;
    }));
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

    Promise.all([...imgPromises, fontsReady]).then(() => {
      const wait = Math.max(0, 320 - (Date.now() - start));
      setTimeout(() => {
        loader.classList.add('fade-out');
        setTimeout(() => loader.remove(), 650);
      }, wait);
    });
  }

  // ── Bind Controls & Keyboard Navigation ──
  document.getElementById('backBtn').addEventListener('click', goHome);
  document.getElementById('brandHomeBtn').addEventListener('click', goHome);
  document.getElementById('sheetClose').addEventListener('click', () => closePracticeSheet(true));

  document.getElementById('sheetToggleBtn').addEventListener('click', () => {
    if (!currentCat || currentItemIdx < 0) return;
    const id = practiceId(currentCat.key, currentItemIdx);
    if (activePractices.has(id)) {
      activePractices.delete(id);
      SoundFX.chime(330, 0.04, 0.18);
    } else {
      activePractices.add(id);
      SoundFX.chime(587.3, 0.06, 0.28);
    }
    saveActivePractices();
    refreshToggleBtn();
  });

  document.getElementById('sheetPrev').addEventListener('click', () => {
    if (!currentCat) return;
    const next = (currentItemIdx - 1 + currentCat.items.length) % currentCat.items.length;
    SoundFX.chime(440, 0.04, 0.18);
    openPracticeSheet(next);
  });

  document.getElementById('sheetNext').addEventListener('click', () => {
    if (!currentCat) return;
    const next = (currentItemIdx + 1) % currentCat.items.length;
    SoundFX.chime(493.8, 0.04, 0.18);
    openPracticeSheet(next);
  });

  document.getElementById('soundBtn').addEventListener('click', () => {
    const on = SoundFX.toggle();
    const btn = document.getElementById('soundBtn');
    const icon = document.getElementById('soundIcon');
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    icon.textContent = on ? '🔊' : '🔇';
  });

  window.addEventListener('keydown', (e) => {
    const sheet = document.getElementById('practiceSheet');
    const sheetOpen = sheet.classList.contains('open');
    if (e.key === 'Escape') {
      if (sheetOpen) closePracticeSheet(true);
      else goHome();
    } else if (e.key === 'ArrowRight' && sheetOpen && currentCat) {
      openPracticeSheet((currentItemIdx + 1) % currentCat.items.length);
    } else if (e.key === 'ArrowLeft' && sheetOpen && currentCat) {
      openPracticeSheet((currentItemIdx - 1 + currentCat.items.length) % currentCat.items.length);
    }
  });

  window.addEventListener('resize', layoutOrbitNodes);

  // ── Init ──
  buildCards();
  buildPillarDock();
  updateProgressUI();
  spawnAmbientDust();
  initLoader();
})();

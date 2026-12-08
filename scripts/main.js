/**
 * Portfolio navigation, 3D spatial canvas, 3D card tilt, themes,
 * command palette, interactive CLI, pipeline visualizer, and micro-actions.
 */
(function (global) {
  'use strict';

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function copyText(text) {
    if (navigator.clipboard && global.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () {
          return true;
        },
        function () {
          return fallbackCopyText(text);
        }
      );
    }
    return Promise.resolve(fallbackCopyText(text));
  }

  function fallbackCopyText(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = typeof document.execCommand === 'function' && document.execCommand('copy');
    } catch (error) {
      copied = false;
    } finally {
      document.body.removeChild(textarea);
    }
    return copied;
  }

  /**
   * Morphing 7-shape 3D spatial lattice engine on background canvas.
   * Each portfolio section morphs the 3D geometry into a distinct structure.
   */
  function initSpatial3DCanvas() {
    const canvas = document.getElementById('spatial-3d-canvas');
    if (!canvas || !canvas.getContext) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const prefersReducedMotion =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const COUNT = 24;

    function buildShapeHome() {
      const phi = (1 + Math.sqrt(5)) / 2;
      const base = [
        [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
        [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
        [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
      ].map(function (v) {
        const l = Math.hypot(v[0], v[1], v[2]);
        return [v[0] / l, v[1] / l, v[2] / l];
      });
      const outer = base.map((v) => [v[0] * 1.42, v[1] * 1.42, v[2] * 1.42]);
      return base.concat(outer);
    }

    function buildShapeAbout() {
      const pts = [];
      for (let i = 0; i < COUNT; i++) {
        const strand = i % 2 === 0 ? 0 : Math.PI;
        const t = Math.floor(i / 2) / (COUNT / 2);
        const angle = t * Math.PI * 3.2 + strand;
        pts.push([Math.cos(angle) * 0.78, (t - 0.5) * 2.1, Math.sin(angle) * 0.78]);
      }
      return pts;
    }

    function buildShapeSkills() {
      const pts = [];
      const R = 1.0;
      const r = 0.4;
      for (let i = 0; i < COUNT; i++) {
        const u = (i / COUNT) * Math.PI * 2;
        const v = ((i * 3) / COUNT) * Math.PI * 2;
        pts.push([
          (R + r * Math.cos(v)) * Math.cos(u),
          r * Math.sin(v),
          (R + r * Math.cos(v)) * Math.sin(u),
        ]);
      }
      return pts;
    }

    function buildShapeProjects() {
      const pts = [];
      const signs = [-1, 1];
      signs.forEach((x) => signs.forEach((y) => signs.forEach((z) => pts.push([x * 0.9, y * 0.9, z * 0.9]))));
      signs.forEach((x) => signs.forEach((y) => signs.forEach((z) => pts.push([x * 0.48, y * 0.48, z * 0.48]))));
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        pts.push([Math.cos(a) * 1.25, 0, Math.sin(a) * 1.25]);
      }
      return pts;
    }

    function buildShapeExperience() {
      const pts = [];
      for (let i = 0; i < COUNT; i++) {
        const t = i / (COUNT - 1);
        const a = t * Math.PI * 4;
        const radius = 0.45 + t * 0.75;
        pts.push([Math.cos(a) * radius, (t - 0.5) * 2.05, Math.sin(a) * radius]);
      }
      return pts;
    }

    function buildShapeCerts() {
      const pts = [];
      const rings = [
        [0, 1.35, 0], [0, -1.35, 0],
      ];
      pts.push(rings[0], rings[1]);
      for (let i = 0; i < 11; i++) {
        const a = (i / 11) * Math.PI * 2;
        pts.push([Math.cos(a) * 1.05, 0.35, Math.sin(a) * 1.05]);
        pts.push([Math.cos(a + 0.28) * 1.05, -0.35, Math.sin(a + 0.28) * 1.05]);
      }
      return pts.slice(0, COUNT);
    }

    function buildShapeContact() {
      const pts = [];
      for (let i = 0; i < COUNT; i++) {
        const ring = i < 8 ? 0.48 : i < 16 ? 0.92 : 1.32;
        const a = ((i % 8) / 8) * Math.PI * 2 + ring * 0.4;
        const y = (ring - 0.9) * 0.45;
        pts.push([Math.cos(a) * ring, y, Math.sin(a) * ring]);
      }
      return pts;
    }

    const SHAPES = {
      home: buildShapeHome(),
      about: buildShapeAbout(),
      skills: buildShapeSkills(),
      projects: buildShapeProjects(),
      experience: buildShapeExperience(),
      certifications: buildShapeCerts(),
      contact: buildShapeContact(),
    };

    const currentVerts = SHAPES.home.map((v) => v.slice());
    let targetVerts = SHAPES.home;

    function buildEdgesFor(verts) {
      const list = [];
      for (let i = 0; i < verts.length; i++) {
        const dists = [];
        for (let j = 0; j < verts.length; j++) {
          if (i === j) continue;
          const d = Math.hypot(
            verts[i][0] - verts[j][0],
            verts[i][1] - verts[j][1],
            verts[i][2] - verts[j][2]
          );
          dists.push({ j: j, d: d });
        }
        dists.sort((a, b) => a.d - b.d);
        for (let k = 0; k < 3; k++) {
          const target = dists[k].j;
          if (i < target) list.push([i, target]);
        }
      }
      return list;
    }

    let activeEdges = buildEdgesFor(SHAPES.home);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointerX = 0;
    let pointerY = 0;
    let angleY = 0.4;
    let angleX = 0.25;
    let velocityBoost = 0;
    let scaleBoost = 0;

    function resize() {
      dpr = Math.min(global.devicePixelRatio || 1, 2);
      width = global.innerWidth;
      height = global.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function project(pt, ax, ay, scale, cx, cy) {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = pt[0] * cosY - pt[2] * sinY;
      const z1 = pt[0] * sinY + pt[2] * cosY;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = pt[1] * cosX - z1 * sinX;
      const z2 = pt[1] * sinX + z1 * cosX;

      const fov = 3.5;
      const depth = fov / (fov + z2 + 1.2);
      return {
        x: cx + x1 * scale * depth,
        y: cy + y2 * scale * depth,
        z: z2,
        depth: depth,
      };
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      const isDark = global.document.documentElement.getAttribute('data-theme') !== 'light';
      const isBlueprint = global.document.documentElement.getAttribute('data-blueprint') === 'true';
      const strokeRgb = isDark ? '56, 189, 248' : '29, 78, 216';
      const nodeRgb = isDark ? '129, 140, 248' : '79, 70, 229';

      const scale = Math.min(width, height) * (0.34 + scaleBoost);
      const cx = width * 0.72;
      const cy = height * 0.5;

      const ax = angleX + pointerY * 0.22;
      const ay = angleY + pointerX * 0.28;

      const projected = currentVerts.map((v) => project(v, ax, ay, scale, cx, cy));

      ctx.lineWidth = isBlueprint ? 1.25 : 1;
      activeEdges.forEach(function (pair) {
        const a = projected[pair[0]];
        const b = projected[pair[1]];
        if (!a || !b) return;
        const avgZ = (a.z + b.z) * 0.5;
        const boost = isBlueprint ? 0.14 : 0;
        const alpha = Math.max(0.06, Math.min(0.45, 0.22 + boost - avgZ * 0.1));
        ctx.strokeStyle = `rgba(${strokeRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      projected.forEach(function (p, idx) {
        const alpha = Math.max(0.16, Math.min(0.7, 0.45 - p.z * 0.2));
        ctx.fillStyle = `rgba(${idx % 2 === 0 ? strokeRgb : nodeRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, (isBlueprint ? 2.8 : 2.2) * p.depth, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function tick() {
      angleY += 0.0024 + velocityBoost;
      angleX += 0.001 + velocityBoost * 0.25;
      velocityBoost *= 0.92;
      scaleBoost *= 0.9;
      if (Math.abs(velocityBoost) < 0.0001) velocityBoost = 0;
      if (Math.abs(scaleBoost) < 0.0001) scaleBoost = 0;

      for (let i = 0; i < COUNT; i++) {
        currentVerts[i][0] += (targetVerts[i][0] - currentVerts[i][0]) * 0.065;
        currentVerts[i][1] += (targetVerts[i][1] - currentVerts[i][1]) * 0.065;
        currentVerts[i][2] += (targetVerts[i][2] - currentVerts[i][2]) * 0.065;
      }

      drawFrame();
      global.requestAnimationFrame(tick);
    }

    resize();
    global.addEventListener('resize', function () {
      resize();
      if (prefersReducedMotion) drawFrame();
    });

    if (!prefersReducedMotion) {
      global.addEventListener('pointermove', function (event) {
        pointerX = (event.clientX / (width || 1) - 0.5) * 2;
        pointerY = (event.clientY / (height || 1) - 0.5) * 2;
      });
      tick();
    } else {
      drawFrame();
    }

    return {
      pulseTransition: function (direction) {
        if (prefersReducedMotion) return;
        velocityBoost = (direction >= 0 ? 1 : -1) * 0.075;
        scaleBoost = 0.09;
      },
      setShape: function (sectionId) {
        const nextShape = SHAPES[sectionId] || SHAPES.home;
        targetVerts = nextShape;
        activeEdges = buildEdgesFor(nextShape);
        if (prefersReducedMotion) {
          for (let i = 0; i < COUNT; i++) {
            currentVerts[i] = nextShape[i].slice();
          }
          drawFrame();
        }
      },
    };
  }

  /**
   * Smooth 3D card tilt + radial spotlight tracking.
   */
  function initCardEffects() {
    const reduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = global.matchMedia && global.matchMedia('(pointer: coarse)').matches;
    if (reduced) return;

    document.addEventListener('pointermove', function (event) {
      const card = event.target.closest('.editorial-card, .home-profile-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      if (!coarse && card.classList.contains('tilt-3d')) {
        const maxTilt = Number(card.getAttribute('data-tilt-max')) || 3.5;
        const px = (x / (rect.width || 1)) * 2 - 1;
        const py = (y / (rect.height || 1)) * 2 - 1;
        card.classList.add('is-tilting');
        card.style.setProperty('--rx', `${(-py * maxTilt).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(px * maxTilt).toFixed(2)}deg`);
      }
    });

    document.addEventListener(
      'pointerout',
      function (event) {
        const card = event.target.closest('.tilt-3d');
        if (!card) return;
        if (event.relatedTarget && card.contains(event.relatedTarget)) return;
        card.classList.remove('is-tilting');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      },
      true
    );
  }

  function initThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('theme-icon-sun');
    const moonIcon = document.getElementById('theme-icon-moon');
    if (!toggle) return null;

    function updateTheme(theme, persist) {
      const isDark = theme === 'dark';
      global.document.documentElement.setAttribute('data-theme', theme);
      if (sunIcon && moonIcon) {
        sunIcon.classList.toggle('hidden', !isDark);
        moonIcon.classList.toggle('hidden', isDark);
      }
      const nextLabel = `Switch to ${isDark ? 'light' : 'dark'} mode`;
      toggle.setAttribute('aria-label', nextLabel);
      toggle.setAttribute('title', nextLabel);

      if (persist) {
        try {
          global.localStorage.setItem('portfolio-theme', theme);
        } catch (error) {
          // Theme still applies for this visit when browser storage is unavailable.
        }
      }
    }

    function toggleTheme() {
      const currentTheme = global.document.documentElement.getAttribute('data-theme');
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      updateTheme(nextTheme, true);
      return nextTheme;
    }

    updateTheme(global.document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark', false);
    toggle.addEventListener('click', toggleTheme);

    return { toggleTheme: toggleTheme };
  }

  function initBlueprintToggle() {
    const toggle = document.getElementById('blueprint-toggle');
    if (!toggle) return null;

    function setBlueprint(active) {
      global.document.documentElement.setAttribute('data-blueprint', active ? 'true' : 'false');
      toggle.setAttribute('aria-pressed', String(active));
      return active;
    }

    function toggleBlueprint() {
      const current = global.document.documentElement.getAttribute('data-blueprint') === 'true';
      return setBlueprint(!current);
    }

    toggle.addEventListener('click', toggleBlueprint);
    global.document.addEventListener('keydown', function (event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'b') {
        event.preventDefault();
        toggleBlueprint();
      }
    });

    return { toggleBlueprint: toggleBlueprint };
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const openIcon = document.getElementById('menu-icon-open');
    const closeIcon = document.getElementById('menu-icon-close');
    if (!toggleBtn || !mobileMenu) return null;

    function setMenuOpen(isOpen) {
      mobileMenu.classList.toggle('hidden', !isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      if (openIcon && closeIcon) {
        openIcon.classList.toggle('hidden', isOpen);
        closeIcon.classList.toggle('hidden', !isOpen);
      }
    }

    toggleBtn.addEventListener('click', function () {
      setMenuOpen(toggleBtn.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    return setMenuOpen;
  }

  function revealSectionChildren(section, reset) {
    if (!section) return;
    const targets = reset
      ? section.querySelectorAll('.reveal')
      : section.querySelectorAll('.reveal:not(.is-visible)');
    if (!targets.length) return;
    if (reset) {
      targets.forEach(function (el) {
        el.classList.remove('is-visible');
      });
    }
    global.requestAnimationFrame(function () {
      global.requestAnimationFrame(function () {
        targets.forEach(function (el) {
          el.classList.add('is-visible');
        });
      });
    });
  }

  function initSectionNavigation(data, closeMobileMenu, spatialCanvasApi) {
    const sections = Array.from(document.querySelectorAll('main > [data-section-view]'));
    const sectionIds = data.navigation.map((item) => item.id);
    const previousButton = document.getElementById('section-previous');
    const nextButton = document.getElementById('section-next');
    const sectionCounter = document.getElementById('section-counter');
    const progressBar = document.getElementById('section-progress-bar');
    const transitionFx = document.getElementById('page-transition-fx');
    if (!sections.length) return null;
    sections.forEach(function (section) {
      const cornerButton = section.querySelector('.section-corner-icon');
      if (!cornerButton) return;
      cornerButton.addEventListener('click', function () {
        const isOpen = cornerButton.getAttribute('aria-expanded') === 'true';
        cornerButton.setAttribute('aria-expanded', String(!isOpen));
        cornerButton.classList.toggle('is-active', !isOpen);
        const note = cornerButton.querySelector('.corner-note');
        if (note) note.setAttribute('aria-hidden', String(isOpen));
      });
    });

    const prefersReducedMotion =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const TRANSITION_CLASSES = [
      'is-leaving',
      'is-leaving-forward',
      'is-leaving-backward',
      'is-entering-forward',
      'is-entering-backward',
    ];

    sections.forEach(function (section) {
      section.tabIndex = -1;
    });

    let activeId = 'home';
    let transitionTimer = null;

    function clearTransitionClasses() {
      if (transitionTimer) {
        global.clearTimeout(transitionTimer);
        transitionTimer = null;
      }
      sections.forEach(function (section) {
        TRANSITION_CLASSES.forEach(function (cls) {
          section.classList.remove(cls);
        });
      });
      if (transitionFx) {
        transitionFx.classList.remove('is-active-forward', 'is-active-backward');
      }
    }

    function updateActiveSection(id, options) {
      const settings = options || {};
      const currentSection = sections.find((section) => section.id === id);
      if (!currentSection) return;

      const prevId = activeId;
      const prevIndex = sectionIds.indexOf(prevId);
      const nextIndex = sectionIds.indexOf(id);
      const previousSection = prevId !== id ? sections.find((section) => section.id === prevId) : null;

      activeId = id;
      const shouldAnimate = Boolean(settings.animate && previousSection && !prefersReducedMotion);

      clearTransitionClasses();

      sections.forEach(function (section) {
        const isCurrent = section === currentSection;
        section.classList.toggle('is-current', isCurrent);
        section.setAttribute('aria-hidden', String(!isCurrent));
      });

      if (spatialCanvasApi) {
        if (typeof spatialCanvasApi.setShape === 'function') {
          spatialCanvasApi.setShape(id);
        }
        if (shouldAnimate && typeof spatialCanvasApi.pulseTransition === 'function') {
          spatialCanvasApi.pulseTransition(nextIndex >= prevIndex ? 1 : -1);
        }
      }

      if (shouldAnimate) {
        const direction = nextIndex >= prevIndex ? 'forward' : 'backward';
        currentSection
          .querySelectorAll('.editorial-card, .home-profile-card')
          .forEach(function (card, cardIdx) {
            card.style.setProperty('--stagger-i', String(Math.min(cardIdx, 8)));
          });
        previousSection.classList.add('is-leaving', `is-leaving-${direction}`);
        currentSection.classList.add(`is-entering-${direction}`);
        if (transitionFx) {
          void transitionFx.offsetWidth;
          transitionFx.classList.add(`is-active-${direction}`);
        }
        transitionTimer = global.setTimeout(clearTransitionClasses, 820);
      }

      revealSectionChildren(currentSection, shouldAnimate);

      document.querySelectorAll('[data-nav-target]').forEach(function (link) {
        const isCurrent = link.getAttribute('data-nav-target') === id;
        link.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      const safeIndex = nextIndex >= 0 ? nextIndex : 0;
      const total = sectionIds.length;

      if (sectionCounter) {
        sectionCounter.textContent = `${String(safeIndex + 1).padStart(2, '0')}/${String(total).padStart(2, '0')}`;
      }
      if (progressBar && total > 0) {
        progressBar.style.width = `${((safeIndex + 1) / total) * 100}%`;
      }
      if (previousButton) previousButton.disabled = safeIndex <= 0;
      if (nextButton) nextButton.disabled = safeIndex >= total - 1;
    }

    function navigateToSection(id, options) {
      const settings = options || {};
      if (!sectionIds.includes(id)) return;
      updateActiveSection(id, { animate: settings.animate !== false && activeId !== id });

      if (settings.updateHistory && global.location.hash !== `#${id}`) {
        global.history.pushState(null, '', `#${id}`);
      }

      if (settings.scroll) {
        global.scrollTo(0, 0);
      }

      if (settings.focus) {
        const section = document.getElementById(id);
        if (section) section.focus({ preventScroll: true });
      }
    }

    document.addEventListener('click', function (event) {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href').slice(1);
      if (!sectionIds.includes(id)) return;
      event.preventDefault();
      if (closeMobileMenu) closeMobileMenu(false);
      navigateToSection(id, { updateHistory: true, scroll: true, focus: true });
    });

    if (previousButton) {
      previousButton.addEventListener('click', function () {
        const index = sectionIds.indexOf(activeId);
        if (index > 0) navigateToSection(sectionIds[index - 1], { updateHistory: true, scroll: true, focus: true });
      });
    }
    if (nextButton) {
      nextButton.addEventListener('click', function () {
        const index = sectionIds.indexOf(activeId);
        if (index >= 0 && index < sectionIds.length - 1) {
          navigateToSection(sectionIds[index + 1], { updateHistory: true, scroll: true, focus: true });
        }
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
      ) {
        return;
      }

      const index = sectionIds.indexOf(activeId);
      if (event.key === 'ArrowRight' && index < sectionIds.length - 1) {
        event.preventDefault();
        navigateToSection(sectionIds[index + 1], { updateHistory: true, scroll: true, focus: true });
      } else if (event.key === 'ArrowLeft' && index > 0) {
        event.preventDefault();
        navigateToSection(sectionIds[index - 1], { updateHistory: true, scroll: true, focus: true });
      }
    });

    function syncSectionToLocation() {
      const id = global.location.hash.slice(1);
      navigateToSection(sectionIds.includes(id) ? id : 'home', { scroll: true });
    }

    global.addEventListener('popstate', syncSectionToLocation);
    global.addEventListener('hashchange', syncSectionToLocation);

    const initialHash = global.location.hash.slice(1);
    navigateToSection(sectionIds.includes(initialHash) ? initialHash : 'home', { animate: false });

    return {
      navigateToSection: navigateToSection,
    };
  }

  function initYangonClock() {
    const clockEl = document.getElementById('yangon-clock');
    if (!clockEl) return;

    function updateClock() {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Yangon',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        clockEl.textContent = `Yangon ${formatted}`;
      } catch (error) {
        clockEl.textContent = 'MMT UTC+6:30';
      }
    }

    updateClock();
    global.setInterval(updateClock, 30000);
  }

  function initHeroTerminal(data, helpers) {
    const outputEl = document.getElementById('hero-terminal-output');
    const formEl = document.getElementById('hero-terminal-form');
    const inputEl = document.getElementById('hero-terminal-input');
    const chips = document.querySelectorAll('[data-cli-cmd]');
    if (!outputEl || !formEl || !inputEl) return;

    function renderRows(cmdLabel, rows) {
      return `
        <p class="terminal-command">hay@sys:~$ ${escapeHtml(cmdLabel)}</p>
        <div>
          ${rows
            .map(
              (row) => `
              <div class="terminal-row">
                <span class="terminal-key">${escapeHtml(row.key)}</span>
                <span class="terminal-value">${escapeHtml(row.value)}</span>
              </div>
            `
            )
            .join('')}
        </div>
      `;
    }

    function setActiveChip(cmd) {
      chips.forEach(function (chip) {
        chip.classList.toggle('is-active', chip.getAttribute('data-cli-cmd') === cmd);
      });
    }

    function buildSqlTables() {
      const skillsRows = (data.skills.categories || []).flatMap((cat) =>
        (cat.items || []).map((item) => ({
          name: typeof item === 'string' ? item : item.name,
          domain: cat.code || cat.title,
          level: typeof item === 'string' ? 'Working' : item.level || 'Working',
          readiness: typeof item === 'string' ? 75 : item.proficiency || 75,
        }))
      );
      const certsRows = (data.certifications.items || []).map((c) => ({
        title: c.title,
        issuer: c.issuer,
        year: c.year || 'Verified',
      }));
      const queueRows = ((data.projects.emptyState && data.projects.emptyState.tracks) || []).map((t) => ({
        code: t.code,
        title: t.title,
        status: t.status,
      }));
      const milestoneRows = ((data.experience.emptyState && data.experience.emptyState.milestones) || []).map((m) => ({
        phase: m.phase,
        title: m.title,
        period: m.period,
      }));
      return {
        skills: skillsRows,
        certs: certsRows,
        certifications: certsRows,
        queue: queueRows,
        projects: queueRows,
        milestones: milestoneRows,
        experience: milestoneRows,
      };
    }

    function renderSqlResult(query, cols, rows, elapsedMs) {
      const headerCols = cols.length ? cols : ['result'];
      return `
        <p class="terminal-command">sql&gt; ${escapeHtml(query)}</p>
        <div class="sql-meta-bar">
          <span>200 OK ${rows.length} ${rows.length === 1 ? 'row' : 'rows'}</span>
          <span>${elapsedMs.toFixed(2)} ms</span>
        </div>
        ${
          rows.length
            ? `
            <table class="sql-table">
              <thead>
                <tr>${headerCols.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${rows
                  .map(
                    (row) => `
                    <tr>${headerCols.map((c) => `<td>${escapeHtml(row[c] ?? '')}</td>`).join('')}</tr>
                  `
                  )
                  .join('')}
              </tbody>
            </table>
          `
            : '<p class="terminal-key">Empty set (0 rows)</p>'
        }
      `;
    }

    function tryRunSql(rawQuery) {
      const cleaned = rawQuery.trim().replace(/;+$/, '');
      const t0 = global.performance ? global.performance.now() : Date.now();
      const tables = buildSqlTables();

      if (/^show\s+tables$/i.test(cleaned)) {
        const rows = [
          { table: 'skills', rows: tables.skills.length },
          { table: 'certs', rows: tables.certs.length },
          { table: 'queue', rows: tables.queue.length },
          { table: 'milestones', rows: tables.milestones.length },
        ];
        const t1 = global.performance ? global.performance.now() : Date.now();
        outputEl.innerHTML = renderSqlResult(rawQuery, ['table', 'rows'], rows, Math.max(0.08, t1 - t0));
        return true;
      }

      const match = cleaned.match(
        /^select\s+(.+?)\s+from\s+([a-z_]+)(?:\s+where\s+([a-z_]+)\s*(=|like)\s*['"]([^'"]+)['"])?(?:\s+order\s+by\s+([a-z_]+)(?:\s+(asc|desc))?)?(?:\s+limit\s+(\d+))?$/i
      );
      if (!match) return false;

      const selectRaw = match[1].trim();
      const tableName = match[2].toLowerCase();
      const whereCol = match[3] ? match[3].toLowerCase() : null;
      const whereOp = match[4] ? match[4].toLowerCase() : null;
      const whereVal = match[5] || '';
      const orderCol = match[6] ? match[6].toLowerCase() : null;
      const orderDir = (match[7] || 'asc').toLowerCase();
      const limitNum = match[8] ? parseInt(match[8], 10) : null;

      if (!tables[tableName]) {
        outputEl.innerHTML = renderRows(rawQuery, [
          { key: 'SQL_ERR', value: `Unknown table "${tableName}". Try SHOW TABLES;` },
        ]);
        return true;
      }

      let rows = tables[tableName].slice();
      if (whereCol && whereOp) {
        const needle = whereVal.replace(/%/g, '').toLowerCase();
        rows = rows.filter((r) => {
          const cell = String(r[whereCol] ?? '').toLowerCase();
          return whereOp === 'like' ? cell.includes(needle) : cell === needle;
        });
      }

      if (orderCol) {
        rows.sort((a, b) => {
          const va = a[orderCol];
          const vb = b[orderCol];
          const cmp =
            typeof va === 'number' && typeof vb === 'number'
              ? va - vb
              : String(va ?? '').localeCompare(String(vb ?? ''));
          return orderDir === 'desc' ? -cmp : cmp;
        });
      }

      if (limitNum !== null && limitNum >= 0) {
        rows = rows.slice(0, limitNum);
      }

      const availableCols = tables[tableName].length ? Object.keys(tables[tableName][0]) : [];
      const cols =
        selectRaw === '*'
          ? availableCols
          : selectRaw
              .split(',')
              .map((c) => c.trim().toLowerCase())
              .filter((c) => availableCols.includes(c));

      const t1 = global.performance ? global.performance.now() : Date.now();
      outputEl.innerHTML = renderSqlResult(rawQuery, cols.length ? cols : availableCols, rows, Math.max(0.08, t1 - t0));
      return true;
    }

    function runCommand(raw) {
      const trimmed = String(raw || '').trim();
      const cmd = trimmed.toLowerCase();
      if (!cmd) return;

      setActiveChip(trimmed);

      if (/^(select|show)\b/i.test(trimmed)) {
        if (tryRunSql(trimmed)) return;
        outputEl.innerHTML = renderRows(trimmed, [
          { key: 'SQL_SYNTAX', value: "Try: SELECT name, level, readiness FROM skills WHERE domain='DATA';" },
        ]);
        return;
      }

      if (cmd === 'clear') {
        setActiveChip('clear');
        outputEl.innerHTML = '<p class="terminal-command">Terminal cleared. Type "help" or a SQL SELECT query.</p>';
        return;
      }

      if (cmd === 'inspect' || cmd === 'whoami' || cmd === 'status') {
        setActiveChip('inspect');
        outputEl.innerHTML = renderRows('inspect --profile', (data.hero.terminal && data.hero.terminal.rows) || []);
        return;
      }

      if (cmd === 'stack' || cmd === 'skills') {
        outputEl.innerHTML = renderRows(
          'stack --list',
          (data.skills.categories || []).map((cat) => ({
            key: cat.code || cat.title.toUpperCase(),
            value: (cat.items || []).map((i) => (typeof i === 'string' ? i : i.name)).join(' '),
          }))
        );
        return;
      }

      if (cmd === 'certs' || cmd === 'certifications') {
        outputEl.innerHTML = renderRows(
          'certs --verified',
          (data.certifications.items || []).map((cert, idx) => ({
            key: `0${idx + 1}`,
            value: cert.year ? `${cert.title} (${cert.year})` : cert.title,
          }))
        );
        return;
      }

      if (cmd === 'projects' || cmd === 'queue') {
        const tracks = (data.projects.emptyState && data.projects.emptyState.tracks) || [];
        outputEl.innerHTML = renderRows(
          'projects.queue --active',
          tracks.map((t) => ({ key: t.code, value: `${t.title} [${t.status}]` }))
        );
        return;
      }

      if (cmd === 'contact' || cmd === 'email') {
        outputEl.innerHTML = renderRows('contact --info', [
          { key: 'EMAIL', value: data.contact.email },
          { key: 'GITHUB', value: '@halcyon-htzh' },
          { key: 'LINKEDIN', value: 'in/hay-thazin-htay' },
        ]);
        return;
      }

      if (cmd === 'blueprint' || cmd === 'xray') {
        const active = helpers.blueprint ? helpers.blueprint.toggleBlueprint() : false;
        outputEl.innerHTML = renderRows('blueprint --toggle', [
          { key: 'XRAY_MODE', value: active ? 'ENABLED' : 'DISABLED' },
        ]);
        return;
      }

      if (cmd === 'theme') {
        const nextTheme = helpers.theme ? helpers.theme.toggleTheme() : 'dark';
        outputEl.innerHTML = renderRows('theme --toggle', [
          { key: 'ACTIVE_THEME', value: nextTheme.toUpperCase() },
        ]);
        return;
      }

      if (cmd === 'help') {
        setActiveChip('help');
        outputEl.innerHTML = renderRows('help', [
          { key: 'SQL', value: 'SELECT * FROM skills|certs|queue|milestones;' },
          { key: 'SHOW TABLES', value: 'List queryable portfolio tables' },
          { key: 'inspect', value: 'Show engineer profile summary' },
          { key: 'blueprint', value: 'Toggle CAD Blueprint X-Ray mode' },
          { key: 'theme', value: 'Switch Dark / Light mode' },
          { key: 'goto <sec>', value: 'Jump to section (e.g. goto skills)' },
          { key: 'clear', value: 'Clear terminal output' },
        ]);
        return;
      }

      if (cmd.startsWith('goto ')) {
        const target = cmd.slice(5).trim();
        const validIds = data.navigation.map((n) => n.id);
        if (validIds.includes(target) && helpers.nav) {
          helpers.nav.navigateToSection(target, { updateHistory: true, scroll: true, focus: true });
          outputEl.innerHTML = renderRows(`goto ${target}`, [{ key: 'NAV', value: `Switched to #${target}` }]);
        } else {
          outputEl.innerHTML = renderRows(cmd, [
            { key: 'ERR', value: `Unknown section "${target}". Try: ${validIds.join(', ')}` },
          ]);
        }
        return;
      }

      outputEl.innerHTML = renderRows(cmd, [
        { key: 'ERR', value: `Command not found: "${cmd}". Type "help" or a SQL query.` },
      ]);
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        runCommand(chip.getAttribute('data-cli-cmd'));
      });
    });

    formEl.addEventListener('submit', function (event) {
      event.preventDefault();
      const val = inputEl.value;
      inputEl.value = '';
      runCommand(val);
    });
  }

  function initPipelineVisualizer(helpers) {
    const nodesContainer = document.getElementById('pipeline-nodes');
    const detailText = document.getElementById('pipeline-detail-text');
    const jumpLink = document.getElementById('pipeline-skill-jump');
    if (!nodesContainer || !detailText || !jumpLink || !global.PortfolioRenderer) return;

    const stages = global.PortfolioRenderer.PIPELINE_STAGES || [];

    nodesContainer.addEventListener('click', function (event) {
      const btn = event.target.closest('button[data-pipeline-id]');
      if (!btn) return;
      const stageId = btn.getAttribute('data-pipeline-id');
      const stage = stages.find((s) => s.id === stageId);
      if (!stage) return;

      nodesContainer.querySelectorAll('button[data-pipeline-id]').forEach(function (node) {
        node.classList.toggle('is-active', node === btn);
      });

      detailText.innerHTML = `<strong class="font-mono text-[#1E3A8A]">${escapeHtml(
        stage.step
      )} ${escapeHtml(stage.title)} [${escapeHtml(stage.contract)}]:</strong> ${escapeHtml(stage.detail)}`;
      jumpLink.setAttribute('data-jump-skill-tab', stage.skillTab);
    });

    jumpLink.addEventListener('click', function (event) {
      event.preventDefault();
      const targetTab = jumpLink.getAttribute('data-jump-skill-tab') || 'all';
      if (helpers.nav) {
        helpers.nav.navigateToSection('skills', { updateHistory: true, scroll: true, focus: true });
      }
      if (helpers.skills) {
        helpers.skills.selectTab(targetTab);
      }
    });
  }

  function initSkillTabs(data) {
    const tabGroup = document.getElementById('skill-tabs');
    const panel = document.getElementById('skills-grid-panel');
    const searchInput = document.getElementById('skill-search-input');
    if (!tabGroup || !panel || !global.PortfolioRenderer) return null;

    let activeTab = 'all';
    let currentQuery = '';

    function refreshGrid() {
      panel.style.opacity = '0';
      global.setTimeout(function () {
        panel.innerHTML = global.PortfolioRenderer.renderSkillCards(data.skills, activeTab, currentQuery);
        panel.style.opacity = '1';
      }, 95);
    }

    function selectTab(tabId) {
      activeTab = tabId || 'all';
      tabGroup.querySelectorAll('button[data-skill-tab]').forEach(function (tabBtn) {
        const isCurrent = tabBtn.getAttribute('data-skill-tab') === activeTab;
        tabBtn.setAttribute('aria-selected', String(isCurrent));
        tabBtn.classList.toggle('is-active', isCurrent);
      });
      refreshGrid();
    }

    tabGroup.addEventListener('click', function (event) {
      const button = event.target.closest('button[data-skill-tab]');
      if (!button) return;
      selectTab(button.getAttribute('data-skill-tab'));
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        currentQuery = searchInput.value;
        panel.innerHTML = global.PortfolioRenderer.renderSkillCards(data.skills, activeTab, currentQuery);
      });
    }

    return { selectTab: selectTab };
  }

  function initProjectFilters(data) {
    const filterGroup = document.getElementById('project-filters');
    const grid = document.getElementById('projects-grid');
    if (!filterGroup || !grid) return;

    filterGroup.addEventListener('click', function (event) {
      const button = event.target.closest('button[data-filter]');
      if (!button) return;

      const selectedCategory = button.getAttribute('data-filter');
      filterGroup.querySelectorAll('button[data-filter]').forEach(function (filterButton) {
        const isCurrent = filterButton === button;
        filterButton.setAttribute('aria-pressed', String(isCurrent));
        filterButton.classList.toggle('is-active', isCurrent);
      });

      const filteredItems =
        selectedCategory === 'All'
          ? data.projects.items
          : data.projects.items.filter((item) => item.category === selectedCategory);

      grid.style.opacity = '0';
      global.setTimeout(function () {
        grid.innerHTML = global.PortfolioRenderer.renderProjectCards(filteredItems);
        grid.style.opacity = '1';
      }, 120);
    });
  }

  function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    const copyLabel = document.getElementById('copy-email-label');
    const iconDefault = document.getElementById('copy-icon-default');
    const iconDone = document.getElementById('copy-icon-done');
    const statusMsg = document.getElementById('copy-status-msg');
    if (!copyBtn || !copyLabel) return;

    let resetTimer = null;
    function showCopiedFeedback(email) {
      copyLabel.textContent = 'Copied!';
      if (iconDefault && iconDone) {
        iconDefault.classList.add('hidden');
        iconDone.classList.remove('hidden');
      }
      if (statusMsg) statusMsg.textContent = `${email} copied to clipboard.`;
      if (resetTimer) global.clearTimeout(resetTimer);
      resetTimer = global.setTimeout(function () {
        copyLabel.textContent = 'Copy Email';
        if (iconDefault && iconDone) {
          iconDefault.classList.remove('hidden');
          iconDone.classList.add('hidden');
        }
        if (statusMsg) statusMsg.textContent = '';
      }, 2400);
    }

    copyBtn.addEventListener('click', function () {
      const email = copyBtn.getAttribute('data-email');
      if (!email) return;
      copyText(email).then(function (ok) {
        if (ok) {
          showCopiedFeedback(email);
        } else if (statusMsg) {
          statusMsg.textContent = 'Clipboard access was blocked. Select the email address to copy it manually.';
        }
      });
    });
  }

  function initContactComposer() {
    const form = document.getElementById('contact-composer-form');
    const nameInput = document.getElementById('composer-name');
    const subjectInput = document.getElementById('composer-subject');
    const bodyInput = document.getElementById('composer-body');
    const charCount = document.getElementById('composer-char-count');
    const copyDraftBtn = document.getElementById('composer-copy-btn');
    const statusEl = document.getElementById('composer-status-msg');
    if (!form || !nameInput || !subjectInput || !bodyInput || !statusEl) return;

    function buildDraft() {
      const sender = nameInput.value.trim();
      const subject = subjectInput.value.trim() || 'Opportunity / Collaboration';
      const body = bodyInput.value.trim() || 'Hi Hay Thazin, I would love to connect.';
      const signature = sender ? `\n\nBest,\n${sender}` : '';
      return { subject: subject, body: `${body}${signature}` };
    }

    if (charCount) {
      bodyInput.addEventListener('input', function () {
        charCount.textContent = `${bodyInput.value.length} chars`;
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const recipient = form.getAttribute('data-recipient');
      if (!recipient) return;
      const draft = buildDraft();
      const mailtoUrl = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(
        draft.subject
      )}&body=${encodeURIComponent(draft.body)}`;
      statusEl.textContent = 'Opening your default email application...';
      global.location.href = mailtoUrl;
    });

    if (copyDraftBtn) {
      copyDraftBtn.addEventListener('click', function () {
        const recipient = form.getAttribute('data-recipient') || '';
        const draft = buildDraft();
        const fullText = `To: ${recipient}\nSubject: ${draft.subject}\n\n${draft.body}`;
        copyText(fullText).then(function (ok) {
          statusEl.textContent = ok
            ? 'Formatted message draft copied to clipboard.'
            : 'Clipboard blocked. Copy your draft text manually.';
        });
      });
    }
  }

  function initCommandPalette(data, helpers) {
    const overlay = document.getElementById('command-palette');
    const trigger = document.getElementById('cmd-palette-trigger');
    const input = document.getElementById('cmd-palette-input');
    const list = document.getElementById('cmd-palette-list');
    if (!overlay || !input || !list) return;

    const commands = [];

    data.navigation.forEach(function (nav, idx) {
      commands.push({
        id: `nav-${nav.id}`,
        title: `Go to ${nav.label}`,
        meta: `SECTION 0${idx + 1}`,
        keywords: `${nav.id} ${nav.label} section jump`,
        run: function () {
          if (helpers.nav) {
            helpers.nav.navigateToSection(nav.id, { updateHistory: true, scroll: true, focus: true });
          }
        },
      });
    });

    (data.skills.categories || []).forEach(function (cat) {
      commands.push({
        id: `skill-cat-${cat.id}`,
        title: `Filter Stack: ${cat.title}`,
        meta: 'SKILL TAB',
        keywords: `${cat.title} ${cat.id} skills`,
        run: function () {
          if (helpers.nav) {
            helpers.nav.navigateToSection('skills', { updateHistory: true, scroll: true, focus: true });
          }
          if (helpers.skills) {
            helpers.skills.selectTab(cat.id);
          }
        },
      });

      (cat.items || []).forEach(function (item) {
        const name = typeof item === 'string' ? item : item.name;
        commands.push({
          id: `skill-${cat.id}-${name}`,
          title: `Inspect Skill: ${name}`,
          meta: cat.code || cat.title,
          keywords: `${name} ${cat.title} skill`,
          run: function () {
            if (helpers.nav) {
              helpers.nav.navigateToSection('skills', { updateHistory: true, scroll: true, focus: true });
            }
            if (helpers.skills) {
              helpers.skills.selectTab(cat.id);
            }
          },
        });
      });
    });

    commands.push(
      {
        id: 'action-theme',
        title: 'Toggle Dark / Light Theme',
        meta: 'APPEARANCE',
        keywords: 'theme dark light mode color',
        run: function () {
          if (helpers.theme) helpers.theme.toggleTheme();
        },
      },
      {
        id: 'action-blueprint',
        title: 'Toggle Systems Blueprint X-Ray (Ctrl+B)',
        meta: '3D X-RAY',
        keywords: 'blueprint xray wireframe cad 3d grid',
        run: function () {
          if (helpers.blueprint) helpers.blueprint.toggleBlueprint();
        },
      },
      {
        id: 'action-copy-email',
        title: `Copy Email (${data.contact.email})`,
        meta: 'CLIPBOARD',
        keywords: 'email copy contact mail',
        run: function () {
          copyText(data.contact.email);
          if (helpers.nav) {
            helpers.nav.navigateToSection('contact', { updateHistory: true, scroll: true, focus: true });
          }
        },
      }
    );

    (data.contact.links || []).forEach(function (link) {
      commands.push({
        id: `ext-${link.label}`,
        title: `Open ${link.label} (${link.handle || link.label})`,
        meta: 'EXTERNAL',
        keywords: `${link.label} ${link.handle || ''} external link`,
        run: function () {
          global.open(link.url, '_blank', 'noopener,noreferrer');
        },
      });
    });

    let filtered = commands.slice();
    let selectedIndex = 0;
    let lastFocused = null;

    function renderList() {
      if (!filtered.length) {
        list.innerHTML =
          '<li class="px-3 py-6 text-center font-mono text-xs text-[#4B5563]">No matching commands.</li>';
        return;
      }

      list.innerHTML = filtered
        .map(
          (cmd, idx) => `
          <li>
            <button
              type="button"
              role="option"
              aria-selected="${idx === selectedIndex ? 'true' : 'false'}"
              data-cmd-index="${idx}"
              class="cmd-item ${idx === selectedIndex ? 'is-selected' : ''}"
            >
              <span class="cmd-item-title text-sm font-medium">${escapeHtml(cmd.title)}</span>
              <span class="cmd-item-meta">${escapeHtml(cmd.meta)}</span>
            </button>
          </li>
        `
        )
        .join('');
    }

    function openPalette() {
      lastFocused = document.activeElement;
      overlay.classList.remove('hidden');
      input.value = '';
      filtered = commands.slice();
      selectedIndex = 0;
      renderList();
      input.focus();
    }

    function closePalette() {
      overlay.classList.add('hidden');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    function executeSelected() {
      const cmd = filtered[selectedIndex];
      if (!cmd) return;
      closePalette();
      cmd.run();
    }

    if (trigger) {
      trigger.addEventListener('click', openPalette);
    }

    overlay.addEventListener('click', function (event) {
      if (event.target.hasAttribute('data-cmd-close')) {
        closePalette();
        return;
      }
      const btn = event.target.closest('button[data-cmd-index]');
      if (btn) {
        selectedIndex = Number(btn.getAttribute('data-cmd-index')) || 0;
        executeSelected();
      }
    });

    input.addEventListener('input', function () {
      const q = input.value.trim().toLowerCase();
      filtered = !q
        ? commands.slice()
        : commands.filter(
            (c) => c.title.toLowerCase().includes(q) || c.keywords.toLowerCase().includes(q)
          );
      selectedIndex = 0;
      renderList();
    });

    input.addEventListener('keydown', function (event) {
      if (!filtered.length) return;
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        selectedIndex = (selectedIndex + 1) % filtered.length;
        renderList();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        selectedIndex = (selectedIndex - 1 + filtered.length) % filtered.length;
        renderList();
      } else if (event.key === 'Enter') {
        event.preventDefault();
        executeSelected();
      }
    });

    document.addEventListener('keydown', function (event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (overlay.classList.contains('hidden')) {
          openPalette();
        } else {
          closePalette();
        }
      } else if (event.key === 'Escape' && !overlay.classList.contains('hidden')) {
        event.preventDefault();
        closePalette();
      }
    });
  }

  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    const prefersReducedMotion =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in global)) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, currentObserver) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealElements.forEach((element) => observer.observe(element));
  }

  document.addEventListener('DOMContentLoaded', function () {
    const data = global.PORTFOLIO_DATA;
    if (!data || !global.PortfolioRenderer) return;

    global.PortfolioRenderer.renderAll(data);
    const spatialCanvasApi = initSpatial3DCanvas();
    initCardEffects();

    const themeApi = initThemeToggle();
    const blueprintApi = initBlueprintToggle();
    const closeMobileMenu = initMobileMenu();
    const navApi = initSectionNavigation(data, closeMobileMenu, spatialCanvasApi);
    const skillsApi = initSkillTabs(data);

    initYangonClock();
    initHeroTerminal(data, { theme: themeApi, blueprint: blueprintApi, nav: navApi });
    initPipelineVisualizer({ nav: navApi, skills: skillsApi });
    initProjectFilters(data);
    initCopyEmail();
    initContactComposer();
    initCommandPalette(data, { theme: themeApi, blueprint: blueprintApi, nav: navApi, skills: skillsApi });
    initScrollReveal();
  });
})(window);


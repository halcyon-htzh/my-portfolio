/**
 * ============================================================================
 * PORTFOLIO RENDERER
 * ============================================================================
 * Pure rendering helpers that transform PORTFOLIO_DATA into semantic HTML
 * with 3D depth layers, telemetry HUDs, segmented gauges, and micro-details.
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

  const ICONS = {
    arrowRight:
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    arrowUpRight:
      '<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>',
    github:
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    linkedin:
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    award:
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    copy:
      '<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check:
      '<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    mail:
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    terminal:
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    search:
      '<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  };

  function renderSectionHeader(eyebrow, title, subtitle) {
    return `
      <div class="reveal max-w-2xl">
        <p class="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#1E3A8A]">
          ${escapeHtml(eyebrow)}
        </p>
        <h2 class="font-editorial mt-2.5 text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] text-[#111827]">
          ${escapeHtml(title)}
        </h2>
        ${
          subtitle
            ? `<p class="mt-3.5 text-sm sm:text-base leading-relaxed text-[#4B5563]">${escapeHtml(
                subtitle
              )}</p>`
            : ''
        }
      </div>
    `;
  }

  /**
   * 1. Navbar identity & links
   */
  function renderNavbar(data) {
    const monogramEl = document.getElementById('nav-monogram');
    const nameEl = document.getElementById('nav-name');
    const desktopList = document.getElementById('desktop-nav-links');
    const mobileList = document.getElementById('mobile-nav-links');

    if (monogramEl) monogramEl.textContent = data.profile.monogram;
    if (nameEl) nameEl.textContent = data.profile.name;

    if (desktopList) {
      desktopList.innerHTML = data.navigation
        .map(
          (item) => `
          <li>
            <a
              href="#${escapeHtml(item.id)}"
              data-nav-target="${escapeHtml(item.id)}"
              class="nav-link"
            >
              ${escapeHtml(item.label)}
            </a>
          </li>
        `
        )
        .join('');
    }

    if (mobileList) {
      mobileList.innerHTML = data.navigation
        .map(
          (item) => `
          <li>
            <a
              href="#${escapeHtml(item.id)}"
              data-nav-target="${escapeHtml(item.id)}"
              class="mobile-nav-link block rounded-md px-3 py-2.5 text-sm"
            >
              ${escapeHtml(item.label)}
            </a>
          </li>
        `
        )
        .join('');
    }
  }

  /**
   * 2. Home (Hero) Section with 3D Showcase Card & Interactive CLI
   */
  function renderHero(data) {
    const container = document.getElementById('hero-container');
    if (!container) return;

    const { hero, profile } = data;
    const photoMarkup = profile.photo
      ? `<img class="home-profile-photo" src="${escapeHtml(profile.photo)}" alt="${escapeHtml(
          profile.photoAlt || `Portrait of ${profile.name}`
        )}" />`
      : `
        <div class="home-profile-photo-placeholder" role="img" aria-label="Profile photo placeholder">
          <svg class="h-8 w-8" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="32" cy="23" r="11" />
            <path d="M12 56c1.8-11.2 9.2-17 20-17s18.2 5.8 20 17" />
          </svg>
        </div>
      `;

    const terminalRows = (hero.terminal && hero.terminal.rows) || [];

    container.innerHTML = `
      <div class="home-hero-grid">
        <div>
          <div class="reveal flex flex-wrap items-center gap-2.5">
            <div class="status-badge">
              <span class="status-pulse" aria-hidden="true"></span>
              <span class="font-mono">${escapeHtml(profile.statusLabel || profile.availability)}</span>
            </div>
            <span id="yangon-clock" class="surface-chip rounded-full px-3 py-1 font-mono text-[11px] text-[#4B5563]">
              MMT UTC+6:30
            </span>
          </div>

          <p class="reveal reveal-delay-1 mt-5 font-mono text-xs uppercase tracking-[0.14em] text-[#1E3A8A]">
            ${escapeHtml(hero.eyebrow)}
          </p>

          <h1 class="font-editorial reveal reveal-delay-1 mt-3 text-4xl sm:text-5xl lg:text-[4.25rem] leading-[1.03] text-[#111827]">
            ${escapeHtml(hero.headlinePrefix)}
            <em class="hero-accent-gradient italic">${escapeHtml(hero.headlineItalic)}</em>
            ${escapeHtml(hero.headlineSuffix)}
          </h1>

          <p class="reveal reveal-delay-2 mt-5 max-w-xl text-base sm:text-[1.0625rem] leading-[1.75] text-[#4B5563]">
            ${escapeHtml(hero.subtitle)}
          </p>

          <div class="reveal reveal-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="${escapeHtml(hero.primaryCta.href)}"
              class="cta-primary inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-all duration-200"
            >
              <span>${escapeHtml(hero.primaryCta.label)}</span>
              ${ICONS.arrowRight}
            </a>
            <a
              href="${escapeHtml(hero.secondaryCta.href)}"
              class="inline-flex items-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition-all duration-200 hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
            >
              <span>${escapeHtml(hero.secondaryCta.label)}</span>
            </a>
            <a
              href="#projects"
              class="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs text-[#4B5563] transition-colors hover:text-[#1E3A8A]"
            >
              <span>Build Queue</span>
              ${ICONS.arrowUpRight}
            </a>
          </div>
        </div>

        <div class="tilt-stage reveal reveal-delay-2">
          <div class="hero-constellation" aria-hidden="true">
            <svg viewBox="0 0 320 180" fill="none">
              <path class="constellation-line" d="M32 126 92 92 150 116 211 54 280 74M92 92l18-56 101 18M150 116l22 42 108-84" />
              <circle class="constellation-node" cx="32" cy="126" r="5" />
              <circle class="constellation-node" cx="92" cy="92" r="7" />
              <circle class="constellation-node" cx="110" cy="36" r="4" />
              <circle class="constellation-node constellation-node--bright" cx="150" cy="116" r="9" />
              <circle class="constellation-node" cx="172" cy="158" r="4" />
              <circle class="constellation-node constellation-node--bright" cx="211" cy="54" r="6" />
              <circle class="constellation-node" cx="280" cy="74" r="5" />
              <circle class="constellation-halo" cx="150" cy="116" r="20" />
            </svg>
          </div>
          <aside class="home-profile-card tilt-3d" data-tilt-max="4.5" aria-label="Interactive 3D System Profile">
            <div class="home-profile-hud">
              <span>NODE // 16.8661°N 96.1951°E</span>
              <span class="inline-flex items-center gap-1.5 text-[#1E3A8A]">
                <span class="status-pulse" aria-hidden="true"></span>
                <span>ONLINE</span>
              </span>
            </div>

            <div class="home-profile-header depth-layer-1">
              <div class="home-profile-photo-ring">
                <div class="home-profile-photo-frame">
                  ${photoMarkup}
                </div>
              </div>
              <div class="min-w-0">
                <p class="font-mono text-[11px] uppercase tracking-[0.12em] text-[#1E3A8A]">
                  SYS.ENGINEER
                </p>
                <h2 class="font-editorial mt-0.5 truncate text-2xl leading-tight text-[#111827]">
                  ${escapeHtml(profile.name)}
                </h2>
                <p class="mt-0.5 text-xs font-medium text-[#4B5563]">
                  ${escapeHtml(profile.role)}
                </p>
                <p class="mt-1 font-mono text-[11px] text-[#4B5563]">
                  ${escapeHtml(profile.location)}
                </p>
              </div>
            </div>

            <div class="terminal-panel">
              <div class="terminal-bar">
                <div class="terminal-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <span class="font-mono text-[11px] text-slate-400">sql + cli profile.db</span>
              </div>

              <div class="terminal-chips" role="group" aria-label="Quick SQL and terminal commands">
                <button type="button" class="terminal-chip is-active" data-cli-cmd="inspect">inspect</button>
                <button type="button" class="terminal-chip" data-cli-cmd="SELECT name, level, readiness FROM skills;">SQL: skills</button>
                <button type="button" class="terminal-chip" data-cli-cmd="SELECT title, issuer, year FROM certs;">SQL: certs</button>
                <button type="button" class="terminal-chip" data-cli-cmd="SELECT code, title, status FROM queue;">SQL: queue</button>
                <button type="button" class="terminal-chip" data-cli-cmd="help">help</button>
                <button type="button" class="terminal-chip" data-cli-cmd="clear">clear</button>
              </div>

              <div id="hero-terminal-output" class="terminal-body" aria-live="polite">
                <p class="terminal-command">${escapeHtml((hero.terminal && hero.terminal.command) || 'hay@sys:~$ inspect --profile')}</p>
                <div>
                  ${terminalRows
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
              </div>

              <form id="hero-terminal-form" class="terminal-input-row">
                <span class="terminal-prompt" aria-hidden="true">sql&gt;</span>
                <input
                  id="hero-terminal-input"
                  type="text"
                  class="terminal-input"
                  placeholder="Try: SELECT * FROM skills WHERE domain='DATA'; or 'help'"
                  aria-label="Interactive SQL and CLI portfolio terminal"
                  autocomplete="off"
                  spellcheck="false"
                />
              </form>
            </div>
          </aside>
        </div>
      </div>

      <dl class="reveal reveal-delay-4 mt-10 grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-6 sm:grid-cols-3">
        ${hero.highlights
          .map(
            (item, idx) => `
            <div class="editorial-card tilt-3d rounded-xl px-4 py-3.5" data-tilt-max="3">
              <dt class="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#1E3A8A]">
                0${idx + 1} ${escapeHtml(item.label)}
              </dt>
              <dd class="mt-1 text-sm font-medium text-[#111827]">
                ${escapeHtml(item.value)}
              </dd>
            </div>
          `
          )
          .join('')}
      </dl>
      <p class="sr-only">${escapeHtml(profile.availability)}</p>
    `;
  }

  /**
   * 3. About Section + 3D Pipeline Architecture Visualizer
   */
  const PIPELINE_STAGES = [
    {
      id: 'ingest',
      step: 'STAGE 01',
      contract: 'SCHEMA CHECK',
      title: 'Ingest & Validate',
      tools: 'Python Scripts APIs',
      detail: 'Collect structured & semi-structured inputs, enforce schemas, and catch malformed records early.',
      skillTab: 'languages',
    },
    {
      id: 'transform',
      step: 'STAGE 02',
      contract: 'PURE LOGIC',
      title: 'Transform & Logic',
      tools: 'Python C++ Java',
      detail: 'Apply deterministic transformations, algorithmic problem solving, and clean modular business logic.',
      skillTab: 'languages',
    },
    {
      id: 'store',
      step: 'STAGE 03',
      contract: 'ACID / SQL',
      title: 'Model & Store',
      tools: 'PostgreSQL MySQL',
      detail: 'Design normalized relational schemas, write analytical SQL queries, and preserve data integrity.',
      skillTab: 'data-databases',
    },
    {
      id: 'serve',
      step: 'STAGE 04',
      contract: 'UI / A11Y',
      title: 'Web Interface',
      tools: 'React JS Tailwind',
      detail: 'Deliver accessible, responsive user interfaces connected to dependable backend data.',
      skillTab: 'web-development',
    },
  ];

  function renderAbout(data) {
    const container = document.getElementById('about-container');
    if (!container) return;

    const { about } = data;
    const principles = about.principles || [];

    container.innerHTML = `
      ${renderSectionHeader(about.eyebrow, about.title)}

      <div class="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div class="reveal reveal-delay-1 space-y-5 lg:col-span-7">
          <div class="space-y-4 text-base leading-[1.78] text-[#4B5563]">
            ${about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
          </div>

          ${
            principles.length
              ? `
              <div class="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
                ${principles
                  .map(
                    (item) => `
                    <div class="editorial-card tilt-3d rounded-xl p-4" data-tilt-max="3.5">
                      <p class="font-mono text-[11px] font-semibold text-[#1E3A8A]">${escapeHtml(item.code)}</p>
                      <p class="mt-1 text-sm font-semibold text-[#111827]">${escapeHtml(item.label)}</p>
                      <p class="mt-1 text-xs leading-relaxed text-[#4B5563]">${escapeHtml(item.detail)}</p>
                    </div>
                  `
                  )
                  .join('')}
              </div>
            `
              : ''
          }
        </div>

        <aside class="reveal reveal-delay-2 tilt-stage lg:col-span-5">
          <div class="editorial-card tilt-3d rounded-xl p-6 sm:p-7" data-tilt-max="3.5">
            <div class="flex items-center justify-between border-b border-[#E5E7EB] pb-3.5">
              <h3 class="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#1E3A8A]">
                Background Snapshot
              </h3>
              <span class="font-mono text-[11px] text-[#4B5563]">SYS.META</span>
            </div>
            <dl class="mt-4 divide-y divide-[#E5E7EB]">
              ${about.facts
                .map(
                  (fact, idx) => `
                  <div class="${idx === 0 ? 'pb-4' : idx === about.facts.length - 1 ? 'pt-4' : 'py-4'}">
                    <dt class="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#4B5563]">
                      ${escapeHtml(fact.label)}
                    </dt>
                    <dd class="mt-1 text-sm font-semibold text-[#111827]">
                      ${escapeHtml(fact.value)}
                    </dd>
                    <dd class="mt-0.5 text-xs leading-relaxed text-[#4B5563]">
                      ${escapeHtml(fact.detail)}
                    </dd>
                  </div>
                `
                )
                .join('')}
            </dl>
          </div>
        </aside>
      </div>

      <!-- Interactive Systems Pipeline Architecture Visualizer -->
      <div class="reveal reveal-delay-3 mt-10 editorial-card rounded-xl p-5 sm:p-6">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4">
          <div class="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#1E3A8A]">
            <span class="status-pulse" aria-hidden="true"></span>
            <span>End-to-End Engineering Flow</span>
          </div>
          <span class="font-mono text-[11px] text-[#4B5563]">Select a stage to inspect contract &amp; stack</span>
        </div>

        <div class="pipeline-connector-bar" aria-hidden="true">
          <div class="pipeline-packet"></div>
        </div>

        <div id="pipeline-nodes" class="pipeline-stage" role="group" aria-label="Engineering pipeline stages">
          ${PIPELINE_STAGES.map(
            (stage, idx) => `
            <button
              type="button"
              data-pipeline-id="${escapeHtml(stage.id)}"
              class="pipeline-node ${idx === 0 ? 'is-active' : ''}"
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1E3A8A]">
                    ${escapeHtml(stage.step)}
                  </p>
                  <span class="font-mono text-[10px] text-[#4B5563]">0${idx + 1}/04</span>
                </div>
                <p class="mt-1.5 text-sm font-semibold text-[#111827]">
                  ${escapeHtml(stage.title)}
                </p>
                <span class="pipeline-contract-tag">${escapeHtml(stage.contract)}</span>
              </div>
              <p class="mt-3 font-mono text-[11px] text-[#4B5563]">
                ${escapeHtml(stage.tools)}
              </p>
            </button>
          `
          ).join('')}
        </div>

        <div id="pipeline-detail-bar" class="surface-chip mt-4 flex flex-col gap-3 rounded-lg px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p id="pipeline-detail-text" class="text-xs leading-relaxed text-[#4B5563]">
            <strong class="font-mono text-[#1E3A8A]">STAGE 01 Ingest &amp; Validate [${escapeHtml(
              PIPELINE_STAGES[0].contract
            )}]:</strong>
            ${escapeHtml(PIPELINE_STAGES[0].detail)}
          </p>
          <a
            id="pipeline-skill-jump"
            href="#skills"
            data-jump-skill-tab="${escapeHtml(PIPELINE_STAGES[0].skillTab)}"
            class="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#1E3A8A] hover:underline"
          >
            <span>Inspect Stack</span>
            ${ICONS.arrowRight}
          </a>
        </div>
      </div>
    `;
  }

  function normalizeSkillItem(item, category) {
    if (typeof item === 'string') {
      return {
        name: item,
        level: 'Working',
        proficiency: 75,
        context: category.description || '',
        categoryTitle: category.title,
        categoryCode: category.code || '',
      };
    }
    return {
      name: item.name,
      level: item.level || 'Working',
      proficiency: typeof item.proficiency === 'number' ? item.proficiency : 75,
      context: item.context || category.description || '',
      categoryTitle: category.title,
      categoryCode: category.code || '',
    };
  }

  function renderSegmentedGauge(proficiency, label) {
    const filledCount = Math.max(1, Math.min(10, Math.round(proficiency / 10)));
    const segments = [];
    for (let i = 0; i < 10; i++) {
      segments.push(`<span class="skill-seg ${i < filledCount ? 'is-filled' : ''}"></span>`);
    }
    return `
      <div class="skill-segments" role="progressbar" aria-valuenow="${escapeHtml(
        String(proficiency)
      )}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(label)} readiness">
        ${segments.join('')}
      </div>
    `;
  }

  /**
   * Render interactive skill cards with 3D tilt & 10-segment precision gauges.
   */
  function renderSkillCards(skillsData, activeCategoryId, searchQuery) {
    const categories = skillsData.categories || [];
    const query = String(searchQuery || '').trim().toLowerCase();
    const selectedCategory =
      activeCategoryId && activeCategoryId !== 'all'
        ? categories.find((cat) => cat.id === activeCategoryId)
        : null;

    const visibleCategories = selectedCategory ? [selectedCategory] : categories;
    const flattenedSkills = visibleCategories
      .flatMap((cat) => (cat.items || []).map((item) => normalizeSkillItem(item, cat)))
      .filter((skill) => {
        if (!query) return true;
        return (
          skill.name.toLowerCase().includes(query) ||
          skill.context.toLowerCase().includes(query) ||
          skill.level.toLowerCase().includes(query) ||
          skill.categoryTitle.toLowerCase().includes(query)
        );
      });

    const bannerMarkup = selectedCategory
      ? `
        <div class="editorial-card mb-5 flex flex-col gap-2 rounded-xl px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#1E3A8A]">
              ${escapeHtml(selectedCategory.code || selectedCategory.title)} ${escapeHtml(selectedCategory.title)}
            </p>
            <p class="mt-1 text-sm text-[#4B5563]">
              ${escapeHtml(selectedCategory.description)}
            </p>
          </div>
          <span class="font-mono text-xs text-[#4B5563]">
            ${flattenedSkills.length} ${flattenedSkills.length === 1 ? 'capability' : 'capabilities'}
          </span>
        </div>
      `
      : '';

    if (!flattenedSkills.length) {
      return (
        bannerMarkup +
        `
        <div class="editorial-card rounded-xl p-8 text-center">
          <p class="font-mono text-xs text-[#1E3A8A]">NO MATCHING CAPABILITIES</p>
          <p class="mt-2 text-sm text-[#4B5563]">
            No skills matched "${escapeHtml(searchQuery)}". Try clearing the search filter or switching tabs.
          </p>
        </div>
      `
      );
    }

    const cardsMarkup = `
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        ${flattenedSkills
          .map(
            (skill) => `
            <article class="editorial-card tilt-3d flex flex-col justify-between rounded-xl p-5 sm:p-6" data-tilt-max="3.5">
              <div>
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <span class="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#4B5563]">
                      ${escapeHtml(skill.categoryTitle)}
                    </span>
                    <h3 class="mt-1 text-lg font-semibold text-[#111827]">
                      ${escapeHtml(skill.name)}
                    </h3>
                  </div>
                  <span class="skill-level-pill shrink-0">
                    ${escapeHtml(skill.level)}
                  </span>
                </div>

                <p class="mt-3 text-xs leading-relaxed text-[#4B5563]">
                  ${escapeHtml(skill.context)}
                </p>
              </div>

              <div class="mt-5 pt-3 border-t border-[#E5E7EB]">
                <div class="mb-2 flex items-center justify-between font-mono text-[11px]">
                  <span class="text-[#4B5563]">Readiness Index</span>
                  <span class="font-semibold text-[#1E3A8A]">${escapeHtml(String(skill.proficiency))}%</span>
                </div>
                ${renderSegmentedGauge(skill.proficiency, skill.name)}
              </div>
            </article>
          `
          )
          .join('')}
      </div>
    `;

    return bannerMarkup + cardsMarkup;
  }

  /**
   * 4. Skills Section (Tabs + Live Search + Segmented 3D Gauges)
   */
  function renderSkills(data) {
    const container = document.getElementById('skills-container');
    if (!container) return;

    const { skills } = data;
    const categories = skills.categories || [];
    const allItems = categories.flatMap((cat) =>
      (cat.items || []).map((item) => normalizeSkillItem(item, cat))
    );
    const totalCount = allItems.length;
    const avgReadiness = totalCount
      ? Math.round(allItems.reduce((sum, s) => sum + s.proficiency, 0) / totalCount)
      : 0;
    const activeStudy = skills.activeStudy || [];

    container.innerHTML = `
      <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        ${renderSectionHeader(skills.eyebrow, skills.title, skills.subtitle)}

        <div class="reveal flex flex-col gap-2.5 sm:items-end">
          <div class="flex flex-wrap gap-2 font-mono text-[11px] text-[#4B5563]">
            <span class="surface-chip rounded-md px-2.5 py-1">CAPABILITIES: 0${totalCount}</span>
            <span class="surface-chip rounded-md px-2.5 py-1">DOMAINS: 0${categories.length}</span>
            <span class="surface-chip rounded-md px-2.5 py-1">AVG: ${avgReadiness}%</span>
          </div>
          <div class="w-full sm:w-72">
            <label for="skill-search-input" class="sr-only">Filter skills by keyword</label>
            <div class="relative">
              <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#4B5563]">
                ${ICONS.search}
              </span>
              <input
                id="skill-search-input"
                type="search"
                class="skill-search-input"
                placeholder="Search Python, SQL, React..."
                autocomplete="off"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        id="skill-tabs"
        class="reveal mt-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter technical skills by domain"
      >
        <button
          type="button"
          role="tab"
          data-skill-tab="all"
          aria-selected="true"
          class="skill-tab-btn is-active"
        >
          <span>All Stack</span>
          <span class="skill-tab-count">0${totalCount}</span>
        </button>
        ${categories
          .map(
            (cat) => `
            <button
              type="button"
              role="tab"
              data-skill-tab="${escapeHtml(cat.id)}"
              aria-selected="false"
              class="skill-tab-btn"
            >
              <span>${escapeHtml(cat.title)}</span>
              <span class="skill-tab-count">0${cat.items.length}</span>
            </button>
          `
          )
          .join('')}
      </div>

      <div
        id="skills-grid-panel"
        role="tabpanel"
        class="reveal reveal-delay-1 mt-6 transition-opacity duration-150"
      >
        ${renderSkillCards(skills, 'all', '')}
      </div>

      ${
        activeStudy.length
          ? `
          <div class="reveal reveal-delay-2 mt-6 editorial-card rounded-xl px-5 py-4">
            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div class="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#1E3A8A]">
                ${ICONS.terminal}
                <span>Active Study &amp; Daily Practice</span>
              </div>
              <ul class="flex flex-wrap gap-2" aria-label="Active study areas">
                ${activeStudy
                  .map(
                    (topic) => `
                    <li class="surface-chip rounded-md px-2.5 py-1 font-mono text-[11px]">
                      ${escapeHtml(topic)}
                    </li>
                  `
                  )
                  .join('')}
              </ul>
            </div>
          </div>
        `
          : ''
      }
    `;
  }

  function renderProjectCards(items) {
    if (!items.length) {
      return `
        <div class="col-span-full rounded-lg border border-[#E5E7EB] bg-white p-8 text-center text-sm text-[#4B5563]">
          No projects match this category yet.
        </div>
      `;
    }

    return items
      .map(
        (project) => `
        <article class="editorial-card tilt-3d flex flex-col justify-between rounded-xl p-6 sm:p-7" data-tilt-max="3.5">
          <div>
            <div class="flex items-center justify-between gap-3 font-mono text-xs">
              <span class="font-medium uppercase tracking-[0.1em] text-[#1E3A8A]">
                ${escapeHtml(project.category)}
              </span>
              <span class="text-[#4B5563]">${escapeHtml(project.year)}</span>
            </div>

            <h3 class="font-editorial mt-3 text-2xl leading-snug text-[#111827]">
              ${escapeHtml(project.title)}
            </h3>

            <p class="mt-3 text-sm leading-[1.7] text-[#4B5563]">
              ${escapeHtml(project.description)}
            </p>
          </div>

          <div class="mt-6">
            <ul class="flex flex-wrap gap-1.5" aria-label="Technology stack">
              ${(project.stack || [])
                .map(
                  (tech) => `
                  <li class="surface-chip rounded px-2.5 py-0.5 font-mono text-[11px]">
                    ${escapeHtml(tech)}
                  </li>
                `
                )
                .join('')}
            </ul>

            <div class="mt-5 flex items-center gap-5 border-t border-[#E5E7EB] pt-4 text-xs font-medium">
              ${
                project.githubUrl
                  ? `
                  <a
                    href="${escapeHtml(project.githubUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 text-[#111827] transition-colors hover:text-[#1E3A8A]"
                  >
                    ${ICONS.github}
                    <span>GitHub</span>
                  </a>
                `
                  : ''
              }
              ${
                project.liveUrl
                  ? `
                  <a
                    href="${escapeHtml(project.liveUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 text-[#1E3A8A] transition-colors hover:text-[#172554]"
                  >
                    <span>Live Demo</span>
                    ${ICONS.arrowUpRight}
                  </a>
                `
                  : ''
              }
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderTrackStepBar(status) {
    const normalized = String(status || '').toLowerCase();
    const step1 = normalized.includes('progress') || normalized.includes('ongoing') ? 'is-done' : 'is-active';
    const step2 = normalized.includes('progress') || normalized.includes('ongoing') ? 'is-active' : '';
    const step3 = '';
    return `
      <div class="mt-4">
        <div class="mb-1.5 flex justify-between font-mono text-[10px] text-[#4B5563]">
          <span>Spec</span>
          <span>Build</span>
          <span>Publish</span>
        </div>
        <div class="track-steps" aria-hidden="true">
          <span class="track-step ${step1}"></span>
          <span class="track-step ${step2}"></span>
          <span class="track-step ${step3}"></span>
        </div>
      </div>
    `;
  }

  /**
   * 5. Projects Section (Filterable Grid OR "Currently Building" Showcase)
   */
  function renderProjects(data) {
    const container = document.getElementById('projects-container');
    if (!container) return;

    const { projects } = data;
    if (!projects.items.length) {
      const empty = projects.emptyState || {};
      const tracks = empty.tracks || [];

      container.innerHTML = `
        ${renderSectionHeader(projects.eyebrow, projects.title, projects.subtitle)}

        <div class="reveal reveal-delay-1 mt-8 editorial-card overflow-hidden rounded-xl">
          <div class="terminal-bar border-b border-[#E5E7EB] bg-[#FAF9F6] px-5 py-3">
            <div class="flex items-center gap-2.5">
              <div class="terminal-dots" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
              <span class="font-mono text-xs text-[#4B5563]">${escapeHtml(
                empty.terminalTitle || 'projects.queue --status=active'
              )}</span>
            </div>
            <span class="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#1E3A8A]">
              <span class="status-pulse" aria-hidden="true"></span>
              <span>${escapeHtml(empty.badge || 'CURRENTLY BUILDING')}</span>
            </span>
          </div>

          <div class="p-6 sm:p-8">
            <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div class="max-w-2xl">
                <h3 class="font-editorial text-2xl sm:text-3xl text-[#111827]">
                  ${escapeHtml(empty.headline || 'Projects currently in development.')}
                </h3>
                <p class="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  ${escapeHtml(empty.description || '')}
                </p>
              </div>
              ${
                empty.ctaUrl
                  ? `
                  <a
                    href="${escapeHtml(empty.ctaUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex shrink-0 items-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
                  >
                    ${ICONS.github}
                    <span>${escapeHtml(empty.ctaLabel || 'View GitHub')}</span>
                    ${ICONS.arrowUpRight}
                  </a>
                `
                  : ''
              }
            </div>

            ${
              tracks.length
                ? `
                <div class="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
                  ${tracks
                    .map(
                      (track) => `
                      <article class="editorial-card tilt-3d flex flex-col justify-between rounded-xl p-5" data-tilt-max="3.5">
                        <div>
                          <div class="flex items-center justify-between gap-2 font-mono text-[11px]">
                            <span class="font-semibold text-[#1E3A8A]">${escapeHtml(track.code)}</span>
                            <span class="skill-level-pill">${escapeHtml(track.status)}</span>
                          </div>
                          <h4 class="mt-3 text-base font-semibold text-[#111827]">
                            ${escapeHtml(track.title)}
                          </h4>
                          <p class="mt-2 text-xs leading-relaxed text-[#4B5563]">
                            ${escapeHtml(track.summary)}
                          </p>
                          ${renderTrackStepBar(track.status)}
                        </div>
                        <ul class="mt-4 flex flex-wrap gap-1.5 border-t border-[#E5E7EB] pt-3" aria-label="Planned stack">
                          ${(track.stack || [])
                            .map(
                              (tech) => `
                              <li class="surface-chip rounded px-2 py-0.5 font-mono text-[11px] text-[#4B5563]">
                                ${escapeHtml(tech)}
                              </li>
                            `
                            )
                            .join('')}
                        </ul>
                      </article>
                    `
                    )
                    .join('')}
                </div>
              `
                : ''
            }
          </div>
        </div>
      `;
      return;
    }

    const filters = ['All', ...projects.categories];

    container.innerHTML = `
      <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        ${renderSectionHeader(projects.eyebrow, projects.title, projects.subtitle)}

        <div
          id="project-filters"
          class="reveal flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          ${filters
            .map((category, idx) => {
              const isActive = idx === 0;
              return `
                <button
                  type="button"
                  data-filter="${escapeHtml(category)}"
                  aria-pressed="${isActive ? 'true' : 'false'}"
                  class="filter-btn ${isActive ? 'is-active' : ''}"
                >
                  ${escapeHtml(category)}
                </button>
              `;
            })
            .join('')}
        </div>
      </div>

      <div
        id="projects-grid"
        class="reveal reveal-delay-1 mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 transition-opacity duration-200"
      >
        ${renderProjectCards(projects.items)}
      </div>
    `;
  }

  /**
   * 6. Experience Section (Timeline OR Academic Foundation Showcase)
   */
  function renderExperience(data) {
    const container = document.getElementById('experience-container');
    if (!container) return;

    const { experience } = data;
    if (!experience.items.length) {
      const empty = experience.emptyState || {};
      const milestones = empty.milestones || [];

      container.innerHTML = `
        ${renderSectionHeader(experience.eyebrow, experience.title, experience.subtitle)}

        <div class="reveal reveal-delay-1 mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div class="editorial-card tilt-3d flex flex-col justify-between rounded-xl p-6 sm:p-7 lg:col-span-5" data-tilt-max="3">
            <div>
              <span class="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1E3A8A]">
                <span class="status-pulse" aria-hidden="true"></span>
                <span>${escapeHtml(empty.badge || 'ACADEMIC & CAREER FOCUS')}</span>
              </span>
              <h3 class="font-editorial mt-4 text-2xl sm:text-3xl leading-snug text-[#111827]">
                ${escapeHtml(empty.headline || 'Preparing for my first engineering role.')}
              </h3>
              <p class="mt-3 text-sm leading-relaxed text-[#4B5563]">
                ${escapeHtml(empty.description || '')}
              </p>
            </div>

            ${
              empty.ctaHref
                ? `
                <div class="mt-7 border-t border-[#E5E7EB] pt-5">
                  <a
                    href="${escapeHtml(empty.ctaHref)}"
                    class="cta-primary inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold transition-all"
                  >
                    <span>${escapeHtml(empty.ctaLabel || 'Get in Touch')}</span>
                    ${ICONS.arrowRight}
                  </a>
                </div>
              `
                : ''
            }
          </div>

          <ol class="relative space-y-4 border-l border-[#E5E7EB] pl-6 lg:col-span-7">
            ${milestones
              .map(
                (item) => `
                <li class="relative">
                  <span
                    class="absolute -left-[31px] top-6 flex h-3 w-3 items-center justify-center rounded-full border-2 border-[#1E3A8A] bg-[#FAF9F6] shadow-[0_0_0_4px_rgba(56,189,248,0.14)]"
                    aria-hidden="true"
                  ></span>
                  <article class="editorial-card tilt-3d rounded-xl p-5 sm:p-6" data-tilt-max="3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1E3A8A]">
                        ${escapeHtml(item.phase)}
                      </span>
                      <span class="surface-chip rounded px-2.5 py-0.5 font-mono text-[11px] text-[#4B5563]">
                        ${escapeHtml(item.period)}
                      </span>
                    </div>
                    <h4 class="mt-2 text-base font-semibold text-[#111827]">
                      ${escapeHtml(item.title)}
                    </h4>
                    <p class="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                      ${escapeHtml(item.detail)}
                    </p>
                  </article>
                </li>
              `
              )
              .join('')}
          </ol>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      ${renderSectionHeader(experience.eyebrow, experience.title, experience.subtitle)}

      <ol class="relative mt-12 space-y-8 border-l border-[#E5E7EB] pl-6 sm:pl-8">
        ${experience.items
          .map(
            (item, idx) => `
            <li class="reveal reveal-delay-${(idx % 3) + 1} relative">
              <span
                class="absolute -left-[31px] sm:-left-[39px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-[#1E3A8A] bg-[#FAF9F6]"
                aria-hidden="true"
              ></span>

              <article class="editorial-card tilt-3d rounded-xl p-6 sm:p-7" data-tilt-max="3">
                <div class="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 class="font-editorial text-2xl text-[#111827]">
                      ${escapeHtml(item.role)}
                    </h3>
                    <p class="mt-0.5 text-sm font-medium text-[#1E3A8A]">
                      ${escapeHtml(item.organization)}
                      <span class="font-normal text-[#4B5563]"> ${escapeHtml(item.location)}</span>
                    </p>
                  </div>
                  <span class="surface-chip inline-block w-fit rounded px-2.5 py-1 font-mono text-xs text-[#4B5563]">
                    ${escapeHtml(item.period)}
                  </span>
                </div>

                <p class="mt-4 text-sm leading-relaxed text-[#4B5563]">
                  ${escapeHtml(item.summary)}
                </p>

                <ul class="mt-4 space-y-2 border-t border-[#E5E7EB] pt-4 text-sm leading-relaxed text-[#4B5563]">
                  ${(item.achievements || [])
                    .map(
                      (point) => `
                      <li class="flex items-start gap-2.5">
                        <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1E3A8A]" aria-hidden="true"></span>
                        <span>${escapeHtml(point)}</span>
                      </li>
                    `
                    )
                    .join('')}
                </ul>
              </article>
            </li>
          `
          )
          .join('')}
      </ol>
    `;
  }

  /**
   * 7. Certifications Section with Embossed Seals & One-Click ID Copy
   */
  function renderCertifications(data) {
    const container = document.getElementById('certifications-container');
    if (!container) return;

    const { certifications } = data;

    container.innerHTML = `
      ${renderSectionHeader(certifications.eyebrow, certifications.title)}

      <div class="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        ${certifications.items
          .map((cert, idx) => {
            const metaLine = cert.year
              ? `${escapeHtml(cert.issuer)} ${escapeHtml(cert.year)}`
              : escapeHtml(cert.issuer);
            const shortId = cert.credentialId
              ? `${cert.credentialId.slice(0, 10)}...${cert.credentialId.slice(-6)}`
              : '';

            return `
            <article class="editorial-card tilt-3d reveal reveal-delay-${(idx % 4) + 1} flex items-start justify-between gap-4 rounded-xl p-5 sm:p-6" data-tilt-max="3.5">
              <div class="flex items-start gap-3.5 min-w-0">
                <div class="cert-seal mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#1E3A8A]">
                  ${ICONS.award}
                </div>
                <div class="min-w-0">
                  <div class="flex items-center gap-2">
                    <span class="h-1.5 w-1.5 rounded-full bg-[#34d399]" aria-hidden="true"></span>
                    <span class="font-mono text-[10px] uppercase tracking-[0.1em] text-[#4B5563]">Credential</span>
                  </div>
                  <h3 class="mt-1 text-sm font-semibold leading-snug text-[#111827]">
                    ${escapeHtml(cert.title)}
                  </h3>
                  <p class="mt-1 text-xs text-[#4B5563]">
                    ${metaLine}
                  </p>
                  ${
                    cert.credentialId
                      ? `<p class="mt-2 font-mono text-[11px] text-[#4B5563]" title="${escapeHtml(
                          cert.credentialId
                        )}">ID: ${escapeHtml(shortId)}</p>`
                      : ''
                  }
                </div>
              </div>

              ${
                cert.url
                  ? `
                  <a
                    href="${escapeHtml(cert.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Verify ${escapeHtml(cert.title)}"
                    class="inline-flex shrink-0 items-center gap-1 rounded border border-[#E5E7EB] px-2.5 py-1 font-mono text-xs font-medium text-[#1E3A8A] transition-colors hover:border-[#1E3A8A] hover:bg-[#EFF6FF]"
                  >
                    <span>Verify</span>
                    ${ICONS.arrowUpRight}
                  </a>
                `
                  : ''
              }
            </article>
          `;
          })
          .join('')}
      </div>
    `;
  }

  /**
   * 8. Contact Section + Quick Inquiry Composer
   */
  function renderContact(data) {
    const container = document.getElementById('contact-container');
    if (!container) return;

    const { contact } = data;

    container.innerHTML = `
      <div class="editorial-card reveal rounded-xl p-7 sm:p-10">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div class="lg:col-span-6">
            <p class="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#1E3A8A]">
              ${escapeHtml(contact.eyebrow)}
            </p>
            <h2 class="font-editorial mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#111827]">
              ${escapeHtml(contact.title)}
            </h2>
            <p class="mt-4 text-sm sm:text-base leading-relaxed text-[#4B5563]">
              ${escapeHtml(contact.description)}
            </p>

            <!-- Email Copy-to-Clipboard -->
            <div class="mt-6 flex flex-wrap items-center gap-3">
              <div class="contact-email-actions flex items-center rounded-md border border-[#E5E7EB] bg-[#FAF9F6] pl-3.5 pr-1.5 py-1.5">
                <span class="font-mono text-xs sm:text-sm font-medium text-[#111827]" id="contact-email-text">
                  ${escapeHtml(contact.email)}
                </span>
                <button
                  type="button"
                  id="copy-email-btn"
                  data-email="${escapeHtml(contact.email)}"
                  class="ml-3 inline-flex items-center gap-1.5 rounded bg-white border border-[#E5E7EB] px-3 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
                >
                  <span id="copy-icon-default">${ICONS.copy}</span>
                  <span id="copy-icon-done" class="hidden text-[#1E3A8A]">${ICONS.check}</span>
                  <span id="copy-email-label">Copy Email</span>
                </button>
              </div>
            </div>

            <p
              id="copy-status-msg"
              role="status"
              aria-live="polite"
              class="mt-2 h-4 font-mono text-xs font-medium text-[#1E3A8A]"
            ></p>

            <!-- Professional Profiles (LinkedIn & GitHub) -->
            <div class="mt-5 space-y-3">
              ${contact.links
                .map((link) => {
                  const icon = link.label.toLowerCase().includes('linkedin')
                    ? ICONS.linkedin
                    : ICONS.github;
                  const subtext = link.handle || link.description || '';
                  const detail = link.handle && link.description ? link.description : '';
                  return `
                    <a
                      href="${escapeHtml(link.url)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="group flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] p-4 transition-colors hover:border-[#1E3A8A] hover:bg-white"
                    >
                      <div class="flex items-center gap-3.5 min-w-0">
                        <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[#111827] transition-colors group-hover:border-[#1E3A8A] group-hover:text-[#1E3A8A]">
                          ${icon}
                        </span>
                        <div class="min-w-0">
                          <div class="flex items-center gap-2">
                            <p class="text-sm font-semibold text-[#111827]">
                              ${escapeHtml(link.label)}
                            </p>
                            ${
                              subtext
                                ? `<span class="font-mono text-[11px] text-[#1E3A8A] truncate">${escapeHtml(
                                    subtext
                                  )}</span>`
                                : ''
                            }
                          </div>
                          ${
                            detail
                              ? `<p class="mt-0.5 text-xs text-[#4B5563] truncate">${escapeHtml(detail)}</p>`
                              : ''
                          }
                        </div>
                      </div>
                      <span class="shrink-0 text-[#4B5563] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1E3A8A]">
                        ${ICONS.arrowUpRight}
                      </span>
                    </a>
                  `;
                })
                .join('')}
            </div>
          </div>

          <!-- Quick Message Composer -->
          <div class="lg:col-span-6">
            <form
              id="contact-composer-form"
              data-recipient="${escapeHtml(contact.email)}"
              class="surface-chip flex h-full flex-col justify-between rounded-xl p-5 sm:p-6"
            >
              <div>
                <div class="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
                  <span class="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#1E3A8A]">
                    Quick Inquiry Composer
                  </span>
                  <span id="composer-char-count" class="font-mono text-[11px] text-[#4B5563]">0 chars</span>
                </div>

                <div class="mt-4 space-y-3.5">
                  <div>
                    <label for="composer-name" class="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#4B5563]">
                      Your Name
                    </label>
                    <input
                      id="composer-name"
                      type="text"
                      class="composer-field mt-1.5"
                      placeholder="Alex Rivera"
                    />
                  </div>
                  <div>
                    <label for="composer-subject" class="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#4B5563]">
                      Topic / Role
                    </label>
                    <input
                      id="composer-subject"
                      type="text"
                      class="composer-field mt-1.5"
                      placeholder="Data Engineering Internship / Collaboration"
                    />
                  </div>
                  <div>
                    <label for="composer-body" class="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#4B5563]">
                      Message
                    </label>
                    <textarea
                      id="composer-body"
                      rows="4"
                      class="composer-field mt-1.5 resize-none"
                      placeholder="Hi Hay Thazin, I would love to connect regarding..."
                    ></textarea>
                  </div>
                </div>
              </div>

              <div class="mt-5">
                <div class="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    class="cta-primary inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold transition-all"
                  >
                    ${ICONS.mail}
                    <span>Open in Email App</span>
                  </button>
                  <button
                    type="button"
                    id="composer-copy-btn"
                    class="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
                  >
                    ${ICONS.copy}
                    <span>Copy Draft</span>
                  </button>
                </div>
                <p
                  id="composer-status-msg"
                  role="status"
                  aria-live="polite"
                  class="mt-2.5 h-4 font-mono text-[11px] text-[#1E3A8A]"
                ></p>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * 9. Minimalist Editorial Footer
   */
  function renderFooter(data) {
    const container = document.getElementById('footer-container');
    if (!container) return;

    const { profile } = data;

    container.innerHTML = `
      <div class="flex flex-col items-start justify-between gap-4 text-xs text-[#4B5563] sm:flex-row sm:items-center">
        <p class="font-mono">
          ${escapeHtml(profile.name)} Data &amp; Software Engineering
        </p>
        <div class="flex flex-wrap items-center gap-4">
          <span class="hidden md:inline font-mono text-[11px] opacity-80">Ctrl+K jump Ctrl+B blueprint &larr; / &rarr; step</span>
          <span>${escapeHtml(profile.location)}</span>
          <a
            href="#home"
            class="font-medium text-[#111827] transition-colors hover:text-[#1E3A8A]"
          >
            Home &uarr;
          </a>
        </div>
      </div>
    `;
  }

  global.PortfolioRenderer = {
    PIPELINE_STAGES: PIPELINE_STAGES,
    renderAll: function (data) {
      renderNavbar(data);
      renderHero(data);
      renderAbout(data);
      renderSkills(data);
      renderProjects(data);
      renderExperience(data);
      renderCertifications(data);
      renderContact(data);
      renderFooter(data);
    },
    renderProjectCards: renderProjectCards,
    renderSkillCards: renderSkillCards,
  };
})(window);



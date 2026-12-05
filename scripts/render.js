/**
 * ============================================================================
 * PORTFOLIO RENDERER
 * ============================================================================
 * Pure rendering helpers that transform PORTFOLIO_DATA into semantic HTML
 * across all eight editorial sections.
 */
(function (global) {
  'use strict';

  /**
   * Escape HTML special characters so customizable data remains XSS-safe.
   * @param {string} value
   * @returns {string}
   */
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Shared inline SVG icon library (1.75px stroke, minimalist editorial style).
   */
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
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check:
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    mail:
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  };

  /**
   * Render consistent section eyebrow + editorial serif heading.
   */
  function renderSectionHeader(eyebrow, title, subtitle) {
    return `
      <div class="reveal max-w-2xl">
        <p class="text-xs font-medium uppercase tracking-[0.14em] text-[#1E3A8A]">
          ${escapeHtml(eyebrow)}
        </p>
        <h2 class="font-editorial mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] text-[#111827]">
          ${escapeHtml(title)}
        </h2>
        ${
          subtitle
            ? `<p class="mt-4 text-base sm:text-[1.0625rem] leading-relaxed text-[#4B5563]">${escapeHtml(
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
              class="nav-link py-1 text-sm text-[#4B5563]"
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
              class="mobile-nav-link block rounded-md px-3 py-2.5 text-sm font-medium text-[#4B5563] transition-colors"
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
   * 2. Home (Hero) Section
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
        <div class="home-profile-photo-placeholder" role="img" aria-label="Profile photo not added yet">
          <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="32" cy="23" r="11" />
            <path d="M12 56c1.8-11.2 9.2-17 20-17s18.2 5.8 20 17" />
          </svg>
          <span>Add your photo</span>
        </div>
      `;

    container.innerHTML = `
      <div class="home-hero-layout">
        <aside class="home-profile reveal" aria-label="Profile">
          <div class="home-profile-photo-frame">
            ${photoMarkup}
          </div>
          <h2 class="home-profile-name font-editorial">${escapeHtml(profile.name)}</h2>
          <p class="home-profile-role">${escapeHtml(profile.role)}</p>
        </aside>

        <div class="home-hero-copy max-w-3xl">
          <div class="reveal inline-flex items-center gap-2.5 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4B5563]">
            <span class="h-1.5 w-1.5 rounded-full bg-[#1E3A8A]" aria-hidden="true"></span>
            <span>${escapeHtml(hero.eyebrow)}</span>
          </div>

          <h1 class="font-editorial reveal reveal-delay-1 mt-7 text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.06] text-[#111827]">
            ${escapeHtml(hero.headlinePrefix)}
            <em class="italic text-[#1E3A8A]">${escapeHtml(hero.headlineItalic)}</em>
            ${escapeHtml(hero.headlineSuffix)}
          </h1>

          <p class="reveal reveal-delay-2 mt-6 max-w-2xl text-base sm:text-lg leading-[1.75] text-[#4B5563]">
            ${escapeHtml(hero.subtitle)}
          </p>

          <div class="reveal reveal-delay-3 mt-9 flex flex-wrap items-center gap-4">
            <a
              href="${escapeHtml(hero.primaryCta.href)}"
              class="inline-flex items-center gap-2.5 rounded-md bg-[#1E3A8A] px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#172554]"
            >
              <span>${escapeHtml(hero.primaryCta.label)}</span>
              ${ICONS.arrowRight}
            </a>
            <a
              href="${escapeHtml(hero.secondaryCta.href)}"
              class="inline-flex items-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-6 py-3 text-sm font-medium text-[#111827] transition-colors duration-200 hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
            >
              <span>${escapeHtml(hero.secondaryCta.label)}</span>
            </a>
          </div>
        </div>
      </div>

      <dl class="reveal reveal-delay-4 mt-14 grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-8 sm:grid-cols-3">
        ${hero.highlights
          .map(
            (item) => `
            <div>
              <dt class="text-xs font-medium uppercase tracking-[0.1em] text-[#4B5563]">
                ${escapeHtml(item.label)}
              </dt>
              <dd class="mt-1.5 text-sm font-medium text-[#111827]">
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
   * 3. About Section
   */
  function renderAbout(data) {
    const container = document.getElementById('about-container');
    if (!container) return;

    const { about } = data;

    container.innerHTML = `
      ${renderSectionHeader(about.eyebrow, about.title)}

      <div class="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div class="reveal reveal-delay-1 space-y-5 text-base leading-[1.78] text-[#4B5563] lg:col-span-7">
          ${about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        </div>

        <aside class="reveal reveal-delay-2 lg:col-span-5">
          <div class="editorial-card rounded-lg p-6 sm:p-7">
            <h3 class="text-xs font-medium uppercase tracking-[0.12em] text-[#1E3A8A]">
              Background Snapshot
            </h3>
            <dl class="mt-5 divide-y divide-[#E5E7EB]">
              ${about.facts
                .map(
                  (fact, idx) => `
                  <div class="${idx === 0 ? 'pb-4' : idx === about.facts.length - 1 ? 'pt-4' : 'py-4'}">
                    <dt class="text-xs font-medium text-[#4B5563]">
                      ${escapeHtml(fact.label)}
                    </dt>
                    <dd class="mt-1 text-sm font-medium text-[#111827]">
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
    `;
  }

  /**
   * 4. Skills Section
   */
  function renderSkills(data) {
    const container = document.getElementById('skills-container');
    if (!container) return;

    const { skills } = data;

    container.innerHTML = `
      ${renderSectionHeader(skills.eyebrow, skills.title, skills.subtitle)}

      <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        ${skills.categories
          .map(
            (cat, index) => `
            <article class="editorial-card reveal reveal-delay-${(index % 4) + 1} rounded-lg p-6 sm:p-7">
              <div class="flex items-baseline justify-between gap-4 border-b border-[#E5E7EB] pb-4">
                <h3 class="font-editorial text-2xl text-[#111827]">
                  ${escapeHtml(cat.title)}
                </h3>
                <span class="text-xs font-medium text-[#1E3A8A]">
                  0${index + 1}
                </span>
              </div>
              <p class="mt-3.5 text-sm leading-relaxed text-[#4B5563]">
                ${escapeHtml(cat.description)}
              </p>
              <ul class="mt-5 flex flex-wrap gap-2" aria-label="${escapeHtml(cat.title)} skills">
                ${cat.items
                  .map(
                    (skill) => `
                    <li class="rounded-md border border-[#E5E7EB] bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-[#111827] transition-colors hover:border-[#1E3A8A]/40 hover:text-[#1E3A8A]">
                      ${escapeHtml(skill)}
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
    `;
  }

  /**
   * Render project cards HTML for a given category filter.
   * Exposed so main.js can re-render cards cleanly on filter selection.
   */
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
        <article class="editorial-card flex flex-col justify-between rounded-lg p-6 sm:p-7">
          <div>
            <div class="flex items-center justify-between gap-3 text-xs">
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
              ${project.stack
                .map(
                  (tech) => `
                  <li class="rounded border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-[#4B5563]">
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

  /**
   * 5. Projects Section (Filter Controls + Grid)
   */
  function renderProjects(data) {
    const container = document.getElementById('projects-container');
    if (!container) return;

    const { projects } = data;
    if (!projects.items.length) {
      container.innerHTML = renderSectionHeader(projects.eyebrow, projects.title);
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
                  class="filter-btn rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                    isActive
                      ? 'is-active'
                      : ''
                  }"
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
   * 6. Experience Section (Editorial Timeline)
   */
  function renderExperience(data) {
    const container = document.getElementById('experience-container');
    if (!container) return;

    const { experience } = data;
    if (!experience.items.length) {
      container.innerHTML = renderSectionHeader(experience.eyebrow, experience.title);
      return;
    }

    container.innerHTML = `
      ${renderSectionHeader(experience.eyebrow, experience.title)}

      <ol class="relative mt-12 space-y-8 border-l border-[#E5E7EB] pl-6 sm:pl-8">
        ${experience.items
          .map(
            (item, idx) => `
            <li class="reveal reveal-delay-${(idx % 3) + 1} relative">
              <!-- Timeline Node -->
              <span
                class="absolute -left-[31px] sm:-left-[39px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-[#1E3A8A] bg-[#FAF9F6]"
                aria-hidden="true"
              ></span>

              <article class="editorial-card rounded-lg p-6 sm:p-7">
                <div class="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 class="font-editorial text-2xl text-[#111827]">
                      ${escapeHtml(item.role)}
                    </h3>
                    <p class="mt-0.5 text-sm font-medium text-[#1E3A8A]">
                      ${escapeHtml(item.organization)}
                      <span class="font-normal text-[#4B5563]"> · ${escapeHtml(item.location)}</span>
                    </p>
                  </div>
                  <span class="inline-block w-fit rounded border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-[#4B5563]">
                    ${escapeHtml(item.period)}
                  </span>
                </div>

                <p class="mt-4 text-sm leading-relaxed text-[#4B5563]">
                  ${escapeHtml(item.summary)}
                </p>

                <ul class="mt-4 space-y-2 border-t border-[#E5E7EB] pt-4 text-sm leading-relaxed text-[#4B5563]">
                  ${item.achievements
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
   * 7. Certifications Section
   */
  function renderCertifications(data) {
    const container = document.getElementById('certifications-container');
    if (!container) return;

    const { certifications } = data;

    container.innerHTML = `
      ${renderSectionHeader(certifications.eyebrow, certifications.title)}

      <div class="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        ${certifications.items
          .map(
            (cert, idx) => `
            <article class="editorial-card reveal reveal-delay-${(idx % 4) + 1} flex items-start justify-between gap-4 rounded-lg p-5 sm:p-6">
              <div class="flex items-start gap-3.5">
                <div class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-[#FAF9F6] text-[#1E3A8A]">
                  ${ICONS.award}
                </div>
                <div>
                  <h3 class="text-sm font-semibold leading-snug text-[#111827]">
                    ${escapeHtml(cert.title)}
                  </h3>
                  <p class="mt-1 text-xs text-[#4B5563]">
                    ${escapeHtml(cert.issuer)} · ${escapeHtml(cert.year)}
                  </p>
                  ${
                    cert.credentialId
                      ? `<p class="mt-1.5 font-mono text-[11px] text-[#4B5563]">ID: ${escapeHtml(
                          cert.credentialId
                        )}</p>`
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
                    class="inline-flex shrink-0 items-center gap-1 rounded border border-[#E5E7EB] px-2.5 py-1 text-xs font-medium text-[#1E3A8A] transition-colors hover:border-[#1E3A8A] hover:bg-[#EFF6FF]"
                  >
                    <span>Verify</span>
                    ${ICONS.arrowUpRight}
                  </a>
                `
                  : ''
              }
            </article>
          `
          )
          .join('')}
      </div>
    `;
  }

  /**
   * 8. Contact Section
   */
  function renderContact(data) {
    const container = document.getElementById('contact-container');
    if (!container) return;

    const { contact } = data;

    container.innerHTML = `
      <div class="editorial-card reveal rounded-xl p-8 sm:p-10 lg:p-12">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div class="lg:col-span-7">
            <p class="text-xs font-medium uppercase tracking-[0.14em] text-[#1E3A8A]">
              ${escapeHtml(contact.eyebrow)}
            </p>
            <h2 class="font-editorial mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#111827]">
              ${escapeHtml(contact.title)}
            </h2>
            <p class="mt-4 max-w-xl text-base leading-relaxed text-[#4B5563]">
              ${escapeHtml(contact.description)}
            </p>

            <!-- Email Copy-to-Clipboard & Mailto Actions -->
            <div class="mt-7 flex flex-wrap items-center gap-3">
              <div class="contact-email-actions flex items-center rounded-md border border-[#E5E7EB] bg-[#FAF9F6] pl-3.5 pr-1.5 py-1.5">
                <span class="text-sm font-medium text-[#111827]" id="contact-email-text">
                  ${escapeHtml(contact.email)}
                </span>
                <button
                  type="button"
                  id="copy-email-btn"
                  data-email="${escapeHtml(contact.email)}"
                  class="ml-3 inline-flex items-center gap-1.5 rounded bg-white border border-[#E5E7EB] px-3 py-1.5 text-xs font-medium text-[#111827] transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
                >
                  <span id="copy-icon-default">${ICONS.copy}</span>
                  <span id="copy-icon-done" class="hidden text-[#1E3A8A]">${ICONS.check}</span>
                  <span id="copy-email-label">Copy Email</span>
                </button>
              </div>

              <a
                href="mailto:${escapeHtml(contact.email)}"
                class="inline-flex items-center gap-2 rounded-md bg-[#1E3A8A] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#172554]"
              >
                ${ICONS.mail}
                <span>Send Message</span>
              </a>
            </div>

            <p
              id="copy-status-msg"
              role="status"
              aria-live="polite"
              class="mt-2.5 h-4 text-xs font-medium text-[#1E3A8A]"
            ></p>
          </div>

          <!-- Professional Profiles (LinkedIn & GitHub) -->
          <div class="space-y-3 lg:col-span-5">
            ${contact.links
              .map((link) => {
                const icon = link.label.toLowerCase().includes('linkedin')
                  ? ICONS.linkedin
                  : ICONS.github;
                return `
                  <a
                    href="${escapeHtml(link.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] p-4 transition-colors hover:border-[#1E3A8A] hover:bg-white"
                  >
                    <div class="flex items-center gap-3.5">
                      <span class="flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[#111827] transition-colors group-hover:border-[#1E3A8A] group-hover:text-[#1E3A8A]">
                        ${icon}
                      </span>
                      <div>
                        <p class="text-sm font-medium text-[#111827]">
                          ${escapeHtml(link.label)}
                        </p>
                        <p class="text-xs text-[#4B5563]">
                          ${escapeHtml(link.handle)}
                        </p>
                      </div>
                    </div>
                    <span class="text-[#4B5563] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1E3A8A]">
                      ${ICONS.arrowUpRight}
                    </span>
                  </a>
                `;
              })
              .join('')}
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
        <p>
          &copy; ${escapeHtml(profile.copyrightYear)} ${escapeHtml(profile.name)}. Crafted with clarity.
        </p>
        <div class="flex items-center gap-5">
          <span>${escapeHtml(profile.location)}</span>
          <a
            href="#home"
            class="font-medium text-[#111827] transition-colors hover:text-[#1E3A8A]"
          >
            Back to top &uarr;
          </a>
        </div>
      </div>
    `;
  }

  global.PortfolioRenderer = {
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
  };
})(window);

/**
 * Portfolio navigation, themes, project filters, clipboard actions, and reveals.
 */
(function (global) {
  'use strict';

  function initThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    const label = document.getElementById('theme-toggle-label');
    if (!toggle || !label) return;

    function updateTheme(theme, persist) {
      global.document.documentElement.setAttribute('data-theme', theme);
      label.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
      toggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);

      if (persist) {
        try {
          global.localStorage.setItem('portfolio-theme', theme);
        } catch (error) {
          // Theme still applies for this visit when browser storage is unavailable.
        }
      }
    }

    updateTheme(global.document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
    toggle.addEventListener('click', function () {
      const currentTheme = global.document.documentElement.getAttribute('data-theme');
      updateTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
    });
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const openIcon = document.getElementById('menu-icon-open');
    const closeIcon = document.getElementById('menu-icon-close');
    if (!toggleBtn || !mobileMenu) return;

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

  function initSectionNavigation(data, closeMobileMenu) {
    const sections = Array.from(document.querySelectorAll('main > [data-section-view]'));
    const sectionIds = data.navigation.map((item) => item.id);
    const previousButton = document.getElementById('section-previous');
    const nextButton = document.getElementById('section-next');
    const viewAllButton = document.getElementById('view-all-toggle');
    const viewAllLabel = document.getElementById('view-all-label');
    if (!sections.length) return;

    sections.forEach(function (section) {
      section.tabIndex = -1;
    });

    let activeId = 'home';

    function updateActiveSection(id) {
      const currentSection = sections.find((section) => section.id === id);
      if (!currentSection) return;

      activeId = id;
      const isViewAll = document.body.classList.contains('view-all');
      sections.forEach(function (section) {
        const isCurrent = section === currentSection;
        section.classList.toggle('is-current', isCurrent);
        section.setAttribute('aria-hidden', String(!isViewAll && !isCurrent));
      });

      document.querySelectorAll('[data-nav-target]').forEach(function (link) {
        const isCurrent = link.getAttribute('data-nav-target') === id;
        link.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      const currentIndex = sectionIds.indexOf(id);
      if (previousButton) previousButton.disabled = currentIndex <= 0;
      if (nextButton) nextButton.disabled = currentIndex < 0 || currentIndex >= sectionIds.length - 1;
    }

    function navigateToSection(id, options) {
      const settings = options || {};
      if (!sectionIds.includes(id)) return;
      updateActiveSection(id);

      if (settings.updateHistory && global.location.hash !== `#${id}`) {
        global.history.pushState(null, '', `#${id}`);
      }

      if (document.body.classList.contains('view-all')) {
        const section = document.getElementById(id);
        if (settings.scroll && section) {
          section.scrollIntoView({
            behavior: global.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      } else if (settings.scroll) {
        global.scrollTo(0, 0);
      }

      if (settings.focus) {
        const section = document.getElementById(id);
        if (section) section.focus({ preventScroll: true });
      }
    }

    function setViewAll(isViewAll) {
      document.body.classList.toggle('view-all', isViewAll);
      if (viewAllButton) viewAllButton.setAttribute('aria-pressed', String(isViewAll));
      if (viewAllLabel) viewAllLabel.textContent = isViewAll ? 'Focused View' : 'View All (Scroll)';
      updateActiveSection(activeId);
      if (isViewAll) {
        const currentSection = document.getElementById(activeId);
        if (currentSection) {
          currentSection.scrollIntoView({
            behavior: global.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      } else {
        global.scrollTo(0, 0);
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
    if (viewAllButton) {
      viewAllButton.addEventListener('click', function () {
        setViewAll(!document.body.classList.contains('view-all'));
      });
    }

    document.addEventListener('keydown', function (event) {
      if (document.body.classList.contains('view-all') || event.altKey || event.ctrlKey || event.metaKey) return;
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

    if (global.location.hash && global.location.hash !== '#home') {
      global.history.replaceState(null, '', `${global.location.pathname}${global.location.search}`);
    }
    navigateToSection('home');

    if ('IntersectionObserver' in global) {
      const observer = new IntersectionObserver(
        function (entries) {
          if (!document.body.classList.contains('view-all')) return;
          entries.forEach(function (entry) {
            if (entry.isIntersecting) updateActiveSection(entry.target.id);
          });
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
      );
      sections.forEach((section) => observer.observe(section));
    }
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

    function fallbackCopy(text) {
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

      if (copied) {
        showCopiedFeedback(text);
      } else if (statusMsg) {
        statusMsg.textContent = 'Clipboard access was blocked. Select the email address to copy it manually.';
      }
    }

    copyBtn.addEventListener('click', function () {
      const email = copyBtn.getAttribute('data-email');
      if (!email) return;
      if (navigator.clipboard && global.isSecureContext) {
        navigator.clipboard.writeText(email).then(
          function () {
            showCopiedFeedback(email);
          },
          function () {
            fallbackCopy(email);
          }
        );
      } else {
        fallbackCopy(email);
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
    initThemeToggle();
    const closeMobileMenu = initMobileMenu();
    initSectionNavigation(data, closeMobileMenu);
    initProjectFilters(data);
    initCopyEmail();
    initScrollReveal();
  });
})(window);

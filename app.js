/**
 * Malek Ibrahim Portfolio — Liquid Glass Interactivity & GSAP (تصميم مالك)
 * Supports live AR (RTL) / EN (LTR) switching, Dark/Light mode toggle,
 * interactive liquid-glass sheen, inline app icons, and GSAP + ScrollTrigger motion.
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    console.error("PORTFOLIO_DATA is missing. Make sure data.js loads before app.js.");
    return;
  }

  const LANG_STORAGE_KEY = "malek_portfolio_lang";
  const THEME_STORAGE_KEY = "malek_portfolio_theme";

  let currentLang = getInitialLanguage();
  let currentTheme = getInitialTheme();
  let activeCategory = "all";
  let lastFocusedElement = null;
  let scrollTriggersInitialized = false;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Crisp inline SVG icons for Malek's 5 social platforms
  const SOCIAL_ICONS = {
    facebook: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.4h2.8l.42-3.27h-3.22V8.24c0-.95.26-1.59 1.62-1.59h1.73V3.73A23.1 23.1 0 0 0 14.33 3.6c-2.49 0-4.2 1.52-4.2 4.31v2.42H7.3v3.27h2.83V22h3.37Z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/></svg>`,
    snapchat: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8c-3.1 0-4.95 2.02-4.95 5.18 0 .77.08 1.67.14 2.2-.36.13-.9.26-1.36.07-.32-.14-.64-.14-.88.06-.28.23-.3.64-.04.93.26.29.85.56 1.56.79-.26.9-1.26 2.52-2.97 3.06-.28.09-.44.36-.39.65.06.32.35.57.76.68.42.12 1.07.23 1.4.37.17.07.24.33.31.65.09.42.36.68.96.62.6-.06 1.41-.22 2.27.27.86.49 1.72 1.16 3.19 1.16s2.33-.67 3.19-1.16c.86-.49 1.67-.33 2.27-.27.6.06.87-.2.96-.62.07-.32.14-.58.31-.65.33-.14.98-.25 1.4-.37.41-.11.7-.36.76-.68.05-.29-.11-.56-.39-.65-1.71-.54-2.71-2.16-2.97-3.06.71-.23 1.3-.5 1.56-.79.26-.29.24-.7-.04-.93-.24-.2-.56-.2-.88-.06-.46.19-1 .06-1.36-.07.06-.53.14-1.43.14-2.2 0-3.16-1.85-5.18-4.95-5.18Z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94Zm15.19 9.57c0-3.47-1.85-5.08-4.32-5.08a3.73 3.73 0 0 0-3.38 1.86V8.5H9.36c.05.94 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.9a1.85 1.85 0 0 1 1.74-1.24c1.22 0 1.71.93 1.71 2.3V19.5h3.38v-6.43Z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 3.37-2.47V9.68a5.68 5.68 0 0 0-.78-.05A5.68 5.68 0 0 0 4.18 15.3 5.68 5.68 0 0 0 9.86 21a5.68 5.68 0 0 0 5.68-5.68V9.01a7.36 7.36 0 0 0 4.28 1.37V7.3a4.28 4.28 0 0 1-3.22-1.48Z"/></svg>`,
  };

  // Minimal line icons for Malek's 2 tracks
  const FOCUS_ICONS = {
    web: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
    security: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  };

  const el = (id) => document.getElementById(id);

  const refs = {
    html: document.documentElement,
    docTitle: el("doc-title"),
    docDescription: el("doc-description"),
    metaThemeColor: el("meta-theme-color"),
    header: el("site-header"),
    scrollProgress: el("scroll-progress"),
    brandInitials: el("brand-initials"),
    brandName: el("brand-name"),
    themeToggle: el("theme-toggle"),
    langToggle: el("lang-toggle"),
    menuToggle: el("menu-toggle"),
    mobileDrawer: el("mobile-drawer"),
    heroKicker: el("hero-kicker"),
    heroLine1: el("hero-line-1"),
    heroLine2: el("hero-line-2"),
    heroSummary: el("hero-summary"),
    heroPrimaryCta: el("hero-primary-cta"),
    heroSecondaryCta: el("hero-secondary-cta"),
    printCvBtn: el("print-cv-btn"),
    heroSocials: el("hero-socials"),
    heroPortraitImg: el("hero-portrait-img"),
    portraitCaptionText: el("portrait-caption-text"),
    portraitYear: el("portrait-year"),
    statsStrip: el("stats-strip"),
    aboutIndex: el("about-index"),
    aboutTitle: el("about-title"),
    aboutLead: el("about-lead"),
    aboutParagraphs: el("about-paragraphs"),
    factsTitle: el("facts-title"),
    factsList: el("facts-list"),
    focusTitle: el("focus-title"),
    focusGrid: el("focus-grid"),
    languagesIndex: el("languages-index"),
    languagesTitle: el("languages-title"),
    languagesSubtitle: el("languages-subtitle"),
    languagesGrid: el("languages-grid"),
    projectsIndex: el("projects-index"),
    projectsTitle: el("projects-title"),
    projectsSubtitle: el("projects-subtitle"),
    projectFilters: el("project-filters"),
    projectsGrid: el("projects-grid"),
    achievementsIndex: el("achievements-index"),
    achievementsTitle: el("achievements-title"),
    achievementsSubtitle: el("achievements-subtitle"),
    achievementsList: el("achievements-list"),
    activitiesIndex: el("activities-index"),
    activitiesTitle: el("activities-title"),
    activitiesSubtitle: el("activities-subtitle"),
    activitiesGrid: el("activities-grid"),
    skillsIndex: el("skills-index"),
    skillsTitle: el("skills-title"),
    skillsGrid: el("skills-grid"),
    contactIndex: el("contact-index"),
    contactTitle: el("contact-title"),
    contactLead: el("contact-lead"),
    contactEmailLabel: el("contact-email-label"),
    contactEmailLink: el("contact-email-link"),
    copyEmailBtn: el("copy-email-btn"),
    contactSocialsLabel: el("contact-socials-label"),
    socialList: el("social-list"),
    footerSocials: el("footer-socials"),
    contactForm: el("contact-form"),
    labelName: el("label-name"),
    labelEmail: el("label-email"),
    labelMessage: el("label-message"),
    inputName: el("input-name"),
    inputEmail: el("input-email"),
    inputMessage: el("input-message"),
    formSubmitBtn: el("form-submit-btn"),
    formFeedback: el("form-feedback"),
    footerCopy: el("footer-copy"),
    footerNote: el("footer-note"),
    backToTop: el("back-to-top"),
    modal: el("project-modal"),
    modalDialog: document.querySelector(".modal-dialog"),
    modalCloseBtn: el("modal-close-btn"),
    modalImage: el("modal-image"),
    modalNumber: el("modal-number"),
    modalCategory: el("modal-category"),
    modalYear: el("modal-year"),
    modalTitle: el("modal-title"),
    modalRole: el("modal-role"),
    modalDescription: el("modal-description"),
    modalHighlightsLabel: el("modal-highlights-label"),
    modalHighlights: el("modal-highlights"),
    modalToolsLabel: el("modal-tools-label"),
    modalTools: el("modal-tools"),
    modalLinks: el("modal-links"),
  };

  function getInitialLanguage() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "ar" || saved === "en") return saved;
    } catch (_) {}
    return DATA.defaultLang === "en" ? "en" : "ar";
  }

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return DATA.defaultTheme === "light" ? "light" : "dark";
  }

  function persist(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {}
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text);
    return div.innerHTML;
  }

  function applyTheme(theme, animateButton = false) {
    currentTheme = theme === "light" ? "light" : "dark";
    refs.html.setAttribute("data-theme", currentTheme);
    if (refs.metaThemeColor) {
      refs.metaThemeColor.setAttribute("content", currentTheme === "light" ? "#eef3f8" : "#10141a");
    }
    updateThemeButtonLabels();

    if (animateButton && window.gsap && !prefersReducedMotion && refs.themeToggle) {
      window.gsap.fromTo(
        refs.themeToggle,
        { rotate: -28, scale: 0.88 },
        { rotate: 0, scale: 1, duration: 0.45, ease: "back.out(2)" }
      );
    }
  }

  function updateThemeButtonLabels() {
    if (!refs.themeToggle) return;
    const t = DATA[currentLang].nav;
    const label = currentTheme === "dark" ? t.themeToLight : t.themeToDark;
    refs.themeToggle.setAttribute("aria-label", label);
    refs.themeToggle.setAttribute("title", label);
  }

  function renderSocialIconMarkup(social) {
    return SOCIAL_ICONS[social.id] || SOCIAL_ICONS.facebook;
  }

  function renderAll() {
    const t = DATA[currentLang];
    const isArabic = currentLang === "ar";

    refs.html.lang = currentLang;
    refs.html.dir = isArabic ? "rtl" : "ltr";
    refs.docTitle.textContent = t.meta.title;
    refs.docDescription.setAttribute("content", t.meta.description);

    // Header & nav
    refs.brandInitials.textContent = DATA.profile.initials[currentLang];
    refs.brandName.textContent = t.nav.brand;
    refs.langToggle.textContent = t.nav.langToggle;
    refs.langToggle.setAttribute("aria-label", t.nav.langToggleLabel);
    updateThemeButtonLabels();

    document.querySelectorAll("[data-nav]").forEach((link) => {
      const key = link.getAttribute("data-nav");
      if (t.nav[key]) link.textContent = t.nav[key];
    });

    const isMenuOpen = refs.menuToggle.getAttribute("aria-expanded") === "true";
    refs.menuToggle.setAttribute("aria-label", isMenuOpen ? t.nav.menuClose : t.nav.menuOpen);

    // Hero
    refs.heroKicker.textContent = t.hero.kicker;
    refs.heroLine1.textContent = t.hero.headlineLine1;
    refs.heroLine2.textContent = t.hero.headlineLine2;
    refs.heroSummary.textContent = t.hero.summary;
    refs.heroPrimaryCta.querySelector("span").textContent = t.hero.primaryCta;
    refs.heroSecondaryCta.textContent = t.hero.secondaryCta;
    refs.printCvBtn.textContent = t.hero.printCta;
    refs.heroPortraitImg.src = DATA.profile.portrait;
    refs.heroPortraitImg.alt = t.nav.brand;
    refs.portraitCaptionText.textContent = t.hero.portraitCaption;
    refs.portraitYear.textContent = DATA.profile.classYear;

    // Hero social icons
    refs.heroSocials.innerHTML = DATA.profile.socials
      .map(
        (social) => `
          <li>
            <a
              href="${escapeHtml(social.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="social-icon-btn social-${escapeHtml(social.id)}"
              title="${escapeHtml(social.label)}"
              aria-label="${escapeHtml(social.label)}"
            >
              ${renderSocialIconMarkup(social)}
            </a>
          </li>
        `
      )
      .join("");

    // Stats strip
    refs.statsStrip.innerHTML = t.stats
      .map(
        (stat) => `
          <div class="stat-item" role="listitem">
            <span class="stat-value">${escapeHtml(stat.value)}</span>
            <span class="stat-label">${escapeHtml(stat.label)}</span>
          </div>
        `
      )
      .join("");

    // About
    refs.aboutIndex.textContent = t.about.index;
    refs.aboutTitle.textContent = t.about.title;
    refs.aboutLead.textContent = t.about.lead;
    refs.aboutParagraphs.innerHTML = t.about.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    refs.factsTitle.textContent = t.about.factsTitle;
    refs.factsList.innerHTML = t.about.facts
      .map((item) => {
        const isEmail = String(item.value).includes("@");
        const valHtml = isEmail
          ? `<a href="mailto:${escapeHtml(item.value)}" class="fact-email mono">${escapeHtml(item.value)}</a>`
          : escapeHtml(item.value);
        return `
          <div class="fact-row">
            <dt>${escapeHtml(item.key)}</dt>
            <dd>${valHtml}</dd>
          </div>
        `;
      })
      .join("");

    // Focus areas (2 tracks: Web Dev & Ethical Hacking)
    refs.focusTitle.textContent = t.about.focusTitle;
    refs.focusGrid.innerHTML = t.about.focusAreas
      .map(
        (area) => `
          <article class="focus-card glass-panel glass-sheen accent-${escapeHtml(area.accent || "cyan")}">
            <div class="focus-card-top">
              <span class="focus-icon" aria-hidden="true">${FOCUS_ICONS[area.id] || FOCUS_ICONS.web}</span>
              <span class="focus-tag mono">${escapeHtml(area.tag)}</span>
            </div>
            <h4 class="focus-card-title">${escapeHtml(area.title)}</h4>
            <p class="focus-card-desc">${escapeHtml(area.description)}</p>
          </article>
        `
      )
      .join("");

    // Languages
    refs.languagesIndex.textContent = t.languages.index;
    refs.languagesTitle.textContent = t.languages.title;
    refs.languagesSubtitle.textContent = t.languages.subtitle;
    refs.languagesGrid.innerHTML = t.languages.items
      .map(
        (lang) => `
          <article class="language-card glass-panel glass-sheen accent-${escapeHtml(lang.accent || "cyan")}">
            <div class="language-card-head">
              <span class="language-code mono">${escapeHtml(lang.code)}</span>
              <span class="language-note">${escapeHtml(lang.note)}</span>
            </div>
            <h3 class="language-name">${escapeHtml(lang.name)}</h3>
            <p class="language-native">${escapeHtml(lang.nativeName)}</p>
            <p class="language-detail">${escapeHtml(lang.detail)}</p>
          </article>
        `
      )
      .join("");

    // Projects
    refs.projectsIndex.textContent = t.projects.index;
    refs.projectsTitle.textContent = t.projects.title;
    refs.projectsSubtitle.textContent = t.projects.subtitle;
    renderFilters();
    renderProjects(false);

    // Achievements
    refs.achievementsIndex.textContent = t.achievements.index;
    refs.achievementsTitle.textContent = t.achievements.title;
    refs.achievementsSubtitle.textContent = t.achievements.subtitle;
    refs.achievementsList.innerHTML = t.achievements.items
      .map(
        (item) => `
          <li class="ledger-row">
            <span class="ledger-year mono">${escapeHtml(item.year)}</span>
            <div>
              <h3 class="ledger-title">${escapeHtml(item.title)}</h3>
              <p class="ledger-org">${escapeHtml(item.org)}</p>
            </div>
            <p class="ledger-detail">${escapeHtml(item.detail)}</p>
          </li>
        `
      )
      .join("");

    // Activities
    refs.activitiesIndex.textContent = t.activities.index;
    refs.activitiesTitle.textContent = t.activities.title;
    refs.activitiesSubtitle.textContent = t.activities.subtitle;
    refs.activitiesGrid.innerHTML = t.activities.items
      .map(
        (item) => `
          <article class="activity-item glass-panel glass-sheen">
            <span class="activity-period">${escapeHtml(item.period)}</span>
            <h3 class="activity-role">${escapeHtml(item.role)}</h3>
            <p class="activity-place">${escapeHtml(item.place)}</p>
            <p class="activity-summary">${escapeHtml(item.summary)}</p>
          </article>
        `
      )
      .join("");

    // Skills
    refs.skillsIndex.textContent = t.skills.index;
    refs.skillsTitle.textContent = t.skills.title;
    refs.skillsGrid.innerHTML = t.skills.groups
      .map(
        (group) => `
          <div class="skill-group">
            <h4>${escapeHtml(group.heading)}</h4>
            <ul>
              ${group.items.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}
            </ul>
          </div>
        `
      )
      .join("");

    // Contact
    refs.contactIndex.textContent = t.contact.index;
    refs.contactTitle.textContent = t.contact.title;
    refs.contactLead.textContent = t.contact.lead;
    refs.contactEmailLabel.textContent = t.contact.emailLabel;
    refs.contactEmailLink.textContent = DATA.profile.email;
    refs.contactEmailLink.href = `mailto:${DATA.profile.email}`;
    refs.copyEmailBtn.textContent = t.contact.copyBtn;
    refs.copyEmailBtn.classList.remove("is-copied");
    refs.contactSocialsLabel.textContent = t.contact.socialsLabel;

    refs.socialList.innerHTML = DATA.profile.socials
      .map(
        (social) => `
          <li>
            <a
              href="${escapeHtml(social.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="social-link-card glass-panel glass-sheen social-${escapeHtml(social.id)}"
            >
              <span class="social-link-icon" aria-hidden="true">${renderSocialIconMarkup(social)}</span>
              <span class="social-link-text">
                <span class="social-link-label">${escapeHtml(social.label)}</span>
                ${social.handle ? `<span class="social-link-handle mono">${escapeHtml(social.handle)}</span>` : ""}
              </span>
            </a>
          </li>
        `
      )
      .join("");

    refs.footerSocials.innerHTML = DATA.profile.socials
      .map(
        (social) => `
          <li>
            <a
              href="${escapeHtml(social.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-social-link social-${escapeHtml(social.id)}"
              title="${escapeHtml(social.label)}"
              aria-label="${escapeHtml(social.label)}"
            >
              ${renderSocialIconMarkup(social)}
            </a>
          </li>
        `
      )
      .join("");

    // Form labels & placeholders
    refs.labelName.textContent = t.contact.form.nameLabel;
    refs.inputName.placeholder = t.contact.form.namePlaceholder;
    refs.labelEmail.textContent = t.contact.form.emailLabel;
    refs.inputEmail.placeholder = t.contact.form.emailPlaceholder;
    refs.labelMessage.textContent = t.contact.form.messageLabel;
    refs.inputMessage.placeholder = t.contact.form.messagePlaceholder;
    refs.formSubmitBtn.textContent = t.contact.form.submitBtn;
    refs.formFeedback.textContent = "";
    refs.formFeedback.className = "form-feedback";

    // Footer
    const yearNow = new Date().getFullYear();
    refs.footerCopy.textContent = `© ${yearNow} ${t.nav.brand} — ${t.footer.rights}`;
    refs.footerNote.textContent = t.footer.note;
    refs.backToTop.textContent = `${t.footer.backToTop} ↑`;
    refs.modalCloseBtn.setAttribute("aria-label", t.projects.closeModal);

    bindGlassSheen();
  }

  function renderFilters() {
    const t = DATA[currentLang].projects;
    const entries = [["all", t.allFilter], ...Object.entries(t.categories)];

    refs.projectFilters.innerHTML = entries
      .map(([key, label]) => {
        const isActive = key === activeCategory;
        return `
          <button
            type="button"
            class="filter-btn${isActive ? " is-active" : ""}"
            role="tab"
            aria-selected="${isActive}"
            data-filter="${escapeHtml(key)}"
          >
            ${escapeHtml(label)}
          </button>
        `;
      })
      .join("");

    refs.projectFilters.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-filter");
        renderFilters();
        renderProjects(true);
      });
    });
  }

  function renderProjects(animate = false) {
    const t = DATA[currentLang].projects;
    const items =
      activeCategory === "all"
        ? t.items
        : t.items.filter((project) => project.category === activeCategory);

    refs.projectsGrid.innerHTML = items
      .map(
        (project) => `
          <article
            class="project-card glass-panel glass-sheen"
            data-project-id="${escapeHtml(project.id)}"
            tabindex="0"
            role="button"
            aria-label="${escapeHtml(project.title)} — ${escapeHtml(t.viewDetails)}"
          >
            <div class="project-media">
              <img
                src="${escapeHtml(project.image)}"
                alt="${escapeHtml(project.imageAlt)}"
                loading="eager"
                width="640"
                height="360"
              />
            </div>
            <div class="project-body">
              <div class="project-meta">
                <div class="project-meta-start">
                  <span class="project-number mono">${escapeHtml(project.number)}</span>
                  <span>${escapeHtml(t.categories[project.category] || "")}</span>
                </div>
                <span class="mono">${escapeHtml(project.year)}</span>
              </div>

              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-excerpt">${escapeHtml(project.excerpt)}</p>

              <div class="project-footer">
                <span class="project-tools-inline">${escapeHtml(project.tools.slice(0, 3).join(" · "))}</span>
                <span class="project-cta">
                  <span>${escapeHtml(t.viewDetails)}</span>
                  <span class="project-cta-arrow" aria-hidden="true">→</span>
                </span>
              </div>
            </div>
          </article>
        `
      )
      .join("");

    refs.projectsGrid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.getAttribute("data-project-id"));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });
    });

    bindGlassSheen();

    if (animate && window.gsap && !prefersReducedMotion) {
      window.gsap.fromTo(
        refs.projectsGrid.querySelectorAll(".project-card"),
        { y: 18, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }
  }

  function openProjectModal(projectId) {
    const t = DATA[currentLang].projects;
    const project = t.items.find((item) => item.id === projectId);
    if (!project) return;

    lastFocusedElement = document.activeElement;

    refs.modalImage.src = project.image;
    refs.modalImage.alt = project.imageAlt;
    refs.modalNumber.textContent = project.number;
    refs.modalCategory.textContent = t.categories[project.category] || "";
    refs.modalYear.textContent = project.year;
    refs.modalTitle.textContent = project.title;
    refs.modalRole.textContent = `${t.modalLabels.role}: ${project.role}`;
    refs.modalDescription.textContent = project.description;

    refs.modalHighlightsLabel.textContent = t.modalLabels.highlights;
    refs.modalHighlights.innerHTML = project.highlights
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");

    refs.modalToolsLabel.textContent = t.modalLabels.tools;
    refs.modalTools.innerHTML = project.tools
      .map((tool) => `<li>${escapeHtml(tool)}</li>`)
      .join("");

    refs.modalLinks.innerHTML = (project.links || [])
      .map((link, idx) => {
        const isExternal = /^https?:\/\//.test(link.url);
        const cls = idx === 0 ? "btn btn-primary" : "btn btn-glass";
        const extra = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a href="${escapeHtml(link.url)}" class="${cls}"${extra}>${escapeHtml(link.label)}</a>`;
      })
      .join("");

    refs.modalLinks.querySelectorAll('a[href="#contact"]').forEach((anchor) => {
      anchor.addEventListener("click", () => closeProjectModal());
    });

    refs.modal.hidden = false;
    document.body.classList.add("modal-open");
    refs.modalCloseBtn.focus();

    if (window.gsap && !prefersReducedMotion && refs.modalDialog) {
      window.gsap.fromTo(
        refs.modal,
        { opacity: 0 },
        { opacity: 1, duration: 0.2, ease: "power2.out" }
      );
      window.gsap.fromTo(
        refs.modalDialog,
        { y: 22, scale: 0.96, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.36, ease: "power3.out" }
      );
    }
  }

  function closeProjectModal() {
    if (refs.modal.hidden) return;
    const finish = () => {
      refs.modal.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    };

    if (window.gsap && !prefersReducedMotion && refs.modalDialog) {
      window.gsap.to(refs.modalDialog, {
        y: 14,
        scale: 0.97,
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
      });
      window.gsap.to(refs.modal, {
        opacity: 0,
        duration: 0.22,
        ease: "power2.in",
        onComplete: finish,
      });
    } else {
      finish();
    }
  }

  // Interactive liquid-glass cursor sheen
  function bindGlassSheen() {
    if (prefersReducedMotion) return;
    document.querySelectorAll(".glass-sheen").forEach((card) => {
      if (card.dataset.sheenBound === "1") return;
      card.dataset.sheenBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", `${x.toFixed(1)}%`);
        card.style.setProperty("--my", `${y.toFixed(1)}%`);
      });
    });
  }

  // GSAP + ScrollTrigger Motion Choreography
  function initGSAP() {
    if (prefersReducedMotion || typeof window.gsap === "undefined") return;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Gentle liquid breathing drift on ambient refraction orbs
    gsap.to(".orb-cyan", {
      x: 42,
      y: 32,
      scale: 1.08,
      duration: 14,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
    gsap.to(".orb-blue", {
      x: -36,
      y: 44,
      scale: 1.1,
      duration: 17,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
    gsap.to(".orb-emerald", {
      x: 30,
      y: -36,
      scale: 1.06,
      duration: 19,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });

    // Hero entrance timeline
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .from(".site-header .glass-bar", {
        y: -18,
        opacity: 0,
        duration: 0.65,
        clearProps: "transform",
      })
      .from(
        ".gsap-hero",
        {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.09,
          clearProps: "transform",
        },
        "-=0.35"
      )
      .from(
        ".gsap-portrait",
        {
          y: 28,
          scale: 0.96,
          opacity: 0,
          duration: 0.85,
          clearProps: "transform",
        },
        "-=0.6"
      );

    if (!ScrollTrigger || scrollTriggersInitialized) return;
    scrollTriggersInitialized = true;

    // Subtle scroll parallax on the portrait bezel
    gsap.to(".portrait-glass", {
      y: -26,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
      },
    });

    // Scroll reveal for single blocks
    gsap.utils.toArray(".gsap-reveal").forEach((block) => {
      gsap.from(block, {
        y: 28,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: block,
          start: "top 86%",
          once: true,
        },
      });
    });

    // Stagger reveals for card/item groups
    gsap.utils.toArray(".gsap-stagger-group").forEach((group) => {
      const children = group.children;
      if (!children || !children.length) return;
      gsap.from(children, {
        y: 24,
        opacity: 0,
        duration: 0.62,
        stagger: 0.075,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: group,
          start: "top 86%",
          once: true,
        },
      });
    });
  }

  // Event Listeners
  function bindEvents() {
    // Theme toggle (Dark / Light)
    refs.themeToggle.addEventListener("click", () => {
      const next = currentTheme === "dark" ? "light" : "dark";
      applyTheme(next, true);
      persist(THEME_STORAGE_KEY, next);
    });

    // Language toggle (AR / EN)
    refs.langToggle.addEventListener("click", () => {
      currentLang = currentLang === "ar" ? "en" : "ar";
      persist(LANG_STORAGE_KEY, currentLang);
      renderAll();
      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
      if (window.gsap && !prefersReducedMotion) {
        window.gsap.fromTo(
          refs.langToggle,
          { scale: 0.9 },
          { scale: 1, duration: 0.3, ease: "back.out(2)" }
        );
      }
    });

    // Print / Save PDF
    refs.printCvBtn.addEventListener("click", () => window.print());

    // Mobile drawer toggle
    refs.menuToggle.addEventListener("click", () => {
      const expanded = refs.menuToggle.getAttribute("aria-expanded") === "true";
      const next = !expanded;
      refs.menuToggle.setAttribute("aria-expanded", String(next));
      refs.mobileDrawer.hidden = !next;
      refs.menuToggle.setAttribute(
        "aria-label",
        next ? DATA[currentLang].nav.menuClose : DATA[currentLang].nav.menuOpen
      );
      if (next && window.gsap && !prefersReducedMotion) {
        window.gsap.fromTo(
          refs.mobileDrawer,
          { y: -10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.25, ease: "power2.out" }
        );
      }
    });

    refs.mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        refs.menuToggle.setAttribute("aria-expanded", "false");
        refs.mobileDrawer.hidden = true;
      });
    });

    // Copy email
    refs.copyEmailBtn.addEventListener("click", async () => {
      const t = DATA[currentLang].contact;
      try {
        await navigator.clipboard.writeText(DATA.profile.email);
      } catch (_) {
        const temp = document.createElement("textarea");
        temp.value = DATA.profile.email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      refs.copyEmailBtn.textContent = t.copiedBtn;
      refs.copyEmailBtn.classList.add("is-copied");
      window.setTimeout(() => {
        refs.copyEmailBtn.textContent = DATA[currentLang].contact.copyBtn;
        refs.copyEmailBtn.classList.remove("is-copied");
      }, 2200);
    });

    // Contact form (validates & opens mailto draft)
    refs.contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const t = DATA[currentLang].contact.form;
      const name = refs.inputName.value.trim();
      const email = refs.inputEmail.value.trim();
      const message = refs.inputMessage.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !emailPattern.test(email) || !message) {
        refs.formFeedback.textContent = t.validationMsg;
        refs.formFeedback.className = "form-feedback is-error";
        return;
      }

      const subject = encodeURIComponent(
        currentLang === "ar"
          ? `رسالة من البورتفوليو — ${name}`
          : `Portfolio Inquiry — ${name}`
      );
      const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);
      window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;

      refs.formFeedback.textContent = t.successMsg;
      refs.formFeedback.className = "form-feedback is-success";
      refs.contactForm.reset();
    });

    // Modal closing
    refs.modalCloseBtn.addEventListener("click", closeProjectModal);
    refs.modal.addEventListener("click", (event) => {
      if (event.target === refs.modal) closeProjectModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!refs.modal.hidden) closeProjectModal();
        if (!refs.mobileDrawer.hidden) {
          refs.menuToggle.setAttribute("aria-expanded", "false");
          refs.mobileDrawer.hidden = true;
        }
      }
    });

    // Scroll progress bar & header scrolled state
    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const percent = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
        refs.scrollProgress.style.width = `${percent}%`;
        refs.header.classList.toggle("is-scrolled", scrollTop > 24);
      },
      { passive: true }
    );
  }

  // Active nav highlighting
  function initNavObserver() {
    if (!("IntersectionObserver" in window)) return;
    const sections = document.querySelectorAll("main section[id]");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            document.querySelectorAll(".nav-link, .mobile-link").forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("data-nav") === id);
            });
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  // Boot
  applyTheme(currentTheme, false);
  renderAll();
  bindEvents();
  initNavObserver();
  initGSAP();
})();

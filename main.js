/* ==========================================================================
   Portfolio — script principal
   Lit window.PORTFOLIO_CONFIG (config.js) et construit les sections.
   Aucune dépendance externe.
   ========================================================================== */
(function () {
  "use strict";

  const CONFIG = window.PORTFOLIO_CONFIG || {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- Outils ---------- */

  // Une valeur est "à remplir" si elle est vide ou encore entre crochets.
  const isFilled = (v) => typeof v === "string" && v.trim() !== "" && !/^\[.*\]$/.test(v.trim());

  const escapeHTML = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    layers: '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    braces: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
    type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    server: '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><line x1="6" y1="7" x2="6.01" y2="7"/><line x1="6" y1="17" x2="6.01" y2="17"/>',
    devices: '<rect x="2" y="4" width="14" height="11" rx="2"/><path d="M6 19h6"/><path d="M9 15v4"/><rect x="17.5" y="8" width="4.5" height="11" rx="1"/>',
    git: '<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="9" r="2.5"/><path d="M6 7.5v9"/><path d="M18 11.5c0 3.5-3 4.5-9.5 6"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    arrow: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.code}</svg>`;

  const LEVELS = { debutant: "Débutant", intermediaire: "Intermédiaire", avance: "Avancé" };

  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  /* ---------- Identité & SEO ---------- */
  function applyIdentity() {
    const pseudo = CONFIG.pseudo || "[TON PSEUDO]";
    const role = CONFIG.role || "Web Developer";

    $$("[data-pseudo]").forEach((el) => (el.textContent = pseudo));
    $$("[data-role]").forEach((el) => (el.textContent = role));
    if (CONFIG.tagline) $$("[data-tagline]").forEach((el) => (el.textContent = CONFIG.tagline));

    // Initiales dans le logo (si le pseudo est renseigné)
    if (isFilled(pseudo)) {
      const initials = pseudo.replace(/[^\p{L}\p{N}]/gu, "").slice(0, 2).toUpperCase();
      if (initials) $("[data-initials]").textContent = initials;
    }

    document.title = `${pseudo} — ${role} | Portfolio`;
    const setMeta = (sel, val) => { const m = $(sel); if (m) m.setAttribute("content", val); };
    setMeta('meta[name="author"]', pseudo);
    setMeta('meta[property="og:title"]', `${pseudo} — ${role}`);
    setMeta('meta[name="description"]', `Portfolio de ${pseudo}, développeur web passionné par la création de sites modernes, performants et intuitifs.`);

    if (!isFilled(pseudo)) {
      console.info("[Portfolio] Pensez à renseigner votre pseudo dans assets/js/config.js");
    }
  }

  /* ---------- À propos ---------- */
  function renderAbout() {
    const about = CONFIG.about || {};
    $("#about-text").innerHTML = (about.paragraphs || []).map((p) => `<p>${escapeHTML(p)}</p>`).join("");
    $("#about-values").innerHTML = (about.values || [])
      .map(
        (v, i) => `
        <li class="card value reveal" style="--delay:${i * 0.08}s">
          <span class="value__num">0${i + 1}</span>
          <div><h3>${escapeHTML(v.title)}</h3><p>${escapeHTML(v.text)}</p></div>
        </li>`
      )
      .join("");
  }

  /* ---------- Compétences ---------- */
  function renderSkills() {
    $("#skills-grid").innerHTML = (CONFIG.skills || [])
      .map((s, i) => {
        const lvl = LEVELS[s.level];
        const badge = lvl ? `<span class="level level--${s.level}">${lvl}</span>` : "";
        return `
        <li class="card skill reveal" style="--delay:${(i % 4) * 0.07}s">
          <div class="skill__top">
            <span class="skill__icon">${icon(s.icon)}</span>
            ${badge}
          </div>
          <h3 class="skill__name">${escapeHTML(s.name)}</h3>
          <p class="skill__desc">${escapeHTML(s.description || "")}</p>
        </li>`;
      })
      .join("");
  }

  /* ---------- Projets ---------- */
  function renderProjects() {
    $("#projects-grid").innerHTML = (CONFIG.projects || [])
      .map((p, i) => {
        const badge = p.demo ? `<span class="project__badge">Projet de démonstration</span>` : "";
        const tags = (p.tech || []).map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("");
        const viewBtn = isFilled(p.url)
          ? `<a class="btn btn--primary btn--sm" href="${escapeHTML(p.url)}" target="_blank" rel="noopener">
               Consulter le projet ${icon("arrow")}
             </a>`
          : "";
        const srcBtn = isFilled(p.sourceUrl)
          ? `<a class="btn btn--ghost btn--sm" href="${escapeHTML(p.sourceUrl)}" target="_blank" rel="noopener">Code source</a>`
          : "";
        return `
        <article class="card project reveal" style="--delay:${(i % 2) * 0.1}s">
          <div class="project__preview">
            <img src="${escapeHTML(p.preview)}" alt="Aperçu du projet ${escapeHTML(p.title)}" loading="lazy" width="640" height="400" />
            ${badge}
          </div>
          <div class="project__body">
            <h3 class="project__title">${escapeHTML(p.title)}</h3>
            <p class="project__desc">${escapeHTML(p.description)}</p>
            <div class="tags" aria-label="Technologies utilisées">${tags}</div>
            <div class="project__actions">${viewBtn}${srcBtn}</div>
          </div>
        </article>`;
      })
      .join("");
  }

  /* ---------- Contact ---------- */
  function renderContact() {
    const c = CONFIG.contact || {};
    const items = [];

    // Discord : pas d'URL publique fiable à partir d'un pseudo → bouton "copier"
    items.push(
      isFilled(c.discord)
        ? `<li class="card contact-item">
             <span class="contact-item__icon">${icon("message")}</span>
             <span class="contact-item__info">
               <span class="contact-item__label">Discord</span>
               <span class="contact-item__value">${escapeHTML(c.discord)}</span>
             </span>
             <button class="contact-item__action" type="button" data-copy="${escapeHTML(c.discord)}" aria-label="Copier le pseudo Discord">${icon("copy")}</button>
           </li>`
        : emptyContact("Discord", "message")
    );

    items.push(
      isFilled(c.github)
        ? `<li class="card contact-item">
             <span class="contact-item__icon">${icon("git")}</span>
             <span class="contact-item__info">
               <span class="contact-item__label">GitHub</span>
               <a class="contact-item__value stretched" href="https://github.com/${encodeURIComponent(c.github.replace(/^@/, ""))}" target="_blank" rel="noopener me">github.com/${escapeHTML(c.github.replace(/^@/, ""))}</a>
             </span>
             <span class="contact-item__action" aria-hidden="true">${icon("arrow")}</span>
           </li>`
        : emptyContact("GitHub", "git")
    );

    items.push(
      isFilled(c.email)
        ? `<li class="card contact-item">
             <span class="contact-item__icon">${icon("mail")}</span>
             <span class="contact-item__info">
               <span class="contact-item__label">Email</span>
               <a class="contact-item__value" href="mailto:${escapeHTML(c.email)}">${escapeHTML(c.email)}</a>
             </span>
             <button class="contact-item__action" type="button" data-copy="${escapeHTML(c.email)}" aria-label="Copier l'adresse email">${icon("copy")}</button>
           </li>`
        : emptyContact("Email", "mail")
    );

    $("#contact-list").innerHTML = items.join("");

    $$("[data-copy]").forEach((btn) =>
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy");
        try {
          await navigator.clipboard.writeText(value);
        } catch {
          const ta = Object.assign(document.createElement("textarea"), { value });
          document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
        }
        btn.innerHTML = icon("check");
        toast(`« ${value} » copié dans le presse-papiers`);
        setTimeout(() => (btn.innerHTML = icon("copy")), 1800);
      })
    );
  }

  function emptyContact(label, ico) {
    return `<li class="card contact-item">
      <span class="contact-item__icon">${icon(ico)}</span>
      <span class="contact-item__info">
        <span class="contact-item__label">${label}</span>
        <span class="contact-item__value contact-item__value--empty">À renseigner dans config.js</span>
      </span>
    </li>`;
  }

  /* ---------- Navigation ---------- */
  function initNav() {
    const nav = $("#nav");
    const toggle = $("#nav-toggle");
    const links = $("#nav-links");
    const progress = $(".scroll-progress");

    const closeMenu = () => {
      links.classList.remove("is-open");
      nav.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Ouvrir le menu");
    };

    toggle.addEventListener("click", () => {
      const open = !links.classList.contains("is-open");
      links.classList.toggle("is-open", open);
      nav.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    });
    $$(".nav__link").forEach((a) => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

    // Fond de la barre + barre de progression (rAF pour rester fluide)
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      nav.classList.toggle("is-scrolled", y > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
    onScroll();

    // Lien actif selon la section visible
    const map = new Map($$(".nav__link").map((a) => [a.getAttribute("href").slice(1), a]));
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          map.forEach((a) => a.classList.remove("is-active"));
          const a = map.get(e.target.id);
          if (a) a.classList.add("is-active");
        }
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    $$("main section[id]").forEach((s) => spy.observe(s));
  }

  /* ---------- Apparition au défilement ---------- */
  function initReveal() {
    const els = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Lueur des cartes qui suit la souris ---------- */
  function initCardGlow() {
    if (!window.matchMedia("(hover: hover)").matches) return;
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  /* ---------- Fenêtre de code : frappe animée ---------- */
  function initCodeTyping() {
    const target = $("#code-typing");
    if (!target) return;
    const pseudo = CONFIG.pseudo || "[TON PSEUDO]";

    // [classe, texte] — classes définies dans style.css (.tok-*)
    const tokens = [
      ["tok-c", "// Profil du développeur\n"],
      ["tok-k", "const "], ["", "developer = {\n"],
      ["tok-p", "  pseudo"], ["", ": "], ["tok-s", `"${pseudo}"`], ["", ",\n"],
      ["tok-p", "  role"], ["", ": "], ["tok-s", `"${CONFIG.role || "Web Developer"}"`], ["", ",\n"],
      ["tok-p", "  focus"], ["", ": ["], ["tok-s", '"UI"'], ["", ", "], ["tok-s", '"performance"'], ["", ", "], ["tok-s", '"accessibilité"'], ["", "],\n"],
      ["tok-p", "  disponible"], ["", ": "], ["tok-n", "true"], ["", ",\n};\n\n"],
      ["tok-k", "function "], ["tok-f", "rejoindre"], ["", "(equipe) {\n"],
      ["", "  "], ["tok-k", "return "], ["", "equipe."], ["tok-f", "ajouter"], ["", "(developer);\n}\n"],
    ];

    if (reduceMotion) {
      target.innerHTML = tokens.map(([c, t]) => `<span class="${c}">${escapeHTML(t)}</span>`).join("");
      return;
    }

    let ti = 0, ci = 0, span = null;
    const step = () => {
      if (ti >= tokens.length) return;
      const [cls, text] = tokens[ti];
      if (!span) { span = document.createElement("span"); span.className = cls; target.appendChild(span); }
      const ch = text[ci++];
      span.textContent += ch;
      if (ci >= text.length) { ti++; ci = 0; span = null; }
      setTimeout(step, ch === "\n" ? 140 : 22 + Math.random() * 30);
    };
    setTimeout(step, 700);
  }

  /* ---------- Fond animé : réseau de particules ---------- */
  function initHeroCanvas() {
    const canvas = $("#hero-canvas");
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext("2d");
    const hero = canvas.parentElement;
    let w, h, dpr, particles = [], running = true, raf;
    const mouse = { x: -9999, y: -9999 };
    const LINK = 130;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.floor((w * h) / 18000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.4 + 0.6,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        // légère attraction vers la souris
        const mdx = mouse.x - p.x, mdy = mouse.y - p.y, md = Math.hypot(mdx, mdy);
        if (md < 180) { p.x += mdx * 0.004; p.y += mdy * 0.004; }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < LINK * LINK) {
            ctx.strokeStyle = `rgba(167,139,250,${0.16 * (1 - Math.sqrt(d) / LINK)})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.fillStyle = "rgba(196,181,253,0.7)";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      if (running) raf = requestAnimationFrame(draw);
    };

    const start = () => { if (!running) { running = true; raf = requestAnimationFrame(draw); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    resize();
    raf = requestAnimationFrame(draw);

    let rt;
    window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
    hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
    hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });

    // Pause quand l'accueil n'est plus visible ou que l'onglet est masqué (économie CPU/batterie)
    new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(hero);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  }

  /* ---------- Initialisation ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    applyIdentity();
    renderAbout();
    renderSkills();
    renderProjects();
    renderContact();
    initNav();
    initReveal();
    initCardGlow();
    initCodeTyping();
    initHeroCanvas();
    const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  });
})();

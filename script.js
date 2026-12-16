const projects = [
  { name: "kababmehrdad", folder: "kababmehrdad", count: 4, link: "https://kababmehrdad.shop" },
  { name: "space7", folder: "space7", count: 5, link: "https://space.sadjad.ac.ir" },
  { name: "linecoffeeshop", folder: "linecoffeeshop", count: 5, link: "https://linecoffeeshop.ir" },
  { name: "millangkhorasan", folder: "millangkhorasan", count: 9, link: "https://millangkhorasan.github.io" },
  { name: "objectscope", folder: "objectscope", count: 6, link: "https://objectscope-research.web.app/" },
  { name: "iprangecalculator", folder: "iprangecalculator", count: 5, link: "https://iprangecalculator.web.app/" }
];

const members = [
  {
    username: "fouad-salehi",
    pinned: [
      "wright",
      "object-scope",
      "dom-rander",
      "digit-based-multiplication",
      "github-terminal-explorer",
      "dmc-studio"
    ]
  },
  {
    username: "theinternetisahellhole",
    pinned: [
      "theinternetisahellhole",
      "universe-26-cursor-trail"
    ]
  }
];

const translations = {
  fa: {
    nav_work: "مشتریان ما",
    nav_services: "خدمات",
    nav_garage: "پلتفرم Garage",
    nav_members: "اعضا",
    nav_contact: "تماس",
    hero_title: "Fouad's Garage",
    hero_sub: "ابزارهای کوچک، سریع و بدون فریم‌ورک که کاملاً در مرورگر شما اجرا می‌شوند.",
    hero_cta: "دیدن خدمات",
    work_title: "مشتریان ما",
    services_title: "خدمات",
    members_title: "اعضا",
    srv1_t: "پشتیبانی پس از طراحی",
    srv1_d: "پشتیبانی کامل، رفع باگ و به‌روزرسانی پس از تحویل پروژه.",
    srv2_t: "هاست و دامنه",
    srv2_d: "کانفیگ حرفه‌ای هاست، دامنه، SSL و استقرار پروژه روی سرور.",
    srv3_t: "تکنولوژی‌های مختلف",
    srv3_d: "طیف کامل فناوری‌ها؛ از هسته تا ابر، همه‌چیز زیر یک سقف.",
    srv4_t: "اپلیکیشن اندروید",
    srv4_d: "توسعه اپ‌های اندرویدی بومی و کراس‌پلتفرم.",
    srv5_t: "اپلیکیشن ویندوز",
    srv5_d: "نرم‌افزارهای دسکتاپ ویندوزی سبک و سریع.",
    srv6_t: "همه سطوح برنامه‌نویسی",
    srv6_d: "از پایین‌ترین سطح تا بالاترین سطح زبان‌های برنامه‌نویسی.",
    garage_badge: "پلتفرم اختصاصی",
    garage_title: "Garage",
    garage_lead: "مجموعه‌ای از ابزارهای کوچک و سریع که کاملاً در مرورگر شما اجرا می‌شوند؛ بدون بک‌اند، بدون اکانت، داده‌ها در JSON ساده.",
    garage_flow_desc: "تخته‌ی تسک وزن‌دار با ترمینال داخلی، گزارش‌ها، بکاپ و خروجی JSON.",
    garage_flow_f1: "تسک‌های وزن‌دار با پیشرفت خودکار",
    garage_flow_f2: "ترمینال داخلی و نمودار burndown",
    garage_flow_f3: "خروجی/ورودی JSON و بکاپ محلی",
    garage_gym_desc: "دفترچه‌ی تمرین خانگی با نمای روزبه‌روز، ست‌ها و خلاصه‌ی روزانه.",
    garage_gym_f1: "ثبت تمرین با روز، تکرار و سه ست",
    garage_gym_f2: "انتخاب سریع روز و خلاصه‌ی روزانه",
    garage_gym_f3: "خروجی/ورودی JSON برای حفظ تاریخچه",
    garage_pill1: "Local-first",
    garage_pill2: "بدون اکانت",
    garage_pill3: "JSON ساده",
    garage_pill4: "بدون بیلد",
    garage_demo: "دموی زنده",
    garage_github: "مشاهده در گیت‌هاب",
    contact_title: "تماس",
    contact_text: "برای همکاری و سفارش پروژه با ما در تماس باشید.",
    footer_text: "تمامی حقوق محفوظ است",
    images_label: "تصویر"
  },
  de: {
    nav_work: "Unsere Kunden",
    nav_services: "Leistungen",
    nav_garage: "Garage-Plattform",
    nav_members: "Mitglieder",
    nav_contact: "Kontakt",
    hero_title: "Fouad's Garage",
    hero_sub: "Kleine, schnelle und frameworkfreie Tools, die vollständig in Ihrem Browser laufen.",
    hero_cta: "Leistungen ansehen",
    work_title: "Unsere Kunden",
    services_title: "Leistungen",
    members_title: "Mitglieder",
    srv1_t: "Support nach dem Design",
    srv1_d: "Vollständiger Support, Bugfixing und Updates nach der Lieferung.",
    srv2_t: "Hosting und Domain",
    srv2_d: "Professionelle Konfiguration von Hosting, Domain, SSL und Deployment.",
    srv3_t: "Verschiedene Technologien",
    srv3_d: "Das gesamte Technologiespektrum; vom Kern bis zur Cloud, alles unter einem Dach.",
    srv4_t: "Android-Apps",
    srv4_d: "Entwicklung nativer und plattformübergreifender Android-Apps.",
    srv5_t: "Windows-Apps",
    srv5_d: "Leichte und schnelle Windows-Desktop-Anwendungen.",
    srv6_t: "Alle Programmiersprachen",
    srv6_d: "Von der niedrigsten bis zur höchsten Ebene der Programmiersprachen.",
    garage_badge: "Eigene Plattform",
    garage_title: "Garage",
    garage_lead: "Eine Sammlung kleiner, schneller Tools, die vollständig in Ihrem Browser laufen; kein Backend, kein Konto, Daten in einfachem JSON.",
    garage_flow_desc: "Ein gewichtetes Aufgabenboard mit integriertem Terminal, Berichten, Backups und JSON-Export.",
    garage_flow_f1: "Gewichtete Aufgaben mit automatischem Fortschritt",
    garage_flow_f2: "Integriertes Terminal und Burndown-Diagramm",
    garage_flow_f3: "JSON-Export/-Import und lokale Backups",
    garage_gym_desc: "Ein Heimtraining-Log mit Tagesansicht, Sätzen und Tageszusammenfassung.",
    garage_gym_f1: "Übungen mit Tag, Wiederholungen und drei Sätzen",
    garage_gym_f2: "Schnelle Tagesauswahl und Tageszusammenfassung",
    garage_gym_f3: "JSON-Export/-Import für den Verlauf",
    garage_pill1: "Local-first",
    garage_pill2: "Kein Konto",
    garage_pill3: "Einfaches JSON",
    garage_pill4: "Kein Build",
    garage_demo: "Live-Demo",
    garage_github: "Auf GitHub ansehen",
    contact_title: "Kontakt",
    contact_text: "Kontaktieren Sie uns für Zusammenarbeit und Projektaufträge.",
    footer_text: "Alle Rechte vorbehalten",
    images_label: "Bilder"
  },
  en: {
    nav_work: "Our Clients",
    nav_services: "Services",
    nav_garage: "Garage Platform",
    nav_members: "Members",
    nav_contact: "Contact",
    hero_title: "Fouad's Garage",
    hero_sub: "Small, fast, framework-free tools that run entirely in your browser.",
    hero_cta: "View Services",
    work_title: "Our Clients",
    services_title: "Services",
    members_title: "Members",
    srv1_t: "Post-Design Support",
    srv1_d: "Full support, bug fixes, and updates after project delivery.",
    srv2_t: "Hosting & Domain",
    srv2_d: "Professional configuration of hosting, domain, SSL, and deployment.",
    srv3_t: "Various Technologies",
    srv3_d: "The full spectrum of technologies; from the core to the cloud, all under one roof.",
    srv4_t: "Android Apps",
    srv4_d: "Development of native and cross-platform Android apps.",
    srv5_t: "Windows Apps",
    srv5_d: "Lightweight and fast Windows desktop applications.",
    srv6_t: "All Programming Levels",
    srv6_d: "From the lowest to the highest level of programming languages.",
    garage_badge: "In-house Platform",
    garage_title: "Garage",
    garage_lead: "A growing collection of small, fast tools that run entirely in your browser; no backend, no account, data in plain JSON.",
    garage_flow_desc: "A weighted task board with a built-in terminal, reports, backups, and JSON export.",
    garage_flow_f1: "Weighted tasks with automatic progress",
    garage_flow_f2: "Built-in terminal and burndown chart",
    garage_flow_f3: "JSON export/import and local backups",
    garage_gym_desc: "A home training log with a day-by-day view, sets, and a daily summary.",
    garage_gym_f1: "Log exercises with date, reps, and three sets",
    garage_gym_f2: "Quick day selector and daily summary",
    garage_gym_f3: "JSON export/import to keep your history",
    garage_pill1: "Local-first",
    garage_pill2: "No account",
    garage_pill3: "Plain JSON",
    garage_pill4: "No build",
    garage_demo: "Live Demo",
    garage_github: "View on GitHub",
    contact_title: "Contact",
    contact_text: "Get in touch for collaboration and project orders.",
    footer_text: "All rights reserved",
    images_label: "images"
  }
};

let currentLang = "en";
let currentImages = [];
let currentIndex = 0;

function renderProjects() {
  const container = document.getElementById("projects");
  container.innerHTML = "";
  projects.forEach(p => {
    const card = document.createElement("div");
    card.className = "project-card";
    const cover = document.createElement("img");
    cover.className = "project-cover";
    cover.src = `images/${p.folder}/2.png`;
    cover.alt = p.name;
    cover.onerror = () => { cover.style.display = "none"; };
    cover.addEventListener("click", () => openLightbox(p));
    const body = document.createElement("div");
    body.className = "project-body";
    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = p.name;
    const link = document.createElement("a");
    link.className = "project-link";
    link.href = p.link;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = p.link;
    const count = document.createElement("span");
    count.className = "project-count";
    count.textContent = `${p.count} ${translations[currentLang].images_label}`;
    body.appendChild(title);
    body.appendChild(link);
    body.appendChild(count);
    card.appendChild(cover);
    card.appendChild(body);
    container.appendChild(card);
  });
}

function renderFooter() {
  const year = new Date().getFullYear();
  const text = translations[currentLang].footer_text;
  document.getElementById("footerText").textContent = `© ${year} Fouad's Garage — ${text}`;
}

function openLightbox(project) {
  currentImages = [];
  for (let i = 2; i <= project.count + 1; i++) {
    currentImages.push(`images/${project.folder}/${i}.png`);
  }
  currentIndex = 0;
  const lb = document.getElementById("lightbox");
  lb.dir = "ltr";
  document.getElementById("lbImg").src = currentImages[0];
  lb.classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}

function showImage(index) {
  if (index < 0) index = currentImages.length - 1;
  if (index >= currentImages.length) index = 0;
  currentIndex = index;
  document.getElementById("lbImg").src = currentImages[currentIndex];
}

function applyLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });
  document.querySelectorAll(".lang-switch button").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  renderProjects();
  renderFooter();
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.getElementById("iconSun").style.display = theme === "dark" ? "none" : "block";
  document.getElementById("iconMoon").style.display = theme === "dark" ? "block" : "none";
  localStorage.setItem("theme", theme);
}

function openMenu() {
  document.getElementById("mobileMenu").classList.add("open");
}

function closeMenu() {
  document.getElementById("mobileMenu").classList.remove("open");
}

function initGarageObserver() {
  const garageSection = document.getElementById("garage");
  if (!garageSection) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.body.classList.add("garage-lock");
      } else {
        document.body.classList.remove("garage-lock");
      }
    });
  }, { threshold: 0.35 });
  observer.observe(garageSection);
}

function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

async function renderMembers() {
  const container = document.querySelector(".members-grid");
  if (!container) return;
  container.innerHTML = "";
  for (const m of members) {
    const username = m.username;
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos?per_page=100`)
      ]);
      const user = await userRes.json();
      const allRepos = await reposRes.json();
      const pinnedRepos = m.pinned.map(name => allRepos.find(r => r.name === name)).filter(Boolean);
      const card = document.createElement("div");
      card.className = "member-card";
      const head = document.createElement("div");
      head.className = "member-head";
      const avatar = document.createElement("img");
      avatar.className = "member-avatar";
      avatar.src = user.avatar_url;
      avatar.alt = user.name || username;
      const info = document.createElement("div");
      info.className = "member-info";
      const name = document.createElement("h3");
      name.textContent = user.name || username;
      const handle = document.createElement("a");
      handle.className = "member-handle";
      handle.href = user.html_url;
      handle.target = "_blank";
      handle.rel = "noopener";
      handle.textContent = "@" + username;
      const bio = document.createElement("p");
      bio.className = "member-bio";
      bio.textContent = user.bio || "";
      info.appendChild(name);
      info.appendChild(handle);
      info.appendChild(bio);
      head.appendChild(avatar);
      head.appendChild(info);
      const stats = document.createElement("div");
      stats.className = "member-stats";
      const repoStat = document.createElement("span");
      repoStat.className = "member-stat";
      repoStat.textContent = `${user.public_repos} repos`;
      const followerStat = document.createElement("span");
      followerStat.className = "member-stat";
      followerStat.textContent = `${user.followers} followers`;
      stats.appendChild(repoStat);
      stats.appendChild(followerStat);
      const reposGrid = document.createElement("div");
      reposGrid.className = "member-repos";
      pinnedRepos.forEach(r => {
        const a = document.createElement("a");
        a.className = "repo-card";
        a.href = r.html_url;
        a.target = "_blank";
        a.rel = "noopener";
        const rn = document.createElement("span");
        rn.className = "repo-name";
        rn.textContent = r.name;
        const rd = document.createElement("span");
        rd.className = "repo-desc";
        rd.textContent = r.description || "";
        const meta = document.createElement("div");
        meta.className = "repo-meta";
        if (r.language) {
          const lang = document.createElement("span");
          lang.className = "repo-lang";
          lang.textContent = r.language;
          meta.appendChild(lang);
        }
        const stars = document.createElement("span");
        stars.textContent = `★ ${r.stargazers_count}`;
        meta.appendChild(stars);
        a.appendChild(rn);
        a.appendChild(rd);
        a.appendChild(meta);
        reposGrid.appendChild(a);
      });
      card.appendChild(head);
      card.appendChild(stats);
      card.appendChild(reposGrid);
      container.appendChild(card);
    } catch (e) {
      const err = document.createElement("p");
      err.className = "member-bio";
      err.textContent = "GitHub data could not be loaded.";
      container.appendChild(err);
    }
  }
}

function showLangWelcomeModal() {
  const modal = document.getElementById("langWelcomeModal");
  if (!modal) return;
  modal.classList.add("open");
}

function hideLangWelcomeModal() {
  const modal = document.getElementById("langWelcomeModal");
  if (!modal) return;
  modal.classList.remove("open");
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme") || "light";
  applyTheme(savedTheme);
  applyLanguage("en");
  initGarageObserver();
  initBackToTop();
  renderMembers();

  document.getElementById("themeToggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  document.querySelectorAll(".lang-switch button").forEach(b => {
    b.addEventListener("click", () => applyLanguage(b.dataset.lang));
  });

  document.getElementById("menuToggle").addEventListener("click", openMenu);
  document.getElementById("menuClose").addEventListener("click", closeMenu);
  document.querySelectorAll(".mobile-nav a").forEach(a => {
    a.addEventListener("click", closeMenu);
  });

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => showImage(currentIndex - 1));
  document.getElementById("lbNext").addEventListener("click", () => showImage(currentIndex + 1));
  document.getElementById("lightbox").addEventListener("click", e => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", e => {
    if (!document.getElementById("lightbox").classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showImage(currentIndex - 1);
    if (e.key === "ArrowRight") showImage(currentIndex + 1);
  });

  const langModal = document.getElementById("langWelcomeModal");
  if (langModal) {
    document.querySelectorAll(".lang-modal-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.lang);
        hideLangWelcomeModal();
      });
    });
    langModal.addEventListener("click", e => {
      if (e.target === langModal) hideLangWelcomeModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") hideLangWelcomeModal();
    });
    setTimeout(showLangWelcomeModal, 300);
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".service-card, .project-card, .garage-app, .member-card").forEach(el => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});
const projects = [
  { name: "Kabab Mehrdad", folder: "kababmehrdad", count: 4, link: "https://kababmehrdad.shop" },
  { name: "Space 7", folder: "space7", count: 5, link: "https://space.sadjad.ac.ir" },
  { name: "Line Coffee Shop", folder: "linecoffeeshop", count: 5, link: "https://linecoffeeshop.ir" },
  { name: "Millang Khorasan", folder: "millangkhorasan", count: 9, link: "https://millangkhorasan.github.io" },
  { name: "Object Scope", folder: "objectscope", count: 6, link: "https://objectscope-research.web.app/" },
  { name: "Ip Range Calculator", folder: "iprangecalculator", count: 5, link: "https://iprangecalculator.web.app/" }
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
  ar: {
    nav_work: "عملاؤنا",
    nav_services: "الخدمات",
    nav_garage: "منصة Garage",
    nav_members: "الأعضاء",
    nav_contact: "اتصل بنا",
    hero_title: "Fouad's Garage",
    hero_sub: "أدوات صغيرة وسريعة وبدون إطار عمل تعمل بالكامل في متصفحك.",
    hero_cta: "عرض الخدمات",
    work_title: "عملاؤنا",
    services_title: "الخدمات",
    members_title: "الأعضاء",
    srv1_t: "الدعم بعد التصميم",
    srv1_d: "دعم كامل وإصلاح الأخطاء والتحديثات بعد تسليم المشروع.",
    srv2_t: "الاستضافة والنطاق",
    srv2_d: "إعداد احترافي للاستضافة والنطاق وSSL ونشر المشروع على الخادم.",
    srv3_t: "تقنيات متنوعة",
    srv3_d: "الطيف الكامل للتقنيات؛ من النواة إلى السحابة، كل شيء تحت سقف واحد.",
    srv4_t: "تطبيقات أندرويد",
    srv4_d: "تطوير تطبيقات أندرويد أصلية ومتعددة المنصات.",
    srv5_t: "تطبيقات ويندوز",
    srv5_d: "برامج سطح مكتب خفيفة وسريعة لنظام ويندوز.",
    srv6_t: "جميع مستويات البرمجة",
    srv6_d: "من أدنى مستوى إلى أعلى مستوى في لغات البرمجة.",
    garage_badge: "منصة خاصة",
    garage_title: "Garage",
    garage_lead: "مجموعة من الأدوات الصغيرة والسريعة التي تعمل بالكامل في متصفحك؛ بدون خادم خلفي، بدون حساب، البيانات في JSON بسيط.",
    garage_flow_desc: "لوحة مهام موزونة مع طرفية مدمجة وتقارير ونسخ احتياطي وتصدير JSON.",
    garage_flow_f1: "مهام موزونة مع تقدم تلقائي",
    garage_flow_f2: "طرفية مدمجة ومخطط burndown",
    garage_flow_f3: "تصدير/استيراد JSON ونسخ احتياطي محلي",
    garage_gym_desc: "سجل تمارين منزلية مع عرض يومي ومجموعات وملخص يومي.",
    garage_gym_f1: "تسجيل التمارين مع اليوم والتكرار وثلاث مجموعات",
    garage_gym_f2: "اختيار سريع لليوم وملخص يومي",
    garage_gym_f3: "تصدير/استيراد JSON للحفاظ على السجل",
    garage_pill1: "Local-first",
    garage_pill2: "بدون حساب",
    garage_pill3: "JSON بسيط",
    garage_pill4: "بدون بناء",
    garage_demo: "عرض حي",
    garage_github: "عرض على GitHub",
    contact_title: "اتصل بنا",
    contact_text: "تواصل معنا للتعاون وطلب المشاريع.",
    footer_text: "جميع الحقوق محفوظة",
    images_label: "صورة"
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

function isMobile() {
  return window.innerWidth <= 768;
}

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
    cover.loading = "lazy";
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
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflow = "";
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
  document.documentElement.dir = (lang === "fa" || lang === "ar") ? "rtl" : "ltr";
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
  document.body.style.overflow = "hidden";
}

function closeMenu() {
  document.getElementById("mobileMenu").classList.remove("open");
  document.body.style.overflow = "";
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
  }, { passive: true });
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
      avatar.loading = "lazy";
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
  document.body.style.overflow = "hidden";
}

function hideLangWelcomeModal() {
  const modal = document.getElementById("langWelcomeModal");
  if (!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

function initHeroTrail() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (isMobile()) return;

  const container = document.createElement("div");
  container.className = "hero-trail";
  container.setAttribute("aria-hidden", "true");
  hero.prepend(container);

  const SYMBOLS = ["<", ">", "{", "}", "/", ";", "!", "=", "(", ")", "∑", "∫", "π", "∞", "√", "Δ", "0", "1"];
  const LIGHT_COLORS = ["#0969da", "#8250df", "#1a7f37", "#bf3989", "#bc4c00", "#0550ae"];
  const DARK_COLORS = ["#58a6ff", "#bc8cff", "#3fb950", "#f778ba", "#ffa657", "#79c0ff"];

  const SIZE = 26;
  const MAX_SQUARES = 90;
  const STEP_INTERVAL = 70;
  const SQUARE_LIFETIME = 1300;
  const FADE_DURATION = 380;
  const TRAIL_OPACITY = 0.65;

  const occupied = new Map();
  let activeCount = 0;
  let timerId = null;

  let cellX = 0;
  let cellY = 0;
  let targetCellX = 0;
  let targetCellY = 0;
  let lastCell = null;

  function getColors() {
    return document.documentElement.getAttribute("data-theme") === "dark"
      ? DARK_COLORS
      : LIGHT_COLORS;
  }

  function getCols() {
    return Math.max(1, Math.floor(hero.clientWidth / SIZE));
  }

  function getRows() {
    return Math.max(1, Math.floor(hero.clientHeight / SIZE));
  }

  function cellKey(cx, cy) {
    return `${cx},${cy}`;
  }

  function createSquare(cx, cy) {
    const key = cellKey(cx, cy);
    if (occupied.has(key)) return;
    if (activeCount >= MAX_SQUARES) return;

    const colors = getColors();
    const color = colors[Math.floor(Math.random() * colors.length)];
    const symbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

    const sq = document.createElement("div");
    sq.className = "hero-trail-square";
    sq.textContent = symbol;
    sq.style.left = `${cx * SIZE}px`;
    sq.style.top = `${cy * SIZE}px`;
    sq.style.width = `${SIZE}px`;
    sq.style.height = `${SIZE}px`;
    sq.style.fontSize = `${SIZE * 0.6}px`;
    sq.style.color = color;
    sq.style.backgroundColor = `${color}18`;
    sq.style.border = `1px solid ${color}70`;
    sq.style.borderRadius = "3px";
    sq.style.opacity = TRAIL_OPACITY;
    sq.style.transform = "scale(1)";
    sq.style.transition = "opacity 0.2s ease, transform 0.2s ease";

    container.appendChild(sq);
    occupied.set(key, sq);
    activeCount++;

    setTimeout(() => {
      sq.style.transition = `opacity ${FADE_DURATION}ms ease, transform ${FADE_DURATION}ms ease`;
      sq.style.opacity = "0";
      sq.style.transform = "scale(0.3)";
      setTimeout(() => {
        sq.remove();
        activeCount--;
        if (occupied.get(key) === sq) occupied.delete(key);
      }, FADE_DURATION);
    }, SQUARE_LIFETIME);
  }

  function drawGridLine(x0, y0, x1, y1) {
    let dx = Math.abs(x1 - x0);
    let dy = Math.abs(y1 - y0);
    let sx = x0 < x1 ? 1 : -1;
    let sy = y0 < y1 ? 1 : -1;
    let error = dx - dy;

    while (true) {
      createSquare(x0, y0);
      if (x0 === x1 && y0 === y1) break;
      const doubled = 2 * error;
      if (doubled > -dy) {
        error -= dy;
        x0 += sx;
      }
      if (doubled < dx) {
        error += dx;
        y0 += sy;
      }
    }
  }

  function pickNewTarget() {
    const cols = getCols();
    const rows = getRows();
    targetCellX = Math.floor(Math.random() * cols);
    targetCellY = Math.floor(Math.random() * rows);
  }

  function step() {
    const cols = getCols();
    const rows = getRows();

    if (cols < 2 || rows < 2) return;

    if (cellX === targetCellX && cellY === targetCellY) {
      pickNewTarget();
    }

    const dx = targetCellX - cellX;
    const dy = targetCellY - cellY;

    let nextX = cellX;
    let nextY = cellY;

    if (Math.abs(dx) >= Math.abs(dy)) {
      nextX += Math.sign(dx);
      if (Math.random() < 0.35 && dy !== 0) nextY += Math.sign(dy);
    } else {
      nextY += Math.sign(dy);
      if (Math.random() < 0.35 && dx !== 0) nextX += Math.sign(dx);
    }

    nextX = Math.max(0, Math.min(cols - 1, nextX));
    nextY = Math.max(0, Math.min(rows - 1, nextY));

    if (!lastCell) {
      createSquare(nextX, nextY);
    } else if (nextX !== lastCell.x || nextY !== lastCell.y) {
      drawGridLine(lastCell.x, lastCell.y, nextX, nextY);
    }

    lastCell = { x: nextX, y: nextY };
    cellX = nextX;
    cellY = nextY;
  }

  function start() {
    if (timerId !== null) return;
    timerId = window.setInterval(step, STEP_INTERVAL);
  }

  function stop() {
    if (timerId === null) return;
    window.clearInterval(timerId);
    timerId = null;
  }

  function seed() {
    const cols = getCols();
    const rows = getRows();
    cellX = Math.floor(Math.random() * cols);
    cellY = Math.floor(Math.random() * rows);
    lastCell = null;
    pickNewTarget();
  }

  seed();

  const visibilityObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) start();
      else stop();
    });
  }, { threshold: 0 });

  visibilityObserver.observe(hero);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else {
      const r = hero.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) start();
    }
  });

  window.addEventListener("resize", () => {
    if (isMobile()) {
      stop();
      container.innerHTML = "";
      occupied.clear();
      activeCount = 0;
      return;
    }
    const cols = getCols();
    const rows = getRows();
    cellX = Math.min(cellX, cols - 1);
    cellY = Math.min(cellY, rows - 1);
    targetCellX = Math.min(targetCellX, cols - 1);
    targetCellY = Math.min(targetCellY, rows - 1);
  });

  start();
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme") || "light";
  applyTheme(savedTheme);
  applyLanguage("en");
  initGarageObserver();
  initBackToTop();
  initHeroTrail();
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
    if (e.key === "Escape") {
      closeLightbox();
      closeMenu();
      hideLangWelcomeModal();
    }
    if (!document.getElementById("lightbox").classList.contains("open")) return;
    if (e.key === "ArrowLeft") showImage(currentIndex - 1);
    if (e.key === "ArrowRight") showImage(currentIndex + 1);
  });

  let touchStartX = null;
  const lb = document.getElementById("lightbox");
  lb.addEventListener("touchstart", e => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      if (dx < 0) showImage(currentIndex + 1);
      else showImage(currentIndex - 1);
    }
    touchStartX = null;
  }, { passive: true });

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
    if (!isMobile()) {
      setTimeout(showLangWelcomeModal, 300);
    }
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      document.body.style.overflow = "";
      document.getElementById("mobileMenu").classList.remove("open");
    }
  }, { passive: true });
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
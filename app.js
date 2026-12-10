const CV_FILES = {
  es: {
    path: "cv/CV-PatricioMiranda-2026.pdf",
    filename: "CV-PatricioMiranda-2026.pdf",
  },
  en: {
    path: "cv/CV-PatricioMiranda-2026-Eng.pdf",
    filename: "CV-PatricioMiranda-2026-Eng.pdf",
  },
};

const I18N = {
  es: {
    pageTitle: "Patricio Miranda — Desarrollador Fullstack & Software",
    metaDescription:
    "Portfolio de Patricio Exequiel Miranda, Técnico en Desarrollo Web y Desarrollador de Software en Buenos Aires, Argentina.",
    skipLink: "Saltar al contenido principal",
    brandAria: "Patricio Miranda — Inicio",
    brandRole: "Fullstack & Software",
    navAria: "Navegación principal",
    navProjects: "Proyectos",
    navExperience: "Experiencia",
    navStack: "Stack",
    navContact: "Contacto",
    cmdOpenAria: "Abrir menú rápido (Ctrl+K)",
    cmdTriggerLabel: "Atajos",
    langGroupAria: "Selector de idioma",
    themeToLight: "Cambiar a modo claro",
    themeToDark: "Cambiar a modo oscuro",
    heroKicker: "Buenos Aires, Argentina · Desarrollador de Software",
    heroTitleHtml:
    'Desarrollo aplicaciones web y backend, <span class="hero-title-muted">desde la base de datos hasta la interfaz.</span>',
    heroDescHtml:
    "Soy <strong>Patricio Exequiel Miranda</strong>, Técnico en Desarrollo Web recibido en la UNLaM. Trabajo tanto en frontend como en backend —principalmente con Python, Java, Node.js, React y Angular— participando en todas las etapas del desarrollo.",
    heroExploreBtn: "Ver proyectos",
    downloadCvPdf: "Descargar CV (PDF)",
    downloadCvShort: "Descargar CV",
    bentoAria: "Resumen profesional",
    bentoCurrentRole: "Trabajo actual",
    bentoRoleTitle: "Desarrollador de Software",
    bentoPeriod: "2024 – Hoy",
    bentoSub:
    "Desarrollo de sistemas de rastreo y herramientas web/móviles con Python y Java.",
    metricYears: "Años exp.",
    metricRepos: "Repos en GitHub",
    metricDegree: "Licenciatura",
    miniEduLabel: "Título",
    miniEduValue: "Técnico en Desarrollo Web",
    miniInProgressLabel: "Cursando",
    miniInProgressValue: "Lic. en Gestión de Tecnología",
    projectsTitle: "Proyectos",
    projectsSubtitleHtml:
    'Repositorios públicos de <a href="https://github.com/patricio97m" target="_blank" rel="noopener noreferrer" class="inline-link">@patricio97m</a>, entre proyectos personales, pruebas técnicas y trabajos de la facultad.',
    filterAria: "Filtrar proyectos por categoría",
    filterAll: "Todos",
    filterBackend: "Backend & IA",
    filterFullstack: "Web & Fullstack",
    filterGames: "Juegos & SQL",
    featuredBadge: "★ Proyecto destacado",
    caseProblem: "Qué resuelve",
    caseSolution: "Cómo funciona",
    caseArch: "Implementación",
    inspectBtn: "Ver detalle",
    viewCodeBtn: "Ver en GitHub",
    viewArchBtn: "Ver detalle",
    openRepoAriaPrefix: "Abrir",
    openRepoAriaSuffix: "en GitHub",
    expEyebrow: "Recorrido",
    expTitle: "Experiencia y estudios",
    expWorkCol: "Experiencia laboral",
    exp1Role: "Desarrollador de Software",
    exp1Date: "dic 2024 – Presente",
    exp1Desc:
    "Trabajo en varios proyectos desarrollando aplicaciones de rastreo vehicular y herramientas de riesgo crediticio con Python, Java y tecnologías web y móviles.",
    exp2Role: "Desarrollador Fullstack",
    exp2Date: "mar 2024 – dic 2024",
    exp2Desc:
    "Desarrollé y mantuve aplicaciones web con Node.js, React y Angular. Participé en todo el proceso: relevamiento, armado de APIs, pantallas y puesta en producción.",
    expEduCol: "Formación académica",
    edu1Role: "Licenciatura en Gestión de Tecnología",
    edu1Date: "abr 2026 – Actualidad",
    edu1Desc:
    "Cursando materias de gestión de proyectos tecnológicos, metodologías ágiles (SCRUM) y modelado de sistemas con UML.",
    edu1TagUml: "Modelado UML",
    edu2Role: "Tecnicatura en Desarrollo Web",
    edu2Date: "abr 2021 – dic 2024",
    edu2Desc:
    "Carrera enfocada en programación web fullstack, bases de datos relacionales y POO. Además cuento con base técnica en electrónica y experiencia en mantenimiento de PC y software.",
    edu2TagElec: "Electrónica",
    stackEyebrow: "Tecnologías",
    stackTitle: "Stack y herramientas",
    stackFrontDesc: "Desarrollo de interfaces web con React, Angular y TypeScript.",
    stackBackTitle: "Back-End y Datos",
    stackBackDesc: "APIs REST, lógica de servidor y bases de datos SQL y NoSQL.",
    stackToolsTitle: "Herramientas e Idiomas",
    stackToolsDesc: "Control de versiones con Git, organización de tareas y trabajo en equipo.",
    stackLangTag: "Inglés (B1)",
    contactEyebrow: "Contacto",
    contactTitle: "¿Hablamos?",
    contactDesc:
    "Si estás buscando un desarrollador Fullstack o Backend para tu equipo, podés escribirme por mail, descargar mi CV o contactarme por LinkedIn.",
    copyEmailBtn: "Copiar mail",
    sendEmailBtn: "Enviar mail",
    footerLocation:
      "Patricio Exequiel Miranda · Buenos Aires, Argentina.",
    modalCloseAria: "Cerrar detalle del proyecto",
    modalLangLabel: "Lenguaje principal",
    modalTypeLabel: "Tipo de proyecto",
    modalCancelBtn: "Cerrar",
    modalRepoBtn: "Ver repositorio en GitHub",
    cmdModalAria: "Menú de acciones rápidas",
    cmdPlaceholder: "Buscar proyecto, sección o acción…",
    cmdInputAria: "Filtrar acciones",
    cmdNavHint: "moverse",
    cmdRunHint: "abrir",
    cmdEmptyPrefix: "Sin resultados para",
    toastEmailCopied: "Mail copiado al portapapeles",
    cmdGroupQuick: "Acciones rápidas",
    cmdGroupNav: "Secciones",
    cmdGroupExternal: "Links",
    cmdGroupProjects: "Proyectos",
    cmdDownloadCvTitle: "Descargar CV en PDF",
    cmdCopyEmailTitle: "Copiar mail",
    cmdCopyMeta: "Copiar",
    cmdSwitchLangTitle: "Cambiar idioma a Inglés (EN)",
    cmdSwitchLangSub: "Ver el sitio y el CV en inglés",
    cmdSwitchLangMeta: "ES → EN",
    cmdToggleThemeTitle: "Cambiar tema (Oscuro / Claro)",
    cmdToggleThemeSub: "Alternar colores de fondo",
    cmdThemeMeta: "Tema",
    cmdGoExpTitle: "Ir a Experiencia y estudios",
    cmdGoStackTitle: "Ir a Stack y herramientas",
    cmdGoStackSub: "Frontend, Backend, Bases de datos",
    cmdSectionMeta: "Ir",
    cmdOpenGithubTitle: "Abrir GitHub",
    cmdOpenLinkedinTitle: "Abrir LinkedIn",
    cmdOpenProjectMeta: "Ver",
  },
  en: {
    pageTitle: "Patricio Miranda — Fullstack & Software Developer",
    metaDescription:
    "Portfolio of Patricio Exequiel Miranda, Web Development graduate and Software Developer based in Buenos Aires, Argentina.",
    skipLink: "Skip to main content",
    brandAria: "Patricio Miranda — Home",
    brandRole: "Fullstack & Software",
    navAria: "Main navigation",
    navProjects: "Projects",
    navExperience: "Experience",
    navStack: "Stack",
    navContact: "Contact",
    cmdOpenAria: "Open quick menu (Ctrl+K)",
    cmdTriggerLabel: "Shortcuts",
    langGroupAria: "Language selector",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    heroKicker: "Buenos Aires, Argentina · Software Developer",
    heroTitleHtml:
    'I build web applications and backends, <span class="hero-title-muted">from database design to the UI.</span>',
    heroDescHtml:
    "I'm <strong>Patricio Exequiel Miranda</strong>, a Web Development graduate from UNLaM. I work across both frontend and backend —mostly with Python, Java, Node.js, React, and Angular— taking features from initial design to production.",
    heroExploreBtn: "View projects",
    downloadCvPdf: "Download CV (PDF)",
    downloadCvShort: "Download CV",
    bentoAria: "Professional summary",
    bentoCurrentRole: "Current job",
    bentoRoleTitle: "Software Developer",
    bentoPeriod: "2024 – Present",
    bentoSub:
    "Building tracking systems and web/mobile tools with Python and Java.",
    metricYears: "Years exp.",
    metricRepos: "GitHub repos",
    metricDegree: "B.S. student",
    miniEduLabel: "Degree",
    miniEduValue: "Web Development Technician",
    miniInProgressLabel: "Studying",
    miniInProgressValue: "B.S. in Tech Management",
    projectsTitle: "Projects",
    projectsSubtitleHtml:
    'Public repositories from <a href="https://github.com/patricio97m" target="_blank" rel="noopener noreferrer" class="inline-link">@patricio97m</a>, including personal projects, technical tests, and university coursework.',
    filterAria: "Filter projects by category",
    filterAll: "All",
    filterBackend: "Backend & AI",
    filterFullstack: "Web & Fullstack",
    filterGames: "Games & SQL",
    featuredBadge: "★ Featured project",
    caseProblem: "What it solves",
    caseSolution: "How it works",
    caseArch: "Implementation",
    inspectBtn: "Details",
    viewCodeBtn: "View on GitHub",
    viewArchBtn: "Details",
    openRepoAriaPrefix: "Open",
    openRepoAriaSuffix: "on GitHub",
    expEyebrow: "Background",
    expTitle: "Experience & Education",
    expWorkCol: "Work experience",
    exp1Role: "Software Developer",
    exp1Date: "Dec 2024 – Present",
    exp1Desc:
    "Working across several projects building vehicle tracking applications and credit risk tools with Python, Java, and web/mobile technologies.",
    exp2Role: "Fullstack Developer",
    exp2Date: "Mar 2024 – Dec 2024",
    exp2Desc:
    "Built and maintained web applications with Node.js, React, and Angular. Involved across the full cycle: requirements, API endpoints, frontend screens, and deployment.",
    expEduCol: "Education",
    edu1Role: "Bachelor's Degree in Technology Management",
    edu1Date: "Apr 2026 – Present",
    edu1Desc:
    "Coursework focused on technology project management, agile workflows (SCRUM), and system modeling with UML.",
    edu1TagUml: "UML Modeling",
    edu2Role: "Web Development Technician",
    edu2Date: "Apr 2021 – Dec 2024",
    edu2Desc:
    "Focused on fullstack web development, relational databases, and OOP. I also have a technical background in electronics and hands-on experience maintaining PC hardware and software.",
    edu2TagElec: "Electronics",
    stackEyebrow: "Technologies",
    stackTitle: "Stack & Tools",
    stackFrontDesc: "Building web interfaces with React, Angular, and TypeScript.",
    stackBackTitle: "Back-End & Data",
    stackBackDesc: "REST APIs, server-side logic, and SQL/NoSQL databases.",
    stackToolsTitle: "Tools & Languages",
    stackToolsDesc: "Version control with Git, task tracking, and team workflows.",
    stackLangTag: "English (B1)",
    contactEyebrow: "Contact",
    contactTitle: "Get in touch",
    contactDesc:
    "If you're looking for a Fullstack or Backend developer for your team, feel free to send me an email, download my CV, or connect on LinkedIn.",
    copyEmailBtn: "Copy email",
    sendEmailBtn: "Send email",
    footerLocation:
      "Patricio Exequiel Miranda · Buenos Aires, Argentina.",
    modalCloseAria: "Close project details",
    modalLangLabel: "Main language",
    modalTypeLabel: "Project type",
    modalCancelBtn: "Close",
    modalRepoBtn: "View repository on GitHub",
    cmdModalAria: "Quick actions menu",
    cmdPlaceholder: "Search project, section, or action…",
    cmdInputAria: "Filter actions",
    cmdNavHint: "move",
    cmdRunHint: "open",
    cmdEmptyPrefix: "No matches for",
    toastEmailCopied: "Email copied to clipboard",
    cmdGroupQuick: "Quick actions",
    cmdGroupNav: "Sections",
    cmdGroupExternal: "Links",
    cmdGroupProjects: "Projects",
    cmdDownloadCvTitle: "Download CV (PDF)",
    cmdCopyEmailTitle: "Copy email",
    cmdCopyMeta: "Copy",
    cmdSwitchLangTitle: "Switch language to Spanish (ES)",
    cmdSwitchLangSub: "View site and CV in Spanish",
    cmdSwitchLangMeta: "EN → ES",
    cmdToggleThemeTitle: "Toggle theme (Dark / Light)",
    cmdToggleThemeSub: "Switch background appearance",
    cmdThemeMeta: "Theme",
    cmdGoExpTitle: "Go to Experience & Education",
    cmdGoStackTitle: "Go to Stack & Tools",
    cmdGoStackSub: "Frontend, Backend, Databases",
    cmdSectionMeta: "Go",
    cmdOpenGithubTitle: "Open GitHub",
    cmdOpenLinkedinTitle: "Open LinkedIn",
    cmdOpenProjectMeta: "View",
  },
};

const PROJECTS = [
  {
    id: "asistente-facultativo-python",
    featured: true,
    name: "asistente-facultativo-python",
    category: "backend",
    lang: "Python",
    url: "https://github.com/patricio97m/asistente-facultativo-python",
    es: {
      title: "Asistente Facultativo (API + ML)",
      categoryLabel: "Backend & IA",
      type: "API REST en Python + LightGBM",
      description:
      "API REST en Python que ayuda a estudiantes universitarios a armar sus horarios del cuatrimestre sin superponer materias, usando un modelo LightGBM.",
      caseStudy: {
        problem: "Ahorra el trabajo manual de cruzar comisiones, horarios y correlativas antes de anotarse.",
        solution: "Evalúa las combinaciones posibles con LightGBM y ordena las opciones de cursada más equilibradas.",
        architecture: "Endpoints REST en Python separados de las reglas de correlatividad y del modelo.",
      },
      tags: ["Python", "LightGBM", "REST API", "Machine Learning"],
    },
    en: {
      title: "Academic Schedule Assistant (API + ML)",
      categoryLabel: "Backend & AI",
      type: "Python REST API + LightGBM",
      description:
      "Python REST API that helps university students build conflict-free semester schedules using a LightGBM ranking model.",
      caseStudy: {
        problem: "Eliminates the manual work of cross-checking course sections, hours, and prerequisites before enrollment.",
        solution: "Scores valid schedule combinations with LightGBM and ranks the most balanced options.",
        architecture: "Python REST endpoints decoupled from prerequisite rules and model inference.",
      },
      tags: ["Python", "LightGBM", "REST API", "Machine Learning"],
    },
  },
  {
    id: "tienda-musical",
    name: "tienda-musical",
    category: "fullstack",
    lang: "TypeScript",
    url: "https://github.com/patricio97m/tienda-musical",
    es: {
      title: "Tienda Musical",
      categoryLabel: "Web & Fullstack",
      type: "E-commerce en TypeScript",
      description:
      "Tienda online de instrumentos musicales hecha en TypeScript. Incluye catálogo con filtros por categoría, detalle de cada producto y carrito de compras.",
      caseStudy: {
        problem: "Resolver el recorrido clásico de una tienda de instrumentos: buscar, filtrar y armar el pedido.",
        solution: "Filtros rápidos en cliente y carrito que conserva los productos agregados.",
        architecture: "Componentes tipados en TypeScript separando la vista del estado del carrito.",
      },
      tags: ["TypeScript", "E-Commerce", "Frontend", "UI"],
    },
    en: {
      title: "Music Store",
      categoryLabel: "Web & Fullstack",
      type: "TypeScript E-Commerce",
      description:
      "Online musical instrument store built with TypeScript. Includes a category-filtered catalog, product detail views, and a shopping cart.",
      caseStudy: {
        problem: "Covers the core shopping flow of an instrument store: browsing, filtering, and building an order.",
        solution: "Client-side filtering and a persistent shopping cart.",
        architecture: "Typed TypeScript components separating UI views from cart logic.",
      },
      tags: ["TypeScript", "E-Commerce", "Frontend", "UI"],
    },
  },
  {
    id: "asistente-facultativo",
    name: "asistente-facultativo",
    category: "backend",
    lang: "C#",
    url: "https://github.com/patricio97m/asistente-facultativo",
    es: {
      title: "Asistente Facultativo (.NET)",
      categoryLabel: "Backend & IA",
      type: "Aplicación Web en C# / .NET",
      description:
      "Aplicación principal del proyecto Asistente Facultativo escrita en C#. Gestiona las materias aprobadas, las correlativas y las recomendaciones para el alumno.",
      tags: ["C#", ".NET Core", "IA", "Backend"],
    },
    en: {
      title: "Academic Assistant (.NET)",
      categoryLabel: "Backend & AI",
      type: "C# / .NET Web Application",
      description:
      "Core C# application for the Academic Assistant project. Tracks completed courses, prerequisites, and personalized enrollment suggestions.",
      tags: ["C#", ".NET Core", "AI", "Backend"],
    },
  },
  {
    id: "grava-test-mongodb-api",
    name: "grava-test-mongodb-api",
    category: "backend",
    lang: "JavaScript",
    url: "https://github.com/patricio97m/grava-test-mongodb-api",
    es: {
      title: "API REST con Node.js y MongoDB",
      categoryLabel: "Backend & IA",
      type: "Prueba Técnica Backend",
      description:
      "Backend que armé para una prueba técnica. Expone un ABM completo conectado a MongoDB con validación de datos y manejo de errores.",
      tags: ["Node.js", "JavaScript", "MongoDB", "REST API"],
    },
    en: {
      title: "Node.js & MongoDB REST API",
      categoryLabel: "Backend & AI",
      type: "Backend Technical Assessment",
      description:
      "Backend built for a technical assessment. Exposes CRUD endpoints backed by MongoDB with request validation and error handling.",
      tags: ["Node.js", "JavaScript", "MongoDB", "REST API"],
    },
  },
  {
    id: "truco-web",
    name: "TrucoWeb",
    category: "games",
    lang: "Java",
    url: "https://github.com/patricio97m/TrucoWeb",
    es: {
      title: "TrucoWeb",
      categoryLabel: "Juegos & SQL",
      type: "Juego Web en Java",
      description:
      "Versión web en Java del truco argentino. Tiene programadas las reglas del mazo, el orden de las jugadas, los cantos de envido y truco, y el tanteador.",
      tags: ["Java", "POO", "Lógica de juego", "Web"],
    },
    en: {
      title: "TrucoWeb",
      categoryLabel: "Games & SQL",
      type: "Java Web Game",
      description:
      "Web version of the Argentine card game Truco written in Java, implementing deck rules, turn order, Envido/Truco bids, and scoring.",
      tags: ["Java", "OOP", "Game Logic", "Web"],
    },
  },
  {
    id: "questionados",
    name: "Questionados",
    category: "games",
    lang: "JavaScript",
    url: "https://github.com/patricio97m/Questionados",
    es: {
      title: "Questionados",
      categoryLabel: "Juegos & SQL",
      type: "Juego de preguntas en JS",
      description:
      "Juego web de preguntas y respuestas hecho en JavaScript puro, dividido por categorías y con suma de puntos por racha.",
      tags: ["JavaScript", "DOM", "Juego Web"],
    },
    en: {
      title: "Questionados",
      categoryLabel: "Games & SQL",
      type: "Vanilla JS Trivia Game",
      description:
      "Browser trivia game written in plain JavaScript, featuring topic categories and streak-based scoring.",
      tags: ["JavaScript", "DOM", "Web Game"],
    },
  },
  {
    id: "pokedex",
    name: "Pokedex",
    category: "fullstack",
    lang: "PHP",
    url: "https://github.com/patricio97m/Pokedex",
    es: {
      title: "Pokédex (ABM en PHP)",
      categoryLabel: "Web & Fullstack",
      type: "Proyecto académico PHP + MySQL",
      description:
      "Trabajo práctico de la facultad hecho en PHP y MySQL que permite cargar, editar, eliminar y buscar Pokémon por nombre o tipo.",
      tags: ["PHP", "MySQL", "ABM / CRUD", "UNLaM"],
    },
    en: {
      title: "Pokédex CRUD (PHP)",
      categoryLabel: "Web & Fullstack",
      type: "University Project · PHP + MySQL",
      description:
      "University coursework built with PHP and MySQL to add, edit, delete, and search Pokémon entries by name or type.",
      tags: ["PHP", "MySQL", "CRUD", "UNLaM"],
    },
  },
  {
    id: "plataforma-musical-db",
    name: "PlataformaMusicalDB",
    category: "games",
    lang: "SQL",
    url: "https://github.com/patricio97m/PlataformaMusicalDB",
    es: {
      title: "Base de Datos de Streaming Musical",
      categoryLabel: "Juegos & SQL",
      type: "Diseño de Base de Datos SQL",
      description:
      "Modelo relacional y scripts SQL pensados para una plataforma de música: usuarios, artistas, álbumes, playlists e historial de reproducción.",
      tags: ["SQL", "Modelo Relacional", "Consultas"],
    },
    en: {
      title: "Music Streaming Database",
      categoryLabel: "Games & SQL",
      type: "SQL Database Design",
      description:
      "Relational schema and SQL scripts modeled after a music streaming app: users, artists, albums, playlists, and listening history.",
      tags: ["SQL", "Relational Schema", "Queries"],
    },
  },
];

/* DOM Elements */
const featuredSlot = document.getElementById("featured-project-slot");
const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".tab-btn");
const navLinks = document.querySelectorAll(".nav-link[data-nav-section]");
const langButtons = document.querySelectorAll(".lang-btn[data-lang]");
const cvLinks = document.querySelectorAll("[data-cv-link]");
const themeToggleBtn = document.getElementById("theme-toggle");
const copyEmailBtn = document.getElementById("copy-email-btn");
const toastEl = document.getElementById("toast");

/* Project Modal Elements */
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalDesc = document.getElementById("modal-desc");
const modalHighlights = document.getElementById("modal-highlights");
const modalLang = document.getElementById("modal-lang");
const modalType = document.getElementById("modal-type");
const modalTags = document.getElementById("modal-tags");
const modalRepoLink = document.getElementById("modal-repo-link");
const modalCloseBtn = document.getElementById("modal-close");
const modalCancelBtn = document.getElementById("modal-cancel");

/* Command Palette Elements */
const cmdModal = document.getElementById("cmd-modal");
const cmdOpenBtn = document.getElementById("cmd-open-btn");
const cmdInput = document.getElementById("cmd-input");
const cmdList = document.getElementById("cmd-list");

let toastTimer = null;
let currentLang = localStorage.getItem("portfolio-lang") === "en" ? "en" : "es";
let currentFilter = "all";
let activeModalProjectId = null;
let cmdSelectedIndex = 0;
let currentCmdItems = [];

function t(key) {
  return I18N[currentLang][key] ?? I18N.es[key] ?? key;
}

function getLocalizedProject(project) {
  const copy = project[currentLang] || project.es;
  return { ...project, ...copy };
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

/* Update Filter Counts Dynamically */
function updateFilterCounts() {
  const counts = {
    all: PROJECTS.length,
    backend: PROJECTS.filter((p) => p.category === "backend").length,
    fullstack: PROJECTS.filter((p) => p.category === "fullstack").length,
    games: PROJECTS.filter((p) => p.category === "games").length,
  };
  Object.entries(counts).forEach(([key, count]) => {
    const badge = document.querySelector(`[data-count-for="${key}"]`);
    if (badge) badge.textContent = String(count);
  });
}

function renderFeaturedProject(rawProject) {
  if (!rawProject) {
    featuredSlot.innerHTML = "";
    return;
  }

  const project = getLocalizedProject(rawProject);
  const tagsHtml = project.tags
    .map((tag) => `<span class="chip-tag">${tag}</span>`)
    .join("");

  featuredSlot.innerHTML = `
    <article class="featured-card">
      <div class="featured-content">
        <div class="featured-top">
          <div class="featured-badges">
            <span class="badge badge-featured">${t("featuredBadge")}</span>
            <span class="badge badge-primary">${project.categoryLabel}</span>
            <span class="badge badge-neutral">${project.lang}</span>
          </div>
          <h3 class="featured-title">${project.title}</h3>
          <p class="featured-desc">${project.description}</p>

          <div class="case-breakdown">
            <div class="case-item">
              <span class="case-label">${t("caseProblem")}</span>
              <p class="case-text">${project.caseStudy.problem}</p>
            </div>
            <div class="case-item">
              <span class="case-label">${t("caseSolution")}</span>
              <p class="case-text">${project.caseStudy.solution}</p>
            </div>
            <div class="case-item">
              <span class="case-label">${t("caseArch")}</span>
              <p class="case-text">${project.caseStudy.architecture}</p>
            </div>
          </div>
        </div>

        <div class="featured-bottom">
          <div class="chip-row">${tagsHtml}</div>
          <div class="featured-actions">
            <button type="button" class="btn btn-flat btn-sm" data-project-id="${project.id}">
              ${t("inspectBtn")}
            </button>
            <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
              <span>${t("viewCodeBtn")}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M7 7h10v10"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderProjects(filter = currentFilter) {
  currentFilter = filter;
  const matching =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const featuredProject = matching.find((p) => p.featured) || null;
  const gridProjects = featuredProject
    ? matching.filter((p) => p.id !== featuredProject.id)
    : matching;

  renderFeaturedProject(featuredProject);

  projectsGrid.dataset.count = String(gridProjects.length);
  projectsGrid.innerHTML = "";

  gridProjects.forEach((rawProject) => {
    const project = getLocalizedProject(rawProject);
    const card = document.createElement("article");
    card.className = "project-card";

    const tagsHtml = project.tags
      .slice(0, 3)
      .map((tag) => `<span class="chip-tag">${tag}</span>`)
      .join("");

    card.innerHTML = `
      <div class="project-body">
        <div class="project-meta-top">
          <span class="project-repo-slug">patricio97m/${project.name}</span>
          <span class="badge badge-primary">${project.lang}</span>
        </div>
        <div class="project-head">
          <h3 class="project-title">${project.title}</h3>
          <span class="badge badge-neutral">${project.categoryLabel}</span>
        </div>
        <p class="project-desc">${project.description}</p>
        <div class="chip-row">${tagsHtml}</div>
        <div class="project-footer">
          <button type="button" class="btn btn-flat btn-sm" data-project-id="${project.id}">
            ${t("viewArchBtn")}
          </button>
          <a
            href="${project.url}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-bordered btn-sm"
            aria-label="${t("openRepoAriaPrefix")} ${project.title} ${t("openRepoAriaSuffix")}"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    `;

    projectsGrid.appendChild(card);
  });
}

function populateProjectModal(projectId) {
  const rawProject = PROJECTS.find((item) => item.id === projectId);
  if (!rawProject) return false;

  const project = getLocalizedProject(rawProject);
  modalTitle.textContent = project.title;
  modalCategory.textContent = project.categoryLabel;
  modalDesc.textContent = project.description;
  modalLang.textContent = project.lang;
  modalType.textContent = project.type;
  modalRepoLink.href = project.url;

  if (project.caseStudy) {
    modalHighlights.innerHTML = `
      <div class="case-item">
        <span class="case-label">${t("caseProblem")}</span>
        <p class="case-text">${project.caseStudy.problem}</p>
      </div>
      <div class="case-item">
        <span class="case-label">${t("caseSolution")}</span>
        <p class="case-text">${project.caseStudy.solution}</p>
      </div>
      <div class="case-item">
        <span class="case-label">${t("caseArch")}</span>
        <p class="case-text">${project.caseStudy.architecture}</p>
      </div>
    `;
  } else {
    modalHighlights.innerHTML = "";
  }

  modalTags.innerHTML = project.tags
    .map((tag) => `<span class="chip-tag">${tag}</span>`)
    .join("");

  return true;
}

function openProjectModal(projectId) {
  if (!populateProjectModal(projectId)) return;
  activeModalProjectId = projectId;
  modal.showModal();
}

/* ==========================================================================
   Language Switching (ES / EN) + Dynamic CV File Assignment
   ========================================================================== */
function updateThemeAriaLabel() {
  const isDark = document.documentElement.classList.contains("dark");
  themeToggleBtn.setAttribute(
    "aria-label",
    isDark ? t("themeToLight") : t("themeToDark")
  );
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "es";
  localStorage.setItem("portfolio-lang", currentLang);
  document.documentElement.lang = currentLang;

  /* Document Title & Meta Description */
  document.title = t("pageTitle");
  const metaDesc = document.getElementById("meta-description");
  if (metaDesc) metaDesc.setAttribute("content", t("metaDescription"));

  /* Update Segmented Language Buttons */
  langButtons.forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  /* Swap CV File Links (Spanish vs English PDF) */
  const cvEntry = CV_FILES[currentLang];
  cvLinks.forEach((link) => {
    link.setAttribute("href", cvEntry.path);
    link.setAttribute("download", cvEntry.filename);
  });

  /* Translate Static DOM Nodes */
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key) el.innerHTML = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) el.setAttribute("placeholder", t(key));
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (key) el.setAttribute("aria-label", t(key));
  });

  updateThemeAriaLabel();
  renderProjects(currentFilter);

  if (modal.open && activeModalProjectId) {
    populateProjectModal(activeModalProjectId);
  }

  if (cmdModal.open) {
    renderCommandList(cmdInput.value);
  }
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.lang !== currentLang) {
      applyLanguage(btn.dataset.lang);
    }
  });
});

/* Filter Tabs Events */
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    renderProjects(btn.dataset.filter);
  });
});

/* Click Delegation for Project Detail Buttons */
document.addEventListener("click", (event) => {
  const detailBtn = event.target.closest("[data-project-id]");
  if (!detailBtn) return;
  openProjectModal(detailBtn.dataset.projectId);
});

/* Project Modal Close */
modalCloseBtn.addEventListener("click", () => modal.close());
modalCancelBtn.addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

/* Theme Toggle */
function applyTheme(theme) {
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(theme);
  localStorage.setItem("portfolio-theme", theme);
  updateThemeAriaLabel();
}

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  applyTheme(savedTheme);
}

function toggleTheme() {
  const isDark = document.documentElement.classList.contains("dark");
  applyTheme(isDark ? "light" : "dark");
}

themeToggleBtn.addEventListener("click", toggleTheme);

/* Copy Email Helper */
async function copyEmailToClipboard() {
  const email = "patricio.97m@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    showToast(t("toastEmailCopied"));
  } catch {
    showToast("Email: patricio.97m@gmail.com");
  }
}

copyEmailBtn.addEventListener("click", copyEmailToClipboard);

/* ==========================================================================
   Navbar ScrollSpy (IntersectionObserver)
   ========================================================================== */
const observedSections = ["proyectos", "experiencia", "stack", "contacto"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.dataset.navSection === activeId
            );
          });
        }
      });
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
  );

  observedSections.forEach((sec) => sectionObserver.observe(sec));
}

/* ==========================================================================
   Command Palette (Ctrl+K / ⌘K)
   ========================================================================== */
function getCommandActions() {
  const activeCv = CV_FILES[currentLang];

  const quickActions = [
    {
      group: t("cmdGroupQuick"),
      title: t("cmdDownloadCvTitle"),
      subtitle: activeCv.filename,
      meta: "PDF ↓",
      run: () => {
        const link = document.createElement("a");
        link.href = activeCv.path;
        link.download = activeCv.filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
      },
    },
    {
      group: t("cmdGroupQuick"),
      title: t("cmdSwitchLangTitle"),
      subtitle: t("cmdSwitchLangSub"),
      meta: t("cmdSwitchLangMeta"),
      run: () => applyLanguage(currentLang === "es" ? "en" : "es"),
    },
    {
      group: t("cmdGroupQuick"),
      title: t("cmdCopyEmailTitle"),
      subtitle: "patricio.97m@gmail.com",
      meta: t("cmdCopyMeta"),
      run: () => copyEmailToClipboard(),
    },
    {
      group: t("cmdGroupQuick"),
      title: t("cmdToggleThemeTitle"),
      subtitle: t("cmdToggleThemeSub"),
      meta: t("cmdThemeMeta"),
      run: () => toggleTheme(),
    },
    {
      group: t("cmdGroupNav"),
      title: t("cmdGoExpTitle"),
      subtitle: "UBI AVL, Grava digital, UNLaM",
      meta: t("cmdSectionMeta"),
      run: () => {
        document.getElementById("experiencia")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      group: t("cmdGroupNav"),
      title: t("cmdGoStackTitle"),
      subtitle: t("cmdGoStackSub"),
      meta: t("cmdSectionMeta"),
      run: () => {
        document.getElementById("stack")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      group: t("cmdGroupExternal"),
      title: t("cmdOpenGithubTitle"),
      subtitle: "github.com/patricio97m",
      meta: "GitHub ↗",
      run: () => window.open("https://github.com/patricio97m", "_blank", "noopener"),
    },
    {
      group: t("cmdGroupExternal"),
      title: t("cmdOpenLinkedinTitle"),
      subtitle: "linkedin.com/in/patricio-mir97",
      meta: "LinkedIn ↗",
      run: () => window.open("https://www.linkedin.com/in/patricio-mir97/", "_blank", "noopener"),
    },
  ];

  const projectActions = PROJECTS.map((rawProject) => {
    const project = getLocalizedProject(rawProject);
    return {
      group: t("cmdGroupProjects"),
      title: project.title,
      subtitle: `${project.lang} · ${project.type}`,
      meta: t("cmdOpenProjectMeta"),
      run: () => openProjectModal(project.id),
    };
  });

  return [...quickActions, ...projectActions];
}

function renderCommandList(query = "") {
  const normalized = query.trim().toLowerCase();
  const allActions = getCommandActions();

  currentCmdItems = normalized
    ? allActions.filter(
      (item) =>
        item.title.toLowerCase().includes(normalized) ||
        item.subtitle.toLowerCase().includes(normalized) ||
        item.group.toLowerCase().includes(normalized)
    )
    : allActions;

  cmdSelectedIndex = 0;
  cmdList.innerHTML = "";

  if (currentCmdItems.length === 0) {
    cmdList.innerHTML = `<div class="cmd-empty">${t("cmdEmptyPrefix")} "${query}"</div>`;
    return;
  }

  let lastGroup = "";
  currentCmdItems.forEach((item, index) => {
    if (item.group !== lastGroup) {
      lastGroup = item.group;
      const groupEl = document.createElement("div");
      groupEl.className = "cmd-group-label";
      groupEl.textContent = item.group;
      cmdList.appendChild(groupEl);
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cmd-item${index === cmdSelectedIndex ? " is-selected" : ""}`;
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", index === cmdSelectedIndex ? "true" : "false");
    btn.dataset.cmdIndex = String(index);

    btn.innerHTML = `
      <span class="cmd-item-main">
        <span class="cmd-item-title">${item.title}</span>
        <span class="cmd-item-sub">${item.subtitle}</span>
      </span>
      <span class="cmd-item-meta">${item.meta}</span>
    `;

    btn.addEventListener("click", () => {
      cmdModal.close();
      item.run();
    });

    cmdList.appendChild(btn);
  });
}

function updateCmdSelection(newIndex) {
  if (currentCmdItems.length === 0) return;
  cmdSelectedIndex = (newIndex + currentCmdItems.length) % currentCmdItems.length;
  const optionButtons = cmdList.querySelectorAll(".cmd-item");
  optionButtons.forEach((btn, idx) => {
    const selected = idx === cmdSelectedIndex;
    btn.classList.toggle("is-selected", selected);
    btn.setAttribute("aria-selected", selected ? "true" : "false");
    if (selected) btn.scrollIntoView({ block: "nearest" });
  });
}

function openCommandPalette() {
  cmdInput.value = "";
  renderCommandList("");
  cmdModal.showModal();
  cmdInput.focus();
}

cmdOpenBtn.addEventListener("click", openCommandPalette);

cmdInput.addEventListener("input", (event) => {
  renderCommandList(event.target.value);
});

cmdInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    updateCmdSelection(cmdSelectedIndex + 1);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    updateCmdSelection(cmdSelectedIndex - 1);
  } else if (event.key === "Enter" && currentCmdItems[cmdSelectedIndex]) {
    event.preventDefault();
    const chosen = currentCmdItems[cmdSelectedIndex];
    cmdModal.close();
    chosen.run();
  }
});

cmdModal.addEventListener("click", (event) => {
  if (event.target === cmdModal) cmdModal.close();
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (cmdModal.open) {
      cmdModal.close();
    } else {
      openCommandPalette();
    }
  }
});

/* Initial Boot */
document.getElementById("current-year").textContent = new Date().getFullYear();
updateFilterCounts();
applyLanguage(currentLang);

const themes = [
  {
    id: "tema-01",
    number: "01",
    title: "Fundamentos y evolución de la web",
    description: "Historia, UI/UX, principios de interacción y leyes visuales.",
    activities: [
      {
        id: "tema-01-ejercicio-01",
        number: "01",
        title: "Evolución de la web",
        description: "Línea del tiempo visual de 1989 a la actualidad: de la web de texto a la web con IA.",
        format: "web",
        path: "../evolucion.html",
        filename: "evolucion.html"
      },
      {
        id: "tema-01-ejercicio-02",
        number: "02",
        title: "Glosario de tendencias de diseño web",
        description: "Modo oscuro, responsive, parallax, PWA, WebGL, hero section, CTA y más.",
        format: "pdf",
        path: "../Tema1/Ejercicio%202/Ejercicio%202.pdf",
        filename: "Ejercicio 2.pdf"
      },
      {
        id: "tema-01-ejercicio-03",
        number: "03",
        title: "Interfaz, UI y UX",
        description: "Definición de los tres conceptos con ejemplos de Instagram.",
        format: "pdf",
        path: "../Tema1/Ejercicio%203/Ejercicio%203.pdf",
        filename: "Ejercicio 3.pdf"
      },
      {
        id: "tema-01-ejercicio-04",
        number: "04",
        title: "Principios del diseño interactivo",
        description: "Visibilidad, feedback, consistencia, affordance, mapeo, restricciones y más.",
        format: "pdf",
        path: "../Tema1/Ejercicio%204/Ejercicio%204.pdf",
        filename: "Ejercicio 4.pdf"
      },
      {
        id: "tema-01-ejercicio-05",
        number: "05",
        title: "Leyes visuales aplicadas a la web",
        description: "Contraste, jerarquización, cierre y simetría con ejemplos prácticos.",
        format: "pdf",
        path: "../Tema1/Ejercicio%205/Ejercicio%205.pdf",
        filename: "Ejercicio 5.pdf"
      }
    ]
  },
  {
    id: "tema-02",
    number: "02",
    title: "Estructura de interfaces",
    description: "Composición, navegación y elementos de interfaz.",
    activities: [
      {
        id: "tema-02-ejercicio-01",
        number: "01",
        title: "Componentes estructurales de HTML5",
        description: "Header, nav, main, article, section, aside y footer con ejemplos reales.",
        format: "pdf",
        path: "../Tema2/Ejercicio%201/Ejercicio%201.pdf",
        filename: "Ejercicio 1.pdf"
      },
      {
        id: "tema-02-ejercicio-02",
        number: "02",
        title: "Estructura de una tienda web",
        description: "Cabecera, barra lateral, navegación y pie de página.",
        format: "web",
        path: "../Tema2/Ejercicio%202/Ejercicio%202.html",
        filename: "Ejercicio 2.html"
      },
      {
        id: "tema-02-ejercicio-03",
        number: "03",
        title: "Análisis de elementos de interfaz",
        description: "Lectura conceptual, visual, relacional y práctica de cada bloque.",
        format: "web",
        path: "../Tema2/Ejercicio%203/Ejercicio%203.html",
        filename: "Ejercicio 3.html"
      }
    ]
  },
  {
    id: "tema-03",
    number: "03",
    title: "Arquitectura y prototipado",
    description: "Mapas de navegación y fases de diseño, del boceto al prototipo.",
    activities: [
      {
        id: "tema-03-ejercicio-01",
        number: "01",
        title: "Sitio multipágina con navegación",
        description: "Inicio, acerca de, contacto, mapa del sitio y diagrama de navegación.",
        format: "web",
        path: "../Tema3/Ejercicio1/index.html",
        filename: "index.html"
      },
      {
        id: "tema-03-ejercicio-02",
        number: "02",
        title: "Restaurante La Sierra (Ubrique)",
        description: "Del mapa de navegación al prototipo: sketch, wireframe, mockup e interacción.",
        format: "web",
        path: "../Tema3/Ejercicio2/Ejercicio%202%20%C2%B7%20Restaurante%20La%20Sierra%20(Ubrique).html",
        filename: "Ejercicio 2 · Restaurante La Sierra (Ubrique).html"
      }
    ]
  },
  {
    id: "tema-04",
    number: "04",
    title: "Guías de estilo",
    description: "Color, contraste, tipografía y coherencia visual.",
    activities: [
      {
        id: "tema-04-ejercicio-01",
        number: "01",
        title: "Cazadores de inconsistencias UI",
        description: "Cuatro errores de una web mal diseñada y cómo una guía de estilo los habría evitado.",
        format: "pdf",
        path: "../Tema4/Ejercicio%201.pdf",
        filename: "Ejercicio 1.pdf"
      },
      {
        id: "tema-04-ejercicio-02",
        number: "02",
        title: "Análisis de color y contraste (Apple)",
        description: "Reparto 60-30-10, códigos HEX y comprobación de contraste WCAG.",
        format: "pdf",
        path: "../Tema4/Ejercicio%202.pdf",
        filename: "Ejercicio 2.pdf"
      },
      {
        id: "tema-04-ejercicio-03",
        number: "03",
        title: "Dos tipografías para el mismo titular",
        description: "Montserrat (sans-serif) frente a Playfair Display (serif) y qué transmite cada una.",
        format: "pdf",
        path: "../Tema4/Ejercicio%203.pdf",
        filename: "Ejercicio 3.pdf"
      }
    ]
  },
  {
    id: "tema-05",
    number: "05",
    title: "Modelos de diseño de layout",
    description: "Ancho fijo, líquido, adaptativo y responsivo.",
    activities: [
      {
        id: "tema-05-ejercicio-03a",
        number: "03a",
        title: "Diseño fijo",
        description: "Ancho de 960 px siempre, sin importar la ventana.",
        format: "web",
        path: "../Tema5/Ejercicio3/1_fijo.html",
        filename: "1_fijo.html"
      },
      {
        id: "tema-05-ejercicio-03b",
        number: "03b",
        title: "Diseño líquido",
        description: "Ancho en porcentajes: se estira y se encoge con la ventana.",
        format: "web",
        path: "../Tema5/Ejercicio3/2_liquido.html",
        filename: "2_liquido.html"
      },
      {
        id: "tema-05-ejercicio-03c",
        number: "03c",
        title: "Diseño adaptativo",
        description: "Tres anchos fijos (móvil, tablet y escritorio) según breakpoints.",
        format: "web",
        path: "../Tema5/Ejercicio3/3_adaptativo.html",
        filename: "3_adaptativo.html"
      },
      {
        id: "tema-05-ejercicio-03d",
        number: "03d",
        title: "Diseño responsivo",
        description: "Rejilla fluida con media queries e imágenes flexibles.",
        format: "web",
        path: "../Tema5/Ejercicio3/4_responsivo.html",
        filename: "4_responsivo.html"
      },
      {
        id: "tema-05-ejercicio-04",
        number: "04",
        title: "Página de ancho fijo (800 px)",
        description: "Página centrada con un ancho fijo de 800 píxeles.",
        format: "web",
        path: "../Tema5/Ejercicio4/ejercicio4_fijo.html",
        filename: "ejercicio4_fijo.html"
      },
      {
        id: "tema-05-ejercicio-05",
        number: "05",
        title: "Página de ancho variable",
        description: "La misma página con ancho en porcentaje y comparación con la fija.",
        format: "web",
        path: "../Tema5/Ejercicio5/ejercicio5_variable.html",
        filename: "ejercicio5_variable.html"
      },
      {
        id: "tema-05-ejercicio-06",
        number: "06",
        title: "Plantilla HTML con iframe",
        description: "Plantilla común para inicio, contactos y noticias, con un iframe en la zona principal.",
        format: "web",
        path: "../Tema5/Ejercicio6/index.html",
        filename: "index.html"
      },
      {
        id: "tema-05-ejercicio-06b",
        number: "06b",
        title: "Frames, iframes y plantillas",
        description: "Diferencias entre frame e iframe, ventajas de una plantilla y riesgos de seguridad.",
        format: "txt",
        path: "../Tema5/Ejercicio6/Enunciado.txt",
        filename: "Enunciado.txt"
      },
      {
        id: "tema-05-ejercicio-07",
        number: "07",
        title: "Gestores de contenido (CMS)",
        description: "Qué es un CMS, cuándo usarlo y comparativa: WordPress, Joomla, Drupal, PrestaShop y Shopify.",
        format: "txt",
        path: "../Tema5/Ejercicio7/Ejercicio7.txt",
        filename: "Ejercicio7.txt"
      }
    ]
  },
  {
    id: "tema-06",
    number: "06",
    title: "Hojas de estilo CSS",
    description: "Estilos en línea, internos y externos, temas y cascada.",
    activities: [
      {
        id: "tema-06-ejercicio-01a",
        number: "01a",
        title: "Estilos en línea",
        description: "Página de un centro educativo con el estilo escrito en cada etiqueta.",
        format: "web",
        path: "../Tema6/Ejercicio1/apartado%201/index.html",
        filename: "index.html"
      },
      {
        id: "tema-06-ejercicio-01b",
        number: "01b",
        title: "Estilos internos",
        description: "La misma página con los estilos reunidos en la etiqueta style del head.",
        format: "web",
        path: "../Tema6/Ejercicio1/apartado%202/index.html",
        filename: "index.html"
      },
      {
        id: "tema-06-ejercicio-01c",
        number: "01c",
        title: "En línea frente a interno",
        description: "Comparación de ambas soluciones y por qué usar una hoja externa en un proyecto real.",
        format: "txt",
        path: "../Tema6/Ejercicio1/apartado%203.txt",
        filename: "apartado 3.txt"
      },
      {
        id: "tema-06-ejercicio-02",
        number: "02",
        title: "Tema claro y tema oscuro",
        description: "Dos hojas de estilo externas (claro.css y oscuro.css) para la misma página.",
        format: "web",
        path: "../Tema6/Ejercicio2/index.html",
        filename: "index.html"
      },
      {
        id: "tema-06-ejercicio-03",
        number: "03",
        title: "¿Qué estilo prevalece?",
        description: "Cascada entre hoja externa, estilos internos y estilos en línea.",
        format: "txt",
        path: "../Tema6/Ejercicio3/Ejercicio.txt",
        filename: "Ejercicio.txt"
      }
    ]
  },
  {
    id: "tema-07",
    number: "07",
    title: "Selectores, especificidad y BEM",
    description: "Selectores CSS, clases e IDs, especificidad y metodología BEM.",
    activities: [
      {
        id: "tema-07-ejercicio-01",
        number: "01",
        title: "Identificación de selectores",
        description: "Selectores de etiqueta, ID, clase, descendiente, primer hijo y clases combinadas.",
        format: "web",
        path: "../Tema7/Ejercicio1/index.html",
        filename: "index.html"
      },
      {
        id: "tema-07-ejercicio-02",
        number: "02",
        title: "¿Qué selecciona cada selector?",
        description: "Descendiente, hijo directo, hermano adyacente, hermanos generales y clase.",
        format: "txt",
        path: "../Tema7/Ejercicio2/Ejercicio2.txt",
        filename: "Ejercicio2.txt"
      },
      {
        id: "tema-07-ejercicio-03",
        number: "03",
        title: "Tienda online con clases e IDs",
        description: "Encabezado con ID, tarjetas de producto, botones, oferta y clase modificadora.",
        format: "web",
        path: "../Tema7/Ejercicio3/index.html",
        filename: "index.html"
      },
      {
        id: "tema-07-ejercicio-04",
        number: "04",
        title: "El conflicto de especificidad",
        description: "Qué regla gana y por qué: IDs, clases, etiquetas y orden en la hoja.",
        format: "txt",
        path: "../Tema7/Ejercicio4/Ejercicio4.txt",
        filename: "Ejercicio4.txt"
      },
      {
        id: "tema-07-ejercicio-05",
        number: "05",
        title: "Refactorización con BEM",
        description: "Tarjeta de producto renombrada con bloque, elementos y modificador.",
        format: "web",
        path: "../Tema7/Ejercicio5/index.html",
        filename: "index.html"
      },
      {
        id: "tema-07-ejercicio-05b",
        number: "05b",
        title: "Explicación de la refactorización BEM",
        description: "Bloque, elementos (__) y modificadores (--) paso a paso.",
        format: "txt",
        path: "../Tema7/Ejercicio5/Ejercicio5.txt",
        filename: "Ejercicio5.txt"
      }
    ]
  },
  {
    id: "tema-08",
    number: "08",
    title: "Estilo visual y maquetación con CSS",
    description: "Tipografía, color, modelo de cajas, posicionamiento, formularios y depuración.",
    activities: [
      {
        id: "tema-08-ejercicio-01",
        number: "01",
        title: "Identidad visual",
        description: "Tipografía, tamaños, paleta de colores, gradiente de fondo, alineación y espaciado.",
        format: "web",
        path: "../tema8/Ejercicio1/index.html",
        filename: "index.html"
      },
      {
        id: "tema-08-ejercicio-02",
        number: "02",
        title: "Laboratorio del modelo de cajas",
        description: "Tarjetas con content-box y border-box para comparar padding, borde y margen.",
        format: "web",
        path: "../tema8/Ejercicio2/index.html",
        filename: "index.html"
      },
      {
        id: "tema-08-ejercicio-03",
        number: "03",
        title: "Posicionamiento",
        description: "Tarjeta de producto con etiqueta en una esquina y elementos superpuestos.",
        format: "web",
        path: "../tema8/Ejercicio3/index.html",
        filename: "index.html"
      },
      {
        id: "tema-08-ejercicio-04",
        number: "04",
        title: "Menú y formulario",
        description: "Menú horizontal con una lista y formulario de contacto con estados de botón.",
        format: "web",
        path: "../tema8/Ejercicio4/index.html",
        filename: "index.html"
      },
      {
        id: "tema-08-ejercicio-05",
        number: "05",
        title: "Auditoría de una hoja de estilos",
        description: "Página de servicios corregida: variables, box-sizing y cascada.",
        format: "web",
        path: "../tema8/Ejercicio5/index.html",
        filename: "index.html"
      },
      {
        id: "tema-08-ejercicio-05b",
        number: "05b",
        title: "Informe de errores y correcciones",
        description: "Inspección con F12, var() mal escrito, content-box, reglas duplicadas y validación W3C.",
        format: "txt",
        path: "../tema8/Ejercicio5/Ejercicio5.txt",
        filename: "Ejercicio5.txt"
      }
    ]
  }
];

const themeList = document.querySelector("#theme-list");
const themeIndex = document.querySelector("#theme-index");
const searchInput = document.querySelector("#activity-search");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#activity-dialog");
const frame = document.querySelector("#activity-frame");
const codeSource = document.querySelector("#code-source");
const codeTab = document.querySelector("#code-tab");
const previewPanel = document.querySelector("#preview-panel");
const codePanel = document.querySelector("#code-panel");
const documentNotice = document.querySelector("#document-notice");
const toast = document.querySelector("#toast");
let selectedActivity = null;
let activeFilter = "all";
let toastTimer;

const allActivities = themes.flatMap(theme => theme.activities.map(activity => ({ ...activity, theme })));

function renderCatalog() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  const matchingThemes = themes.map(theme => ({
    ...theme,
    activities: theme.activities.filter(activity => {
      const matchesFormat = activeFilter === "all" || activity.format === activeFilter;
      const searchable = `${theme.title} ${activity.title} ${activity.description} ${activity.number}`.toLocaleLowerCase("es");
      return matchesFormat && searchable.includes(query);
    })
  })).filter(theme => theme.activities.length > 0);

  themeIndex.innerHTML = matchingThemes.map(theme =>
    `<a href="#${theme.id}">TEMA ${theme.number} <span aria-hidden="true">↘</span></a>`
  ).join("");

  themeList.innerHTML = matchingThemes.map(theme => `
    <section class="theme-section" id="${theme.id}" aria-labelledby="heading-${theme.id}">
      <div class="theme-section-heading">
        <span class="theme-number">TEMA ${theme.number}</span>
        <h3 id="heading-${theme.id}">${theme.title}</h3>
        <span class="theme-description">${theme.description}</span>
      </div>
      ${theme.activities.map(activity => `
        <article class="activity-row">
          <span class="activity-number">${theme.number}.${activity.number}</span>
          <span>
            <span class="activity-name">${activity.title}</span>
            <span class="activity-description">${activity.description}</span>
          </span>
          <span class="format-tag ${activity.format}">${activity.format.toUpperCase()}</span>
          <button class="activity-open" type="button" data-activity="${activity.id}">Ver actividad</button>
          <span class="activity-arrow" aria-hidden="true">↗</span>
        </article>
      `).join("")}
    </section>
  `).join("");

  emptyState.hidden = matchingThemes.length > 0;
  themeList.hidden = matchingThemes.length === 0;
  themeIndex.hidden = matchingThemes.length === 0;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

function setDialogView(view) {
  const isCode = view === "code" && selectedActivity?.format === "web";
  previewPanel.hidden = isCode;
  codePanel.hidden = !isCode;
  const format = selectedActivity?.format;
  documentNotice.hidden = isCode || !["pdf", "txt"].includes(format);
  documentNotice.textContent = format === "txt"
    ? "Esta entrega es un documento de texto con las respuestas. Puedes leerlo aquí o descargar el archivo original."
    : "Esta entrega es un documento PDF. Puedes consultarlo aquí o descargar el archivo original.";
  document.querySelectorAll(".dialog-tab").forEach(tab => {
    const active = tab.dataset.view === (isCode ? "code" : "preview");
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  if (isCode) loadCode();
}

function openActivity(activity) {
  selectedActivity = activity;
  document.querySelector("#dialog-kicker").textContent = `TEMA ${activity.theme.number} · ACTIVIDAD ${activity.number} · ${activity.format.toUpperCase()}`;
  document.querySelector("#dialog-title").textContent = activity.title;
  document.querySelector("#open-original").href = activity.path;
  document.querySelector("#download-original").href = activity.path;
  document.querySelector("#download-original").download = activity.filename;
  frame.src = activity.path;
  codeTab.hidden = activity.format !== "web";
  document.querySelector("#download-code").hidden = activity.format !== "web";
  codeSource.value = "";
  document.querySelector("#code-filename").textContent = activity.filename;
  setDialogView("preview");
  dialog.showModal();
  syncHash(activity);
}

async function loadCode() {
  if (!selectedActivity || selectedActivity.format !== "web") return;
  if (codeSource.value) return;
  codeSource.value = "Cargando código fuente...";
  try {
    const response = await fetch(selectedActivity.path);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    codeSource.value = await response.text();
    document.querySelector("#code-help").textContent = "Código fuente de la actividad original.";
  } catch {
    codeSource.value = "";
    document.querySelector("#code-help").textContent = "Para copiar el código fuente, abre este portfolio desde un servidor local (por ejemplo, Live Server). La vista previa y la descarga del archivo original siguen disponibles.";
    showToast("El navegador no permite leer el código al abrirlo como archivo local.");
  }
}

async function copyCode() {
  await loadCode();
  if (!codeSource.value || codeSource.value === "Cargando código fuente...") return;
  try {
    await navigator.clipboard.writeText(codeSource.value);
  } catch {
    codeSource.focus();
    codeSource.select();
    const copied = document.execCommand("copy");
    if (!copied) {
      showToast("Selecciona el código y cópialo con Ctrl+C.");
      return;
    }
  }
  showToast("Código copiado al portapapeles.");
}

async function downloadCode() {
  await loadCode();
  if (!codeSource.value || codeSource.value === "Cargando código fuente...") return;
  const blob = new Blob([codeSource.value], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = selectedActivity.filename;
  link.click();
  URL.revokeObjectURL(url);
}

themeList.addEventListener("click", event => {
  const button = event.target.closest("[data-activity]");
  if (!button) return;
  const activity = allActivities.find(item => item.id === button.dataset.activity);
  if (activity) openActivity(activity);
});

searchInput.addEventListener("input", renderCatalog);
document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach(filter => {
      const active = filter === button;
      filter.classList.toggle("is-active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    renderCatalog();
  });
});

document.querySelectorAll(".dialog-tab").forEach(tab => {
  tab.addEventListener("click", () => setDialogView(tab.dataset.view));
});
document.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => { frame.src = "about:blank"; syncHash(null); });
document.querySelector("#copy-code").addEventListener("click", copyCode);
document.querySelector("#download-code").addEventListener("click", downloadCode);

document.addEventListener("keydown", event => {
  if (event.key === "/" && !dialog.open && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

function updateCounters() {
  const pad = n => String(n).padStart(2, "0");
  const count = format => allActivities.filter(a => format === "all" || a.format === format).length;
  const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = pad(value); };
  set("activity-total", count("all"));
  set("theme-total", themes.length);
  set("web-total", count("web"));
  set("art-total", count("all"));
  document.querySelectorAll(".filter-button").forEach(button => {
    const badge = button.querySelector("span");
    if (badge) badge.textContent = pad(count(button.dataset.filter));
  });
}

function syncHash(activity) {
  const url = activity ? `#${activity.id}` : window.location.pathname + window.location.search;
  history.replaceState(null, "", url);
}

function openFromHash() {
  const activity = allActivities.find(item => `#${item.id}` === window.location.hash);
  if (activity) openActivity(activity);
}

updateCounters();
renderCatalog();
openFromHash();

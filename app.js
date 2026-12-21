(function () {
  "use strict";

  const STORAGE_KEY = "holamundo-visited-v1";
  const $ = (sel) => document.querySelector(sel);

  const langListEl = $("#langList");
  const contentEl = $("#content");
  const searchEl = $("#search");
  const noResultsEl = $("#noResults");
  const toastEl = $("#toast");

  let currentId = null;
  let visited = loadVisited();
  let toastTimer = null;

  /* ---------- Utilidades ---------- */
  function loadVisited() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveVisited() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(visited)));
    } catch (e) { /* almacenamiento no disponible */ }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function showToast(text) {
    toastEl.textContent = text;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
  }

  const COMMENT_PREFIXES = ["#", "//", "--", "%", "<!--", "/*", "*"];

  // Resaltado sencillo y seguro: escapa el HTML y colorea cadenas, comentarios, palabras clave y números.
  const KEYWORDS = /\b(public|class|static|void|int|return|const|let|var|function|import|from|package|func|fn|use|using|echo|print|println|puts|disp|cat|def|defmodule|defp|do|end|object|extends|main|local|string|SELECT|AS|Write-Host|section|global|mov|xor|syscall|include|std|int|String|str|if|else|for|while|new|true|false|null|None|True|False)\b/g;

  function highlightLine(text, isComment, isBlank) {
    if (isBlank) return "";
    const escaped = escapeHtml(text);

    if (isComment) {
      return '<span class="tok-com">' + escaped + "</span>";
    }

    // Detecta comentarios al final o al inicio de la línea (fuera de cadenas).
    let codePart = escaped;
    let commentPart = "";
    const trimmed = text.trimStart();

    // Comentario de fin de línea: busca // o # o -- fuera de comillas.
    let inQuote = null;
    let cut = -1;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQuote) {
        if (ch === "\\" && i + 1 < text.length) { i++; continue; }
        if (ch === inQuote) inQuote = null;
      } else {
        if (ch === '"' || ch === "'" || ch === "`") { inQuote = ch; continue; }
        if (ch === "/" && text[i + 1] === "/") { cut = i; break; }
        if (ch === "-" && text[i + 1] === "-") { cut = i; break; }
        if (ch === "#" && !text.startsWith("#!", i)) { cut = i; break; }
      }
    }

    if (cut >= 0) {
      codePart = escapeHtml(text.slice(0, cut));
      commentPart = '<span class="tok-com">' + escapeHtml(text.slice(cut)) + "</span>";
    }

    // Colorea cadenas dentro de la parte de código (protegida del reemplazo de palabras clave).
    const tokens = [];
    let result = "";
    let i = 0;
    const src = codePart;
    while (i < src.length) {
      const ch = src[i];
      if (ch === "&" && src.startsWith("&quot;", i)) {
        // Cadena que empezó con comilla doble escapada
        const end = src.indexOf("&quot;", i + 6);
        if (end !== -1) {
          tokens.push('<span class="tok-str">' + src.slice(i, end + 6) + "</span>");
          result += "\u0000" + (tokens.length - 1) + "\u0000";
          i = end + 6;
          continue;
        }
      }
      if (ch === "'" || ch === "`") {
        const end = src.indexOf(ch, i + 1);
        if (end !== -1) {
          tokens.push('<span class="tok-str">' + src.slice(i, end + 1) + "</span>");
          result += "\u0000" + (tokens.length - 1) + "\u0000";
          i = end + 1;
          continue;
        }
      }
      result += ch;
      i++;
    }

    // Números y palabras clave sobre el texto sin cadenas.
    result = result.replace(/\b\d+(\.\d+)?\b/g, (m) => '<span class="tok-num">' + m + "</span>");
    result = result.replace(KEYWORDS, (m) => '<span class="tok-kw">' + m + "</span>");

    // Restaura las cadenas.
    result = result.replace(/\u0000(\d+)\u0000/g, (_, idx) => tokens[Number(idx)] || "");

    return result + commentPart;
  }

  function isCommentLine(text) {
    const t = text.trim();
    if (!t) return false;
    return t.startsWith("#") || t.startsWith("//") || t.startsWith("--") || t.startsWith("%") || t.startsWith("<!--") || t.startsWith("/*") || t.startsWith("*");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/"/g, "&quot;");
  }

  /* ---------- Sidebar ---------- */
  function renderSidebar(filter) {
    const q = (filter || "").trim().toLowerCase();
    const list = LANGUAGES.filter((l) => {
      if (!q) return true;
      return l.name.toLowerCase().includes(q) || l.category.toLowerCase().includes(q) || l.id.includes(q);
    });

    langListEl.innerHTML = list
      .map((l) => {
        const cls = "lang-item" + (l.id === currentId ? " active" : "") + (visited.has(l.id) ? " visited" : "");
        return (
          '<button type="button" role="option" aria-selected="' + (l.id === currentId) + '" class="' + cls + '" data-id="' + l.id + '" style="--accent:' + l.color + '">' +
          '<span class="emoji">' + l.emoji + "</span>" +
          '<span class="name">' + escapeHtml(l.name) + "</span>" +
          '<span class="visited" aria-hidden="true"></span>' +
          "</button>"
        );
      })
      .join("");

    noResultsEl.hidden = list.length > 0;
  }

  function centerActiveInList() {
    if (!window.matchMedia("(max-width: 900px)").matches) return;
    const active = langListEl.querySelector(".lang-item.active");
    if (!active) return;
    const listRect = langListEl.getBoundingClientRect();
    const itemRect = active.getBoundingClientRect();
    const delta = itemRect.left - listRect.left - (listRect.width - itemRect.width) / 2;
    if (Math.abs(delta) > 4) langListEl.scrollBy({ left: delta, behavior: "smooth" });
  }

  function updateProgress() {
    $("#progressText").textContent = visited.size + " / " + LANGUAGES.length + " explorados";
  }

  /* ---------- Contenido principal ---------- */
  function renderLanguage(lang) {
    const idx = LANGUAGES.findIndex((l) => l.id === lang.id);
    const prev = LANGUAGES[(idx - 1 + LANGUAGES.length) % LANGUAGES.length];
    const next = LANGUAGES[(idx + 1) % LANGUAGES.length];

    const codeLinesHtml = lang.lines
      .map((line, i) => {
        const blank = line.t.trim() === "";
        const comment = line.c || isCommentLine(line.t);
        const classes = "code-line" + (blank ? " is-blank" : "") + (comment ? " is-comment" : "");
        return (
          '<div class="' + classes + '" data-line="' + (i + 1) + '" role="button" tabindex="0" aria-expanded="false" aria-label="Explicación de la línea ' + (i + 1) + '">' +
          '<span class="line-num">' + (i + 1) + "</span>" +
          '<div class="line-content"><code>' + (blank ? "&nbsp;" : highlightLine(line.t, comment, blank)) + "</code></div>" +
          '<div class="line-note"><span class="note-badge">Línea ' + (i + 1) + "</span>" + escapeHtml(line.n) + "</div>" +
          "</div>"
        );
      })
      .join("");

    const totalLines = lang.lines.length;

    contentEl.innerHTML =
      '<article class="lang-header" style="--accent:' + lang.color + '">' +
        '<div class="lang-header-top">' +
          '<div class="lang-emoji" aria-hidden="true">' + lang.emoji + "</div>" +
          '<div class="lang-info">' +
            '<h1 class="lang-title">Hola Mundo en ' + escapeHtml(lang.name) + "</h1>" +
            '<div class="lang-tags">' +
              '<span class="tag accent">' + escapeHtml(lang.category) + "</span>" +
              '<span class="tag">Dificultad: ' + escapeHtml(lang.difficulty) + "</span>" +
              '<span class="tag">Desde ' + lang.year + "</span>" +
              '<span class="tag">' + totalLines + " líneas</span>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<p class="lang-desc">' + escapeHtml(lang.desc) + "</p>" +
        '<div class="run-box"><span class="label">Cómo ejecutarlo</span><span>' + escapeHtml(lang.run) + "</span></div>" +
      "</article>" +

      '<section class="code-card" style="--accent:' + lang.color + '">' +
        '<div class="code-toolbar">' +
          '<div class="code-toolbar-left"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span>' + escapeHtml(lang.file) + "</span></div>" +
          '<div class="code-toolbar-actions">' +
            '<button type="button" class="btn" id="toggleAllBtn">' +
              '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
              "Ver todas las explicaciones" +
            "</button>" +
            '<button type="button" class="btn primary" id="copyBtn">' +
              '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 15V5a2 2 0 012-2h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
              "Copiar código" +
            "</button>" +
          "</div>" +
        "</div>" +
        '<div class="code-lines" id="codeLines">' + codeLinesHtml + "</div>" +
      "</section>" +

      '<div class="info-grid">' +
        '<div class="info-card">' +
          "<h3>💡 Consejo clave</h3>" +
          "<p>" + escapeHtml(lang.tip) + "</p>" +
        "</div>" +
        '<div class="info-card">' +
          "<h3>🧪 Cómo funciona</h3>" +
          "<p>Pulsa cualquier línea del código para leer su explicación. Vuelve a pulsarla para cerrarla. Usa el botón <strong>Ver todas las explicaciones</strong> para abrirlas de una vez.</p>" +
        "</div>" +
      "</div>" +

      '<nav class="lang-nav" aria-label="Navegar entre lenguajes">' +
        '<button type="button" class="btn" id="prevBtn" title="' + escapeAttr(prev.name) + '">← ' + escapeHtml(prev.name) + "</button>" +
        '<button type="button" class="btn" id="nextBtn" title="' + escapeAttr(next.name) + '">' + escapeHtml(next.name) + " →</button>" +
      "</nav>";

    // Eventos del código
    const codeLinesEl = $("#codeLines");
    codeLinesEl.addEventListener("click", (ev) => {
      const row = ev.target.closest(".code-line");
      if (row) toggleLine(row);
    });
    codeLinesEl.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        const row = ev.target.closest(".code-line");
        if (row) {
          ev.preventDefault();
          toggleLine(row);
        }
      }
    });

    // Abrir la primera línea con explicación por defecto (salvo línea en blanco)
    const first = codeLinesEl.querySelector(".code-line:not(.is-blank)");
    if (first) setLineOpen(first, true);

    // Botón: abrir / cerrar todas
    const toggleAllBtn = $("#toggleAllBtn");
    toggleAllBtn.addEventListener("click", () => {
      const rows = Array.from(codeLinesEl.querySelectorAll(".code-line"));
      const allOpen = rows.every((r) => r.classList.contains("open"));
      rows.forEach((r) => setLineOpen(r, !allOpen));
      toggleAllBtn.lastChild.textContent = allOpen ? "Ver todas las explicaciones" : "Cerrar todas las explicaciones";
    });

    // Botón: copiar código
    $("#copyBtn").addEventListener("click", () => {
      const code = lang.lines.map((l) => l.t).join("\n");
      copyText(code).then(() => showToast("Código copiado al portapapeles"));
    });

    $("#prevBtn").addEventListener("click", () => selectLanguage(prev.id));
    $("#nextBtn").addEventListener("click", () => selectLanguage(next.id));
  }

  function setLineOpen(row, open) {
    row.classList.toggle("open", open);
    row.setAttribute("aria-expanded", String(open));
  }

  function toggleLine(row) {
    setLineOpen(row, !row.classList.contains("open"));
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* ignorar */ }
    document.body.removeChild(ta);
  }

  /* ---------- Selección de lenguaje ---------- */
  function selectLanguage(id) {
    const lang = LANGUAGES.find((l) => l.id === id) || LANGUAGES[0];
    currentId = lang.id;

    if (window.location.hash !== "#" + lang.id) {
      history.replaceState(null, "", "#" + lang.id);
    }

    visited.add(lang.id);
    saveVisited();

    renderSidebar(searchEl.value);
    centerActiveInList();
    renderLanguage(lang);
    updateProgress();

    // En móvil, sube hasta el contenido al elegir otro lenguaje
    if (window.matchMedia("(max-width: 900px)").matches) {
      contentEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ---------- Eventos globales ---------- */
  langListEl.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".lang-item");
    if (btn) selectLanguage(btn.dataset.id);
  });

  searchEl.addEventListener("input", () => renderSidebar(searchEl.value));

  $("#brandLink").addEventListener("click", (ev) => {
    ev.preventDefault();
    searchEl.value = "";
    renderSidebar("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("hashchange", () => {
    const id = window.location.hash.replace("#", "");
    if (id && id !== currentId && LANGUAGES.some((l) => l.id === id)) {
      selectLanguage(id);
    }
  });

  // Atajos de teclado: flechas izquierda / derecha cambian de lenguaje
  document.addEventListener("keydown", (ev) => {
    if (ev.target === searchEl) return;
    if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
    if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    const idx = LANGUAGES.findIndex((l) => l.id === currentId);
    if (idx === -1) return;
    const nextIdx = ev.key === "ArrowRight"
      ? (idx + 1) % LANGUAGES.length
      : (idx - 1 + LANGUAGES.length) % LANGUAGES.length;
    selectLanguage(LANGUAGES[nextIdx].id);
  });

  /* ---------- Inicio ---------- */
  function init() {
    $("#statLangs").textContent = LANGUAGES.length;
    const totalLines = LANGUAGES.reduce((acc, l) => acc + l.lines.length, 0);
    $("#statLines").textContent = totalLines;
    updateProgress();

    const hashId = window.location.hash.replace("#", "");
    const initial = LANGUAGES.some((l) => l.id === hashId) ? hashId : LANGUAGES[0].id;
    selectLanguage(initial);
  }

  init();
})();

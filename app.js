// ===============
// UTILIDADES
// ===============
function $(selector) {
  return document.querySelector(selector);
}

function createEl(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === "class") el.className = v;
    else if (k === "text") el.textContent = v;
    else el.setAttribute(k, v);
  });
  children.forEach((child) => el.appendChild(child));
  return el;
}

// ===============
// TABS
// ===============
function setupTabs() {
  const buttons = document.querySelectorAll(".tab-button");
  const contents = document.querySelectorAll(".tab-content");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      buttons.forEach((b) => b.classList.remove("active"));
      contents.forEach((c) => c.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(`tab-${tab}`).classList.add("active");
    });
  });

  // Links que saltan de un panel a otro
  document.querySelectorAll("[data-tab-jump]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.dataset.tabJump;
      const btn = document.querySelector(`.tab-button[data-tab="${target}"]`);
      if (btn) btn.click();
    });
  });
}

// ===============
// CARGAR SISTEMAS EN SELECT
// ===============
function setupSystemSelect() {
  const select = $("#system-select");
  BM_SYSTEMS.forEach((sys) => {
    const opt = createEl("option", { value: sys.id, text: sys.name });
    select.appendChild(opt);
  });

  select.addEventListener("change", () => {
    const sysId = select.value;
    const infoDiv = $("#system-info");
    if (!sysId) {
      infoDiv.innerHTML = "";
      return;
    }
    const sys = BM_SYSTEMS.find((s) => s.id === sysId);
    if (!sys) return;
    const relatedPairs = BM_PAIRS.filter((p) =>
      p.systems.includes(sysId)
    ).map((p) => p.name);

    infoDiv.innerHTML = `
      <p>${sys.description}</p>
      <p><strong>Pares asociados (demo):</strong></p>
      <ul>${relatedPairs.map((n) => `<li>${n}</li>`).join("")}</ul>
      <p class="tiny">
        La relación entre sistemas y pares se muestra solo con fines educativos.
      </p>
    `;
  });
}

// ===============
// BUSCAR POR ENFERMEDAD
// ===============
function setupDiseaseSearch() {
  $("#btn-search-disease").addEventListener("click", () => {
    const term = $("#search-disease").value.trim().toLowerCase();
    const container = $("#disease-results");
    if (!term) {
      container.innerHTML = "<p>Escribe el nombre de una enfermedad o condición.</p>";
      return;
    }

    const matches = BM_DISEASES.filter((d) =>
      d.name.toLowerCase().includes(term)
    );

    if (matches.length === 0) {
      container.innerHTML = "<p>No se encontraron resultados en este demo.</p>";
      return;
    }

    container.innerHTML = matches
      .map((d) => {
        const pairs = BM_PAIRS.filter((p) => d.relatedPairs.includes(p.id));
        return `
          <div class="card">
            <h4>${d.name}</h4>
            <p>${d.description}</p>
            <p><strong>Sistemas implicados:</strong> ${d.systems.join(", ")}</p>
            <p><strong>Pares relacionados (enfoque biomagnetismo):</strong></p>
            <ul>${pairs.map((p) => `<li>${p.name}</li>`).join("")}</ul>
            <p class="tiny">
              Esta relación corresponde a la visión del biomagnetismo y no sustituye orientación médica.
            </p>
          </div>
        `;
      })
      .join("");
  });
}

// ===============
// BUSCAR POR SÍNTOMA
// ===============
function setupSymptomSearch() {
  $("#btn-search-symptom").addEventListener("click", () => {
    const term = $("#search-symptom").value.trim().toLowerCase();
    const container = $("#symptom-results");
    if (!term) {
      container.innerHTML = "<p>Escribe un síntoma para buscar.</p>";
      return;
    }

    const matches = BM_SYMPTOMS.filter((s) =>
      s.name.toLowerCase().includes(term)
    );

    if (matches.length === 0) {
      container.innerHTML = "<p>No se encontraron resultados en este demo.</p>";
      return;
    }

    container.innerHTML = matches
      .map((s) => {
        const pairs = BM_PAIRS.filter((p) => s.relatedPairs.includes(p.id));
        return `
          <div class="card">
            <h4>${s.name}</h4>
            <p>${s.description}</p>
            <p><strong>Pares que se utilizan en biomagnetismo (demo):</strong></p>
            <ul>${pairs.map((p) => `<li>${p.name}</li>`).join("")}</ul>
            <p class="tiny">
              La relación entre síntomas y pares se presenta como ejemplo educativo
              y no equivale a diagnóstico ni indicación de tratamiento.
            </p>
          </div>
        `;
      })
      .join("");
  });
}

// ===============
// LISTADO DE PARES
// ===============
function setupPairs() {
  const list = $("#pair-list");
  const searchInput = $("#pair-search");
  const detail = $("#pair-detail");

  function renderList(filterTerm = "") {
    list.innerHTML = "";
    const term = filterTerm.toLowerCase();
    BM_PAIRS.forEach((pair) => {
      if (term && !pair.name.toLowerCase().includes(term)) return;
      const li = createEl("li", { text: pair.name });
      li.dataset.pairId = pair.id;
      list.appendChild(li);
    });
  }

  function showPairDetail(id) {
    const pair = BM_PAIRS.find((p) => p.id === id);
    if (!pair) return;
    const systemsTags = pair.systems
      .map((s) => `<span class="tag">${s}</span>`)
      .join(" ");
    detail.innerHTML = `
      <h3>${pair.name}</h3>
      <p>${pair.description}</p>
      <p><strong>Sistemas asociados:</strong> ${systemsTags || "N/A"}</p>
      <p><strong>Síntomas relacionados (enfoque biomagnetismo, demo):</strong></p>
      <ul>
        ${pair.symptoms.map((s) => `<li>${s}</li>`).join("")}
      </ul>
      <p><strong>Patógenos asociados (visión biomagnetismo, demo):</strong> ${pair.pathogens.join(", ")}</p>
      <p class="tiny">
        Esta información es sólo educativa y no debe emplearse como guía de tratamiento.
      </p>
    `;

    list.querySelectorAll("li").forEach((li) => {
      li.classList.toggle("active", li.dataset.pairId === id);
    });
  }

  list.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
      showPairDetail(e.target.dataset.pairId);
    }
  });

  searchInput.addEventListener("input", () => {
    renderList(searchInput.value);
  });

  renderList();

  // Mostrar primero por defecto
  const first = BM_PAIRS[0];
  if (first) showPairDetail(first.id);
}

// ===============
// SESIONES (localStorage) + TEMPORIZADOR
// ===============
const SESSIONS_STORAGE_KEY = "bm_sessions";
let currentTimer = null;
let currentRemainingSeconds = 0;

function loadSessions() {
  try {
    const raw = localStorage.getItem(SESSIONS_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveSessions(sessions) {
  localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(sessions));
}

function renderSessionHistory() {
  const list = $("#session-history");
  const sessions = loadSessions().sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
  if (sessions.length === 0) {
    list.innerHTML = "<li>No has registrado sesiones todavía.</li>";
    return;
  }

  list.innerHTML = "";
  sessions.forEach((s) => {
    const pair = BM_PAIRS.find((p) => p.id === s.pairId);
    const systems = s.systems.join(", ");
    const li = createEl("li", {
      text: "",
    });
    li.innerHTML = `
      <strong>${new Date(s.date).toLocaleString()}</strong><br>
      Par: ${pair ? pair.name : s.pairId} – Duración: ${s.durationMinutes} min<br>
      Sistemas: ${systems || "N/A"}<br>
      Notas: ${s.notes || "(sin notas)"}
    `;
    list.appendChild(li);
  });
}

function setupSessionForm() {
  const select = $("#session-pair-select");
  BM_PAIRS.forEach((pair) => {
    const opt = createEl("option", { value: pair.id, text: pair.name });
    select.appendChild(opt);
  });

  $("#btn-start-session").addEventListener("click", () => {
    const pairId = select.value;
    const durationMin = parseInt($("#session-duration").value, 10) || 15;
    const notes = $("#session-notes").value.trim();

    if (!pairId) {
      alert("Selecciona un par para iniciar la sesión.");
      return;
    }
    if (durationMin <= 0) {
      alert("Ingresa una duración válida en minutos.");
      return;
    }

    // Inicia temporizador
    startTimer(durationMin);

    // Guardar sesión inmediatamente (como registro de intención)
    const pair = BM_PAIRS.find((p) => p.id === pairId);
    const systems = pair ? pair.systems : [];
    const sessions = loadSessions();
    sessions.push({
      id: "sess_" + Date.now(),
      date: new Date().toISOString(),
      pairId,
      durationMinutes: durationMin,
      notes,
      systems,
    });
    saveSessions(sessions);
    renderSessionHistory();
    $("#session-notes").value = "";
  });

  $("#btn-stop-session").addEventListener("click", () => {
    stopTimer();
  });

  $("#btn-clear-sessions").addEventListener("click", () => {
    if (confirm("¿Seguro que quieres borrar todo el historial de sesiones?")) {
      saveSessions([]);
      renderSessionHistory();
    }
  });
}

// TEMPORIZADOR
function startTimer(minutes) {
  stopTimer();
  currentRemainingSeconds = minutes * 60;
  updateTimerDisplay();
  $("#btn-stop-session").disabled = false;

  currentTimer = setInterval(() => {
    currentRemainingSeconds -= 1;
    if (currentRemainingSeconds <= 0) {
      stopTimer();
      alert("Fin del tiempo sugerido. Retira los imanes con cuidado. Ante cualquier molestia, consulta a un profesional de la salud.");
    } else {
      updateTimerDisplay();
    }
  }, 1000);
}

function stopTimer() {
  if (currentTimer) {
    clearInterval(currentTimer);
    currentTimer = null;
  }
  currentRemainingSeconds = 0;
  updateTimerDisplay();
  $("#btn-stop-session").disabled = true;
}

function updateTimerDisplay() {
  const display = $("#timer-display");
  const min = Math.floor(currentRemainingSeconds / 60);
  const sec = currentRemainingSeconds % 60;
  display.textContent = `Temporizador: ${String(min).padStart(2, "0")}:${String(
    sec
  ).padStart(2, "0")}`;
}

// ===============
// RECOMENDACIONES AUTOMÁTICAS
// ===============
function computeRecommendations() {
  const sessions = loadSessions();
  const now = new Date();

  // Contar ocurrencias por sistema en la ventana de tiempo
  const countsBySystem = {};

  sessions.forEach((s) => {
    const date = new Date(s.date);
    const diffDays = (now - date) / (1000 * 60 * 60 * 24);
    s.systems.forEach((sys) => {
      if (!countsBySystem[sys]) countsBySystem[sys] = [];
      countsBySystem[sys].push(diffDays);
    });
  });

  const activeRecs = [];

  BM_REC_RULES.forEach((rule) => {
    const list = countsBySystem[rule.systemTag] || [];
    // Sólo considerar sesiones dentro del rango de días definido
    const recent = list.filter((d) => d <= rule.timeWindowDays);
    if (recent.length >= rule.minOccurrences) {
      activeRecs.push(rule);
    }
  });

  return activeRecs;
}

function renderRecommendations() {
  const container = $("#recommendations");
  const recs = computeRecommendations();
  container.innerHTML = "";

  if (recs.length === 0) {
    container.innerHTML =
      "<p>No hay recomendaciones activas en este momento. Registra varias sesiones para ver sugerencias generales de autocuidado.</p>";
    return;
  }

  recs.forEach((r) => {
    const card = createEl("div", { class: "recommendation-card" });
    card.innerHTML = `
      <h4>${r.title}</h4>
      <ul>${r.tips.map((t) => `<li>${t}</li>`).join("")}</ul>
      <p class="tiny"><strong>Importante:</strong> ${r.medicalWarning}</p>
    `;
    container.appendChild(card);
  });
}

function setupRecommendations() {
  $("#btn-refresh-recs").addEventListener("click", () => {
    renderRecommendations();
  });
  renderRecommendations();
}

// ===============
// BIBLIOTECA / MEDIOS
// ===============
function setupMediaList() {
  const list = $("#media-list");
  BM_MEDIA.forEach((m) => {
    const li = createEl("li");
    const link = createEl("a", {
      href: m.url,
      target: m.url.startsWith("http") ? "_blank" : "_self",
    });
    link.textContent = `${m.type.toUpperCase()}: ${m.title}`;
    li.appendChild(link);
    list.appendChild(li);
  });
}

// ===============
// INICIALIZACIÓN
// ===============
document.addEventListener("DOMContentLoaded", () => {
  setupTabs();
  setupSystemSelect();
  setupDiseaseSearch();
  setupSymptomSearch();
  setupPairs();
  setupSessionForm();
  renderSessionHistory();
  setupRecommendations();
  setupMediaList();
});

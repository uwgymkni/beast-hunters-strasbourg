/* ============================================================
   Beast Hunters Strasbourg — App-Logik
   - Rendert Startseite + Missionsansicht
   - Speichert Fortschritt + Teamname dauerhaft in LocalStorage
   - Erfolgsmeldungen, Konfetti, Forschungstipp, Abschluss-Feier
   ============================================================ */

(() => {
  "use strict";

  const STORAGE_KEY = "beastHunters.done.v1";
  const TEAM_KEY = "beastHunters.team.v1";

  /* ---------- Zustand ---------- */

  function loadDone() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveDone() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...done]));
  }

  const done = loadDone();
  let currentMissionId = null;

  /* ---------- Elemente ---------- */

  const homeView = document.getElementById("home-view");
  const detailView = document.getElementById("detail-view");
  const missionList = document.getElementById("mission-list");
  const progressLabel = document.getElementById("progress-label");
  const progressPercent = document.getElementById("progress-percent");
  const progressFill = document.getElementById("progress-fill");
  const statsLabel = document.getElementById("stats-label");
  const trophyBanner = document.getElementById("trophy-banner");
  const teamNameEl = document.getElementById("team-name");
  const tipText = document.getElementById("tip-text");
  const toast = document.getElementById("toast");
  const confettiLayer = document.getElementById("confetti");
  const modal = document.getElementById("modal");
  const modalEmoji = document.getElementById("modal-emoji");
  const modalTitle = document.getElementById("modal-title");
  const modalInput = document.getElementById("modal-input");
  const modalOk = document.getElementById("modal-ok");
  const modalCancel = document.getElementById("modal-cancel");

  /* ---------- Dialog (ersetzt prompt/confirm im App-Design) ---------- */

  let modalHandler = null;

  function openModal({ emoji, title, withInput, okText, cancelable, onResult }) {
    modalEmoji.textContent = emoji;
    modalTitle.textContent = title;
    modalInput.hidden = !withInput;
    modalInput.value = "";
    modalOk.textContent = okText;
    modalCancel.hidden = !cancelable;
    modal.hidden = false;
    modalHandler = onResult;
    if (withInput) setTimeout(() => modalInput.focus(), 60);
  }

  function closeModal(result) {
    modal.hidden = true;
    const handler = modalHandler;
    modalHandler = null;
    if (handler) handler(result);
  }

  modalOk.addEventListener("click", () => closeModal(true));
  modalCancel.addEventListener("click", () => closeModal(false));
  modalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") closeModal(true);
  });

  /* ---------- Startseite ---------- */

  function renderMissionList() {
    missionList.innerHTML = "";
    MISSIONS.forEach((mission, index) => {
      const isDone = done.has(mission.id);

      const card = document.createElement("button");
      card.type = "button";
      card.className = "mission-card" + (isDone ? " is-done" : "");
      card.style.setProperty("--accent", mission.accent);
      card.style.setProperty("--delay", `${index * 60}ms`);
      card.setAttribute(
        "aria-label",
        `${mission.title}${isDone ? " (abgeschlossen)" : ""}`
      );

      card.innerHTML = `
        <span class="mission-emoji">${mission.emoji}</span>
        <span class="mission-info">
          <span class="mission-title">${mission.title}</span>
          <span class="mission-teaser">${
            isDone ? "Tierakte vollständig — stark gemacht!" : mission.teaser
          }</span>
        </span>
        <span class="mission-check">${isDone ? "✅" : "›"}</span>
      `;

      card.addEventListener("click", () => openMission(mission.id));
      missionList.appendChild(card);
    });
  }

  function updateProgress(animate = false) {
    const total = MISSIONS.length;
    const count = done.size;
    const percent = Math.round((count / total) * 100);

    progressLabel.textContent = `${count} von ${total} Missionen abgeschlossen`;
    progressPercent.textContent = `${percent}%`;
    progressFill.style.width = `${percent}%`;
    statsLabel.textContent = `🐾 ${count} von ${total} Tierakten vervollständigt`;
    trophyBanner.hidden = count < total;

    if (animate) {
      progressFill.classList.remove("pulse");
      void progressFill.offsetWidth; // Animation neu starten
      progressFill.classList.add("pulse");
    }
  }

  /* ---------- Teamname ---------- */

  function renderTeamName(name) {
    teamNameEl.textContent = `🔬 Forschergruppe: ${name}`;
    teamNameEl.hidden = false;
  }

  function ensureTeamName() {
    const saved = (localStorage.getItem(TEAM_KEY) || "").trim();
    if (saved) {
      renderTeamName(saved);
      return;
    }
    openModal({
      emoji: "🔬",
      title: "Wie heißt eure Forschergruppe?",
      withInput: true,
      okText: "Los geht's! 🧭",
      cancelable: false,
      onResult: () => {
        const name = modalInput.value.trim() || "Geheimes Forscherteam";
        localStorage.setItem(TEAM_KEY, name);
        renderTeamName(name);
        showToast(`🐾 Willkommen, ${name}!`);
      }
    });
  }

  /* ---------- Forschungstipp ---------- */

  function showRandomTip() {
    tipText.textContent =
      RESEARCH_TIPS[Math.floor(Math.random() * RESEARCH_TIPS.length)];
  }

  /* ---------- Missionsansicht ---------- */

  function openMission(id) {
    const mission = MISSIONS.find((m) => m.id === id);
    if (!mission) return;
    currentMissionId = id;

    document.getElementById("detail-emoji").textContent = mission.emoji;
    document.getElementById("detail-title").textContent = mission.title;
    document.getElementById("detail-description").textContent = mission.description;
    document.getElementById("detail-photo").textContent = mission.photo;
    document.getElementById("detail-talk").textContent = mission.talk;
    detailView.style.setProperty("--accent", mission.accent);

    refreshDetailState();

    homeView.hidden = true;
    detailView.hidden = false;
    detailView.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  function refreshDetailState() {
    const isDone = done.has(currentMissionId);
    document.getElementById("detail-status").hidden = !isDone;
    const doneBtn = document.getElementById("done-btn");
    doneBtn.textContent = isDone ? "Doch nicht erledigt ↩" : "Erledigt ✓";
    doneBtn.classList.toggle("btn-undo", isDone);
  }

  function closeMission() {
    detailView.hidden = true;
    homeView.hidden = false;
    currentMissionId = null;
    window.scrollTo(0, 0);
  }

  function toggleDone() {
    if (!currentMissionId) return;

    if (done.has(currentMissionId)) {
      // Versehentlich abgehakt? Kann rückgängig gemacht werden.
      done.delete(currentMissionId);
      saveDone();
      refreshDetailState();
      renderMissionList();
      updateProgress();
      return;
    }

    done.add(currentMissionId);
    saveDone();

    const allDone = done.size === MISSIONS.length;
    showToast(
      allDone
        ? "🏆 EXPEDITION ABGESCHLOSSEN! Ihr seid MASTER ZOOLOGISTS!"
        : SUCCESS_MESSAGES[Math.floor(Math.random() * SUCCESS_MESSAGES.length)]
    );
    burstConfetti(allDone ? 100 : 28);

    renderMissionList();
    updateProgress(true);

    // Kurz feiern, dann zurück zur Übersicht
    setTimeout(closeMission, 900);
  }

  /* ---------- Erfolgsmeldung (Toast) ---------- */

  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  /* ---------- Emoji-Konfetti ---------- */

  const CONFETTI_EMOJIS = ["🦁", "🐾", "🦴", "🦖", "⭐", "✨", "🏆", "🎉"];

  function burstConfetti(count) {
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.textContent =
        CONFETTI_EMOJIS[Math.floor(Math.random() * CONFETTI_EMOJIS.length)];
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.animationDuration = `${1.6 + Math.random() * 1.6}s`;
      piece.style.animationDelay = `${Math.random() * 0.4}s`;
      piece.style.fontSize = `${16 + Math.random() * 20}px`;
      confettiLayer.appendChild(piece);
      piece.addEventListener("animationend", () => piece.remove());
    }
  }

  /* ---------- Expedition zurücksetzen ---------- */

  function resetExpedition() {
    openModal({
      emoji: "⚠️",
      title: "Wirklich alle Tierakten löschen und eine neue Expedition starten?",
      withInput: false,
      okText: "Ja, neu starten",
      cancelable: true,
      onResult: (confirmed) => {
        if (!confirmed) return;
        done.clear();
        saveDone();
        localStorage.removeItem(TEAM_KEY); // neue Gruppe = neuer Teamname
        teamNameEl.hidden = true;
        renderMissionList();
        updateProgress();
        showRandomTip();
        showToast("🧭 Neue Expedition gestartet!");
        setTimeout(ensureTeamName, 600);
      }
    });
  }

  /* ---------- Splash Screen ---------- */

  function hideSplash() {
    const splash = document.getElementById("splash");
    splash.classList.add("hide");
    splash.addEventListener("transitionend", () => splash.remove(), {
      once: true
    });
  }

  /* ---------- Service Worker (PWA / Offline) ---------- */

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {
        /* Offline-Modus nicht verfügbar — App läuft trotzdem */
      });
    });
  }

  /* ---------- Start ---------- */

  document.getElementById("back-btn").addEventListener("click", closeMission);
  document.getElementById("done-btn").addEventListener("click", toggleDone);
  document.getElementById("reset-btn").addEventListener("click", resetExpedition);

  renderMissionList();
  updateProgress();
  showRandomTip();
  setTimeout(() => {
    hideSplash();
    // Teamname erst abfragen, wenn der Splash weg ist
    setTimeout(ensureTeamName, 500);
  }, 1300);
})();

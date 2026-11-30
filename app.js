(() => {
  "use strict";

  const CAL = window.CALENDAR;
  const FILMS = CAL.films.slice().sort((a, b) => a.day - b.day);
  const TONES = [0, 1, 2, 1, 0, 2, 2, 0, 1, 0, 2, 1, 1, 2, 0, 2, 1, 0, 0, 1, 2, 1, 0, 2];

  const $ = (id) => document.getElementById(id);

  /* ---------- Date du jour ----------
   * Pour tester : ouvrir le site avec ?date=2026-12-24
   * (la progression de test est stockée à part, la vraie n'est pas touchée) */

  let previewing = false;

  function getNow() {
    const forced = new URLSearchParams(location.search).get("date");
    if (forced && /^\d{4}-\d{2}-\d{2}$/.test(forced)) {
      const d = new Date(`${forced}T12:00:00`);
      if (!Number.isNaN(d.getTime())) {
        previewing = true;
        return d;
      }
    }
    return new Date();
  }

  // 'before' : avant le 1er décembre · 'live' : du 1er au 24 · 'after' : après Noël
  function getPhase(now) {
    const y = now.getFullYear();
    if (y > CAL.year) return { mode: "after", unlocked: FILMS.length };
    if (y < CAL.year || now.getMonth() < 11) return { mode: "before", unlocked: 0 };
    const d = now.getDate();
    if (d > FILMS.length) return { mode: "after", unlocked: FILMS.length };
    return { mode: "live", unlocked: d };
  }

  const now = getNow();
  const phase = getPhase(now);
  const todayDay = phase.mode === "live" ? phase.unlocked : null;

  const dayLabel = (n) => (n === 1 ? "1er décembre" : `${n} décembre`);

  const formatRuntime = (m) => `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}`;

  /* ---------- État (sauvegardé sur l'appareil) ---------- */

  const STORAGE_KEY = `avent-films-${CAL.year}${previewing ? "-apercu" : ""}`;
  const state = { opened: new Set(), seen: new Set() };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved) {
      (saved.opened || []).forEach((n) => state.opened.add(n));
      (saved.seen || []).forEach((n) => state.seen.add(n));
    }
  } catch (_) {
    /* stockage indisponible : le site fonctionne quand même */
  }

  function save() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ opened: [...state.opened], seen: [...state.seen] })
      );
    } catch (_) {
      /* ignoré */
    }
  }

  /* ---------- Petits utilitaires DOM ---------- */

  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else node.setAttribute(key, value);
    }
    node.append(...children);
    return node;
  }

  let toastTimer;
  function toast(message) {
    const t = $("toast");
    t.textContent = message;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
  }

  /* ---------- Grille ---------- */

  const doors = new Map();

  function isLocked(day) {
    return day > phase.unlocked;
  }

  function doorLabel(film) {
    if (isLocked(film.day)) return `Case ${film.day}, verrouillée jusqu’au ${dayLabel(film.day)}`;
    if (state.opened.has(film.day)) return `Case ${film.day} : ${film.title}`;
    return `Case ${film.day}, ouvrir`;
  }

  function refreshDoor(film) {
    const door = doors.get(film.day);
    door.classList.toggle("is-locked", isLocked(film.day));
    door.classList.toggle("is-open", state.opened.has(film.day) && !isLocked(film.day));
    door.classList.toggle("is-seen", state.seen.has(film.day));
    door.classList.toggle("is-today", film.day === todayDay);
    door.setAttribute("aria-label", doorLabel(film));
    door.setAttribute("aria-disabled", String(isLocked(film.day)));
  }

  function buildGrid() {
    const grid = $("grid");
    FILMS.forEach((film, i) => {
      const door = el(
        "button",
        { class: "door", type: "button", "data-tone": String(TONES[i % TONES.length]) },
        el(
          "span",
          { class: "door-back", "aria-hidden": "true" },
          el("span", { class: "emoji", text: film.emoji }),
          el("span", { class: "tick", text: "✓" })
        ),
        el(
          "span",
          { class: "door-front", "aria-hidden": "true" },
          el("span", { class: "num", text: String(film.day) }),
          el("span", { class: "lock", text: "🔒" })
        )
      );
      door.addEventListener("click", () => onDoorClick(film, door));
      doors.set(film.day, door);
      grid.append(el("li", {}, door));
      refreshDoor(film);
    });
  }

  function onDoorClick(film, door) {
    if (isLocked(film.day)) {
      door.classList.remove("shake");
      void door.offsetWidth; // relance l'animation
      door.classList.add("shake");
      toast(`Patience… la case n° ${film.day} s’ouvre le ${dayLabel(film.day)}.`);
      return;
    }
    openFilm(film);
  }

  /* ---------- Fiche d'un film ---------- */

  const dialog = $("film");
  let current = null;

  function openFilm(film) {
    current = film;
    state.opened.add(film.day);
    save();

    $("film-hero").style.setProperty("--h", String(film.hue));
    $("film-bigday").textContent = String(film.day);
    $("film-day").textContent = `Case n° ${film.day} · ${dayLabel(film.day)}`;
    $("film-title").textContent = film.title;
    $("film-meta").textContent = [
      film.year,
      film.director,
      film.genre,
      formatRuntime(film.minutes),
    ].join(" · ");
    $("film-emoji").textContent = film.emoji;
    $("film-mood").textContent = film.mood;
    $("film-synopsis").textContent = film.synopsis;
    $("film-why").textContent = film.why;

    const query = encodeURIComponent(film.search || `${film.title} ${film.year}`);
    $("film-watch").href = `https://www.justwatch.com/fr/rechercher?q=${query}`;
    $("film-trailer").href = `https://www.youtube.com/results?search_query=${encodeURIComponent(
      `${film.title} ${film.year} bande-annonce VF`
    )}`;
    renderSeenButton();

    dialog.showModal();
    dialog.querySelector(".card-body").scrollTop = 0;

    // la porte s'ouvre derrière la fenêtre
    refreshDoor(film);
    renderToday();
  }

  function renderSeenButton() {
    const seen = current && state.seen.has(current.day);
    const btn = $("film-seen");
    btn.setAttribute("aria-pressed", String(Boolean(seen)));
    btn.textContent = seen ? "✓ Vu !" : "Je l’ai vu";
  }

  $("film-seen").addEventListener("click", () => {
    if (!current) return;
    if (state.seen.has(current.day)) state.seen.delete(current.day);
    else state.seen.add(current.day);
    save();
    renderSeenButton();
    refreshDoor(current);
    renderProgress();
  });

  $("film-close").addEventListener("click", () => dialog.close());

  // clic sur le fond sombre = fermer
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  /* ---------- Bandeau du jour & progression ---------- */

  function renderToday() {
    const box = $("today");
    box.replaceChildren();

    if (phase.mode === "before") {
      box.append(el("p", { text: "✨ Rendez-vous le 1er décembre pour ouvrir la première case." }));
      return;
    }

    if (phase.mode === "after") {
      box.append(
        el("p", {
          text:
            now.getFullYear() === CAL.year
              ? "🎄 Joyeux Noël ! Toutes les cases sont ouvertes."
              : "🎄 Toutes les cases sont ouvertes : c’est l’heure de rattraper les films manqués.",
        })
      );
      return;
    }

    const film = FILMS.find((f) => f.day === todayDay);
    const opened = state.opened.has(film.day);
    box.append(
      el("p", {
        text: opened ? `🍿 Film du jour : ${film.title}` : `✨ La case n° ${film.day} t’attend !`,
      })
    );
    const btn = el("button", {
      class: "btn btn-primary",
      type: "button",
      text: opened ? "Revoir la fiche" : "Ouvrir la case du jour",
    });
    btn.addEventListener("click", () => openFilm(film));
    box.append(btn);
  }

  function renderProgress() {
    const total = FILMS.length;
    const seen = [...state.seen].filter((d) => FILMS.some((f) => f.day === d)).length;
    $("seen-count").textContent = `${seen} / ${total}`;
    $("progress-fill").style.width = `${(seen / total) * 100}%`;
    $("progress-bar").setAttribute("aria-valuenow", String(seen));
  }

  /* ---------- Dédicace ---------- */

  if (CAL.dedication) {
    const p = $("dedication");
    p.textContent = CAL.dedication;
    p.hidden = false;
  }

  /* ---------- Neige ---------- */

  function startSnow() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = $("snow");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let flakes = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.max(40, Math.min(110, Math.round((w * h) / 16000)));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1 + Math.random() * 2.4,
        v: 0.35 + Math.random() * 0.9,
        p: Math.random() * Math.PI * 2,
      }));
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      for (const f of flakes) {
        f.y += f.v;
        f.p += 0.012;
        f.x += Math.sin(f.p) * 0.45;
        if (f.y > h + 4) {
          f.y = -4;
          f.x = Math.random() * w;
        }
        ctx.globalAlpha = 0.35 + f.r / 5;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }

    window.addEventListener("resize", resize);
    resize();
    frame();
  }

  /* ---------- Démarrage ---------- */

  buildGrid();
  renderToday();
  renderProgress();
  startSnow();
})();

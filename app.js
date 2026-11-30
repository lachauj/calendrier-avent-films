(() => {
  "use strict";

  const CAL = window.CALENDAR;
  const FILMS = CAL.films.slice().sort((a, b) => a.day - b.day);
  // 5 teintes réparties pour que deux portes voisines (en 4 ou 6 colonnes) diffèrent toujours
  const toneOf = (i) => (2 * i + Math.floor(i / 4)) % 5;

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
        { class: "door", type: "button", "data-tone": String(toneOf(i)) },
        el(
          "span",
          { class: "door-back", "aria-hidden": "true", style: `--h:${film.hue}` },
          el("span", { class: "poster-emoji", text: film.emoji }),
          el("span", { class: "poster-title", text: film.title }),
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
    $("film-badge").textContent = film.emoji;
    $("film-mood").textContent = film.mood;
    $("film-synopsis").textContent = film.synopsis;
    $("film-why").textContent = film.why;

    // apostrophes droites dans les recherches : les moteurs s'y retrouvent mieux
    const plain = (text) => text.replace(/’/g, "'");
    const query = encodeURIComponent(plain(film.search || `${film.title} ${film.year}`));
    $("film-watch").href = `https://www.justwatch.com/fr/rechercher?q=${query}`;
    $("film-trailer").href = `https://www.youtube.com/results?search_query=${encodeURIComponent(
      plain(`${film.title} ${film.year} bande-annonce VF`)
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

  if (CAL.recipient) {
    const p = $("recipient");
    p.replaceChildren("Pour ", el("strong", { text: CAL.recipient }));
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

  /* ---------- Musique de Noël ----------
   * Les navigateurs interdisent le son sans geste de l'utilisateur : la musique
   * démarre donc au premier toucher, et le bouton la coupe (choix mémorisé). */

  const audio = $("music");
  const musicBtn = $("music-toggle");
  const MUSIC_KEY = "avent-films-musique";

  function readMusicPref() {
    try {
      return localStorage.getItem(MUSIC_KEY);
    } catch (_) {
      return null;
    }
  }

  function saveMusicPref(value) {
    try {
      localStorage.setItem(MUSIC_KEY, value);
    } catch (_) {
      /* ignoré */
    }
  }

  function renderMusic() {
    const on = !audio.paused;
    musicBtn.classList.toggle("is-on", on);
    musicBtn.setAttribute("aria-pressed", String(on));
    musicBtn.setAttribute("aria-label", on ? "Couper la musique de Noël" : "Mettre la musique de Noël");
    $("music-icon").textContent = on ? "🎵" : "🔇";
  }

  function playMusic() {
    const attempt = audio.play();
    if (attempt && attempt.catch) attempt.catch(() => {}); // refusé sans geste : on attendra
  }

  audio.addEventListener("play", renderMusic);
  audio.addEventListener("pause", renderMusic);

  musicBtn.addEventListener("click", () => {
    if (audio.paused) {
      saveMusicPref("on");
      playMusic();
    } else {
      saveMusicPref("off");
      audio.pause();
    }
  });

  // la musique s'arrête quand on quitte l'onglet et reprend au retour
  let resumeOnShow = false;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      resumeOnShow = !audio.paused;
      audio.pause();
    } else if (resumeOnShow) {
      resumeOnShow = false;
      playMusic();
    }
  });

  if (readMusicPref() !== "off") {
    const onFirstGesture = (event) => {
      if (musicBtn.contains(event.target)) return; // le bouton gère son propre clic
      if (readMusicPref() !== "off" && audio.paused) playMusic();
    };
    const stopWaiting = () => {
      window.removeEventListener("pointerdown", onFirstGesture, true);
      window.removeEventListener("keydown", onFirstGesture, true);
    };
    window.addEventListener("pointerdown", onFirstGesture, true);
    window.addEventListener("keydown", onFirstGesture, true);
    audio.addEventListener("play", stopWaiting, { once: true });
    playMusic(); // marche seulement si le navigateur l'autorise déjà
  }

  /* ---------- Décor : guirlande, étoiles, forêt ---------- */

  const SVG_NS = "http://www.w3.org/2000/svg";

  function svgEl(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
    return node;
  }

  // pseudo-aléatoire stable (même décor à chaque chargement)
  const rand = (i, k, seed = 0) => {
    const x = Math.sin((i + 1) * 12.9898 + k * 78.233 + seed * 37.7) * 43758.5453;
    return x - Math.floor(x);
  };

  function drawGarland() {
    const svg = $("garland");
    const w = Math.max(320, window.innerWidth);
    const swags = Math.max(6, Math.round(w / 64));
    const step = w / swags;
    const colors = ["#ff6b6b", "#ffd166", "#5eead4", "#7cc4ff", "#f9a8d4"];

    svg.setAttribute("viewBox", `0 0 ${w} 58`);
    svg.replaceChildren();

    let d = "M0 4";
    for (let i = 0; i < swags; i++) d += ` Q${i * step + step / 2} 30 ${(i + 1) * step} 4`;
    svg.append(svgEl("path", { d, fill: "none", stroke: "#05080f", "stroke-width": 2 }));

    for (let i = 0; i < swags; i++) {
      const x = i * step + step / 2;
      const y = 17; // milieu de la courbe : (4 + 2 × 30 + 4) / 4
      const bulb = svgEl("g", {
        class: "bulb",
        style: `--c:${colors[i % colors.length]};--d:${((i * 0.37) % 2.4).toFixed(2)}s`,
      });
      bulb.append(
        svgEl("rect", { x: x - 2.5, y: y - 1, width: 5, height: 5, rx: 1, fill: "#05080f" }),
        svgEl("ellipse", { cx: x, cy: y + 9, rx: 5, ry: 7 })
      );
      svg.append(bulb);
    }
  }

  function drawStars() {
    const box = $("stars");
    for (let i = 0; i < 70; i++) {
      const star = document.createElement("span");
      const size = 1 + rand(i, 3) * 1.8;
      star.style.left = `${rand(i, 1) * 100}%`;
      star.style.top = `${rand(i, 2) * 78}%`;
      star.style.width = star.style.height = `${size.toFixed(1)}px`;
      star.style.animationDelay = `${(rand(i, 4) * 4).toFixed(2)}s`;
      star.style.animationDuration = `${(2.5 + rand(i, 5) * 3).toFixed(2)}s`;
      box.append(star);
    }
  }

  function drawForest() {
    const W = 1200;
    const H = 150;
    const svg = $("forest");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMax slice");

    // un sapin = une silhouette à trois étages (moitié droite, puis miroir)
    const half = [[0, -1], [0.22, -0.64], [0.1, -0.64], [0.34, -0.34], [0.18, -0.34], [0.5, 0]];
    const layers = [
      { fill: "#102240", count: 22, min: 80, max: 140, seed: 1 },
      { fill: "#08111f", count: 30, min: 48, max: 100, seed: 2 },
    ];

    for (const layer of layers) {
      for (let i = 0; i < layer.count; i++) {
        const cx = (i + 0.5 + (rand(i, 1, layer.seed) - 0.5) * 0.8) * (W / layer.count);
        const h = layer.min + rand(i, 2, layer.seed) * (layer.max - layer.min);
        const w = h * 0.46;
        const points = [
          ...half.map(([a, b]) => [cx + a * w, H + b * h]),
          ...half.slice().reverse().map(([a, b]) => [cx - a * w, H + b * h]),
        ];
        svg.append(
          svgEl("polygon", {
            points: points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" "),
            fill: layer.fill,
          })
        );
      }
    }

    // une petite maison avec la lumière allumée
    const hx = W * 0.8;
    svg.append(
      svgEl("rect", { x: hx - 28, y: H - 36, width: 56, height: 36, fill: "#060d19" }),
      svgEl("polygon", { points: `${hx - 34},${H - 36} ${hx},${H - 66} ${hx + 34},${H - 36}`, fill: "#060d19" }),
      svgEl("rect", { x: hx - 7, y: H - 26, width: 14, height: 14, rx: 2, fill: "#ffcf6b", class: "window" })
    );
  }

  /* ---------- Démarrage ---------- */

  buildGrid();
  renderToday();
  renderProgress();
  drawStars();
  drawGarland();
  drawForest();
  window.addEventListener("resize", drawGarland);
  startSnow();
})();

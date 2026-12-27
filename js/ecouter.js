/* ==========================================================
   PAGE ÉCOUTER — un bouton lecture / pause par audio
   Les données viennent de js/audio-data.js
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("audio-list");
  const audios = window.AUDIOS || [];
  if (!list || !audios.length) return;

  const fmt = (s) => {
    s = Math.max(0, Math.floor(s || 0));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(sec).padStart(2, "0");
  };

  const norm = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  list.innerHTML = `
    <div class="xassaid-search">
      <label for="audio-q" class="sr-only">Rechercher un audio</label>
      <input id="audio-q" type="search" placeholder="Rechercher (titre, kurel, événement…)" autocomplete="off">
      <p class="xassaid-count" id="audio-count" aria-live="polite"></p>
    </div>
    <div class="audio-rows" id="audio-rows"></div>
    <p class="empty-state" id="audio-none" hidden>Aucun audio ne correspond à cette recherche.</p>`;

  document.getElementById("audio-rows").innerHTML = audios.map((a, i) => `
    <article class="audio-item" data-i="${i}" id="${a.id}" data-search="${norm(a.title + " " + (a.subtitle || ""))}">
      <button class="audio-play" type="button" aria-label="Lecture : ${a.title}" aria-pressed="false">
        <i class="fa-solid fa-play"></i>
      </button>
      <div class="audio-body">
        <h3>${a.title}</h3>
        <p class="xassaid-meta">${a.subtitle || ""}</p>
        <div class="audio-bar">
          <input class="audio-range" type="range" min="0" max="${a.seconds}" value="0" step="1" aria-label="Position dans l'audio">
          <span class="audio-time">0:00 / ${fmt(a.seconds)}</span>
        </div>
        <p class="audio-error" hidden>Impossible de charger cet audio pour le moment.</p>
      </div>
    </article>`).join("");

  const players = [];

  // Recherche dans la liste
  const q = document.getElementById("audio-q");
  const countEl = document.getElementById("audio-count");
  const noneEl = document.getElementById("audio-none");
  const rows = [...list.querySelectorAll(".audio-item")];
  function filterRows() {
    const term = norm(q.value.trim());
    const terms = term.split(/\s+/).filter(Boolean);
    let shown = 0;
    rows.forEach((r) => {
      const ok = terms.every((t) => r.dataset.search.includes(t));
      r.hidden = !ok;
      if (ok) shown++;
    });
    noneEl.hidden = shown !== 0;
    countEl.textContent = term ? `${shown} résultat${shown > 1 ? "s" : ""}` : `${audios.length} audios`;
  }
  q.addEventListener("input", filterRows);
  filterRows();

  function pauseOthers(except) {
    players.forEach((p) => { if (p !== except) p.audio.pause(); });
  }

  rows.forEach((row) => {
    const data = audios[Number(row.dataset.i)];
    const button = row.querySelector(".audio-play");
    const icon = button.querySelector("i");
    const range = row.querySelector(".audio-range");
    const time = row.querySelector(".audio-time");
    const error = row.querySelector(".audio-error");
    const audio = new Audio();
    audio.preload = "none";
    audio.src = data.file;
    const player = { audio };
    players.push(player);

    const total = () => (isFinite(audio.duration) && audio.duration > 0 ? audio.duration : data.seconds);
    let dragging = false;

    function render() {
      const playing = !audio.paused;
      icon.className = playing ? "fa-solid fa-pause" : "fa-solid fa-play";
      button.setAttribute("aria-pressed", String(playing));
      button.setAttribute("aria-label", (playing ? "Pause : " : "Lecture : ") + data.title);
      row.classList.toggle("is-playing", playing);
    }

    button.addEventListener("click", () => {
      error.hidden = true;
      if (audio.paused) {
        pauseOthers(player);
        audio.play().catch(() => { error.hidden = false; });
      } else {
        audio.pause();
      }
    });

    audio.addEventListener("play", () => {
      pauseOthers(player);
      render();
      if ("mediaSession" in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: data.title, artist: data.subtitle || "Nourou Darayni Touba Pire" });
        navigator.mediaSession.setActionHandler("play", () => audio.play());
        navigator.mediaSession.setActionHandler("pause", () => audio.pause());
      }
    });
    audio.addEventListener("pause", render);
    audio.addEventListener("ended", () => { audio.currentTime = 0; render(); });
    audio.addEventListener("error", () => { error.hidden = false; render(); });
    audio.addEventListener("timeupdate", () => {
      if (dragging) return;
      range.max = Math.floor(total());
      range.value = Math.floor(audio.currentTime);
      time.textContent = fmt(audio.currentTime) + " / " + fmt(total());
    });

    range.addEventListener("input", () => {
      dragging = true;
      time.textContent = fmt(range.value) + " / " + fmt(total());
    });
    range.addEventListener("change", () => {
      dragging = false;
      const target = Number(range.value);
      if (audio.readyState >= 1) {
        audio.currentTime = target;
      } else {
        audio.addEventListener("loadedmetadata", () => { audio.currentTime = target; }, { once: true });
        audio.load();
      }
    });
  });
});

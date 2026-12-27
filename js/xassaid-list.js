/* Construit la liste des Xassaïd à partir de js/xassaid-data.js, avec une recherche */
document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("xassaid-list");
  const items = window.XASSAID || [];
  if (!list || !items.length) return;

  const norm = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const card = (x) => `
    <article class="xassaid-item" id="${x.id}" data-search="${norm(x.title)}">
      <h3>${x.title}</h3>
      ${x.arabic ? `<p class="xassaid-arabic" lang="ar" dir="rtl">${x.arabic}</p>` : ""}
      <p class="xassaid-meta">${x.source ? x.source + " · " : ""}${x.pages} page${x.pages > 1 ? "s" : ""}</p>
      <div class="xassaid-actions">
        <a class="btn btn-primary" href="lecteur.html?x=${x.id}"><i class="fa-solid fa-book-open"></i> Lire</a>
        ${x.pdfSize ? `<a class="btn btn-light" href="pdf/${x.id}.pdf" download><i class="fa-solid fa-file-pdf"></i> PDF (${x.pdfSize})</a>` : ""}
      </div>
    </article>`;

  list.innerHTML = `
    <div class="xassaid-search">
      <label for="xassaid-q" class="sr-only">Rechercher un Xassaïd</label>
      <input id="xassaid-q" type="search" placeholder="Rechercher un Xassaïd…" autocomplete="off">
      <p class="xassaid-count" id="xassaid-count" aria-live="polite"></p>
    </div>
    <div class="xassaid-cards">${items.map(card).join("")}</div>
    <p class="empty-state" id="xassaid-none" hidden>Aucun Xassaïd ne correspond à cette recherche.</p>`;

  const input = document.getElementById("xassaid-q");
  const count = document.getElementById("xassaid-count");
  const none = document.getElementById("xassaid-none");
  const cards = [...list.querySelectorAll(".xassaid-item")];

  function filter() {
    const q = norm(input.value.trim());
    const terms = q.split(/\s+/).filter(Boolean);
    let shown = 0;
    cards.forEach((c) => {
      const ok = terms.every((t) => c.dataset.search.includes(t));
      c.hidden = !ok;
      if (ok) shown++;
    });
    none.hidden = shown !== 0;
    count.textContent = q ? `${shown} résultat${shown > 1 ? "s" : ""}` : `${items.length} Xassaïd`;
  }
  input.addEventListener("input", filter);
  filter();
});

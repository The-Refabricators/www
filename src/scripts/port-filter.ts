/**
 * Progressive enhancement for the mods grid: search + category chips.
 * The toolbar is hidden in the HTML, so without JavaScript every card stays
 * visible and the page works exactly the same.
 */
export function initPortFilter(): void {
  const root = document.getElementById("mods");
  if (!root) return;

  const toolbar = root.querySelector<HTMLElement>("[data-rf-toolbar]");
  const search = root.querySelector<HTMLInputElement>("[data-rf-search]");
  const grid = root.querySelector<HTMLElement>("[data-rf-grid]");
  const results = root.querySelector<HTMLElement>("[data-rf-results]");
  const empty = root.querySelector<HTMLElement>("[data-rf-empty]");
  const emptyText = root.querySelector<HTMLElement>("[data-rf-empty-text]");
  const emptyClear = root.querySelector<HTMLButtonElement>("[data-rf-clear]");
  const chips = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-rf-filter]"),
  );
  const cards = Array.from(root.querySelectorAll<HTMLElement>("article[data-port]"));

  if (
    !toolbar ||
    !search ||
    !grid ||
    !results ||
    !empty ||
    !emptyText ||
    !emptyClear ||
    chips.length === 0
  ) {
    return;
  }

  const total = cards.length;
  const totalLabel = `${total} ${total === 1 ? "port" : "ports"}`;
  let activeFilter = "all";

  const syncChips = (): void => {
    for (const chip of chips) {
      chip.setAttribute(
        "aria-pressed",
        String(chip.dataset.rfFilter === activeFilter),
      );
    }
  };

  const apply = (): void => {
    const query = search.value.trim();
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;

    for (const card of cards) {
      const categories = (card.dataset.categories ?? "").split(/\s+/);
      const haystack = card.dataset.search ?? "";
      const matchesCategory =
        activeFilter === "all" || categories.includes(activeFilter);
      const matchesQuery = tokens.every((token) => haystack.includes(token));
      const show = matchesCategory && matchesQuery;

      card.hidden = !show;
      if (show) visible += 1;
    }

    const filtering = activeFilter !== "all" || tokens.length > 0;
    results.textContent = filtering
      ? `Showing ${visible} of ${totalLabel}`
      : totalLabel;

    const none = visible === 0;
    grid.hidden = none;
    empty.hidden = !none;

    if (none) {
      if (query.length > 0) {
        emptyText.textContent = `No ports match “${query}”.`;
        emptyClear.textContent = "Clear search";
      } else {
        emptyText.textContent = "No ports in this category yet.";
        emptyClear.textContent = "Reset filters";
      }
    }
  };

  search.addEventListener("input", apply);
  search.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && search.value !== "") {
      event.preventDefault();
      search.value = "";
      apply();
    }
  });

  for (const chip of chips) {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.rfFilter ?? "all";
      syncChips();
      apply();
    });
  }

  emptyClear.addEventListener("click", () => {
    search.value = "";
    activeFilter = "all";
    syncChips();
    apply();
    search.focus();
  });

  toolbar.hidden = false;
  syncChips();
  apply();
}

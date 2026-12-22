(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }));
  }

  const search = document.querySelector("#history-search");
  const year = document.querySelector("#history-year");
  const entries = Array.from(document.querySelectorAll(".history-entry"));
  const count = document.querySelector("#history-count");
  const noResults = document.querySelector("#history-no-results");

  function applyFilters() {
    const term = (search?.value || "").trim().toLowerCase();
    const selectedYear = year?.value || "all";
    let visible = 0;
    entries.forEach(entry => {
      const yearMatch = selectedYear === "all" || entry.dataset.year === selectedYear;
      const searchMatch = !term || (entry.dataset.search || "").toLowerCase().includes(term);
      const show = yearMatch && searchMatch;
      entry.hidden = !show;
      if (show) visible += 1;
    });
    if (count) count.textContent = visible + (visible === 1 ? " entry" : " entries");
    if (noResults) noResults.hidden = visible !== 0;
  }

  search?.addEventListener("input", applyFilters);
  year?.addEventListener("change", applyFilters);
  const yearLabel = document.querySelector("#year");
  if (yearLabel) yearLabel.textContent = String(new Date().getFullYear());
})();
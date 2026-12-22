(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  const categories = Array.from(document.querySelectorAll(".mod-category"));
  const options = Array.from(document.querySelectorAll(".mod-option"));
  const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
  const searchInput = document.querySelector("#mod-search");
  const noResults = document.querySelector("#no-results");
  let activeFilter = "all";

  function filterMods() {
    const term = (searchInput?.value || "").trim().toLowerCase();
    let visible = 0;

    categories.forEach((category) => {
      const categoryMatches = activeFilter === "all" || category.dataset.category === activeFilter;
      const categoryOptions = Array.from(category.querySelectorAll(".mod-option"));
      let visibleInCategory = 0;

      categoryOptions.forEach((item) => {
        const searchText = (item.dataset.search + " " + item.textContent).toLowerCase();
        const searchMatches = !term || searchText.includes(term);
        const show = categoryMatches && searchMatches;
        item.hidden = !show;
        if (show) {
          visible += 1;
          visibleInCategory += 1;
        }
      });

      category.hidden = !categoryMatches || visibleInCategory === 0;
    });

    if (noResults) noResults.hidden = visible !== 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      filterMods();
    });
    button.setAttribute("aria-pressed", String(button.classList.contains("selected")));
  });

  searchInput?.addEventListener("input", filterMods);

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  const sections = Array.from(document.querySelectorAll("main > section[id]"));
  const links = Array.from(document.querySelectorAll(".nav-link"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", active);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
  }
})();
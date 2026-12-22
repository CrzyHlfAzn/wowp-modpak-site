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


  // Accessible in-page preview viewer for one or more screenshots per mod.
  const imageViewer = document.querySelector("#mod-image-viewer");
  const viewerImage = document.querySelector("#mod-image-viewer-image");
  const viewerTitle = document.querySelector("#mod-image-viewer-title");
  const viewerCount = document.querySelector("#mod-image-viewer-count");
  const viewerClose = document.querySelector(".mod-image-viewer-close");
  const viewerPrev = document.querySelector(".mod-image-viewer-prev");
  const viewerNext = document.querySelector(".mod-image-viewer-next");
  let viewerImages = [];
  let viewerIndex = 0;
  let viewerOpener = null;

  function renderViewerImage() {
    if (!viewerImage || !viewerImages.length) return;
    viewerImage.src = viewerImages[viewerIndex];
    viewerImage.alt = (viewerTitle?.textContent || "Modification") + " preview " + (viewerIndex + 1);
    if (viewerCount) viewerCount.textContent = (viewerIndex + 1) + " / " + viewerImages.length;
    const multiple = viewerImages.length > 1;
    if (viewerPrev) viewerPrev.hidden = !multiple;
    if (viewerNext) viewerNext.hidden = !multiple;
  }

  document.querySelectorAll(".mod-option-preview[data-gallery]").forEach((preview) => {
    preview.addEventListener("click", (event) => {
      event.preventDefault();
      if (!imageViewer || typeof imageViewer.showModal !== "function") {
        window.open(preview.href, "_blank", "noopener");
        return;
      }
      viewerOpener = preview;
      viewerImages = (preview.dataset.gallery || preview.href).split("|").filter(Boolean);
      viewerIndex = 0;
      const option = preview.closest(".mod-option");
      if (viewerTitle) viewerTitle.textContent = option?.querySelector("h4")?.textContent?.trim() || "Modification preview";
      renderViewerImage();
      imageViewer.showModal();
      viewerClose?.focus();
    });
  });

  viewerClose?.addEventListener("click", () => imageViewer?.close());
  viewerPrev?.addEventListener("click", () => {
    if (!viewerImages.length) return;
    viewerIndex = (viewerIndex - 1 + viewerImages.length) % viewerImages.length;
    renderViewerImage();
  });
  viewerNext?.addEventListener("click", () => {
    if (!viewerImages.length) return;
    viewerIndex = (viewerIndex + 1) % viewerImages.length;
    renderViewerImage();
  });
  imageViewer?.addEventListener("click", (event) => {
    if (event.target === imageViewer) imageViewer.close();
  });
  imageViewer?.addEventListener("close", () => {
    viewerImages = [];
    viewerIndex = 0;
    viewerOpener?.focus();
    viewerOpener = null;
  });
  document.addEventListener("keydown", (event) => {
    if (!imageViewer?.open || viewerImages.length < 2) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      viewerIndex = (viewerIndex - 1 + viewerImages.length) % viewerImages.length;
      renderViewerImage();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      viewerIndex = (viewerIndex + 1) % viewerImages.length;
      renderViewerImage();
    }
  });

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
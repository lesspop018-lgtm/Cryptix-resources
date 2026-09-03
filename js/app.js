(function () {
  "use strict";

  const nav = document.getElementById("nav-list");
  const main = document.getElementById("main-content");
  const searchInput = document.getElementById("search-input");
  const resultCount = document.getElementById("result-count");
  const noResults = document.getElementById("no-results");
  const navToggle = document.getElementById("nav-toggle");
  const sidebar = document.getElementById("sidebar");

  const TYPE_LABELS = {
    video: "Video",
    article: "Article",
    tool: "Tool",
    platform: "Platform",
    course: "Course",
    channel: "Channel"
  };

  function resourcesFor(slug) {
    return RESOURCES.filter((r) => r.categories.includes(slug));
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function cardHtml(r) {
    const badges = [
      `<span class="badge type">${TYPE_LABELS[r.type] || r.type}</span>`,
      r.level === "advanced" ? `<span class="badge level-advanced">Advanced</span>` : "",
      r.status === "proposed" ? `<span class="badge proposed">Proposed</span>` : ""
    ].join("");

    return `
      <a class="card" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer"
         data-search="${escapeHtml((r.title + " " + r.description + " " + r.type).toLowerCase())}">
        <div class="card-top">
          <span class="card-title">${escapeHtml(r.title)}</span>
        </div>
        <p class="card-desc">${escapeHtml(r.description)}</p>
        ${r.note ? `<span class="card-note">${escapeHtml(r.note)}</span>` : ""}
        <div class="card-meta">${badges}</div>
      </a>
    `;
  }

  function projectCardHtml(p) {
    return `
      <a class="card project-card" href="${escapeHtml(p.url || "#")}" target="_blank" rel="noopener noreferrer"
         data-search="${escapeHtml((p.title + " " + p.description + " " + p.member).toLowerCase())}">
        <div class="card-top">
          <span class="card-title">${escapeHtml(p.title)}</span>
        </div>
        <p class="card-desc">${escapeHtml(p.description)}</p>
        <div class="card-meta">
          <span class="project-member">${escapeHtml(p.member)}</span>
          ${p.status ? `<span class="badge">${escapeHtml(p.status)}</span>` : ""}
        </div>
      </a>
    `;
  }

  function buildNav() {
    nav.innerHTML = CATEGORIES.map((c) => {
      const count = c.slug === "projects" ? PROJECTS.length : resourcesFor(c.slug).length;
      return `
        <li>
          <a href="#${c.slug}" data-slug="${c.slug}">
            <span>${escapeHtml(c.name)}</span>
            <span class="nav-count">${count}</span>
          </a>
        </li>
      `;
    }).join("");
  }

  function buildSections() {
    const rulesBox = `
      <div class="rules-box">
        <h2>Society rules</h2>
        <ul>
          <li>These resources are free to use and share for learning cybersecurity.</li>
          <li>This is a living document — members are expected to add resources and projects here.</li>
          <li>No obscene or explicit material, ever. Anyone who adds any will be removed from the society.</li>
          <li>The whole society is responsible for maintaining this and documenting progress.</li>
        </ul>
      </div>
    `;

    main.innerHTML = CATEGORIES.map((c) => {
      let body;

      if (c.slug === "projects") {
        if (PROJECTS.length === 0) {
          body = `
            <div class="empty-state">
              No projects logged yet. Add one by editing the <code>PROJECTS</code> array in
              <code>js/data.js</code> — or wire this section up to a form (see the README).
              Be the first to add yours.
            </div>
          `;
        } else {
          body = `<div class="grid">${PROJECTS.map(projectCardHtml).join("")}</div>`;
        }
      } else {
        const items = resourcesFor(c.slug);
        body = `<div class="grid">${items.map(cardHtml).join("")}</div>`;
      }

      return `
        <section class="category" id="${c.slug}">
          <div class="category-head">
            <h2>${escapeHtml(c.name)}</h2>
            <p>${escapeHtml(c.blurb)}</p>
          </div>
          ${c.slug === "start" ? rulesBox : ""}
          ${body}
        </section>
      `;
    }).join("");
  }

  function filter(query) {
    const q = query.trim().toLowerCase();
    const cards = main.querySelectorAll(".card");
    let visible = 0;

    cards.forEach((card) => {
      const match = !q || card.dataset.search.includes(q);
      card.style.display = match ? "" : "none";
      if (match) visible += 1;
    });

    main.querySelectorAll("section.category").forEach((section) => {
      const anyVisible = section.querySelectorAll('.card:not([style*="display: none"])').length > 0;
      const isEmptyState = section.querySelector(".empty-state");
      section.style.display = anyVisible || (isEmptyState && !q) ? "" : "none";
    });

    resultCount.textContent = q ? `${visible} match${visible === 1 ? "" : "es"}` : "";
    noResults.style.display = q && visible === 0 ? "block" : "none";
  }

  function setupScrollSpy() {
    const links = Array.from(nav.querySelectorAll("a"));
    const sections = CATEGORIES.map((c) => document.getElementById(c.slug));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove("active"));
            const active = nav.querySelector(`a[data-slug="${entry.target.id}"]`);
            if (active) active.classList.add("active");
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );

    sections.forEach((s) => s && observer.observe(s));
  }

  function setupMobileNav() {
    navToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) sidebar.classList.remove("open");
    });
    document.addEventListener("click", (e) => {
      if (
        sidebar.classList.contains("open") &&
        !sidebar.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        sidebar.classList.remove("open");
      }
    });
  }

  buildNav();
  buildSections();
  setupScrollSpy();
  setupMobileNav();

  searchInput.addEventListener("input", (e) => filter(e.target.value));
})();

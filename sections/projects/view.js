(() => {
  const projectId = (p) => `project-${Site.slug(p.name)}`;
  Site.view("projects", {
    render: (d) => `
      <div class="chips" role="group" aria-label="Filter projects">
        ${["All", ...d.areas].map((a, i) => {
          const n = i ? d.projects.filter((p) => p.area === a).length : d.projects.length;
          return `<button type="button" data-area="${i ? Site.esc(a) : ""}" aria-pressed="${!i}">${Site.esc(a)} (${n})</button>`;
        }).join("")}
      </div>
      <div class="projects">${d.projects.map((p) => `
        <article id="${projectId(p)}" data-area="${Site.esc(p.area)}">
          <p class="project-meta"><span>${Site.esc(p.area)}</span><span>${Site.esc(p.date)}</span></p>
          <h3>${Site.esc(p.name)}</h3>
          ${p.result ? `<p class="result"><b>${Site.esc(p.result.value)}</b> ${Site.esc(p.result.label)}</p>` : ""}
          ${Site.list(p.points)}
          ${Site.tags(p.tags)}
          ${p.links?.length ? `<p class="project-links">${p.links.map((l) => Site.link(l)).join("")}</p>` : ""}
        </article>`).join("")}
      </div>`,
    mount(el) {
      const buttons = [...el.querySelectorAll(".chips button")];
      const cards = [...el.querySelectorAll("article")];
      const filter = (area) => {
        buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.area === area)));
        cards.forEach((c) => { c.hidden = Boolean(area) && c.dataset.area !== area; });
      };
      buttons.forEach((b) => b.addEventListener("click", () => filter(b.dataset.area)));
      el.closest(".sec").addEventListener("site:reveal", (e) => { if (e.detail.hidden) filter(""); });
    },
    index: (d) => d.projects.map((p) => ({ label: p.name, meta: "Project", words: p.area, tags: p.tags, target: projectId(p) })),
  });
})();

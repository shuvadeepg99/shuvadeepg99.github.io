Site.view("skills", {
  render(d) {
    const work = [...(Site.data("projects")?.projects ?? []), ...(Site.data("experience")?.jobs ?? []), Site.data("thesis") ?? {}];
    const used = new Set(work.flatMap((w) => w.tags ?? []).map((t) => t.toLowerCase()));
    return `<dl class="skills">${d.groups.map((g) => `
      <div><dt>${Site.esc(g.name)}</dt><dd>${g.skills.map((s) => used.has(s.toLowerCase())
        ? `<button type="button" title="Find work that used ${Site.esc(s)}">${Site.esc(s)}</button>`
        : `<span>${Site.esc(s)}</span>`).join("")}</dd></div>`).join("")}</dl>
      <p class="muted skills-hint">Select an underlined skill to find the work that used it.</p>`;
  },
  mount(el) {
    el.addEventListener("click", (e) => {
      const b = e.target.closest("dd button");
      if (b) Site.searchTag(b.textContent);
    });
  },
});

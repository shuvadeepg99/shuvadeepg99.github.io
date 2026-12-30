Site.view("about", {
  render: (d) => `
    ${d.lead ? `<p class="lead">${Site.md(d.lead)}</p>` : ""}
    <div class="about-grid">
      <div class="prose">${d.paragraphs.map((p) => `<p>${Site.md(p)}</p>`).join("")}</div>
      <div>
        <h3>${Site.esc(d.focusTitle)}</h3>
        <ul class="focus">${d.focus.map((f) => `<li>${Site.esc(f)}</li>`).join("")}</ul>
      </div>
    </div>`,
});

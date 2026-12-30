Site.view("education", {
  render: (d) => `
    <div class="degrees">${d.degrees.map((g) => `
      <article>
        <p class="cgpa">${Site.esc(g.cgpa)}<span>CGPA / 10</span></p>
        <div>
          <h3>${Site.esc(g.school)}</h3>
          <p>${Site.esc(g.degree)}</p>
          <p class="muted">${Site.esc(g.dates)}</p>
          ${g.note ? `<p class="note">${Site.esc(g.note)}</p>` : ""}
          <p class="muted text">${Site.md(g.text)}</p>
        </div>
      </article>`).join("")}</div>
    <ul class="honours">${d.honours.map((h) => `<li><h3>${Site.esc(h.name)}</h3><p class="muted">${Site.md(h.text)}</p></li>`).join("")}</ul>`,
});

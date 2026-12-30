(() => {
  const FIELDS = ["code", "name", "type", "credits", "grade"];
  const HEADS = { code: "Code", name: "Course", type: "Type", credits: "Credits", grade: "Grade" };

  const parse = (text) => text.split("\n").map((l) => l.trim()).filter(Boolean).map((line) => {
    const cells = line.split("|").map((c) => c.trim());
    if (cells.length !== FIELDS.length) throw new Error(`course line needs ${FIELDS.length} fields separated by "|": ${line}`);
    return Object.fromEntries(FIELDS.map((f, i) => [f, cells[i]]));
  });

  // Turns the text blocks into rows and gives every course a page id.
  const read = (p) => p.terms.map((t, ti) => ({
    ...t, rows: parse(t.courses).map((c, ci) => ({ ...c, id: `course-${p.id}-${ti + 1}-${ci + 1}` })),
  }));

  function counts(p, rows) {
    const grades = [...new Set([...Object.keys(p.scale ?? {}), ...rows.map((r) => r.grade)])].filter(Boolean);
    return grades.map((g) => ({ grade: g, points: p.scale?.[g], n: rows.filter((r) => r.grade === g).length })).filter((g) => g.n);
  }

  function programme(p, i) {
    const terms = read(p);
    const rows = terms.flatMap((t) => t.rows);
    const fields = FIELDS.filter((f) => rows.some((r) => r[f]));
    const top = Object.keys(p.scale ?? {})[0];
    return `
      <div class="programme" id="programme-${p.id}" data-programme="${p.id}"${i ? " hidden" : ""}>
        <div class="programme-head">
          <p class="cgpa">${Site.esc(p.cgpa)}<span>CGPA / 10</span></p>
          <div>
            <h3>${Site.esc(p.name)}</h3>
            <p class="muted">${Site.esc(p.school)}${rows.length ? `, ${rows.length} courses` : ""}</p>
            ${p.note ? `<p class="note">${Site.esc(p.note)}</p>` : ""}
          </div>
          ${rows.length ? `<ul class="counts" aria-label="Number of courses at each grade">${counts(p, rows).map((g) => `
            <li><b>${g.n}</b><span>${Site.esc(g.grade)}${g.points != null ? ` <small>= ${Site.esc(g.points)}</small>` : ""}</span></li>`).join("")}</ul>` : ""}
        </div>
        ${rows.length ? `<table role="table">
          <thead role="rowgroup"><tr role="row">${fields.map((f, i) => `<th role="columnheader" aria-colindex="${i + 1}" scope="col" class="${f}">${HEADS[f]}</th>`).join("")}</tr></thead>
          ${terms.map((t) => `<tbody role="rowgroup">
            <tr role="row" class="term"><th role="rowheader" colspan="${fields.length}" scope="rowgroup">${Site.esc(t.name)}${t.cgpa ? `<span>CGPA to date ${Site.esc(t.cgpa)}</span>` : ""}</th></tr>
            ${t.rows.map((r) => `<tr role="row" id="${r.id}">${fields.map((f, i) =>
              `<td role="cell" aria-colindex="${i + 1}" class="${f}${f === "grade" && r.grade === top ? " top" : ""}">${Site.esc(r[f])}</td>`).join("")}</tr>`).join("")}
          </tbody>`).join("")}
        </table>` : ""}
      </div>`;
  }

  Site.view("courses", {
    render: (d) => `
      ${d.programmes.length > 1 ? `<div class="chips" role="group" aria-label="Choose a degree">${d.programmes.map((p, i) =>
        `<button type="button" data-programme="${p.id}" aria-pressed="${!i}">${Site.esc(p.tab)}</button>`).join("")}</div>` : ""}
      ${d.programmes.map(programme).join("")}`,
    mount(el) {
      const show = (id) => {
        el.querySelectorAll(".chips button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.programme === id)));
        el.querySelectorAll(".programme").forEach((p) => { p.hidden = p.dataset.programme !== id; });
      };
      el.querySelectorAll(".chips button").forEach((b) => b.addEventListener("click", () => show(b.dataset.programme)));
      el.closest(".sec").addEventListener("site:reveal", (e) => {
        const p = e.detail.closest(".programme");
        if (p) show(p.dataset.programme);
      });
    },
    index: (d) => d.programmes.flatMap((p) => [
      { label: p.name, meta: "Degree", words: `${p.tab} ${p.school} grades`, target: `programme-${p.id}` },
      ...read(p).flatMap((t) => t.rows.map((r) => ({ label: `${r.code} ${r.name}`.trim(), meta: "Course", words: `${p.tab} ${t.name} ${r.type}`, target: r.id }))),
    ]),
  });
})();

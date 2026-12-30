(() => {
  const node = (n, cls = "") => `<div class="node ${cls}"><b>${Site.esc(n.name)}</b><span>${Site.esc(n.job)}</span></div>`;
  Site.view("thesis", {
    render: (d) => `
      <h3 class="thesis-name">${Site.esc(d.name)}</h3>
      <dl class="facts">${d.facts.map((f) => `<div><dt>${Site.esc(f.label)}</dt><dd>${Site.esc(f.value)}</dd></div>`).join("")}</dl>
      <figure class="flow" aria-label="How the thesis model works">
        <div class="stage models">${d.flow.models.map((m) => node(m)).join("")}</div>
        <div class="stage">
          ${node(d.flow.forecast, "key")}
          <div class="node limits"><b>Limits</b>${d.flow.limits.map((l) => `<span>${Site.esc(l)}</span>`).join("")}</div>
        </div>
        <div class="stage">${node(d.flow.optimiser, "key")}</div>
        <div class="stage">${node(d.flow.output, "out")}</div>
      </figure>
      <div class="parts">${d.parts.map((p) => `<div><h3>${Site.esc(p.name)}</h3><p>${Site.md(p.text)}</p></div>`).join("")}</div>
      ${Site.tags(d.tags)}`,
    index: (d) => [{ label: d.name, meta: "Thesis", tags: d.tags, target: "thesis" }],
  });
})();

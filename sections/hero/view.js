Site.view("hero", {
  render: (d) => `
    <div class="hero-text">
      <h1>${Site.esc(d.name)}</h1>
      <p class="intro">${Site.md(d.intro)}</p>
      <p class="muted">${Site.md(d.detail)}</p>
      <p class="hero-buttons">${d.buttons.map((b, i) => Site.link(b, i ? "button" : "button primary")).join("")}</p>
      <dl class="figures">${d.figures.map((f) =>
        `<div><dt>${Site.esc(f.label)}</dt><dd>${Site.esc(f.value)}</dd></div>`).join("")}</dl>
    </div>
    <div class="hero-photo">
      <img src="${Site.esc(d.photo.src)}" alt="${Site.esc(d.photo.alt)}" width="900" height="1600" fetchpriority="high"
        style="object-position:${Site.esc(d.photo.focus)};transform-origin:${Site.esc(d.photo.focus)};transform:scale(${Number(d.photo.zoom) || 1})">
    </div>`,
});

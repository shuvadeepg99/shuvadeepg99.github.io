Site.view("contact", {
  render: (d) => `
    <p class="contact-text">${Site.md(d.text)}</p>
    <p><a class="contact-email" href="mailto:${Site.esc(d.email)}">${Site.esc(d.email).replace("@", "<wbr>@")}</a></p>
    <dl class="contact-links">${d.links.map((l) => `<div><dt>${Site.esc(l.name)}</dt><dd>${Site.link(l)}</dd></div>`).join("")}</dl>
    <footer>${Site.esc(d.footer)}</footer>`,
});

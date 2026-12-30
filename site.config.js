// Site-wide settings. Section content lives in sections/<id>/config.js.
Site.configure({
  name: "Shuvadeep Ghosh",
  role: "AI Scientist",

  // Used by the "Open on GitHub" link in every Config view.
  repo: "https://github.com/shuvadeepg99/shuvadeepg99.github.io",
  branch: "main",

  // Shown in the side rail and in search (Cmd/Ctrl + K).
  links: [
    { label: "Email",    url: "mailto:giamshuvadeep@gmail.com" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/shuvadeep1999" },
    { label: "GitHub",   url: "https://github.com/shuvadeepg99" },
  ],

  // Page order. Move a line to reorder, set show: false to hide.
  // Each id is a folder inside sections/.
  sections: [
    { id: "hero",       label: "Home",       show: true },
    { id: "about",      label: "About",      show: true },
    { id: "experience", label: "Experience", show: true },
    { id: "projects",   label: "Projects",   show: true },
    { id: "thesis",     label: "Thesis",     show: true },
    { id: "education",  label: "Education",  show: true },
    { id: "courses",    label: "Coursework", show: true },
    { id: "skills",     label: "Skills",     show: true },
    { id: "contact",    label: "Contact",    show: true },
  ],

  // Every colour and font on the site comes from here.
  theme: {
    bg:       "#0c1219",
    surface:  "#141d28",
    line:     "#293747",
    text:     "#eaf0f5",
    muted:    "#a3b3c2",
    accent:   "#ff8f70",
    accent2:  "#8ec5ea",
    onAccent: "#1a0d08",
    font:     "'Hanken Grotesk', system-ui, sans-serif",
    mono:     "'Martian Mono', ui-monospace, Menlo, monospace",
  },
});

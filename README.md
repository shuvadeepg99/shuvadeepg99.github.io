# shuvadeepg99.github.io

Personal site. Plain HTML, CSS and JavaScript with no build step: edit a file, refresh `index.html`, push.

## Where things are

| To change | Edit |
| --- | --- |
| Colours, fonts, section order, hide a section | `site.config.js` |
| The words in a section | `sections/<name>/config.js` |
| A section's layout | `sections/<name>/view.js` |
| A section's styling | `sections/<name>/style.css` |
| Navigation, search, Page/Config switch | `core/` |
| Page title and link preview | `index.html` |

Text in config files can use `**bold**` and `*italic*`.

## Edit courses and grades

Open `sections/courses/config.js`. Each degree has a grade `scale` and a list of `terms`, with one course per line:

```
code | course name | type | credits | grade
```

Leave a field blank if you don't have it, but keep the bars. Course and grade counts update themselves.

## Add a section

1. Create `sections/<name>/` with `config.js`, `view.js` and `style.css`. `sections/about/` is the simplest one to copy.
2. Use the same name in `Site.content("<name>", ...)` and `Site.view("<name>", ...)`.
3. Add `{ id: "<name>", label: "...", show: true }` to `sections` in `site.config.js`.

If a config file has a mistake, that section shows an error while you preview locally and is left out on the live site. The rest of the page still loads.

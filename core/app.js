// Loads the sections named in site.config.js, renders them, and runs the
// shared interface: navigation, Page/Config switch, search.
//
//   Site.content(id, data)   called by sections/<id>/config.js
//   Site.view(id, view)      called by sections/<id>/view.js
//     view.render(data)      returns the section's HTML
//     view.mount(el, data)   optional: attach behaviour after render
//     view.index(data)       optional: [{ label, meta, target, words, tags }] for search
(() => {
  const content = {}, views = {};
  let site;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  // Text in config files may use **bold** and *italic*.
  const md = (s) => esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const list = (items) => `<ul class="points">${(items || []).map((t) => `<li>${md(t)}</li>`).join("")}</ul>`;
  const tags = (items) => `<ul class="tags">${(items || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  const link = (l, cls = "") => {
    const ext = /^https?:/.test(l.url) ? ' target="_blank" rel="noopener"' : "";
    return `<a class="${cls}" href="${esc(l.url)}"${ext}>${esc(l.label)}</a>`;
  };

  const loadScript = (src) => new Promise((done) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = s.onerror = done;
    document.head.append(s);
  });
  const loadStyle = (href) => new Promise((done) => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    l.onload = l.onerror = done;
    document.head.append(l);
  });

  async function configure(config) {
    site = config;
    for (const [key, value] of Object.entries(site.theme)) {
      document.documentElement.style.setProperty(`--${key}`, value);
    }
    site.sections = site.sections.filter((s) => s.show !== false);
    const dom = new Promise((done) => {
      if (document.readyState !== "loading") done();
      else document.addEventListener("DOMContentLoaded", done);
    });
    await Promise.all([dom, ...site.sections.flatMap(({ id }) => [
      loadStyle(`sections/${id}/style.css`),
      loadScript(`sections/${id}/config.js`),
      loadScript(`sections/${id}/view.js`),
    ])]);
    render();
  }

  // ── Sections ──────────────────────────────────────────────

  const isLocal = ["", "localhost", "127.0.0.1"].includes(location.hostname);

  function render() {
    const main = document.getElementById("main");
    site.sections = site.sections.filter((s) => {
      const el = document.createElement("section");
      el.id = s.id;
      el.className = `sec sec-${s.id}`;
      try {
        if (!content[s.id]) throw new Error(`sections/${s.id}/config.js is missing or has a syntax error`);
        if (!views[s.id]) throw new Error(`sections/${s.id}/view.js is missing or has a syntax error`);
        const data = content[s.id];
        const title = data.title ? `<h2 id="${s.id}-title">${esc(data.title)}</h2>` : "";
        el.setAttribute("aria-label", data.title || s.label);
        el.innerHTML = `
          <div class="sec-head">${title}
            <div class="switch" role="group" aria-label="${esc(s.label)}: page or config">
              <button type="button" data-mode="page" aria-pressed="true">Page</button>
              <button type="button" data-mode="config" aria-pressed="false">Config</button>
            </div>
          </div>
          <div class="sec-page">${views[s.id].render(data)}</div>
          <div class="sec-config" hidden></div>`;
        main.append(el);
        views[s.id].mount?.(el.querySelector(".sec-page"), data);
        el.querySelector(".switch").addEventListener("click", (e) => {
          const mode = e.target.dataset.mode;
          if (mode) setMode(s.id, mode);
        });
        return true;
      } catch (err) {
        console.error(`[site] section "${s.id}" skipped:`, err);
        el.remove();
        // Visitors never see this; it only helps while editing locally.
        if (isLocal) {
          el.innerHTML = `<p class="broken"><strong>${esc(s.id)}</strong> did not load: ${esc(err.message)}. See the browser console for the line number.</p>`;
          main.append(el);
        }
        return false;
      }
    });
    renderRail();
    setupSearch();
    trackActive();
    // Drop in-page links to sections that are hidden or failed to load.
    for (const a of main.querySelectorAll('.sec-page a[href^="#"]')) {
      if (!document.getElementById(a.hash.slice(1))) a.remove();
    }
    followHash();
  }

  function followHash() {
    const go = () => {
      let id = location.hash.slice(1);
      try { id = decodeURIComponent(id); } catch { /* malformed: use as is */ }
      if (id) goTo(id, { remember: false, behavior: "instant" });
    };
    addEventListener("hashchange", go);
    go();
    // Web fonts change the page height, so line up again unless the visitor has moved.
    let moved = false;
    for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) {
      addEventListener(type, () => { moved = true; }, { once: true, passive: true });
    }
    document.fonts.ready.then(() => { if (!moved) go(); });
  }

  // ── Page / Config switch ──────────────────────────────────

  const TOKENS = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b(true|false|null|\d+(?:\.\d+)?)\b|([A-Za-z_]\w*)(?=\s*:)/g;
  function highlight(code) {
    let out = "", last = 0;
    for (const m of code.matchAll(TOKENS)) {
      const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "n" : "k";
      out += esc(code.slice(last, m.index)) + `<span class="${cls}">${esc(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    return out + esc(code.slice(last));
  }

  async function readConfig(id) {
    try {
      if (location.protocol === "file:") throw new Error("fetch is blocked for local files");
      const res = await fetch(`sections/${id}/config.js`);
      if (!res.ok) throw new Error(res.status);
      return (await res.text()).trimEnd();
    } catch {
      // Opened straight from disk, where fetch is blocked: show the loaded data.
      return `Site.content("${id}", ${JSON.stringify(content[id], null, 2)});`;
    }
  }

  async function setMode(id, mode) {
    const el = document.getElementById(id);
    const panel = el.querySelector(".sec-config");
    const config = mode === "config";
    for (const b of el.querySelectorAll(".switch button")) {
      b.setAttribute("aria-pressed", String(b.dataset.mode === mode));
    }
    el.classList.toggle("show-config", config);
    el.querySelector(".sec-page").hidden = config;
    panel.hidden = !config;
    if (!config || panel.dataset.ready) return;
    panel.dataset.ready = "1";
    const path = `sections/${id}/config.js`;
    const code = await readConfig(id);
    const lines = code.split("\n").map((_, i) => i + 1).join("\n");
    panel.innerHTML = `
      <div class="code-bar">
        <span class="path">${path}</span>
        <button type="button" class="copy">Copy</button>
        ${link({ label: "Open on GitHub", url: `${site.repo}/blob/${site.branch}/${path}` })}
      </div>
      <div class="code" tabindex="0" role="region" aria-label="${path}">
        <pre class="gutter" aria-hidden="true">${lines}</pre><pre><code>${highlight(code)}</code></pre>
      </div>`;
    const copy = panel.querySelector(".copy");
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code);
        copy.textContent = "Copied";
      } catch {
        copy.textContent = "Copy failed";
      }
      setTimeout(() => { copy.textContent = "Copy"; }, 1600);
    });
  }

  // ── Navigation ────────────────────────────────────────────

  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);

  function renderRail() {
    const rail = document.getElementById("rail");
    rail.innerHTML = `
      <a class="brand" href="#${site.sections[0]?.id ?? "main"}">${esc(site.name)}<span>${esc(site.role)}</span></a>
      <button type="button" class="menu" aria-expanded="false" aria-controls="rail-body">Menu</button>
      <div class="rail-body" id="rail-body">
        <button type="button" class="find">Search<kbd>${isMac ? "⌘" : "Ctrl"} K</kbd></button>
        <nav aria-label="Sections"><ul>${site.sections.map((s) =>
          `<li><a href="#${s.id}">${esc(s.label)}</a></li>`).join("")}</ul></nav>
        <p class="rail-links">${site.links.map((l) => link(l)).join("")}</p>
      </div>`;
    const menu = rail.querySelector(".menu");
    const setOpen = (open) => {
      rail.classList.toggle("open", open);
      menu.setAttribute("aria-expanded", String(open));
      menu.textContent = open ? "Close" : "Menu";
    };
    menu.addEventListener("click", () => setOpen(!rail.classList.contains("open")));
    rail.addEventListener("click", (e) => { if (e.target.closest("a, .find")) setOpen(false); });
    rail.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && rail.classList.contains("open")) { setOpen(false); menu.focus(); }
    });
    rail.querySelector(".find").addEventListener("click", () => openSearch());
  }

  function trackActive() {
    const anchors = [...document.querySelectorAll(".rail nav a")];
    let queued = false;
    const update = () => {
      queued = false;
      const line = innerHeight * 0.35;
      let current = site.sections[0]?.id;
      for (const { id } of site.sections) {
        if (document.getElementById(id).getBoundingClientRect().top <= line) current = id;
      }
      // The last section may be too short to ever reach the line.
      if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = site.sections.at(-1)?.id;
      for (const a of anchors) {
        if (a.hash === `#${current}`) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      }
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    update();
  }

  // Scrolls to an element, first letting its section reveal it
  // (leave Config view, clear a filter, switch a tab).
  function goTo(id, { remember = true, behavior = "auto" } = {}) {
    const el = document.getElementById(id);
    if (!el) return;
    const sec = el.closest(".sec");
    if (sec) {
      if (sec !== el && sec.classList.contains("show-config")) setMode(sec.id, "page");
      sec.dispatchEvent(new CustomEvent("site:reveal", { detail: el }));
    }
    el.scrollIntoView({ behavior });
    // Keyboard users continue from here, not from where they were.
    if (!el.matches("a, button, input, [tabindex]")) el.tabIndex = -1;
    el.focus({ preventScroll: true });
    if (sec && sec !== el) {
      el.classList.remove("flash");
      void el.offsetWidth; // restart the animation
      el.classList.add("flash");
    }
    if (remember) history.pushState(null, "", `#${id}`);
  }

  // ── Search ────────────────────────────────────────────────

  let openSearch = () => {};

  function setupSearch() {
    const entries = [];
    for (const s of site.sections) {
      entries.push({ label: s.label, meta: "Section", run: () => { setMode(s.id, "page"); goTo(s.id); } });
      try {
        for (const item of views[s.id].index?.(content[s.id]) ?? []) {
          entries.push({ ...item, run: () => goTo(item.target) });
        }
      } catch (err) {
        console.error(`[site] section "${s.id}" left out of search:`, err);
      }
    }
    for (const s of site.sections) {
      entries.push({ label: `${s.label} config`, meta: "Source", run: () => { setMode(s.id, "config"); goTo(s.id); } });
    }
    for (const l of site.links) {
      entries.push({ label: l.label, meta: "Link", run: () => {
        if (/^https?:/.test(l.url)) open(l.url, "_blank", "noopener"); else location.href = l.url;
      } });
    }

    const box = document.createElement("dialog");
    box.className = "search";
    box.setAttribute("aria-label", "Search this site");
    box.innerHTML = `
      <input type="text" id="search-input" role="combobox" aria-expanded="true" aria-controls="search-results"
        aria-autocomplete="list" aria-label="Search" placeholder="Search projects, courses, skills" autocomplete="off" spellcheck="false">
      <ul id="search-results" role="listbox" tabindex="-1" aria-label="Results"></ul>
      <p class="none" role="status"></p>`;
    document.body.append(box);
    const input = box.querySelector("input");
    const ul = box.querySelector("ul");
    let hits = [], at = 0;

    const paint = () => {
      [...ul.children].forEach((li, i) => li.setAttribute("aria-selected", String(i === at)));
      if (hits.length) input.setAttribute("aria-activedescendant", `hit-${at}`);
      else input.removeAttribute("aria-activedescendant");
      ul.children[at]?.scrollIntoView({ block: "nearest" });
    };
    const search = (tagOnly = false) => {
      const query = input.value.trim().toLowerCase();
      const words = query.split(/\s+/).filter(Boolean);
      const hasTag = (e) => (e.tags ?? []).some((t) => t.toLowerCase() === query);
      const matches = (e) => {
        const hay = `${e.label} ${e.meta} ${e.words ?? ""} ${(e.tags ?? []).join(" ")}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      };
      const tagged = entries.filter(hasTag);
      hits = tagOnly ? tagged : [...tagged, ...entries.filter((e) => !hasTag(e) && matches(e))];
      at = 0;
      ul.innerHTML = hits.map((e, i) =>
        `<li role="option" id="hit-${i}" data-i="${i}"><span>${esc(e.label)}</span><small>${esc(e.meta)}</small></li>`).join("");
      box.querySelector(".none").textContent = hits.length ? "" : "Nothing matches that.";
      paint();
    };
    const choose = (i) => {
      const hit = hits[i];
      if (!hit) return;
      box.close();
      hit.run();
    };
    input.addEventListener("input", () => search());
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (hits.length) at = (at + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length;
        paint();
      } else if (e.key === "Enter" && !e.isComposing) {
        e.preventDefault();
        choose(at);
      }
    });
    ul.addEventListener("click", (e) => {
      const li = e.target.closest("li");
      if (li) choose(Number(li.dataset.i));
    });
    box.addEventListener("click", (e) => { if (e.target === box) box.close(); });

    openSearch = (query = "", tagOnly = false) => {
      input.value = query;
      if (!box.open) box.showModal();
      search(tagOnly);
      input.focus();
    };
    addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (box.open) box.close(); else openSearch();
      }
    });
  }

  window.Site = {
    configure,
    content: (id, data) => { content[id] = data; },
    view: (id, view) => { views[id] = view; },
    data: (id) => content[id],
    searchTag: (tag) => openSearch(tag, true),
    esc, md, slug, list, tags, link,
  };
})();

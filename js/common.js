/* Shared by every page: header, footer, blog loading and project illustrations. */
(() => {
  const S = window.SITE;
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  window.esc = esc;

  /* ---------- Header ---------- */
  function header() {
    const el = document.getElementById("site-header");
    if (!el) return;
    el.innerHTML = `
      <a class="skip" href="#main">Skip to content</a>
      <div class="promo" id="promo"><span>Writing about LLM applications, production agentic systems and distributed agents.</span> <a href="blog.html">Read the blog</a></div>
      <nav class="nav" aria-label="Main">
        <div class="nav-inner">
          <a class="brand" href="index.html" aria-label="${esc(S.name)}, home">
            <span class="brand-mark" aria-hidden="true">MS</span><span class="brand-name">${esc(S.name)}</span>
          </a>
          <ul class="nav-links" id="nav-links">
            <li><a href="index.html#experience">Experience</a></li>
            <li><a href="index.html#projects">Projects</a></li>
            <li><a href="blog.html">Blog</a></li>
            <li><a href="index.html#contact">Contact</a></li>
          </ul>
          <div class="nav-right">
            <a class="plain" href="mailto:${esc(S.email)}">Email me</a>
            <button class="nav-menu" type="button" aria-expanded="false" aria-controls="nav-links">Menu</button>
            <a class="nav-cta" href="${esc(S.cv)}" download>Download CV</a>
          </div>
        </div>
      </nav>`;
    const nav = el.querySelector(".nav");
    const btn = el.querySelector(".nav-menu");
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Close" : "Menu";
    });
    el.querySelectorAll(".nav-links a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "Menu";
      }),
    );
  }

  /* ---------- Pixel blocks for the footer edge ---------- */
  function pixels(cols, rows, seed) {
    let x = seed;
    const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
    const u = 22;
    let rects = "";
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const density = (r + 1) / rows; // denser towards the bottom
        const v = rnd();
        if (v < density * 0.55) rects += `<rect x="${c * u}" y="${r * u}" width="${u}" height="${u}" fill="#8a05ff"/>`;
        else if (v < density * 0.8) rects += `<rect x="${c * u}" y="${r * u}" width="${u}" height="${u}" fill="#e5dcff"/>`;
      }
    }
    return `<svg viewBox="0 0 ${cols * u} ${rows * u}" preserveAspectRatio="xMidYMax slice" width="100%" height="100%" aria-hidden="true">${rects}</svg>`;
  }

  /* ---------- Footer ---------- */
  function footer() {
    const el = document.getElementById("site-footer");
    if (!el) return;
    const year = new Date().getFullYear();
    const projectLinks =
      window.PROJECTS.slice(0, 5)
        .map((p) => `<li><a href="project.html?p=${esc(p.slug)}">${esc(p.title)}</a></li>`)
        .join("") + `<li><a href="projects.html">All projects</a></li>`;
    el.innerHTML = `
      <footer class="footer grid-bg">
        <div class="footer-pixels">${pixels(8, 30, 7)}</div>
        <div class="footer-slab">
          <div class="footer-cols">
            <div class="footer-about"><p>${esc(S.name)}, AI engineer in ${esc(S.location)}.</p></div>
            <div><h4>Sections</h4><ul>
              <li><a href="index.html#experience">Experience</a></li>
              <li><a href="index.html#projects">Projects</a></li>
              <li><a href="blog.html">Blog</a></li>
              <li><a href="index.html#contact">Contact</a></li>
            </ul></div>
            <div><h4>Projects</h4><ul>${projectLinks}</ul></div>
            <div><h4>Elsewhere</h4><ul>
              <li><a href="mailto:${esc(S.email)}">Email</a></li>
              <li><a href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>
              <li><a href="${esc(S.github)}" target="_blank" rel="noopener">GitHub</a></li>
              <li><a href="${esc(S.cv)}" download>Download CV</a></li>
            </ul></div>
          </div>
        </div>
      </footer>
      <div class="wrap footer-bottom">
        <nav aria-label="Social">
          <a href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
          <a href="${esc(S.github)}" target="_blank" rel="noopener">GitHub</a>
          <a href="mailto:${esc(S.email)}">Email</a>
        </nav>
        <span>© ${year} ${esc(S.name)}</span>
      </div>`;
  }

  /* ---------- Blog posts (Markdown files listed in blog/posts.json) ---------- */
  function parseFrontMatter(src) {
    const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src);
    const meta = {};
    if (!m) return { meta, body: src };
    for (const line of m[1].split(/\r?\n/)) {
      const kv = /^([A-Za-z_][\w-]*)\s*:\s*(.*)$/.exec(line);
      if (!kv) continue;
      let v = kv[2].replace(/\s+#.*$/, "").trim();
      if (/^\[.*\]$/.test(v)) {
        v = v
          .slice(1, -1)
          .split(",")
          .map((s) => s.trim().replace(/^["']|["']$/g, ""))
          .filter(Boolean);
      } else {
        v = v.replace(/^["']|["']$/g, "");
        if (v === "true") v = true;
        else if (v === "false") v = false;
      }
      meta[kv[1]] = v;
    }
    return { meta, body: src.slice(m[0].length) };
  }

  async function loadPost(file) {
    const res = await fetch(`blog/posts/${file}`, { cache: "no-cache" });
    if (!res.ok) throw new Error(`Could not load ${file} (${res.status})`);
    const src = await res.text();
    const { meta, body } = parseFrontMatter(src);
    const slug = file.replace(/\.md$/, "");
    const words = body.replace(/\$\$[\s\S]*?\$\$|```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
    return {
      slug,
      file,
      title: meta.title || slug,
      description: meta.description || "",
      date: meta.date || "",
      tags: Array.isArray(meta.tags) ? meta.tags : meta.tags ? [meta.tags] : [],
      draft: meta.draft === true,
      image: meta.image || "",
      imageAlt: meta.imageAlt || "",
      minutes: Math.max(1, Math.round(words / 220)),
      body,
    };
  }

  let postsPromise;
  window.loadPosts = function loadPosts() {
    postsPromise ??= fetch("blog/posts.json", { cache: "no-cache" })
      .then((r) => {
        if (!r.ok) throw new Error("blog/posts.json is missing");
        return r.json();
      })
      .then((files) => Promise.all(files.map((f) => loadPost(f).catch(() => null))))
      .then((posts) =>
        posts.filter((p) => p && !p.draft).sort((a, b) => String(b.date).localeCompare(String(a.date))),
      );
    return postsPromise;
  };
  window.loadPost = loadPost;

  window.formatDate = (iso) => {
    const d = new Date(`${iso}T00:00:00`);
    return isNaN(d) ? esc(iso) : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  };

  window.postRow = (p) => `
    <li><a class="post-row" href="post.html?p=${esc(p.slug)}">
      <span class="eyebrow">${formatDate(p.date)}<br>${p.minutes} min read</span>
      <span><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p></span>
      <span class="link-arrow">Read post</span>
    </a></li>`;

  /* ---------- Project illustrations: small product mock-ups on a colour block ---------- */
  const THEMES = {
    splat: { bg: "#efe6ff", line: "#c9a3ff", strong: "#8a05ff" },
    scan: { bg: "#d8f5e7", line: "#86d5af", strong: "#2e9e6b" },
    doc: { bg: "#ffe6c9", line: "#f0b77a", strong: "#e0803a" },
    wave: { bg: "#dcf0ff", line: "#93cbf1", strong: "#1f78c1" },
    graph: { bg: "#ffe3ef", line: "#f3a6c8", strong: "#d63f86" },
    ledger: { bg: "#d8f5e7", line: "#86d5af", strong: "#2e9e6b" },
  };

  function splats() {
    let x = 11;
    const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
    let s = "";
    for (let i = 0; i < 46; i++) {
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd()) * 70;
      const cx = 160 + Math.cos(a) * r * 1.6;
      const cy = 62 + Math.sin(a) * r * 0.7;
      const rx = 5 + rnd() * 12;
      const ry = 2 + rnd() * 5;
      const rot = Math.round(rnd() * 180);
      const c = rnd() < 0.7 ? "#8a05ff" : "#e0803a";
      s += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${rot} ${cx.toFixed(1)} ${cy.toFixed(1)})" fill="${c}" fill-opacity="${(0.25 + rnd() * 0.5).toFixed(2)}"/>`;
    }
    return `<svg viewBox="0 0 320 124" width="100%" height="100%" aria-hidden="true">${s}</svg>`;
  }

  const ARTS = {
    splat: () => `
      <div class="blocks"><i></i><i></i><i></i></div>
      <div class="card" style="left:10%;top:16%;width:80%">
        <div class="card-head"><span>scene / reconstruction</span><span class="ok">Rendering</span></div>
        <div style="height:150px;padding:6px 10px">${splats()}</div>
      </div>`,
    scan: () => `
      <div class="blocks"><i></i><i></i></div>
      <div class="card" style="left:10%;top:16%;width:80%">
        <div class="card-head"><span>chest-xray.png</span><span class="ok">Analysed</span></div>
        <div style="display:grid;grid-template-columns:96px 1fr;gap:14px;padding:12px">
          <svg viewBox="0 0 96 110" style="background:#1d2b25" aria-hidden="true"><g fill="none" stroke="#cfe9dc" stroke-opacity=".75" stroke-width="2">
            <path d="M48 8v94"/><path d="M46 26c-14 0-26 6-30 16M50 26c14 0 26 6 30 16"/><path d="M46 40c-15 0-27 7-31 17M50 40c15 0 27 7 31 17"/>
            <path d="M46 54c-15 0-27 7-31 17M50 54c15 0 27 7 31 17"/><path d="M46 68c-13 0-23 6-27 14M50 68c13 0 23 6 27 14"/></g></svg>
          <div style="display:grid;gap:9px;align-content:center">
            <span class="mono">Normal</span><span class="bar dim" style="width:28%"></span>
            <span class="mono">Pneumonia</span><span class="bar" style="width:82%"></span>
            <span class="mono">Tuberculosis</span><span class="bar dim" style="width:16%"></span>
          </div>
        </div>
      </div>`,
    doc: () => `
      <div class="card" style="left:10%;top:14%;width:52%">
        <div class="card-head"><span>invoice.pdf</span><span class="mono">OCR</span></div>
        <div style="display:grid;gap:7px;padding:10px 12px">
          <span class="mono">Vendor</span><span class="field">Northline Supplies</span>
          <span class="mono">Item</span><span class="field">Printer paper, 40 boxes</span>
          <span class="mono">Total</span><span class="field"><span class="mark">•••••</span></span>
        </div>
      </div>
      <div class="card" style="left:56%;top:48%;width:38%">
        <div class="card-head"><span>Suggestion</span></div>
        <div style="padding:10px 12px"><span class="ok">Cheaper vendor found</span><div class="bar" style="width:60%;margin-top:10px"></div></div>
      </div>`,
    wave: () => {
      let bars = "";
      const hs = [8, 14, 22, 12, 30, 18, 26, 10, 34, 20, 14, 28, 12, 22, 8, 16, 26, 12, 20, 9];
      hs.forEach((h) => (bars += `<i style="width:5px;height:${h}px;background:#1f78c1;opacity:.75"></i>`));
      return `
      <div class="blocks"><i></i><i></i><i></i></div>
      <div class="card" style="left:10%;top:16%;width:80%">
        <div class="card-head"><span>Support call</span><span class="ok">Live</span></div>
        <div style="padding:12px">
          <div style="display:flex;align-items:center;gap:4px;height:36px">${bars}</div>
          <div style="display:grid;gap:8px;margin-top:12px">
            <span class="field" style="justify-self:start">How do I reset my device?</span>
            <span class="field" style="justify-self:end;background:#1f78c1;color:#fff">I can walk you through it.</span>
          </div>
        </div>
      </div>`;
    },
    graph: () => `
      <div class="blocks"><i></i><i></i></div>
      <div class="card" style="left:10%;top:16%;width:80%">
        <div class="card-head"><span>connections.csv</span><span class="ok">Exported</span></div>
        <div style="padding:6px 12px 10px">
          ${["Name", "A. Khan", "S. Ahmed", "R. Malik"]
            .map(
              (n, i) => `<div style="display:grid;grid-template-columns:1fr 1.4fr;gap:10px;padding:7px 0;${i ? "border-top:1px solid #eee" : ""}">
                <span class="${i ? "" : "mono"}">${n}</span><span class="${i ? "" : "mono"}">${i ? "•••••@•••••.com" : "Email"}</span></div>`,
            )
            .join("")}
        </div>
      </div>`,
    // A small version of the Bug Ledger architecture: client, server tools, local ledger.
    ledger: () => `
      <div class="blocks"><i></i><i></i><i></i></div>
      <div class="card" style="left:10%;top:16%;width:80%">
        <div class="card-head"><span class="art-brand"><img src="images/projects/bugledger-mcp/mark.svg" alt="" width="18" height="18">Bug Ledger</span><span class="ok">Local</span></div>
        <div style="padding:10px 10px 8px">
          <svg class="mini-arch" viewBox="0 0 320 132" width="100%" aria-hidden="true">
            <rect x="104" y="4" width="110" height="124" class="ma-group"/>
            <text x="112" y="17" class="ma-cap">mcp server</text>
            <rect x="4" y="46" width="76" height="40" class="ma-box"/>
            <text x="42" y="64" class="ma-t">Claude</text><text x="42" y="77" class="ma-t">Code</text>
            <rect x="114" y="26" width="90" height="26" class="ma-box"/><text x="159" y="43" class="ma-s">get_patterns</text>
            <rect x="114" y="61" width="90" height="26" class="ma-box ma-on"/><text x="159" y="78" class="ma-s">search_bugs</text>
            <rect x="114" y="96" width="90" height="26" class="ma-box"/><text x="159" y="113" class="ma-s">record_bug</text>
            <path d="M80,66 H96 V39 H114 M96,66 H114 M96,66 V109 H114" class="ma-edge"/>
            <path d="M80,66 H96 V74 H114" class="ma-edge ma-hot"/>
            <path d="M204,39 H220 V66 H238 M204,109 H220 V66" class="ma-edge"/>
            <path d="M204,74 H220 V66 H238" class="ma-edge ma-hot"/>
            <path d="M238,44 V90 A37,8 0 0 0 312,90 V44" class="ma-db"/><ellipse cx="275" cy="44" rx="37" ry="8" class="ma-db"/>
            <text x="275" y="72" class="ma-t">ledger.db</text><text x="275" y="85" class="ma-s">SQLite</text>
            <circle cx="96" cy="70" r="4" class="ma-dot"/>
          </svg>
        </div>
      </div>`,
  };

  window.projectArt = (p) => {
    const t = THEMES[p.art] || THEMES.splat;
    return {
      style: `--art-bg:${t.bg};--art-line:${t.line};--art-strong:${t.strong}`,
      html: `<div class="art">${(ARTS[p.art] || ARTS.splat)()}</div>`,
    };
  };

  /* ---------- Project card: used by the home grid and projects.html ---------- */
  // A project with `image` shows that picture; otherwise its built-in `art` mock-up.
  window.projectCard = (p, featured = false) => {
    const art = window.projectArt(p);
    const visual = p.image
      ? `<div class="proj-art has-img"><img src="${esc(p.image)}" alt="${esc(p.imageAlt || "")}" loading="lazy" decoding="async"></div>`
      : `<div class="proj-art" style="${art.style}" aria-hidden="true">${art.html}</div>`;
    return `
    <article class="proj${featured ? " featured" : ""}">
      <div class="proj-text">
        <p class="eyebrow">${esc(p.area)}</p>
        <h3><a href="project.html?p=${esc(p.slug)}">${esc(p.title)}</a></h3>
        <p>${esc(p.tagline)}</p>
        <ul class="chips">${p.stack.slice(0, 4).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        <a class="link-arrow" href="project.html?p=${esc(p.slug)}" aria-label="Read about ${esc(p.title)}">Read more</a>
      </div>
      ${visual}
    </article>`;
  };

  window.logoTile = (e, cls = "logo-tile") =>
    e.logo
      ? `<span class="${cls} has-img"><img src="${esc(e.logo)}" alt="${esc(e.company)} logo" loading="lazy"></span>`
      : `<span class="${cls}" style="--c:${e.color}" aria-hidden="true">${esc(e.initials)}</span>`;

  // GitHub, LinkedIn and X icon links. X shows only once SITE.x is set in data.js.
  const ICONS = {
    github: ["GitHub", "M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.72-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.08-.74.09-.73.09-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22l-.02 3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .3"],
    linkedin: ["LinkedIn", "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"],
    x: ["X", "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93zM17.6 20.64h2.04L6.49 3.24H4.3z"],
  };
  window.ICONS = ICONS;
  window.socialLinks = () =>
    Object.entries(ICONS)
      .filter(([k]) => window.SITE[k])
      .map(
        ([k, [label, d]]) =>
          `<li><a href="${esc(window.SITE[k])}" target="_blank" rel="noopener" aria-label="${label}" title="${label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></a></li>`
      )
      .join("");
  const socials = document.getElementById("hero-socials");
  if (socials) socials.innerHTML = window.socialLinks();

  header();
  footer();

  // Promo bar links the newest post once posts load.
  window.loadPosts?.()
    .then((posts) => {
      const p = posts[0];
      const promo = document.getElementById("promo");
      if (p && promo)
        promo.innerHTML = `<span>New on the blog: ${esc(p.title)}.</span> <a href="post.html?p=${esc(p.slug)}">Read it</a>`;
    })
    .catch(() => {});
})();

/* Project page, blog list and post page. */
(() => {
  const esc = window.esc;
  const params = new URLSearchParams(location.search);
  const page = document.body.dataset.page;

  /* ---------- Project page: project.html?p=<slug> ---------- */
  function projectPage() {
    const el = document.getElementById("project");
    const list = window.PROJECTS;
    const i = list.findIndex((p) => p.slug === params.get("p"));
    if (i < 0) {
      el.innerHTML = `<div class="wrap section"><p class="notice">That project doesn't exist. <a href="projects.html">See all projects</a>.</p></div>`;
      return;
    }
    const p = list[i];
    const next = list[(i + 1) % list.length];
    const art = window.projectArt(p);
    document.title = `${p.title} | ${window.SITE.name}`;
    // Feature image (if any) replaces the built-in mock-up in the header.
    const visual = p.image
      ? `<figure class="big-art has-img"><img src="${esc(p.image)}" alt="${esc(p.imageAlt || "")}" decoding="async"></figure>`
      : `<div class="big-art" style="${art.style}" aria-hidden="true">${art.html}</div>`;
    // "How it works": the interactive diagram (p.flow) or the architecture images.
    const diagrams = (p.architecture || [])
      .map(
        (d) => `
        <figure class="arch">
          <a href="${esc(d.src)}" target="_blank" rel="noopener" title="Open full size">
            <img src="${esc(d.src)}" alt="${esc(d.alt || "")}" loading="lazy" decoding="async"${d.width ? ` width="${+d.width}" height="${+d.height}"` : ""}>
          </a>
          ${d.caption ? `<figcaption>${esc(d.caption)}</figcaption>` : ""}
        </figure>`,
      )
      .join("");
    const imageLink = p.architecture?.[0]
      ? `<a class="flow-image-link" href="${esc(p.architecture[0].src)}" target="_blank" rel="noopener">Open the diagram as an image</a>`
      : "";
    const how =
      p.flow || diagrams
        ? `<section class="section how-section">
        <div class="wrap">
          <h2 class="h-section">How it works</h2>
          <div class="how-body" id="how">${p.flow ? `<div class="flow"></div>${imageLink}` : diagrams}</div>
        </div>
      </section>`
        : "";
    el.innerHTML = `
      <section class="page-hero">
        <div class="wrap page-hero-inner two-col" style="align-items:end">
          <div>
            <a class="back" href="projects.html">All projects</a>
            <p class="eyebrow" style="margin-top:40px">${esc(p.area)}</p>
            <h1>${esc(p.title)}</h1>
            <p class="lead">${esc(p.overview)}</p>
            ${
              p.stats
                ? `<ul class="proj-stats">${p.stats
                    .map(
                      (st, i) =>
                        `<li data-stat="${i}"><span class="stat-num">${st.value ? esc(st.value) : "&nbsp;"}</span><span class="stat-label">${esc(st.label)}</span></li>`,
                    )
                    .join("")}</ul>`
                : ""
            }
            <p class="eyebrow" style="margin-top:24px">${esc(p.context)}</p>
            ${
              p.repo
                ? `<a class="btn btn-line repo-link" href="${esc(p.repo)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${window.ICONS.github[1]}"/></svg>View code on GitHub</a>`
                : ""
            }
          </div>
          ${visual}
        </div>
      </section>
      ${how}
      <section class="section">
        <div class="wrap two-col built">
          <div>
            <h2 class="h-section" style="margin-bottom:36px">What I built</h2>
            <ul class="ticks">${p.built.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
          </div>
          <div>
            <p class="eyebrow" style="margin-bottom:12px">Stack</p>
            <table class="stack-table"><tbody>${p.stack.map((s) => `<tr><td>${esc(s)}</td></tr>`).join("")}</tbody></table>
          </div>
        </div>
      </section>
      <div class="wrap">
        <a class="next-link" href="project.html?p=${esc(next.slug)}">
          <span class="eyebrow">Next project</span>
          <strong>${esc(next.title)}</strong>
        </a>
      </div>`;
    // Stats that come from the saved PyPI download count.
    (p.stats || []).forEach(async (st, i) => {
      if (!st.pypi) return;
      const li = el.querySelector(`[data-stat="${i}"]`);
      const data = await loadDownloads(st.pypi);
      if (!data) return li.remove();
      const total = data.daily.reduce((sum, [, n]) => sum + n, 0);
      const step = total >= 1000 ? 100 : 10;
      li.querySelector(".stat-num").textContent = `${(Math.floor(total / step) * step).toLocaleString("en-GB")}+`;
    });
    // Interactive diagram: drawn straight away, animated only while it is on screen.
    const howEl = document.getElementById("how");
    if (howEl && p.flow && window.renderFlow) {
      const diagram = window.renderFlow(howEl.querySelector(".flow"), p.flow);
      let on = false;
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !on) diagram.start();
        else if (!entry.isIntersecting && on) diagram.stop();
        on = entry.isIntersecting;
      }).observe(howEl);
    }
  }

  // Saved PyPI download counts (data/downloads/<package>.js, from scripts/pypi-downloads.py),
  // loaded as a script (not fetch) so they also work when the page is opened from disk.
  const downloadsCache = {};
  function loadDownloads(pkg) {
    downloadsCache[pkg] =
      downloadsCache[pkg] ||
      new Promise((resolve) => {
        const s = document.createElement("script");
        s.src = `data/downloads/${encodeURIComponent(pkg)}.js`;
        s.onload = () => {
          const d = (window.DOWNLOADS || {})[pkg];
          resolve(d && d.daily && d.daily.length ? d : null);
        };
        s.onerror = () => resolve(null);
        document.head.appendChild(s);
      });
    return downloadsCache[pkg];
  }

  /* ---------- All projects: same grid as the home page ---------- */
  function projectsPage() {
    document.getElementById("all-projects").innerHTML = window.PROJECTS.map((p, i) => window.projectCard(p, i === 0)).join("");
  }

  /* ---------- Blog list ---------- */
  function blogPage() {
    const ul = document.getElementById("all-posts");
    window
      .loadPosts()
      .then((posts) => {
        ul.innerHTML = posts.length
          ? posts.map(window.postRow).join("")
          : `<li class="empty">No posts yet. The first one is being written.</li>`;
      })
      .catch((e) => {
        ul.innerHTML = `<li class="empty">${esc(e.message)}. If you opened this file directly, serve the folder instead (see README).</li>`;
      });
  }

  /* ---------- Markdown + LaTeX ---------- */
  // Math is pulled out before Markdown runs (so _ and * inside equations survive),
  // then rendered with KaTeX and put back.
  function renderMarkdown(src) {
    const keep = [];
    const stash = (s) => `\u0000${keep.push(s) - 1}\u0000`;
    // Protect code first so "$" inside code is never treated as math.
    let text = src.replace(/^(```|~~~)[^\n]*\n[\s\S]*?\n\1[ \t]*$/gm, stash).replace(/`[^`\n]+`/g, stash);

    const math = [];
    const mathToken = (tex, display) => `MATHTOKEN${math.push({ tex, display }) - 1}END`;
    text = text
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => `\n\n${mathToken(tex, true)}\n\n`)
      .replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => `\n\n${mathToken(tex, true)}\n\n`)
      .replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => mathToken(tex, false))
      .replace(/(^|[^\\$])\$(?!\s)([^\n$]+?)(?<!\s)\$(?!\d)/g, (_, pre, tex) => pre + mathToken(tex, false));

    text = text.replace(/\u0000(\d+)\u0000/g, (_, n) => keep[+n]);

    let html = marked.parse(text, { gfm: true });

    const tex = (m) => {
      try {
        return katex.renderToString(m.tex, { displayMode: m.display, throwOnError: false, strict: false });
      } catch {
        return `<code>${esc(m.tex)}</code>`;
      }
    };
    html = html
      .replace(/<p>\s*MATHTOKEN(\d+)END\s*<\/p>/g, (_, n) => `<div class="math-block">${tex(math[+n])}</div>`)
      .replace(/MATHTOKEN(\d+)END/g, (_, n) => (math[+n].display ? `<div class="math-block">${tex(math[+n])}</div>` : tex(math[+n])));
    return html;
  }

  /* ---------- Post page: post.html?p=<slug> ---------- */
  async function postPage() {
    const el = document.getElementById("post");
    const slug = params.get("p") || "";
    if (!/^[a-z0-9-]+$/i.test(slug)) {
      el.innerHTML = `<p class="notice">No post selected. <a href="blog.html">See all posts</a>.</p>`;
      return;
    }
    try {
      const post = await window.loadPost(`${slug}.md`);
      document.title = `${post.title} | ${window.SITE.name}`;
      const meta = document.querySelector('meta[name="description"]');
      if (meta && post.description) meta.setAttribute("content", post.description);
      el.innerHTML = `
        <header class="article-head">
          <a class="back" href="blog.html">All posts</a>
          <p class="eyebrow" style="margin-top:40px">${window.formatDate(post.date)}</p>
          <h1>${esc(post.title)}</h1>
          ${post.description ? `<p class="lead">${esc(post.description)}</p>` : ""}
          <p class="eyebrow article-meta"><img class="byline-avatar" src="${esc(window.SITE.avatar)}" alt="" width="32" height="32"><span>${esc(window.SITE.name)} / ${post.minutes} min read${post.tags.length ? ` / ${post.tags.map(esc).join(", ")}` : ""}</span></p>
        </header>
        ${post.image ? `<figure class="post-cover"><img src="${esc(post.image)}" alt="${esc(post.imageAlt)}" decoding="async"></figure>` : ""}
        <div class="prose">${renderMarkdown(post.body)}</div>
        <nav class="post-nav" aria-label="More posts" id="post-nav"></nav>`;

      const posts = await window.loadPosts();
      const i = posts.findIndex((p) => p.slug === slug);
      const older = i >= 0 ? posts[i + 1] : null;
      const newer = i > 0 ? posts[i - 1] : null;
      document.getElementById("post-nav").innerHTML =
        (older ? `<a href="post.html?p=${esc(older.slug)}"><span class="eyebrow">Previous post</span><strong>${esc(older.title)}</strong></a>` : "<span></span>") +
        (newer ? `<a href="post.html?p=${esc(newer.slug)}" style="text-align:right"><span class="eyebrow">Next post</span><strong>${esc(newer.title)}</strong></a>` : "");
      if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
    } catch (e) {
      el.innerHTML = `<p class="notice">${esc(e.message)}. <a href="blog.html">See all posts</a>.</p>`;
    }

    // Reading progress
    const bar = document.querySelector(".progress");
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - innerHeight;
      bar.style.transform = `scaleX(${total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1})`;
    };
    addEventListener("scroll", () => (raf ||= requestAnimationFrame(update)), { passive: true });
    update();
  }

  // Images load lazily. An image alone in its paragraph becomes a figure, and its
  // "title" text becomes the caption: ![Alt text](images/blog/slug/pic.webp "Caption")
  const imgTag = (t) =>
    `<img src="${esc(t.href)}" alt="${esc(t.text || "")}" loading="lazy" decoding="async">`;
  // Code blocks get highlighting and an optional title="file.py"; headings get ids for links.
  window.marked?.use({
    renderer: {
      image(token) {
        return imgTag(token);
      },
      paragraph(token) {
        const t = (token.tokens || []).filter((x) => !(x.type === "text" && !x.text.trim()));
        if (t.length !== 1 || t[0].type !== "image") return false;
        const img = t[0];
        return `<figure class="figure">${imgTag(img)}${img.title ? `<figcaption>${esc(img.title)}</figcaption>` : ""}</figure>\n`;
      },
      code({ text: code, lang }) {
        const info = (lang || "").trim();
        const language = info.split(/\s+/)[0] || "";
        const title = /title="([^"]+)"/.exec(info)?.[1];
        let html = esc(code);
        if (window.hljs && language && hljs.getLanguage(language)) {
          html = hljs.highlight(code, { language }).value;
        }
        return `<div class="code">${title ? `<div class="code-title">${esc(title)}</div>` : ""}<pre><code class="hljs language-${esc(language)}">${html}</code></pre></div>`;
      },
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const id = text
          .replace(/<[^>]+>/g, "")
          .toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .trim()
          .replace(/\s+/g, "-");
        return `<h${depth} id="${id}">${text}</h${depth}>`;
      },
    },
  });

  if (page === "project") projectPage();
  if (page === "projects") projectsPage();
  if (page === "blog") blogPage();
  if (page === "post") postPage();
})();

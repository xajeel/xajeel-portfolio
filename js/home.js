/* Home page: renders sections from data.js, runs the hero headline and the experience timeline. */
(() => {
  const esc = window.esc;
  const root = document.documentElement;
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = () => getComputedStyle(root);
  const ms = (n) => parseFloat(css().getPropertyValue(n));
  const ease = (n) => css().getPropertyValue(n).trim();

  /* ---------- Render ---------- */
  // Tools slider: the list is rendered twice so the loop is seamless; the copy is hidden from screen readers.
  const GLYPHS = {
    llm: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 8h28v19H17l-8 6v-6H6z" fill="none" stroke="#0d0d0d" stroke-width="2.4" stroke-linejoin="round"/><rect x="12" y="16" width="4" height="4" fill="#8a05ff"/><rect x="18" y="16" width="4" height="4" fill="#8a05ff"/><rect x="24" y="16" width="4" height="4" fill="#e0803a"/></svg>`,
  };
  const toolItem = (t) =>
    `<li><span class="tool-icon">${
      t.glyph ? GLYPHS[t.glyph] : `<img src="${esc(t.icon)}" alt="" width="44" height="44" decoding="async">`
    }</span><span class="tool-name">${esc(t.name)}</span></li>`;
  const toolList = window.TOOLS.map(toolItem).join("");
  document.getElementById("tools-marquee").innerHTML =
    `<div class="marquee-track"><ul aria-label="Tools">${toolList}</ul><ul aria-hidden="true">${toolList}</ul></div>`;

  document.getElementById("timeline").innerHTML = window.EXPERIENCE.map(
    (e, i) => `
    <li class="tl-item" data-i="${i}">
      <div class="tl-head">
        ${window.logoTile(e)}
        <div><h3>${esc(e.company)}</h3><p>${esc(e.role)}, ${esc(e.period)}</p></div>
      </div>
      <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </li>`,
  ).join("");

  document.getElementById("project-grid").innerHTML = window.PROJECTS.map((p, i) => {
    const art = window.projectArt(p);
    return `
    <article class="proj${i === 0 ? " featured" : ""}">
      <div class="proj-text">
        <p class="eyebrow">${esc(p.area)}</p>
        <h3><a href="project.html?p=${esc(p.slug)}">${esc(p.title)}</a></h3>
        <p>${esc(p.tagline)}</p>
        <ul class="chips">${p.stack.slice(0, 4).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        <a class="link-arrow" href="project.html?p=${esc(p.slug)}" aria-label="Read about ${esc(p.title)}">Read more</a>
      </div>
      <div class="proj-art" style="${art.style}" aria-hidden="true">${art.html}</div>
    </article>`;
  }).join("");

  const postList = document.getElementById("post-list");
  window
    .loadPosts()
    .then((posts) => {
      postList.innerHTML = posts.length
        ? posts.slice(0, 3).map(window.postRow).join("")
        : `<li class="empty">The first post is being written.</li>`;
    })
    .catch(() => {
      postList.innerHTML = `<li class="empty">Posts could not be loaded. If you opened this file directly, serve the folder instead (see README).</li>`;
    });

  /* ---------- Hero: rotating word, each with its own reveal ---------- */
  function hero() {
    const slot = document.querySelector(".slot");
    if (!slot) return;
    const word = slot.querySelector(".word");
    const deco = slot.querySelector(".deco");
    const ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 1.5 12 6 7 7.5 5.5 12.5z"/></svg>';
    const cursor = (name, c) => `<div class="cur" style="--c:${c}">${ARROW}<span>${name}</span></div>`;
    let run = 0;
    let anims = [];
    const anim = (el, kf, opt) => {
      const a = el.animate(kf, { fill: "forwards", ...opt });
      anims.push(a);
      return a;
    };
    const wait = (t, id) => new Promise((res, rej) => setTimeout(() => (id === run ? res() : rej("stopped")), t));
    const fadeIn = (el, d = ms("--deco-fade")) => anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: d, easing: "ease-out" });

    const scenes = {
      // A detector draws a box around the words, then labels it.
      async vision(id) {
        const w = slot.offsetWidth;
        const h = slot.offsetHeight;
        deco.innerHTML = `<div class="bbox"></div><div class="tagchip">object detected</div>${cursor("model", "#8a05ff")}`;
        const box = deco.querySelector(".bbox");
        const tag = deco.querySelector(".tagchip");
        const cur = deco.querySelector(".cur");
        if (reduced()) {
          box.style.clipPath = "inset(0)";
          box.classList.add("locked");
          fadeIn(box);
          fadeIn(tag);
          await wait(ms("--hold") * 1.6, id);
          return;
        }
        const at = (x, y) => `translate(${x}px,${y}px)`;
        fadeIn(cur);
        await anim(cur, [{ transform: at(-60, h + 40) }, { transform: at(-4, h - 6) }], {
          duration: ms("--cursor-move"),
          easing: ease("--cursor-ease"),
        }).finished;
        box.style.opacity = 1;
        anim(box, [{ clipPath: "inset(92% 96% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], {
          duration: ms("--marquee-duration"),
          easing: ease("--cursor-ease"),
        });
        await anim(cur, [{ transform: at(-4, h - 6) }, { transform: at(w - 6, -4) }], {
          duration: ms("--marquee-duration"),
          easing: ease("--cursor-ease"),
        }).finished;
        await wait(300, id);
        box.classList.add("locked");
        anim(tag, [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], {
          duration: ms("--toolbar-in"),
          easing: ease("--toolbar-ease"),
        });
        anim(cur, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: 300, easing: "ease-out" });
        await wait(ms("--hold") + 300, id);
      },
      // A camera path orbits the words, like capture for reconstruction.
      async recon(id) {
        const w = slot.offsetWidth;
        const h = slot.offsetHeight;
        const px = 20;
        const py = 12;
        const W = w + px * 2;
        const H = h + py * 2;
        const cx = W / 2;
        const cy = H / 2 + 2;
        const rx = W / 2 - 2;
        const ry = H / 2 - 4;
        const d = `M ${cx - rx * 0.2} ${cy - ry * 1.02} C ${cx + rx * 0.62} ${cy - ry * 1.1}, ${cx + rx * 1.04} ${cy - ry * 0.55}, ${cx + rx * 1.0} ${cy + ry * 0.05} C ${cx + rx * 0.96} ${cy + ry * 0.72}, ${cx + rx * 0.35} ${cy + ry * 1.04}, ${cx - rx * 0.15} ${cy + ry * 1.0} C ${cx - rx * 0.75} ${cy + ry * 0.96}, ${cx - rx * 1.04} ${cy + ry * 0.45}, ${cx - rx * 0.98} ${cy - ry * 0.08} C ${cx - rx * 0.92} ${cy - ry * 0.7}, ${cx - rx * 0.35} ${cy - ry * 1.0}, ${cx + rx * 0.32} ${cy - ry * 0.92}`;
        deco.innerHTML = `<svg class="ring" style="left:${-px}px;top:${-py}px" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path pathLength="1" d="${d}"/></svg>${cursor("camera", "#e0803a")}`;
        const path = deco.querySelector("path");
        const cur = deco.querySelector(".cur");
        const len = path.getTotalLength();
        if (reduced()) {
          path.style.strokeDashoffset = 0;
          fadeIn(deco.querySelector(".ring"));
          await wait(ms("--hold") * 1.4, id);
          return;
        }
        await wait(250, id);
        const p0 = path.getPointAtLength(0);
        cur.style.transform = `translate(${p0.x - px}px,${p0.y - py}px)`;
        fadeIn(cur, 120);
        const draw = anim(path, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
          duration: ms("--ellipse-draw"),
          easing: ease("--ellipse-ease"),
        });
        const follow = () => {
          if (draw.playState === "idle") return;
          const t = draw.effect.getComputedTiming().progress ?? 1;
          const p = path.getPointAtLength(len * t);
          cur.style.transform = `translate(${p.x - px}px,${p.y - py}px)`;
          if (draw.playState === "running") requestAnimationFrame(follow);
        };
        requestAnimationFrame(follow);
        await draw.finished;
        await wait(ms("--hold"), id);
      },
      // Three agents gather around the words and keep working.
      async agents(id) {
        const w = slot.offsetWidth;
        const h = slot.offsetHeight;
        deco.innerHTML = cursor("Planner", "#8a05ff") + cursor("Retriever", "#d63f86") + cursor("Tool", "#e0803a");
        const spots = [
          [w * 0.04, h - 2],
          [w * 0.4, h + 6],
          [w * 0.78, h - 4],
        ];
        const drift = [
          [10, -4],
          [-8, 5],
          [6, 6],
        ];
        [...deco.children].forEach((c, i) => {
          const [x, y] = spots[i];
          const at = (dx, dy, s = 1) => `translate(${x + dx}px,${y + dy}px) scale(${s})`;
          if (reduced()) {
            c.style.transform = at(0, 0);
            fadeIn(c);
            return;
          }
          anim(c, [{ opacity: 0, transform: at(0, 8, 0.6) }, { opacity: 1, transform: at(0, 0) }], {
            duration: ms("--cursor-pop"),
            delay: 120 + i * ms("--cursor-stagger"),
            easing: ease("--cursor-pop-ease"),
          })
            .finished.then(() =>
              anim(c, [{ transform: at(0, 0) }, { transform: at(...drift[i]) }], {
                duration: ms("--cursor-drift"),
                easing: "ease-in-out",
                direction: "alternate",
                iterations: Infinity,
              }),
            )
            .catch(() => {});
        });
        await wait(ms("--hold") + 900, id);
      },
      // The words get selected like code, then the deploy reports back.
      async prod(id) {
        deco.innerHTML = `<div class="hl"></div><div class="status"><i></i>200 OK, deployed</div>`;
        const hl = deco.querySelector(".hl");
        const st = deco.querySelector(".status");
        hl.style.opacity = 1;
        if (reduced()) {
          hl.style.clipPath = "inset(0)";
          fadeIn(hl);
          fadeIn(st);
          await wait(ms("--hold") * 1.4, id);
          return;
        }
        await wait(250, id);
        await anim(hl, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], {
          duration: ms("--highlight-wipe"),
          easing: ease("--highlight-ease"),
        }).finished;
        await wait(400, id);
        anim(st, [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], {
          duration: ms("--toolbar-in"),
          easing: ease("--toolbar-ease"),
        });
        await wait(ms("--hold"), id);
      },
    };
    const order = [
      ["computer vision", "vision"],
      ["3D reconstruction", "recon"],
      ["LLM agents", "agents"],
      ["to production", "prod"],
    ];

    async function swap(text, id, first) {
      if (!first) {
        if (reduced()) await anim(slot, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: "ease" }).finished;
        else
          await anim(
            slot,
            [
              { transform: "none", filter: "blur(0)", opacity: 1 },
              { transform: "scale(1.3,.06)", filter: "blur(6px)", opacity: 0 },
            ],
            { duration: ms("--exit-duration"), easing: ease("--exit-ease") },
          ).finished;
      }
      if (id !== run) throw "stopped";
      for (const a of anims) a.cancel();
      anims = [];
      deco.innerHTML = "";
      word.textContent = text;
      if (reduced()) await anim(slot, [{ opacity: 0 }, { opacity: 1 }], { duration: first ? 0 : 200, easing: "ease" }).finished;
      else
        await anim(
          slot,
          [
            { transform: "scale(1.14,.22) skewX(-20deg)", filter: "blur(3px)", opacity: 0.5 },
            { transform: "scale(1.04,.8) skewX(-16deg)", filter: "blur(0)", opacity: 1, offset: 0.6 },
            { transform: "scale(1,1) skewX(-8deg)", offset: 0.85 },
            { transform: "none", filter: "blur(0)", opacity: 1 },
          ],
          { duration: first ? 0 : ms("--enter-duration"), easing: ease("--enter-ease") },
        ).finished;
    }

    async function loop() {
      const id = ++run;
      let i = 0;
      let first = true;
      try {
        for (;;) {
          const [text, scene] = order[i % order.length];
          await swap(text, id, first);
          first = false;
          await scenes[scene](id);
          i++;
        }
      } catch {
        /* stopped */
      }
    }
    // Restart cleanly after web fonts load (word widths change) and when the tab returns.
    document.fonts?.ready.then(() => {
      run++;
      loop();
    });
    document.addEventListener("visibilitychange", () => {
      run++;
      for (const a of anims) a.cancel();
      anims = [];
      if (!document.hidden) loop();
    });
    loop();
  }

  /* ---------- Experience: card fields swap with a staggered blur, then a beam lights the entry ---------- */
  function timeline() {
    const box = document.getElementById("exp-timeline");
    if (!box) return;
    const data = window.EXPERIENCE;
    const live = box.querySelector(".live");
    const items = [...box.querySelectorAll(".tl-item")];
    const svg = box.querySelector(".wires");
    const hub = box.querySelector(".hub");
    const status = box.querySelector("[role=status]");
    const field = (f) => live.querySelector(`[data-f="${f}"]`);
    const order = ["logo", "company", "tag", "period", "highlight", "role"];
    const RAIL = 20;
    let wires = [];
    let tail;
    let head;

    function render(f, d) {
      if (f === "logo") {
        const t = document.createElement("span");
        t.innerHTML = window.logoTile(d);
        return t.firstElementChild;
      }
      const el = document.createElement("span");
      if (f === "tag") {
        el.className = "pill";
        el.textContent = d.tag;
      } else if (f === "highlight") el.innerHTML = `<b>${esc(d.highlight)}</b>`;
      else el.textContent = d[f];
      return el;
    }

    // Connectors: from the hub under the card, down the rail, into each entry.
    function layout() {
      const b = box.getBoundingClientRect();
      const liveR = live.getBoundingClientRect();
      const hubY = liveR.bottom - b.top + 22;
      hub.style.left = `${RAIL}px`;
      hub.style.top = `${hubY}px`;
      svg.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
      let html = `<path class="wire" d="M${RAIL} ${liveR.bottom - b.top} V${hubY}"/>`;
      items.forEach((it, i) => {
        const r = it.getBoundingClientRect();
        const y = r.top - b.top + 40;
        const x2 = r.left - b.left;
        html += `<path class="wire" id="w-${i}" d="M${RAIL} ${hubY + 17} V${y - 12} Q${RAIL} ${y} ${RAIL + 12} ${y} H${x2}"/>`;
      });
      html += `<path class="beam tail"/><path class="beam head"/>`;
      svg.innerHTML = html;
      wires = items.map((_, i) => svg.querySelector(`#w-${i}`));
      [tail, head] = svg.querySelectorAll(".beam");
    }

    function swapField(slot, next, delay) {
      const r = reduced();
      const old = [...slot.children];
      const e = ease("--swap-ease");
      const blur = css().getPropertyValue("--swap-blur").trim();
      const s = css().getPropertyValue("--swap-shift").trim();
      const w0 = slot.getBoundingClientRect().width;
      old.forEach((o) => o.getAnimations().forEach((a) => a.finish()));
      slot.append(next);
      for (const o of old) {
        const a = o.animate(
          r
            ? [{ opacity: 1 }, { opacity: 0 }]
            : [
                { opacity: 1, filter: "blur(0)", transform: "none" },
                { opacity: 0, filter: `blur(${blur})`, transform: `translateY(-${s})` },
              ],
          { duration: ms("--swap-out-duration"), delay, easing: e, fill: "both" },
        );
        a.onfinish = () => o.remove();
      }
      next.animate(
        r
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [
              { opacity: 0, filter: `blur(${blur})`, transform: `translateY(${s})` },
              { opacity: 1, filter: "blur(0)", transform: "none" },
            ],
        { duration: ms("--swap-in-duration"), delay: delay + (r ? 0 : ms("--swap-in-delay")), easing: e, fill: "backwards" },
      );
      const w1 = next.getBoundingClientRect().width;
      if (Math.abs(w1 - w0) > 0.5 && !r)
        slot.animate([{ width: `${w0}px` }, { width: `${w1}px` }], {
          duration: ms("--width-duration"),
          delay,
          easing: e,
          fill: "backwards",
        });
    }

    let timers = [];
    const later = (fn, t) => timers.push(setTimeout(fn, t));
    const clear = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };

    function fireBeam(i) {
      const wire = wires[i];
      const card = items[i];
      if (!wire) return;
      items.forEach((c) => c.classList.remove("glow"));
      wires.forEach((w) => w.classList.remove("lit"));
      const glow = () => {
        card.classList.add("glow");
        wire.classList.add("lit");
        later(() => {
          card.classList.remove("glow");
          wire.classList.remove("lit");
        }, ms("--card-glow-hold"));
      };
      if (reduced()) {
        glow();
        return;
      }
      hub.animate([{ transform: "translate(-50%,-50%) scale(1)" }, { transform: "translate(-50%,-50%) scale(1.08)", offset: 0.25 }, { transform: "translate(-50%,-50%) scale(1)" }], {
        duration: ms("--hub-pulse-duration"),
        easing: "ease-out",
      });
      hub.animate([{ opacity: 0.9, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.6)" }], {
        duration: ms("--hub-pulse-duration"),
        easing: "ease-out",
        pseudoElement: "::after",
      });
      const d = wire.getAttribute("d");
      const len = wire.getTotalLength();
      const H = ms("--beam-head");
      const T = ms("--beam-tail");
      const opt = { duration: ms("--beam-duration"), easing: ease("--beam-ease") };
      for (const [p, D] of [
        [tail, T],
        [head, H],
      ]) {
        p.setAttribute("d", d);
        p.style.strokeDasharray = `${D} ${len + T * 2}`;
        p.animate(
          [
            { strokeDashoffset: D, opacity: 0 },
            { opacity: 1, offset: 0.1 },
            { opacity: 1, offset: 0.85 },
            { strokeDashoffset: -len, opacity: 0 },
          ],
          opt,
        );
      }
      later(glow, ms("--beam-duration") * 0.88);
    }

    let i = 0;
    function step() {
      i = (i + 1) % data.length;
      const d = data[i];
      const stagger = ms("--swap-stagger");
      order.forEach((f, k) => swapField(field(f), render(f, d), reduced() ? 0 : k * stagger));
      status.textContent = `${d.company}: ${d.highlight}`;
      const cascade = (order.length - 1) * stagger + ms("--swap-in-delay") + ms("--swap-in-duration");
      later(() => fireBeam(i), cascade + ms("--beam-delay"));
      later(step, ms("--cycle"));
    }
    function start() {
      clear();
      layout();
      i = 0;
      const d = data[0];
      order.forEach((f) => {
        const s = field(f);
        s.getAnimations({ subtree: true }).forEach((a) => a.cancel());
        s.replaceChildren(render(f, d));
      });
      later(() => fireBeam(0), 600);
      later(step, ms("--cycle") - 1200);
    }

    let visible = false;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        visible = true;
        start();
      } else if (!entry.isIntersecting && visible) {
        visible = false;
        clear();
      }
    });
    io.observe(box);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clear();
      else if (visible) start();
    });
    let rt;
    window.addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(() => visible && start(), 150);
    });
    // Initial content before the section is reached.
    order.forEach((f) => field(f).replaceChildren(render(f, data[0])));
    document.fonts?.ready.then(() => visible && layout());
  }

  hero();
  timeline();
})();

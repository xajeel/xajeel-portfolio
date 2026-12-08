/* Interactive architecture diagram for a project's `flow` (see js/data.js).
   Draws groups, components and connections as SVG. Click a component to read
   what it does; pick a flow to watch a request travel through the system.
   window.renderFlow(el, flow) returns { start, stop }. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const STEP_MS = 1100;
  const PAUSE_MS = 700;

  const svgEl = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (parent) parent.appendChild(e);
    return e;
  };
  const text = (parent, str, attrs) => {
    const t = svgEl("text", attrs, parent);
    t.textContent = str;
    return t;
  };

  window.renderFlow = (el, flow) => {
    const nodes = new Map(flow.nodes.map((n) => [n.id, n]));
    const edges = new Map(flow.edges.map((e) => [e.id, e]));

    el.innerHTML = `
      <div class="flow-controls" role="group" aria-label="Request flows">
        <button type="button" class="flow-btn" data-flow="all" aria-pressed="true">All flows</button>
        ${flow.flows.map((f) => `<button type="button" class="flow-btn" data-flow="${f.id}" aria-pressed="false"></button>`).join("")}
        <button type="button" class="flow-btn flow-play" aria-pressed="true">Pause</button>
      </div>
      <div class="flow-body">
        <div class="flow-canvas"></div>
        <aside class="flow-panel" aria-live="polite">
          <p class="eyebrow flow-kind">Components</p>
          <h3 class="flow-title">Click any part of the diagram</h3>
          <p class="flow-text">Each box is a part of the system. Click one to see what it does, or pick a flow above to watch a request move through it.</p>
        </aside>
      </div>
      <p class="flow-status" aria-live="polite"></p>`;
    flow.flows.forEach((f) => (el.querySelector(`[data-flow="${f.id}"]`).textContent = f.label));

    const svg = svgEl("svg", { viewBox: "0 0 1000 500", class: "flow-svg", role: "group", "aria-label": "Architecture diagram" });
    el.querySelector(".flow-canvas").appendChild(svg);
    const defs = svgEl("defs", {}, svg);
    const marker = svgEl("marker", { id: "flow-arrow", viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }, defs);
    svgEl("path", { d: "M0,0 L8,4 L0,8 z", class: "flow-arrowhead" }, marker);

    const pickables = [];
    const makePickable = (g, item) => {
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `${item.title}: show details`);
      g.classList.add("flow-pick");
      g.dataset.id = item.id;
      const choose = () => select(item, g);
      g.addEventListener("click", choose);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          choose();
        }
      });
      pickables.push(g);
    };

    // Groups (machine, server, data).
    flow.groups.forEach((gr) => {
      const g = svgEl("g", { class: `flow-group tone-${gr.tone || "plain"}` }, svg);
      svgEl("rect", { x: gr.x, y: gr.y, width: gr.w, height: gr.h }, g);
      text(g, gr.label, { x: gr.x + 12, y: gr.y + 22, class: "flow-group-label" });
      if (gr.text) makePickable(g, gr);
    });

    // Connections, under the components.
    const edgeEls = new Map();
    flow.edges.forEach((e) => {
      const p = svgEl("path", { d: e.d, class: "flow-edge", "marker-end": "url(#flow-arrow)" }, svg);
      edgeEls.set(e.id, p);
      if (e.label) text(svg, e.label, { x: e.lx, y: e.ly, class: "flow-edge-label", "text-anchor": "middle" });
    });

    // Components.
    const nodeEls = new Map();
    flow.nodes.forEach((n) => {
      const g = svgEl("g", { class: `flow-node tone-${n.tone || "plain"}` }, svg);
      if (n.shape === "db") {
        const rx = n.w / 2;
        const ry = 12;
        const cx = n.x + rx;
        svgEl("path", { d: `M${n.x},${n.y + ry} V${n.y + n.h - ry} A${rx},${ry} 0 0 0 ${n.x + n.w},${n.y + n.h - ry} V${n.y + ry}`, class: "flow-box" }, g);
        svgEl("ellipse", { cx, cy: n.y + ry, rx, ry, class: "flow-box" }, g);
      } else {
        svgEl("rect", { x: n.x, y: n.y, width: n.w, height: n.h, class: "flow-box" }, g);
      }
      const cy = n.y + n.h / 2 + (n.shape === "db" ? 8 : 0);
      text(g, n.label, { x: n.x + n.w / 2, y: n.sub ? cy - 3 : cy + 5, class: "flow-label", "text-anchor": "middle" });
      if (n.sub) text(g, n.sub, { x: n.x + n.w / 2, y: cy + 14, class: "flow-sub", "text-anchor": "middle" });
      makePickable(g, n);
      nodeEls.set(n.id, g);
    });

    const dot = svgEl("circle", { r: 6, class: "flow-dot", style: "display:none" }, svg);

    // Details panel.
    const panel = el.querySelector(".flow-panel");
    function select(item, g) {
      pickables.forEach((p) => p.classList.toggle("is-selected", p === g));
      panel.querySelector(".flow-kind").textContent = item.kind || "";
      panel.querySelector(".flow-title").textContent = item.title;
      panel.querySelector(".flow-text").textContent = item.text;
      const inFlows = flow.flows.filter((f) => f.steps.some((s) => {
        const e = edges.get(s.edge);
        return e.from === item.id || e.to === item.id;
      }));
      let used = panel.querySelector(".flow-used");
      if (!used) {
        used = document.createElement("p");
        used.className = "flow-used";
        panel.appendChild(used);
      }
      used.textContent = inFlows.length ? `Part of: ${inFlows.map((f) => f.label).join(", ")}` : "";
    }

    // Flow playback.
    const status = el.querySelector(".flow-status");
    let mode = "all";
    let playing = !reduce.matches;
    let running = false;
    let raf = 0;
    let timer = 0;
    let flowIndex = 0;
    let stepIndex = 0;

    const clearHighlight = () => {
      edgeEls.forEach((p) => p.classList.remove("is-active", "is-done"));
      nodeEls.forEach((g) => g.classList.remove("is-active"));
    };
    const currentFlow = () => (mode === "all" ? flow.flows[flowIndex] : flow.flows.find((f) => f.id === mode));

    function showStep(f, i) {
      const s = f.steps[i];
      const e = edges.get(s.edge);
      f.steps.slice(0, i).forEach((p) => edgeEls.get(p.edge).classList.add("is-done"));
      const path = edgeEls.get(s.edge);
      path.classList.add("is-active");
      nodeEls.get(e.from)?.classList.add("is-active");
      nodeEls.get(e.to)?.classList.add("is-active");
      status.textContent = `${f.label}, step ${i + 1} of ${f.steps.length}: ${s.text}`;
      return { path, back: !!s.back };
    }

    function runStep() {
      if (!running) return;
      const f = currentFlow();
      if (stepIndex === 0) clearHighlight();
      const { path, back } = showStep(f, stepIndex);
      const len = path.getTotalLength();
      const t0 = performance.now();
      dot.style.display = "";
      const frame = (now) => {
        if (!running) return;
        const k = Math.min((now - t0) / STEP_MS, 1);
        const ease = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const pt = path.getPointAtLength((back ? 1 - ease : ease) * len);
        dot.setAttribute("cx", pt.x);
        dot.setAttribute("cy", pt.y);
        if (k < 1) {
          raf = requestAnimationFrame(frame);
          return;
        }
        path.classList.remove("is-active");
        path.classList.add("is-done");
        stepIndex++;
        if (stepIndex >= f.steps.length) {
          stepIndex = 0;
          if (mode === "all") flowIndex = (flowIndex + 1) % flow.flows.length;
          timer = setTimeout(runStep, PAUSE_MS * 2);
        } else {
          timer = setTimeout(runStep, PAUSE_MS / 2);
        }
      };
      raf = requestAnimationFrame(frame);
    }

    // Without motion: light up the whole path of the chosen flow and list its steps.
    function showStatic() {
      clearHighlight();
      dot.style.display = "none";
      const f = currentFlow();
      f.steps.forEach((s, i) => showStep(f, i));
      edgeEls.forEach((p) => p.classList.contains("is-active") && p.classList.replace("is-active", "is-done"));
      status.textContent = `${f.label}: ${f.steps.map((s, i) => `${i + 1}. ${s.text}`).join(" ")}`;
    }

    function stopAnim() {
      running = false;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    }
    function restart() {
      stopAnim();
      stepIndex = 0;
      if (playing) {
        running = true;
        runStep();
      } else {
        showStatic();
      }
    }

    const playBtn = el.querySelector(".flow-play");
    const syncPlay = () => {
      playBtn.textContent = playing ? "Pause" : "Play";
      playBtn.setAttribute("aria-pressed", String(playing));
    };
    syncPlay();
    playBtn.addEventListener("click", () => {
      playing = !playing;
      syncPlay();
      restart();
    });
    el.querySelectorAll("[data-flow]").forEach((b) =>
      b.addEventListener("click", () => {
        mode = b.dataset.flow;
        flowIndex = 0;
        el.querySelectorAll("[data-flow]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        restart();
      }),
    );

    return {
      start: restart,
      stop: () => {
        stopAnim();
        dot.style.display = "none";
      },
    };
  };
})();

# Working on this portfolio

This is Muhammad Sajeel's portfolio. It is a static site made with plain HTML, CSS and JavaScript, with no build step, and GitHub Pages serves it from the root of the `main` branch. This file explains how to add a project or a blog post without breaking anything.

## Ground rules

- **Don't make anything up.** Use only facts, numbers, dates and results the owner gave you. If something is missing, leave it out or ask. Never invent a metric.
- **Contact details.** Never put a phone number on the site. The only contact details shown are email, LinkedIn, GitHub and X, from `SITE` in `js/data.js`.
- **Change only what you were asked to change.** Don't restyle or rearrange the layout as part of a content change.
- **Keep the look.**
  - Light theme only. Don't add a dark mode.
  - Square corners: never use `border-radius`.
  - Colours come from the CSS variables in `css/style.css`: violet `#8a05ff`, lilac `#e5dcff`, orange `#e0803a`, green `#2e9e6b` and ink `#0d0d0d`. Use these rather than new colours.
- **Image formats.** Photos, screenshots and diagrams go in as `.webp` (see [Images](#images)). SVG is fine for logos.
- **Paths.** Write every path without a leading slash, for example `images/projects/x/cover.webp`. The live site runs under `/xajeel-portfolio/`, so a leading `/` breaks the link.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. The site has to be served like this, not opened as a file, because it loads posts with `fetch`.

## Where things live

```
index.html          home: hero, tools, experience, projects (first 5), writing, contact
projects.html       every project, in the same grid as the home page
project.html        one project: project.html?p=<slug>
blog.html           every published post
post.html           one post: post.html?p=<slug>
js/data.js          all content: SITE, EXPERIENCE, PROJECTS, TOOLS
js/common.js        header, footer, project cards, post loading
js/home.js          home page rendering and animations
js/pages.js         project, projects, blog and post pages; Markdown + KaTeX rendering
js/flow.js          interactive architecture diagrams on project pages
css/style.css       all styles
blog/posts/*.md     blog posts
blog/posts.json     which posts are published
images/projects/<slug>/   project images
images/blog/<slug>/       blog images
data/downloads/     saved PyPI download counts for project stats
scripts/to-webp.py  image converter
scripts/pypi-downloads.py  saves PyPI download counts
```

## Add a project

Projects are objects in the `window.PROJECTS` array in `js/data.js`.

Order matters:

- The first project is shown large, as the featured card.
- The home page shows the first five, and `projects.html` shows them all.
- Put a new project at the top if it should be featured. Otherwise put it where it belongs in the order.

### Fields

| Field | Required | What it is |
|---|---|---|
| `slug` | yes | URL id: lowercase letters, numbers and hyphens, and unique, e.g. `"voice-agent-platform"`. The page is `project.html?p=<slug>`. |
| `title` | yes | Project name, a few words. |
| `area` | yes | Short category shown above the title, e.g. `"LLM agents"`, `"3D vision"`. |
| `tagline` | yes | One sentence for the card: what it does. |
| `overview` | yes | Two or three sentences at the top of the project page. |
| `context` | yes | Where and when it was built, e.g. `"Built at Eraviya Solutions, 2026"`. |
| `pipeline` | no | 3 to 6 short steps, e.g. `["Phone call", "Speech to text", "Agent", "Text to speech"]`. Not shown on the page at the moment. |
| `built` | yes | 3 to 6 sentences on what the owner did, starting with a verb ("Designed…", "Deployed…"). |
| `stack` | yes | Tools used. The card shows the first four. |
| `art` | yes | Built-in illustration used when there is no `image`: `"splat"`, `"scan"`, `"doc"`, `"wave"`, `"graph"` or `"ledger"`. |
| `image` | no | Feature image path. It replaces the illustration on the card and at the top of the project page. |
| `imageAlt` | with `image` | What the image shows, for screen readers. |
| `architecture` | no | List of architecture diagrams, shown in the "How it works" section. Without diagrams or `flow`, the page has no "How it works" section. |
| `flow` | no | Interactive architecture diagram drawn in code (`js/flow.js`), shown in "How it works" in place of the images; the first image becomes an "Open the diagram as an image" link. It lists `groups`, `nodes` (each with the `title`, `kind` and `text` shown when clicked), `edges` (SVG paths in a 1000 × 500 box) and `flows` (steps along edges, animated). Copy the Bug Ledger entry as a starting point. |
| `repo` | no | Link to the code, e.g. `"https://github.com/xajeel/bugledger-mcp"`. Adds a "View code on GitHub" button to the project page. |
| `stats` | no | Numbers shown under the overview in the hero gradient, e.g. `[{ value: "8", label: "MCP tools" }]`. Use `{ pypi: "<package>", label: "package installs from PyPI" }` to show the saved download count, rounded down (595 shows as "590+"; see [PyPI downloads](#pypi-downloads)). Only use numbers the owner gave or that can be checked. |

Each `architecture` item looks like this:

```js
{ src: "images/projects/<slug>/architecture.webp", alt: "…", caption: "…", width: 1600, height: 900 }
```

- Copy `width` and `height` from the output of `scripts/to-webp.py`, so the page doesn't jump while the image loads.
- `caption` is optional.
- Each diagram opens full size when clicked.

### Example

```js
{
  slug: "whatsapp-agents",
  title: "WhatsApp Agent Network",
  area: "Agentic systems",
  art: "graph",
  image: "images/projects/whatsapp-agents/cover.webp",
  imageAlt: "Chat window with an agent resolving a customer order question",
  tagline: "Multi-agent system that resolves customer inquiries over WhatsApp.",
  context: "Built at Eraviya Solutions, 2026",
  overview: "…",
  pipeline: ["WhatsApp message", "Router agent", "Specialist agents", "Reply"],
  architecture: [
    {
      src: "images/projects/whatsapp-agents/architecture.webp",
      alt: "Router agent sending messages to order, billing and support agents",
      caption: "Message flow between the router and the specialist agents.",
      width: 1600,
      height: 900,
    },
  ],
  built: ["Designed …", "Deployed …"],
  stack: ["Python", "LangGraph", "FastAPI", "Docker"],
},
```

### The feature image

The feature image is the picture on the project card.

- **Size and format:** 1600 × 1000 px (16:10), WebP, under about 200 KB.
- **Cropping:** cards crop it to fill their box. Their shape changes from wide (about 2.2:1) on small cards to nearly square on phones. Keep the important part in the middle 60% and leave plain margin around it.
- **What to show** (pick one):
  - a screenshot of the product or demo
  - a clean render of the result, for example a 3D reconstruction
  - a simplified version of the architecture diagram
- **Background:** plain and light, so it sits well next to the white page. Don't use dark screenshots unless the product itself is dark.
- **Text:** none in the image except what's in the screenshot itself. The title is already on the card.
- **How to make it:**
  1. Frame the screenshot or diagram on a 1600 × 1000 light canvas, using Figma, Excalidraw, Eraser or any editor.
  2. Export it as PNG.
  3. Run `python3 scripts/to-webp.py cover.png --out images/projects/<slug>/`.
- **No image?** Leave `image` out. The card then uses its `art` illustration, which already matches the site.

### Architecture diagrams

- Export from Eraser, Excalidraw or draw.io as PNG at 2× scale, on a white background.
- Convert with `python3 scripts/to-webp.py architecture.png --out images/projects/<slug>/`.
- The default maximum width is 1600 px. For very detailed diagrams, use `--max-width 2400`.
- Add them to `architecture` with the `width` and `height` the script printed.

### PyPI downloads

A `stats` item with `pypi` reads `data/downloads/<package>.js`. The browser can't read pypistats.org directly, so the count is saved in the repo, as a small script so it also works when a page is opened from disk. To add or update it:

```bash
python3 scripts/pypi-downloads.py <package>
```

- It saves daily downloads without mirrors, the count of real installs.
- pypistats keeps only the last 180 days. The script keeps the days already in the file, so run it at least every few months to keep the full total.
- Commit the file after running it.

## Add a blog post

1. Create `blog/posts/<slug>.md`. The file name is the URL, so use lowercase letters and hyphens: `post.html?p=<slug>`.
2. Start the file with this header:

   ```yaml
   ---
   title: "Building low-latency voice agents"
   description: "One or two sentences shown on the blog list."
   date: 2026-12-07
   tags: [LLM, voice AI, agents]
   image: images/blog/<slug>/cover.webp
   imageAlt: "What the cover shows"
   ---
   ```

   - `image` and `imageAlt` are optional. The cover appears under the title, at 1600 × 900 px (16:9) in WebP.
   - Add `draft: true` to hide a post.

3. Add the file name to `blog/posts.json`. Order doesn't matter, because posts are sorted by `date`:

   ```json
   ["building-low-latency-voice-agents.md", "gaussian-splatting-math.md"]
   ```

The blog covers LLM applications, production agentic systems and distributed agents.

### Images in a post

- Put them in `images/blog/<slug>/` as WebP, converted with `scripts/to-webp.py`.
- An image on its own line becomes a full-width figure. The text in quotes becomes its caption:

  ```markdown
  ![Router agent passing work to three specialist agents](images/blog/<slug>/routing.webp "How a message is routed.")
  ```

- Images load lazily, so a post with many images stays fast.

### Maths and code

- **Inline maths:** `$...$`.
- **Display maths:** `$$...$$` on its own lines. KaTeX renders it, so most LaTeX works: `\frac`, `\sum`, matrices, `aligned`, `cases`.
- **Dollar signs:** write a literal dollar sign as `\$`, for example `costs \$5`.
- **Code:** fenced code blocks are highlighted. Add a file name with `title`:

  ````markdown
  ```python title="agent.py"
  ...
  ```
  ````

`blog/posts/writing-guide.md` is a hidden example of every feature. You can see it at `post.html?p=writing-guide`.

## Images

Use the converter for every photo, screenshot and diagram:

```bash
python3 scripts/to-webp.py INPUT.png [MORE.png ...] --out images/projects/<slug>/ [--max-width 1600] [--quality 80]
```

- It resizes the image down to the maximum width (it never enlarges), saves it as WebP, and prints the width, height and file size.
- It needs Pillow (`pip install pillow`).
- Aim for these sizes: a feature or cover image under 200 KB, and a diagram under 400 KB.

## Before you finish

1. Serve the site locally, then open the home page, `projects.html`, the new project or post page and `blog.html`.
2. Check the browser console has no errors, and every image loads.
3. In a post, check there are no red KaTeX errors.
4. Check the page at a phone width (about 390 px) as well as on desktop.
5. Commit and push to `main` only when the owner asks. GitHub Pages updates the live site a minute or two after a push.

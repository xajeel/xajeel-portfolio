# Muhammad Sajeel, portfolio

A static portfolio site made with plain HTML, CSS and JavaScript. There is no build step, so GitHub Pages can serve it as it is.

**Adding a project or a blog post?** Follow [AGENTS.md](AGENTS.md). It covers every field, the image sizes, and how to make a feature image and convert images to WebP.

## Run it locally

The site loads blog posts with `fetch`, and browsers block that for pages opened straight from disk (`file://`). Serve the folder instead:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**. Pick your branch (for example `main`) and the `/ (root)` folder, then save.
4. The site goes live at `https://<username>.github.io/<repo>/` after a minute or two. If you name the repository `<username>.github.io`, it is served at `https://<username>.github.io/`.

Keep the `.nojekyll` file. It stops GitHub from running Jekyll over the site.

## Write a blog post

1. Add a Markdown file to `blog/posts/`, for example `blog/posts/my-new-post.md`. Start it with this header:

   ```yaml
   ---
   title: "Your title"
   description: "One or two sentences for the post list."
   date: 2026-12-07
   tags: [deep learning, math]
   ---
   ```

2. Add the file name to `blog/posts.json`:

   ```json
   ["my-new-post.md", "gaussian-splatting-math.md"]
   ```

The post is served at `post.html?p=my-new-post`. Posts are sorted by date, newest first. The newest post also shows in the bar at the top of every page.

Maths is rendered with KaTeX:

- Inline maths: `$...$` or `\(...\)`.
- Display maths: `$$...$$` or `\[...\]`.

Code blocks are highlighted. Add a file name like this: ` ```python title="train.py" `.

Images go in `images/blog/<slug>/` as WebP. An image on its own line becomes a figure with a caption, and `image:` in the header adds a cover. See [AGENTS.md](AGENTS.md).

To hide a post, add `draft: true` to its header or remove it from `posts.json`. `blog/posts/writing-guide.md` is an example of every feature and is hidden this way.

## Edit your details

All the content lives in `js/data.js`:

- `SITE`: your name, role, email, links and the CV path.
- `EXPERIENCE`: the timeline entries, newest first.
- `PROJECTS`: the project cards and pages. The home page shows the first five; `projects.html` shows all of them. Each project can have a feature `image`, `architecture` diagrams or an interactive `flow` diagram, a GitHub `repo` link and `stats`; see [AGENTS.md](AGENTS.md).
- `TOOLS`: the scrolling tools strip under the hero. Each tool has a name and an `icon`: an official logo saved in `images/tools/` (LangChain, LangGraph, Google Cloud, Vertex AI) or a Devicon / Simple Icons CDN URL. Large Language Models uses a drawn `glyph` from `js/home.js`.
- `SITE.x`: your X profile link. The X icon in the hero appears once it is set.

The hero text and the contact section are in `index.html`.

## Company logos

Each timeline entry shows a lettered tile until it has a logo. To use a logo:

1. Save the image as `images/logos/<name>.png`. A square image of about 96×96 px works best.
2. Set `logo: "images/logos/<name>.png"` on that entry in `js/data.js`.

## Files

```
index.html         home: hero, experience, projects (first 5), writing, contact
projects.html      every project
project.html       project detail page
blog.html          all posts
post.html          one post (Markdown + KaTeX + highlight.js, loaded from a CDN)
css/style.css      all styles
js/data.js         content
js/common.js       header, footer and the post loader
js/home.js         home page rendering and animations
js/pages.js        project, blog and post pages
js/flow.js         interactive architecture diagrams on project pages
blog/posts/        Markdown posts
blog/posts.json    which posts are published
images/            photos, logos, tool icons, and project and blog images (WebP)
scripts/to-webp.py converts images to WebP
scripts/pypi-downloads.py  saves PyPI download counts to data/downloads/
AGENTS.md          how to add projects and posts (for people and AI agents)
assets/            CV and certificate
```

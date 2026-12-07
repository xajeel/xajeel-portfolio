---
title: "How to write a post for this blog"
description: "A private reference for Markdown, LaTeX and code. Marked as a draft and left out of posts.json, so it never appears on the site."
date: 2026-12-06
tags: [guide]
draft: true
---

Every post is a Markdown file in `blog/posts/`. The file name becomes the URL, so `my-new-post.md` is served at `post.html?p=my-new-post`. A post appears on the site only when its file name is listed in `blog/posts.json` and its header has no `draft: true`.

## The header

```yaml
---
title: "Your title"
description: "One or two sentences shown on the blog list and in search results."
date: 2026-12-06
tags: [deep learning, math]
draft: true   # optional; hides the post everywhere
---
```

## Maths

Inline maths uses single dollar signs: the softmax of $z_i$ is $\sigma(z)_i = e^{z_i} / \sum_j e^{z_j}$.

Display maths uses double dollar signs on their own lines:

$$
\nabla_\theta \mathcal{L}(\theta) = \frac{1}{N} \sum_{n=1}^{N} \nabla_\theta\, \ell\big(f_\theta(x_n), y_n\big)
$$

Matrices, cases and alignment all work, because KaTeX renders them:

$$
\begin{aligned}
\text{Attention}(Q, K, V) &= \operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right) V \\
f(x) &= \begin{cases} x & x > 0 \\ \alpha (e^x - 1) & x \le 0 \end{cases}
\end{aligned}
$$

## Code

Fenced code blocks get syntax highlighting. Add a file name with `title="…"` after the language:

```python title="train.py"
for epoch in range(epochs):
    for x, y in loader:
        loss = criterion(model(x), y)
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()
```

## Images

Put a post's images in `images/blog/<post-slug>/` as `.webp` files, and link them without a leading slash. An image on its own line becomes a figure, and the text in quotes becomes its caption:

```markdown
![Muhammad Sajeel on stage](images/hero.jpg "An image on its own line, with a caption.")
```

![Muhammad Sajeel on stage](images/hero.jpg "An image on its own line, with a caption.")

A cover image goes in the header as `image:` and `imageAlt:`. It shows under the title.

## Everything else

Standard Markdown works too: **bold**, *italic*, [links](https://katex.org/docs/supported.html), lists, quotes and tables.

> Write the equation first, then the sentence that explains it.

| Syntax | Result |
| --- | --- |
| `$x^2$` | $x^2$ |
| `$\hat{y}$` | $\hat{y}$ |
| `$\mathbb{E}[X]$` | $\mathbb{E}[X]$ |

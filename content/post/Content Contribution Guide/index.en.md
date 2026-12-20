---
title: Write for this blog
description: Send a Markdown post by email or open a pull request on GitHub.
date: 2026-12-19
author: yangz
slug: contribution-guide
draft: false
toc: true
categories: [documentation]
tags: [Hugo, Markdown]
---

Have a bug you finally tracked down, a small project to show, or a different way to solve a problem? I'd love to read about it.

## Prepare your post

Put your English post in `binary-search/index.en.md` and save any images alongside it. Use `index.zh.md` for a Chinese version. Replace the sample title, byline, date and slug with your own.

```markdown
---
title: Why binary search gets stuck
description: Two elements are enough to show why the left boundary sometimes needs to move past the midpoint.
author: Your name
date: 2026-07-12
slug: binary-search
draft: true
---

## Trace the last step

Search for 3 in `[1, 3]`. With inclusive bounds of 0 and 1, rounding the
midpoint down gives 0. Setting `left = mid` leaves the interval unchanged.
Since 1 is smaller than the target, we can skip it with `left = mid + 1`.
```

The homepage displays the `description`. For images, use a relative path such as `![Search interval](interval.png)`.

## Send it in

**Email** a zip of the folder to [pterocaryz@outlook.com](mailto:pterocaryz@outlook.com) with the subject `【博客投稿】` followed by your title.

**GitHub** contributors can fork [the blog repository](https://github.com/search233/blog), clone it with `--recurse-submodules`, and put the folder in `content/post/`. With Hugo Extended 0.157.0 or later installed, run this from the repository root.

```bash
HUGO_MODULE_REPLACEMENTS='github.com/CaiJimmy/hugo-theme-stack/v3 -> hugo-theme-stack' hugo server -D
```

Check the post at `http://localhost:1313/en/`. Set `draft: false` when it's ready, then open a pull request.

For translations or reprints, credit the original author and link to the source at the top. By submitting, you agree to publish under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

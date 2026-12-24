---
title: "Sample post: what a post looks like"
description: "A placeholder that shows every kind of formatting a post can use. Replace or delete it before the blog goes live."
date: 2026-12-24
tags: [sample]
draft: true
---

**This is a sample, not a real post.** It exists to show how the blog renders each kind of formatting, and it is marked as a draft, so it never appears on the live site. Delete this folder, or rewrite it, before the first real post.

A post opens with a paragraph like this one. Body text is set in Geist at a comfortable reading size, and headings inside a post use the same face, so the Duskwalkers display type stays for page titles.

## A section heading

Lists work as you would expect:

- one point per line,
- with **bold**, *italic* and `inline code`,
- and [links](https://github.com/YahyaHammad/Venastine-Research-Harness) in the site's green.

> A block quote sits on an amber rule, for a line you want to set apart.

### A smaller heading

Code blocks are highlighted at build time, with no script in the reader's browser. This one is the harness's published confidence formula, from its README:

```python
def claim_score(grounding: float, critic_severity: float, assumption_flags: int) -> float:
    """Score of a factual claim, before its tier is set."""
    return 0.5 * grounding + 0.35 * (1 - critic_severity) - 0.15 * assumption_flags
```

Tables scroll sideways on a narrow phone instead of breaking the page:

| Tier | Score |
|---|---|
| HIGH | 0.8 and above |
| MEDIUM | 0.55 and above |
| LOW | 0.3 and above |
| UNVERIFIED | below 0.3, or any factual claim that could not be grounded |

Pictures go in the post's own folder and are resized for the web when the site is built:

![The Venastine Research Harness cover image](./cover.png)

---

That's everything a post can use. See "Writing a post" in the repository's README for how to start a real one.

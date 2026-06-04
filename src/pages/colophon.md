---
layout: '@/layouts/OneColumn.astro'
title: Colophon
---

This page is written in plain Markdown. It renders through an Astro layout
specified in the frontmatter above — no `.astro` wrapper required.

The `layout:` key points at `OneColumn.astro`, which receives this page's
frontmatter on `Astro.props.content` and slots the rendered Markdown into its
body. That's the whole trick: author in Markdown, present with a layout.

[Back to the examples →](/)

---
title: Portfolio Website
summary: A fast, themeable personal portfolio built with Astro, with a collapsible sidebar and Base16 colors.
tags: [Astro, CSS, Base16, Accessibility]
year: 2026
role: Design and development
live: https://example.com
repo: https://github.com/you/portfolio
---

## Overview

A static portfolio site to showcase my projects, built to load instantly, work well on any device, and be easy to maintain. Adding a new project is as simple as dropping a Markdown file into a folder.

## Problem

My previous portfolio was a single hand-written HTML page. Every change meant copying markup between files, the styling was inconsistent, and there was no dark mode.

## Approach

- **Astro static build:** every page is rendered to plain HTML at build time, with only a few lines of JavaScript shipped to the browser.
- **Content collections:** projects are Markdown files validated by a schema, so a missing or mistyped field fails the build instead of breaking a page.
- **Base16 theming:** the 16-color palette is mapped to semantic CSS variables, so a whole theme change touches a single file.
- **Collapsible sidebar:** it collapses to icons, remembers its state, and overlays the content on mobile.
- **System-aware theme:** the site follows the OS light/dark setting by default, and the visitor can override it.

## Key decisions

1. **Markdown for content, Astro for layout.** Prose stays easy to edit, while pages are composed from reusable components.
2. **Semantic CSS tokens.** Components use `--bg`, `--text` and `--link` rather than raw palette colors, which is what makes theme switching trivial.
3. **Theme set before first paint.** A tiny inline script in the `<head>` applies the saved or system theme, which avoids a flash of the wrong colors.

## Result

- Near-instant page loads with no framework runtime
- A consistent look in light and dark modes
- New projects published in minutes, with no HTML to write

## What I learned

- Designing a small token system up front saves a lot of rework later.
- Accessibility details such as `aria-expanded`, keyboard focus and sufficient contrast are cheap to add early and painful to

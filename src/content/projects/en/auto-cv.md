---
title: auto-cv
summary: A Typst template for generating a clean, good-looking resume from a single file.
tags: [Typst, Resume, Template, Automation]
year: "2026"

role: Personal project
repo: https://github.com/beldaphilippe/auto-cv
image: ../../../assets/duck.webp
imageAlt: Example resume generated with auto-cv
---

## Overview

auto-cv is a template for [Typst](https://typst.app) that turns structured content into a polished resume. It is inspired by [neat-cv](https://github.com/dialvarezs/neat-cv), and the whole template lives in a single file, so using it takes one download and one import.

## Problem

Word processors make resumes fiddly: layout shifts when you edit, versions diverge, and the source can't be tracked properly in Git. I wanted a resume that is plain text, reproducible, and easy to restyle in one place.

## Approach

- **Single-file template:** `auto-cv.typ` contains the whole template for a convenient user experience: copy/download the file and import it.
- **Plain-text source:** the resume is code, so it works with Git, diffs and review and facilitate maintainability.
- **Starter template:** the repository includes a `template` folder and an example render to start from.

## Result

A reusable resume template that can be dropped into any Typst project and rebuilt on demand, with the content kept separate from the styling.

## What I learned

- How Typst's templating and scripting compare with LaTeX for document layout.
- How to package a template so that it can be adopted with a single file.

![Example](../../../assets/duck.webp)

## AI Usage
AI was used as an help to understand Typst language syntax.

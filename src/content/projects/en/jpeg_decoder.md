---
title: JPEG decoder
summary: "A custom JPEG decoder implemented from scratch"
tags: [JPEG, C]
year: "2024"

role: School group project
team: Belda Philippe, Tessier Gabriel, Lelièvre Albin
repo: https://github.com/beldaphilippe/jpeg-decoder
---

## Overview
This project took place in the curriculum of the first year in ENSIMAG engeneering school. 

Our group implemented a JPEG decoder, with both instant (baseline) and progressive decoding. The progressing decoding is used in website to load images in low resolution first, then converge towards the final resolution. This avoid a blank frame during the decoding of the JPEG image.

To improve performance, we added a fast version of the IDCT (inverse discrete cosine transform) and performed several optimisations.
Furthermore, we focused on the maintainability of the project by adding an extensive error handling system, allowing specific debug and maintainance.

Specific documentation on the implementation can be found on the project README.

## AI Usage
No AI was used.

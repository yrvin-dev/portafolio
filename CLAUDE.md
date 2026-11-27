# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static personal portfolio site forked from the "vCard" template by codewithsadee. Plain HTML, CSS and vanilla JavaScript: no build step, package manager, linter, or test suite. External dependencies load from CDNs at runtime (Google Fonts "Poppins", Ionicons 5.5.2 via unpkg).

## Running locally

Open `index.html` directly in a browser, or serve the folder statically, for example:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Architecture

- **Single page, five "pages".** `index.html` holds every section as an `<article data-page="...">` (about, resume, portfolio, blog, contact). Only the one with class `active` is shown. Navigation in `assets/js/script.js` compares each navbar button's **lowercased `innerHTML`** to `data-page`, so a button's label must equal its article's `data-page` value. The script also assumes nav buttons and articles are in the **same order** (it toggles `navigationLinks[i]` by the article's index). Renaming or translating a nav label means updating `data-page` too.
- **JS hooks use `data-*` attributes, not classes.** `script.js` queries elements such as `[data-sidebar]`, `[data-testimonials-item]`, `[data-modal-*]`, `[data-filter-btn]`, `[data-select-item]`, `[data-filter-item]`, `[data-form]`, `[data-nav-link]`. Keep these attributes when restyling. Note the misspelled `data-selecct-value`: it is used consistently in HTML and JS, so don't "fix" one side only.
- **Portfolio filtering** matches the lowercased button/select text against each project's `data-category` (for example `"web development"`). Adding a category requires a matching button in both the desktop filter list and the mobile select dropdown.
- **Testimonials modal** copies the avatar, title and text from the clicked testimonial into the shared modal at runtime, so each testimonial only needs the `data-testimonials-*` markup.
- **Contact form** has `action="#"` (no backend). The script only enables the submit button once `form.checkValidity()` passes.
- **CSS** (`assets/css/style.css`) is one file. Design tokens (colors, gradients, font sizes, shadows, transitions) are CSS custom properties in `:root`. Sections are marked with `#SECTION` banner comments that mirror the HTML sections. Styles are mobile-first, with `min-width` breakpoints at 450, 580, 768, 1024 and 1250px at the end of the file.
- `index.txt` is a plain-text dump of the page copy, useful for editing content. It is not loaded by the site.
- `website-demo-image/` holds README screenshots only.

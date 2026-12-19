# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static personal portfolio of Yrvin Arana (Full Stack Developer), built on the "vCard" template by codewithsadee (MIT: keep the original copyright in `LICENSE` and the credit in the README). Site content is in Spanish; bracketed placeholders such as `[NOMBRE PROYECTO 1]` mark information still to be filled in. Plain HTML, CSS and vanilla JavaScript: no build step, package manager, linter, or test suite. External dependencies load from CDNs at runtime (Google Fonts "Inter", Ionicons 5.5.2 via unpkg).

## Running locally

Open `index.html` directly in a browser, or serve the folder statically, for example:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Architecture

- **Single page, five "pages".** `index.html` holds every section as an `<article data-page="...">` (`sobre mí`, `portafolio`, `casos`, `currículum`, `contacto`, in that order). Only the one with class `active` is shown. Navigation in `assets/js/script.js` compares each navbar button's **lowercased `innerHTML`** to `data-page`, so a button's label must equal its article's `data-page` value. The script also assumes nav buttons and articles are in the **same order** (it toggles `navigationLinks[i]` by the article's index). Renaming or translating a nav label means updating `data-page` too.
- **Casos de estudio** (`data-page="casos"`, replaced the template blog): one `<section class="case-study">` per project with cover, stack chips, demo/code links and blocks (Problema, Solución, Arquitectura, Decisión técnica with a `<pre class="case-code">` snippet, Resultados). Code snippets are HTML-escaped and should match the real project code. The nav label is the short "Casos" because "Casos de estudio" wraps the mobile navbar and overlaps the title on desktop.
- **JS hooks use `data-*` attributes, not classes.** `script.js` queries elements such as `[data-sidebar]`, `[data-testimonials-item]`, `[data-modal-*]`, `[data-filter-btn]`, `[data-select-item]`, `[data-filter-item]`, `[data-copy-email]`, `[data-snackbar]`, `[data-nav-link]`. Keep these attributes when restyling. Note the misspelled `data-selecct-value`: it is used consistently in HTML and JS, so don't "fix" one side only.
- **Portfolio filtering** matches the lowercased button/select text against each project's `data-category` (`backend`, `desarrollo web`, `aplicaciones`). The "show everything" option is the hardcoded string `"todos"` in `filterFunc`, so renaming the "Todos" button means changing the JS too. Adding a category requires a matching button in both the desktop filter list and the mobile select dropdown.
- **Testimonials modal** copies the avatar, title and text from the clicked testimonial into the shared modal at runtime, so each testimonial only needs the `data-testimonials-*` markup.
- **Contact** has no form (removed on purpose, the site has no backend): a "Copiar correo" button (`[data-copy-email]`, Clipboard API with an `execCommand` fallback, shows the shared snackbar) and a WhatsApp link to `wa.me` with a prefilled message. The sidebar shows "Disponibilidad: Proyectos freelance" instead of a birth date; keep the birth date off the public site.
- **Snackbar:** one shared `[data-snackbar]` toast near the end of `<body>`; call `showSnackbar(message)` from `script.js` (auto-hides after 2.5 s). `.snackbar[hidden]` must stay `display: none` because `.snackbar` sets `display: flex`.
- **SEO / sharing:** the `<head>` has meta description, canonical, Open Graph, Twitter card and a JSON-LD `Person` block, all pointing to `https://yrvin-arana.vercel.app/`. `assets/images/og-image.jpg` (1200×630) is the link preview; regenerate it if the name, title or photo changes. Animations must respect `prefers-reduced-motion`.
- **CSS** (`assets/css/style.css`) is one file. Design tokens (colors, gradients, font sizes, shadows, transitions) are CSS custom properties in `:root`. Their names come from the template and no longer describe their values: `--orange-yellow-crayola`, `--vegas-gold` and the `*-yellow*` gradients hold the sky-blue accent, and `--ff-poppins` holds Inter. The SVG icons in `assets/images/` hardcode the same accent (`#5BC5F5` → `#479EF5`), so change them together with the CSS. Sections are marked with `#SECTION` banner comments that mirror the HTML sections. Styles are mobile-first, with `min-width` breakpoints at 450, 580, 768, 1024 and 1250px at the end of the file.
- **Cache busting:** `index.html` links the stylesheet as `style.css?v=N` and the script as `script.js?v=N`. Bump `N` whenever the file changes, or browsers keep serving the cached old file (this already happened with `python3 -m http.server`, which sends no `Cache-Control`).
- **Skills** (Currículum, "Mis habilidades") is a marquee of 3 rows (`.skills-marquee-row` > `.skills-marquee-track`), no percentages. Each track holds two identical halves and animates to `translateX(-50%)`; every copy after the first occurrence of an item has `aria-hidden="true"`, and short rows repeat their items so each half is at least ~8 items wide (otherwise a gap shows). Items use `margin-right`, not `gap`, so both halves measure the same. With `prefers-reduced-motion` the rows become a static wrapped list and the `aria-hidden` copies are hidden. Each `.skills-item` has a Simple Icons logo (CC0) from `assets/images/skills/`, recolored to gray with `fill="#c4c4c4"` on the `<svg>`. New logos: download from `cdn.jsdelivr.net/npm/simple-icons@latest/icons/<slug>.svg` and add the same fill.
- **CV:** the sidebar "Descargar CV" button links to `assets/cv/Yrvin-Arana-CV.pdf`, currently a sample CV; replace the file with the same name.
- `website-demo-image/` holds README screenshots only.

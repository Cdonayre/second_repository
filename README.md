# Git & GitHub — The Practical Guide

A single-page website that explains what Git and GitHub are, how they differ, and the
basic commands you actually use. Built with plain HTML, Tailwind CSS and vanilla JavaScript.

## Run it

No build step. Either open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Opening the file directly works, but a local server is closer to a real deployment
(and clipboard permissions behave more predictably).

## Files

```
index.html          Page markup, content and the inline Tailwind config
assets/styles.css   Small glue layer only: color-scheme, selection, reveal/motion
assets/app.js       Command data, filtering, copy buttons, theme toggle, scroll spy
```

## Features

- Sections for Git, GitHub, a side-by-side comparison, workflow and FAQ
- Searchable command explorer with category filters (52 Git commands, 18 GitHub CLI commands)
- One-click copy for every command and for the quick-start block
- 12 GitHub web features documented alongside the CLI commands
- Dark/light theme persisted in `localStorage`
- Responsive layout, keyboard-friendly (`/` focuses search, `Esc` clears it)
- Reading progress bar, scroll spy navigation, reveal-on-scroll animations
- Respects `prefers-reduced-motion`

## Notes

Styling is Tailwind-first: colors, layout, components and interactive states are
expressed as utilities in `index.html` and in `assets/app.js`, with shared design
tokens in the `tailwind.config` block in the page head. `assets/styles.css` keeps
only what utilities cannot express (color-scheme, `::selection` and the
reveal/motion fallbacks), so there are no component style rules to maintain.

Tailwind CSS is loaded from the official Play CDN and fonts come from Google Fonts,
so an internet connection is needed for styling on first load. For a production build,
install Tailwind and compile the CSS instead of using the CDN.

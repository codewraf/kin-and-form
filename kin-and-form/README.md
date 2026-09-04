# Kin & Form — React Site

A fully responsive React implementation of the "Kin & Form" furniture store landing page, built with Vite, React 18, and Tailwind CSS.

## Structure

```
kin-and-form/
├── index.html
├── package.json
├── tailwind.config.js       # design tokens (colors, type scale, spacing)
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx              # React entry point
    ├── index.css             # Tailwind directives + base styles
    ├── App.jsx                # composes all page sections
    ├── data/
    │   ├── products.js        # Curated Archive product data
    │   ├── rooms.js            # Spatial Atmospheres room data
    │   └── swatches.js         # Material swatch data
    └── components/
        ├── Header.jsx          # sticky nav with mobile menu
        ├── Hero.jsx             # hero banner
        ├── ProductCard.jsx      # reusable product card
        ├── CuratedArchive.jsx   # asymmetrical product gallery
        ├── MaterialPhilosophy.jsx # editorial quote interlude
        ├── SpatialAtmospheres.jsx # room lookbook grid
        ├── MaterialSwatches.jsx   # material palette strip
        ├── Newsletter.jsx         # email signup
        └── Footer.jsx              # site footer
```

## Getting started

```bash
npm install
npm run dev       # start local dev server (http://localhost:5173)
npm run build      # production build to /dist
npm run preview     # preview the production build
```

## Responsive behavior

- **Mobile (<768px):** single-column stacking, full-bleed imagery, hamburger navigation menu.
- **Tablet/Desktop (≥768px):** 12-column asymmetric product grid, inline nav links, multi-column footer.
- All spacing, type sizes, and grid spans use responsive Tailwind variants (`md:`) matching the original design system tokens (see `tailwind.config.js`).

## Notes

- Content (copy, prices, image URLs) is sourced from the original design and centralized in `src/data/*` so it's easy to swap in real product data or wire up to a CMS/API later.
- Fonts (Playfair Display, Plus Jakarta Sans, Material Symbols) load via Google Fonts in `index.html`.
- `prefers-reduced-motion` is respected globally in `index.css`.

# Theo Employment & Travel Agency — Website

A clean, responsive marketing website for **Theo Employment & Travel Agency**, providing employment, recruitment, visa, work permit, residence permit, travel, company-services and insurance support in Cyprus.

Built as a static site with plain **HTML, CSS and JavaScript** — no build step, no framework. It runs in any browser and can be hosted anywhere (GitHub Pages, Netlify, Vercel, or any web host).

---

## Quick start

You only need a way to serve static files. Pick whichever option you prefer.

### Option 1 — Open directly
Double-click `index.html` to open it in your browser. Everything works except the two locally-referenced images (logo + hero photo) may not load from `file://` in some browsers. For a reliable preview, use Option 2 or 3.

### Option 2 — Node (recommended)
Requires [Node.js](https://nodejs.org) (v18 or newer).

```bash
npm install      # installs the local dev server (serve)
npm run dev      # serves the site at http://localhost:3000
```

Then open <http://localhost:3000> in your browser.

### Option 3 — Python (no Node required)
If you have Python 3 installed:

```bash
python3 -m http.server 3000
```

Then open <http://localhost:3000>.

---

## Project structure

```
theo-website/
├── index.html                  # The full homepage markup
├── css/
│   └── styles.css              # All styles (brand colors, layout, responsive rules)
├── js/
│   └── main.js                 # Header scroll, mobile menu, hero slider, FAQ, contact form
├── assets/
│   └── images/
│       ├── theo-employment-logo.png        # Official logo (header + footer)
│       └── hero-employment-visa-travel.jpg # Hero image (slide 1)
├── package.json                # Dev-server script + metadata
├── .gitignore
└── README.md
```

---

## Brand reference

| Token        | Hex       | Use                                   |
|--------------|-----------|---------------------------------------|
| Primary Teal | `#006B67` | Buttons, icons, links, active states  |
| Deep Teal    | `#004B49` | Logo areas, footer, strong sections   |
| Dark Navy    | `#071827` | Headings and main text                |
| Soft Mist    | `#F6FAFA` | Light background sections             |
| Off White    | `#FCFAFA` | Cards and clean content blocks        |
| Soft Sand    | `#D8C7A1` | Subtle warm accent only               |

Typography: **Montserrat** (loaded from Google Fonts).

---

## Sections

Header · Hero (with image slider) · Services · Visa & Immigration highlight · Industries · Why choose Theo · Our Strength · How it works · About · Testimonials · FAQ · Contact (details, form, map placeholder) · Footer.

---

## Before going live — checklist

These items are placeholders and should be replaced with the agency's real content:

1. **Section photos** — The Visa, Industries (×6), About and Our Strength sections currently use placeholder photos from Unsplash (external URLs). Replace them with the agency's own licensed photography. Search `index.html` for `unsplash.com` to find each one.
2. **Hero slide 2** — The second hero slide is a branded teal placeholder panel (an inline SVG). Replace it with a real employment/consultation photo: add the file to `assets/images/` and update the second `.hero-slide` `src` in `index.html`.
3. **Google Map** — The Contact section has a styled map placeholder. Replace it with the official Google Maps embed for *Romanou 6C, Nicosia 1070, Cyprus* (Google Maps → Share → Embed a map → copy the iframe). Instructions are in an HTML comment beside the placeholder.
4. **Contact form** — The form validates and shows a confirmation message but does **not** send anything yet. Connect it to an email service (e.g. Formspree, Netlify Forms) or a backend before launch. See `js/main.js`.
5. **Testimonials** — Replace the placeholder quotes with real client testimonials.
6. **Verify claims** — Confirm the "Our Strength" details (e.g. *since 1983*, *family-run*, *partner agencies across Asia*) are accurate before publishing.

### Official contact details (already in the site)

- **Phone:** 22 375536
- **Email:** info@theoemployment.com
- **WhatsApp:** +357 96 444690
- **Address:** Romanou 6C, Nicosia 1070, Cyprus
- **Opening hours:** From 17:30

---

## Deploying

**GitHub Pages:** Push this folder to a repo, then in *Settings → Pages* set the source to your default branch, root folder. The site publishes at `https://<username>.github.io/<repo>/`.

**Netlify / Vercel:** Drag-and-drop the folder, or connect the repo. No build command is needed; the publish directory is the project root.

---

## License

© Theo Employment & Travel Agency. All rights reserved.

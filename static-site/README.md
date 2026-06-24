# Aman Fitness Gym & Spa — Static HTML/CSS/JS

A vanilla HTML + CSS + JavaScript port of the React site. No build step, no dependencies.

## Files
```
static-site/
├── index.html      # All markup
├── styles.css      # All styles + animations
├── script.js       # All interactivity
└── README.md       # This file
```

## How to run

### Option 1 — Open directly
Just open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).
> ⚠️ The Google Map iframe and a few features behave best when served from a local server (not `file://`).

### Option 2 — Tiny local server (recommended)
```bash
cd static-site
# Python 3
python3 -m http.server 8080
# OR Node
npx serve .
```
Then visit http://localhost:8080

### Option 3 — Deploy
Upload all three files to any static host:
- GitHub Pages
- Netlify (drag & drop the folder)
- Vercel
- Cloudflare Pages
- Any web host (FTP the folder to `public_html`)

## What's included
- Loading screen with curtain wipe
- Sticky transparent → solid navbar + animated hamburger
- Hero with letter slam-in headline, animated stats counters, smoke particles
- About section with animated divider
- 6 service cards with hover lift + red glow
- Why Choose Us with fixed parallax background
- Schedule with Morning/Evening toggle
- Pricing with Monthly/Quarterly/Annual toggle (Basic ₹999 / Pro ₹1,799 / Elite ₹2,999)
- 4 flip-on-tap trainer cards
- Auto-scrolling testimonial marquee (pauses on hover)
- Masonry gallery with red overlay hover
- Contact form that opens WhatsApp directly to +91 98492 45376
- Embedded Google Map
- Footer with quick links + social icons
- Floating WhatsApp button (pulse) + scroll-to-top button (300px threshold)

## Dependencies (CDN only, no install needed)
- Google Fonts: Bebas Neue + Poppins
- Font Awesome 6.5.2

## Customise
- Change the WhatsApp number: search for `919849245376` and replace everywhere.
- Change Instagram handle: search for `aman_fitness_gym_spa`.
- Replace gym images: edit the Pexels URLs in `index.html`.
- Update map location: change the `iframe src` URL in the Contact section.

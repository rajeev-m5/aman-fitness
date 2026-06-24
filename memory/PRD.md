# Aman Fitness Gym & Spa — Marketing Website

## Original Problem Statement
Build a world-class, fully animated single-page marketing website for "Aman Fitness Gym & Spa" — a premium gym in Hayathnagar, Rangareddy, Telangana. Tagline: "Commit to Be Fit". Heavy use of scroll/hover animations, cinematic hero, sticky navbar, services, membership, trainers, testimonials, gallery, contact + map, floating WhatsApp button, scroll-to-top.

## User Choices
- Contact form → opens WhatsApp directly (no backend persistence)
- WhatsApp number: +91 98492 45376
- Stock images from Pexels (gym/fitness)
- Google Maps share link: https://maps.app.goo.gl/LtM5EssZuXoLf9Hx5
- Placeholder trainers for now

## Architecture
- Frontend: React 19 + CRA + Craco, Tailwind, Framer Motion installed (using CSS-driven animations + IntersectionObserver), Lucide React icons
- Backend: FastAPI + Mongo (template, not used by this static-content site)
- All animations CSS-based for performance: slam-in letters, scroll reveals, marquee testimonials, flip cards, smoke particles, curtain wipe, hamburger morph, pulse CTAs

## What's Implemented (Dec 2025)
- Loading screen (AF logo + tagline + curtain wipe)
- Sticky transparent→solid Navbar with hamburger morph
- Hero: cinematic full-screen, letter-by-letter slam-in, dual CTAs, smoke particles, animated stats bar with counters
- About: split layout, animated divider, badges, EST. 2020 accent
- Services: 6 cards with hover lift + red glow
- Why Choose Us: parallax bg, 4 glassmorphism stat cards
- Schedule: Morning/Evening toggle with table
- Pricing: Basic / Pro / Elite + Monthly/Quarterly/Annual toggle, WhatsApp CTA per plan
- Trainers: 4 flip cards
- Testimonials: infinite marquee carousel
- Gallery: masonry grid with red overlay hover
- Contact: info cards, embed map, contact form → WhatsApp redirect
- Footer + Floating WhatsApp & Scroll-to-top
- SEO meta tags for "Gym in Hayathnagar", "Fitness center Rangareddy"

## Backlog (P1/P2)
- Real trainer photos & bios (user to provide)
- Real gym interior photos (user to provide)
- Optional: Persist contact submissions in Mongo + email via Resend
- Optional: Online booking / class reservation
- Optional: Member portal / progress tracker

# Mohamed Elhagan — Official Personal Brand Platform

Official bilingual (English LTR / Arabic RTL) personal brand platform for **Mohamed Elhagan** — Creative Director, Media Personality, Producer, Content Creator, and Founder & CEO of **ProMedia Production House**.

## Architecture

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript 5
- **Styling:** Tailwind CSS v4 with editorial color tokens (`#F7F5F0`, `#EEEAE2`, `#171717`, `#706B64`, `#B49A78`, `#292725`, `#FFFFFF`)
- **Typography:** Playfair Display + Inter (English), IBM Plex Sans Arabic (Arabic) via `next/font/google`
- **Motion:** Framer Motion with full `prefers-reduced-motion` compliance
- **Bilingual Routing:**
  - `/` — English (LTR)
  - `/ar` — Arabic (RTL)
- **SEO & Discoverability:** Per-locale Open Graph & Twitter metadata, `hreflang` alternates, `Person` + `Organization` JSON-LD structured data, `/sitemap.xml`, and `/robots.txt`
- **Contact API (`/api/contact`):** Server-side validation, sanitization, honeypot spam filter, and rate limiting. Supports live email dispatch via Resend (`RESEND_API_KEY`); when unconfigured, transparently provides a validated pre-filled `mailto:me@elhagan.com` fallback.

## Project Structure

```text
├── project-documents/       # Verified research, inventory, asset manifest & review docs
├── public/assets/           # High-resolution extracted portraits, project stills, events & 20 partner logos
├── src/
│   ├── app/                 # App Router layouts, EN (/), AR (/ar), /api/contact, sitemap, robots
│   ├── components/          # Header, Footer, Reveal, AnimatedStat, SectionHeader, HomePage
│   ├── content/             # Bilingual EN/AR editorial dictionaries
│   ├── data/                # Verified profile, timeline, projects, events & partner data
│   ├── lib/                 # SEO metadata & JSON-LD builders
│   └── sections/            # All 14 editorial website sections
```

## Development & Production

```bash
npm install
npm run dev        # Local development server
npm run typecheck  # TypeScript strict check
npm run lint       # ESLint check
npm run build      # Production build
npm run start      # Production server
```

## Environment Variables (Optional Email Delivery)

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://www.elhagan.com
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_FROM_EMAIL=website@elhagan.com
CONTACT_TO_EMAIL=me@elhagan.com
```

## Deployment (Vercel)

1. Push the repository to GitHub/GitLab/Bitbucket (excluding the large original PDF files if desired via `.gitignore`, while keeping `public/assets/`).
2. Import the project in Vercel — Next.js 15 is detected automatically.
3. Configure `NEXT_PUBLIC_SITE_URL` and `RESEND_API_KEY` in Vercel Project Environment Variables.
4. Connect `www.elhagan.com` as the production domain.

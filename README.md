<h1 align="center">Giffari Zakawaly</h1>

<p align="center"><em>A one-page portfolio for a frontend developer on an enterprise React platform.<br/>Six sections, two case studies, no CMS.</em></p>

<p align="center">
  <a href="https://giffariz.com"><img alt="Live site" src="https://img.shields.io/badge/live-giffariz.com-D8DE00?style=flat-square&labelColor=0B1136"></a>
  <img alt="Next.js 15" src="https://img.shields.io/badge/Next.js-15-0B1136?style=flat-square">
  <img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-E4EFFD?style=flat-square&labelColor=0B1136">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-1950A8?style=flat-square">
</p>

<p align="center">
  <a href="https://giffariz.com"><img src="./docs/hero.webp" alt="The home screen of giffariz.com" width="900"></a>
</p>

The site runs on a single route. It covers how I work, two projects I can talk about in detail, the enterprise platform I ship on, the principles I hold, and a contact form that hands off to your mail client. Every string and image path sits in one TypeScript file, so editing a project or a job entry is a data change, not a markup change.

## The page

| Section | Heading | What it holds |
| --- | --- | --- |
| `#story` | Readable code is not optional. | One paragraph on how I work, next to a sketch illustration |
| `#projects` | Shipped Work | Two project cards, each opens a case-study modal |
| `#experience` | 4+ Years in Production | The day job in prose: squads, agencies, spec to production |
| `#roles` | Where I've Built | Employer list from `EXPERIENCES`, plus a CV download |
| `#writing` | codewithcare | The principles I actually code by |
| `#contact` | Let's Connect | Mail hand-off, social links, footer |

<p align="center"><img src="./docs/projects.webp" alt="The Shipped Work section with the STAR and OCEAN cards" width="900"></p>

## Case studies

Both cards open the same modal component, driven by `CASE_STUDIES` in `src/components/stitch/portfolio-data.ts`. Each entry carries a title, a company or project badge, a summary, body copy, three highlights, a tech stack, and an optional `href`.

| Key | Project | Badge |
| --- | --- | --- |
| `star` | STAR | PT Astra Graphia Information Technology |
| `ocean` | OCEAN | Personal project |

The modal keeps the title and the action row fixed while the middle scrolls, caps itself at 85% of the viewport on phones, and only renders the "Visit live site" button when a case study has a URL.

## Design tokens

Defined once in `src/app/globals.css` and consumed as Tailwind utilities, which is why every component reads `bg-midnight-navy` instead of a hex value.

| Token | Value | Used for |
| --- | --- | --- |
| `midnight-navy` | `#0B1136` | Page background, body text on light panels, every 2px border |
| `ice-blue` | `#E4EFFD` | Section panels, text on dark |
| `electric-blue` | `#1950A8` | Bullet markers, links, secondary accents |
| `chartreuse` | `#D8DE00` | Primary buttons and the pill CTA |
| `on-chartreuse` | `#1C1D00` | Text and icons on chartreuse |

Type comes from two Google fonts loaded through `next/font`: Instrument Sans for body copy, Space Grotesk for headlines and labels. Both are exposed as CSS variables on `<html>`, because the `@theme` block reads its tokens from `:root`.

## Interaction and accessibility

- Every overlay (case modal, contact modal, mobile nav drawer) uses one hook, `useOverlayA11y`, for focus trapping, Escape to close, and returning focus to whatever opened it.
- Scroll locking is counted, not boolean, so closing one overlay never unlocks the page while another is still open.
- The sticky navbar is pinned for the duration of a scroll lock. Setting `overflow: hidden` on `<html>` disables `position: sticky`, so the header would otherwise jump to the top of the document behind a modal.
- The page scrollbar is hidden on purpose. With no track to remove, locking the page for a modal no longer reflows the layout underneath it.
- Mobile modals cap at `85dvh`; long case studies scroll inside the panel between the fixed title row and the fixed action row.

## Contact

There is no contact API. The form collects a name and a message, builds a `mailto:` link with the subject `Project enquiry from <name>`, and opens it. The address lives in `PORTFOLIO_EMAIL`, and no environment variables are needed to run the site.

## Getting started

```bash
npm install
npm run dev
```

The dev server runs on `http://localhost:3000` with Turbopack.

| Script | What it does |
| --- | --- |
| `npm run dev` | Next dev server with Turbopack |
| `npm run build` | Production build, then `next-sitemap` writes `sitemap.xml` and `robots.txt` |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint with the Next config |

## Project structure

```
src/
  app/
    layout.tsx        fonts, metadata, Open Graph, analytics
    page.tsx          renders PortfolioClient
    globals.css       Tailwind import, palette tokens, keyframes
    icon.png          favicon set (512 px, 180 px, ico)
  components/
    stitch/           every section, modal, and the two hooks
      portfolio-data.ts   all copy, images, links, case studies
    ThemeProvider/    next-themes wrapper
public/
  images/stitch/      10 illustrations, WebP
  pic/og.webp         1200x630 social card
  file/CV_Giffari.pdf download target for "Download CV"
docs/                 README screenshots
```

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 with `@theme` tokens, `tw-animate-css` |
| Icons | lucide-react |
| Fonts | `next/font/google`: Instrument Sans, Space Grotesk |
| SEO | Metadata API, `next-sitemap`, static `robots.txt` |
| Hosting | Vercel, with Analytics and Speed Insights mounted in the root layout |

## Notes

- Illustrations are WebP at their original dimensions; the folder is 824 KB for ten files.
- The favicon is built from the GZ mark on the navy background: a 16/32/48 `.ico`, a 512 px app icon, and a 180 px Apple icon.
- `next-sitemap` writes `public/sitemap.xml` and `public/robots.txt` during `postbuild`, so neither is edited by hand.

<p align="center"><sub>Built by <a href="https://giffariz.com">Giffari Zakawaly</a></sub></p>

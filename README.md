# NOA MARE — Boutique Hotel

A cinematic, editorial website for a fictional boutique hotel on the island of Milos. NOA MARE is designed as a premium hospitality experience with immersive photography, oversized typography, restrained motion, and responsive compositions.

## Live Demo

[View Live Website](https://noa-mare-boutique-hotel.vercel.app)

## Preview

![NOA MARE social preview](public/og.png)

## Pages

- Home — immersive story-led landing page
- Rooms & Suites — Sea Suite, Courtyard Suite, and Private Villa
- Experiences — private beach, sailing, Beden & Dinginlik, and local culture
- Restaurant — chef story, seasonal menu, and dining information
- Gallery — filterable editorial image collection
- About — architecture, philosophy, and sustainability story
- Contact — accessible stay enquiry form with validation and success state
- Custom 404 page

## Features

- Cinematic full-viewport hero sections
- Editorial typography and asymmetric layouts
- Full-screen accessible navigation with keyboard focus management
- Scroll-triggered reveals, image masks, and controlled parallax
- Hover-led experience storytelling and gallery filters
- Bespoke desktop, tablet, and mobile compositions
- Semantic landmarks, alt text, visible focus states, and reduced-motion support
- Per-page metadata, Open Graph and X metadata, and custom favicon
- Lazy-loaded editorial imagery and animation-friendly transforms

## Tech stack

- Next.js — App Router and metadata API
- React
- TypeScript
- CSS — custom properties, fluid typography, and responsive grid
- Vanilla JavaScript — navigation, motion, filtering, and form behavior

## Project structure

```text
noa-mare/
├── app/
│   ├── about/
│   ├── contact/
│   ├── experiences/
│   ├── gallery/
│   ├── restaurant/
│   ├── rooms/
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
│   └── site-chrome.tsx
├── public/
│   ├── assets/js/site.js
│   ├── favicon.svg
│   └── og.png
├── next.config.ts
├── next-env.d.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production

```bash
npm run build
npm run start
```

The project can be deployed directly to Vercel by importing the GitHub repository. No provider-specific configuration is required.

Vercel automatically supplies the production URL used by social metadata. For another hosting provider or a custom canonical origin, set `NEXT_PUBLIC_SITE_URL` to the full HTTPS URL.

## Image credits

Editorial photography is served from [Unsplash](https://unsplash.com/) for this fictional portfolio project. The NOA MARE social preview image was generated specifically for this project.

## Disclaimer

NOA MARE is a fictional hospitality brand created solely as a portfolio project. It does not represent a real hotel, property, or booking service.

## License

This project is intended for personal portfolio and educational use. Review the licensing terms of third-party photography before adapting it for a commercial property.

# NK Function Hall — Public Website (Urelu | NK1 & NK2)

Bilingual (Tamil default `/ta`, English `/en`) public landing page built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **WhatsApp enquiry handoff**, and **Resend** email integration.

## Setup & Commands (`pnpm`)

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

### Verification Commands

```bash
pnpm exec tsc --noEmit
pnpm exec eslint .
pnpm build
pnpm start
```

## Replacing Sample Assets

- **Logo**: Place the approved logo in `public/images/branding/` and update `siteConfig.brand.logoSrc` and `logoIsSample: false` in `src/content/site-config.ts`.
- **Hero Video & Poster**: Place the approved silent video in `public/videos/hero-hall.mp4` and poster in `public/images/branding/`, then update `siteConfig.media` in `src/content/site-config.ts`.
- **Hall & Event Photos**: Replace sample SVGs under `public/images/halls/nk1/`, `public/images/halls/nk2/`, and `public/images/events/`, and update paths in `src/content/halls.ts` and `src/content/events.ts`.

## Resend & WhatsApp Configuration

Copy `.env.example` to `.env.local` and provide:
- `NEXT_PUBLIC_NK_WHATSAPP_NUMBER` (verified international digits only, e.g. `94771234567`)
- `NEXT_PUBLIC_NK_PRIMARY_PHONE`
- `RESEND_API_KEY` (server-only)
- `RESEND_FROM_EMAIL`
- `NK_ENQUIRY_TO_EMAIL`

## Unresolved Launch Inputs Checklist

- [ ] Approved NK logo
- [ ] Real NK1 and NK2 photographs
- [ ] Approved silent hero video
- [ ] Verified WhatsApp number
- [ ] Verified telephone contacts
- [ ] Verified Urelu venue address and Google Maps link/embed
- [ ] Approved hall descriptions, facilities, and confirmed capacity figures (if displayed)
- [ ] Approved event-specific menus and hall rules

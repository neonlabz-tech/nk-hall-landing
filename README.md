# NK Function Hall — Public Website (Jaffna | NK1 & NK2)

Bilingual (Tamil `/ta` default, English `/en`) public landing page built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **WhatsApp enquiry handoff**, and **Resend** email support.

## Package Manager

This project uses **`pnpm`** (`pnpm@11.10.0`). Do not use `npm` or `yarn`.

## Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Configure environment variables (WhatsApp, Phone, Resend)
cp .env.example .env.local

# 3. Run development server
pnpm dev
```

## Build & Production

```bash
# Type check & lint
pnpm exec tsc --noEmit
pnpm exec eslint .

# Production build & start
pnpm build
pnpm start
```

# Aetheron

Aetheron is a fictional technology-company demonstration website built with
React, TypeScript and Vite. Its brand, case studies, testimonials, articles,
roles, client portal data and company details are illustrative. Read
[PLACEHOLDERS.md](./PLACEHOLDERS.md) before reusing or presenting the content.

**Live website:** [https://project1-gamma-topaz.vercel.app/](https://project1-gamma-topaz.vercel.app/)

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```sh
npm ci
npm run dev
```

Create and preview a production build:

```sh
npm run build
npm run preview
```

`npm run build` type-checks and builds the Vite frontend, then prerenders the
site routes to `dist/`. Vercel deployment settings, API route rewrites, security
headers and cache rules are in [vercel.json](./vercel.json).

## Features

- Responsive homepage with an interactive orbital technology illustration.
- Service, industry, work, process, editorial, careers and legal pages.
- Technology stack, architecture explorer, project estimator and interactive
  demonstration lab.
- Optional Vercel API routes for inquiries, booking, applications, assistant
  responses and client/admin portals.
- Supabase schema in [supabase/schema.sql](./supabase/schema.sql).

## Environment configuration

Copy `.env.example` to `.env.local` for local work and add only credentials for
services you have configured. Never commit `.env.local`, production credentials,
or service-role keys. Add production secrets in Vercel Project Settings. API
features return an explicit unconfigured response until their required settings
are supplied; details and integration status are in
[docs/premium-transformation.md](./docs/premium-transformation.md).

The public demo may run without backend credentials. Do not treat demo forms,
sample records or fictional content as real customer services or business data.

## Deploy to Vercel

Import the repository into Vercel or deploy with the Vercel CLI. The project is
configured for:

- Install: `npm ci`
- Build: `npm run build`
- Output: `dist`

Client-side routes are rewritten to the SPA entry point while `/api/*` requests
remain Vercel Functions.

## Repository checks

```sh
npm run build
```

The generated directories `dist/`, `dist-ssr/`, `node_modules/`, and local
Vercel settings are excluded from version control.

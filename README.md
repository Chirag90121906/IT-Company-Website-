# Aetheron

A dark-first fictional technology company website built as a responsive React and TypeScript demonstration. The brand, teams, testimonials, articles, job listings, clients, and project case studies are illustrative. Contact, career, and newsletter forms validate locally and do not submit data.

## Stack

- React, TypeScript, Vite
- React Router
- Lucide React
- React Hook Form and Zod
- CSS custom properties and responsive styles

## Run locally

```sh
npm install
npm run dev
```

Production build and preview:

```sh
npm run build
npm run preview
```

## Routes

- `/` Home
- `/about` About
- `/services` Services overview
- `/services/:slug` Ten service detail pages
- `/technology` Technology ecosystem
- `/industries` Industries served
- `/work` Filterable fictional case studies
- `/work/:slug` Project detail pages
- `/process` Interactive development journey
- `/blog` Searchable, filterable journal
- `/blog/:slug` Article pages
- `/careers` Filterable sample vacancies and general interest form
- `/careers/:slug` Sample job details and application form
- `/contact` Project enquiry form
- `/privacy`, `/terms`, and a custom not-found view

## Project structure

```text
src/
  App.tsx            Routes, page compositions, and interactive views
  data/siteContent.ts Content for services, projects, articles, industries, roles
  forms.ts           Zod schemas and shared form types
  main.tsx           React entry point and router
  style.css          Brand system, page layouts, and responsive behavior
public/
  robots.txt
  sitemap.xml
```

## Backend integration

Form schemas live in `src/forms.ts`. Replace the local success handlers in `App.tsx` with API calls from a service module. Keep validation on both client and server, add spam protection, and connect file upload to a secure storage service before accepting real applications. The current contact address and canonical domain use reserved `.example` placeholders.

## Deployment

Build the project with `npm run build` and deploy the generated `dist/` directory to a static host configured to serve `index.html` for application routes. Before launch, replace the reserved canonical domain and sitemap URLs with the production domain and review all demonstration content, privacy terms, contact details, and integrations.

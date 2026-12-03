# Digital Madhu — AI Marketing Expert Portfolio

A complete, conversion-focused portfolio website for an AI Marketing Expert serving small and medium-sized businesses. The site is built with Astro and TypeScript and generates fast, static HTML for every route.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Astro (normally `http://localhost:4321`).

Production checks:

```bash
npm run build
npm run verify
npm run preview
```

## Update personal and business information

Edit `src/config/site.ts`. It contains the personal name, brand, title, email, phone/WhatsApp, location, business hours, site URL, social profiles, consultation destination, and optional integration values.

The visible `YOUR_*` and `PLACEHOLDER` values are intentional. Review `PLACEHOLDERS.md` before public launch.

## Update services and FAQs

- Service pages are generated from `src/data/services.ts`.
- Homepage FAQs and placeholder testimonials are in `src/data/faqs.ts`.
- Each service object controls its route, headline, metadata, included work, benefits, process, audience, FAQs, and related services.

## Add a blog post

Add a new object to `src/data/blog.ts`. Each post needs a unique `slug`, title, description, excerpt, category, dates, author, reading time, visual color/icon, and content sections. Astro automatically creates the article route and includes it in the blog search and sitemap.

For a larger editorial workflow, migrate this array to Astro Content Collections or a headless CMS while preserving the `BlogPost` shape.

## Connect the contact form

The form intentionally does not send data until a real endpoint is configured.

1. Choose a form provider that accepts JSON POST requests (for example Formspree, Basin, or a serverless endpoint you control).
2. Add the HTTPS endpoint to `siteConfig.integrations.contactFormEndpoint` in `src/config/site.ts`.
3. Confirm the provider accepts the fields emitted by `src/pages/contact.astro`.
4. Configure spam protection, recipient notifications, retention, and privacy settings in the provider.
5. Submit a real test, confirm the success and failure paths, and update the Privacy Policy with the provider name.

The front-end layer includes browser validation, accessible errors, a loading state, a success message, failure handling, and a two-minute duplicate-submission guard. It does not include a fake backend.

## Connect newsletter signup

Add a JSON-capable endpoint to `siteConfig.integrations.newsletterEndpoint`. Confirm consent and double-opt-in behavior in the email platform, then name the provider in the Privacy Policy.

## Add the consultation booking link

In `src/config/site.ts`, replace the booking object with your scheduling URL:

```ts
booking: {
  url: 'https://your-scheduler.example/your-calendar',
  configurationKey: 'CONSULTATION_BOOKING_URL',
  external: true,
},
```

Every consultation CTA reads this single value. Until it is changed, all CTAs lead to the booking section on the Contact page.

## Optional analytics and marketing integrations

Values for analytics, search verification, Meta Pixel, newsletter, CRM, and forms live under `siteConfig.integrations`. They are blank and disabled by default. The consent banner renders only when a non-essential analytics or Meta Pixel ID is supplied. Add the actual vendor loading code only after confirming consent requirements and updating the Privacy Policy.

## Deploy

### ChatGPT Sites

The project contains `.openai/hosting.json` with the registered project ID and `dist` static output. Build, package, and publish through the Sites workflow.

### Other static hosts

Run `npm run build` and deploy the generated `dist/` directory to Cloudflare Pages, Netlify, Vercel static hosting, or another static host. Configure a custom 404 fallback to `404.html`, set the production site URL in both `astro.config.mjs` and `src/config/site.ts`, then rebuild.

## Verification performed

- Astro type check and production build
- Automated output verification for pages, links, metadata, structured data, sitemap, robots, favicon, social image, and consultation CTA destinations
- Browser checks for desktop, tablet, 390px, 375px, and 320px layouts
- Mobile menu, accordion, blog search, form validation, disabled integration state, and no-horizontal-overflow checks
- No real clients, results, credentials, locations, or contact details were invented

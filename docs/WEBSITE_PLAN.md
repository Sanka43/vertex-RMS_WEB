# DineOS Website Plan

> Source: *DineOS_Website_Design_and_Development_Requirements.docx* (saved at `docs/source/`). Analysed 2026-12-24.
> **Brand:** DineOS by Vertex (working name, may change, so keep it in one config: `src/config/brand.ts`).
> **Tagline:** One Platform. Complete Control. · **Alt headline:** Your Restaurant. One Intelligent System.
> **Repo:** https://github.com/Sanka43/vertex-RMS_WEB (branch `main`) · **Lead:** Atlas

## 1. Scope
- Public marketing site + frontend-only account screens (login/register/forgot/reset).
- Out of scope: the RMS app (E:\RMS, do not touch), real auth, payments, form delivery/CRM.
- Goal: credible premium product, explain modules, generate demo requests.
- Market: Sri Lanka first, international presentation.

## 2. Decisions to confirm (blocking content, not build)
| # | Question | Owner |
|---|---|---|
| 1 | Business model: **DECIDED (2026-12-24): both.** (a) Cloud/SaaS, monthly/yearly, free trial available. (b) Self-hosted on customer VPS, one-time licence incl. 3 months support; later updates are paid on request. Prices TBD by Sanka. | Sanka ✅ |
| 2 | Feature scope: **DECIDED (2026-12-24): site launches only after RMS is finalised, so build as if every RMS feature is shipped.** All 18 feature pages are full, indexed pages (no "coming soon"); add pages for any other RMS roadmap feature (e.g. reservations/waitlist). `docs/FEATURE_STATUS.md` stays as the launch gate: before publish, every claim is re-checked against final RMS and anything not shipped is cut. | Sanka ✅ |
| 3 | Prices, branch/user limits, add-ons (placeholders until then). | Sanka |
| 4 | Contact details, company info, logo files. | Sanka |
| 5 | Hosting: Vercel vs own VPS. | Bolt, Sanka |
| 6 | Self-hosted delivery: **DECIDED (2026-12-24): our team does hardware setup and full installation on site.** Site says "we set it up for you"; no DIY bundle/download. Both offers (Cloud, Self-hosted) carry all features. | Sanka ✅ |
| 7 | Market: **DECIDED (2026-12-24): country-neutral.** No country, currency or locale claims. | Sanka ✅ |
| 8 | Pricing badge: **DECIDED (2026-12-24): show "Most popular" on the middle Cloud plan.** | Sanka ✅ |
| 9 | Cloud hosting/backups/support: **Atlas default (2026-12-24), Sanka may change later:** hosted by us on managed cloud, no region named; we run automatic backups; support by email/phone on all plans, higher plans get priority. All values live in site config so they change in one place. | Atlas ✅ |
| 10 | Switching Cloud and Self-hosted: **DECIDED (2026-12-24): not offered.** Site never promises migration between them. | Sanka ✅ |

## 3. Stack
Next.js App Router · TypeScript strict · Tailwind · GSAP+ScrollTrigger and Motion · Lucide · React Hook Form + Zod · next/image, next/font (Inter). Lenis/Three.js only if justified. Content lives in `src/data/*.ts`.

## 4. Design system
Colours: Navy #071A2B, Navy 2 #0E3152, Surface #10283D, Primary #2583F7, Electric #397EFF, Light blue #73B5FF, Light bg #F4F7FA, White, Muted #8FA3B8, Border #DCE5EF.
Premium cinematic SaaS feel: dark/light alternating sections, realistic UI mockups (no stock photos), floating panels, restrained motion, `prefers-reduced-motion` respected.

## 5. Sitemap
- **Main:** / · /about · /features · /solutions · /pricing · /deployment · /contact · /book-demo
- **Features (18):** restaurant-pos, order-management, table-management, kitchen-display, inventory-management, qr-ordering, multi-branch, employee-management, customer-management, loyalty-rewards, analytics, expense-management, delivery-management, self-service-kiosk, ai-analytics, offline-pos, accounting-integration, hotel-integration
- **Solutions (6):** restaurants, cafes, hotels, food-chains, cloud-kitchens, fast-food
- **Resources:** /blog, /blog/[slug], /help-center, /faqs, /documentation
- **Account (frontend only):** /login, /register, /forgot-password, /reset-password (noindex)
- **Legal:** /privacy-policy, /terms, /cookie-policy, /refund-policy
- **Other:** /request-quote, /thank-you (noindex), /status, 404
- Unconfirmed features: page built but kept out of sitemap/nav (or labelled "Coming soon") until §2.2 is answered.

## 6. Navigation & homepage
Header: logo "DineOS by Vertex"; Product, Solutions, Pricing, Resources, About; Login + Book a Demo. Sticky, transparent over hero then solid; keyboard dropdowns; mobile menu.
Homepage sections: Hero (dashboard mockup) → Value prop → Feature overview → POS → Orders → KDS → QR ordering → Tables → Multi-branch → Inventory → Analytics → More capabilities → How it works (4 steps) → Solutions → Deployment options (Cloud / Self-hosted) → Pricing preview → FAQ → Final CTA → Footer.

## 7. Page templates
- **Feature page:** own hero, own mockup, benefits, capabilities, workflow steps, large showcase, related features, FAQs, CTA. No copy-paste layouts.
- **Solution page:** challenges, how DineOS helps, modules, benefits (no numbers), links, FAQs, CTA.
- **Pricing:** top toggle Cloud | Self-hosted (config flag `deployment.cloud` / `deployment.selfHosted`). Cloud: monthly/yearly toggle, Starter / Professional / Business / Enterprise, "Start free trial" CTA. Self-hosted: one-time licence, "3 months support included", "updates after support: paid, on request". Comparison table, add-ons, FAQ. Prices "Contact for pricing" until Sanka supplies them.
- **Deployment (/deployment):** Cloud vs Self-hosted comparison table (data location, setup, updates, backups, support, payment), who each suits, FAQ. Answer-first for GEO.
- **Forms:** contact (name, email, phone, subject, message); demo (restaurant, contact person, email, phone, type, branches, date, message). Zod validation, honest "not sent yet" frontend state.
- **Blog/help:** listing, detail with TOC; no fake authors or dates.

## 8. GEO / SEO rules (GEO Guidelines v1.0 + brief §18–19)
- Crawlable HTML (SSG/SSR), one H1, logical headings, direct answer first.
- Unique title/meta, canonical, OG, sitemap.ts, robots.ts, AI crawler policy, breadcrumbs.
- Schema only where true: Organization, SoftwareApplication, BreadcrumbList, Article, FAQPage.
- No fake testimonials, logos, stats, awards, prices, uptime or AI claims. Placeholders clearly marked.
- Alt text, WebP/AVIF, honest last-updated dates, About/Contact pages, GSC/Bing/GA4.

## 9. Phases & owners
| Phase | Work | Owner | Done when |
|---|---|---|---|
| 0 | Confirm §2, feature status matrix `docs/FEATURE_STATUS.md` | Atlas, Quill | Matrix agreed by Sanka |
| 1 | Design tokens, components, mockup style, key screens | Iris | Figma/HTML specs in `docs/design/` |
| 2 | Next.js scaffold in `site/`, tokens, header/nav/footer, CI | Pixel, Bolt | `npm run build` passes, pushed |
| 3 | Homepage + product mockups | Pixel | All homepage sections done |
| 4 | Feature + solution pages, unique copy | Quill (copy), Pixel | 24 unique pages |
| 5 | Pricing, About, Contact, Demo, resources, account, legal | Pixel, Quill | All routes render |
| 6 | Forms validation + (later) API endpoints | Forge | Zod + honest states |
| 7 | SEO/GEO pass: metadata, schema, sitemap | Rank | Audit clean |
| 8 | QA: a11y, responsive, links, reduced motion, Lighthouse; claim check vs final RMS (FEATURE_STATUS) | Vera, Quill | §20 checklist green, every feature claim verified |
| 9 | Deploy + README | Bolt | Live URL, README done |

## 10. Acceptance (brief §20)
All routes render with real content · unique feature/solution pages · nav works on all sizes · valid links/CTAs · honest forms · interactive bits work · reduced motion respected · SEO files present · no console/hydration errors · TS strict passes · production build OK · README complete.

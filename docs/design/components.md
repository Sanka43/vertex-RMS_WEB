# DineOS components (Phase 1)

Tokens: `tokens.md`. Visual reference: `specs/*.html` (open in a browser). All copy below is placeholder structure; final copy from Quill. Brand text always from `brand.ts`.
Every component: server-rendered HTML first, JS only for enhancement (GEO rule 1). States listed are required.

## 1. Header + mega-nav
- Height 72 (64 mobile). Sticky. Over a dark hero: transparent, white ink; after 24px scroll: `navy-950/90` + backdrop blur + bottom `border-dark`. On light-hero pages: white bg, navy ink from the start.
- Left: logo (wordmark from `brand.full`, `<a href="/">` with `aria-label="{brand.name} home"`).
- Centre: Product ▾ · Solutions ▾ · Pricing · Resources ▾ · About. Right: `Login` (ghost) + `Book a Demo` (primary, sm).
- **Product mega panel** (1200 wide, 3 columns + aside): groups *Front of house* (POS, Orders, Tables, QR ordering, Kiosk, Offline POS) · *Kitchen & stock* (KDS, Inventory, Expenses, Delivery) · *Business* (Multi-branch, Employees, Customers, Loyalty, Analytics, AI analytics, Accounting, Hotel). Item = icon tile + name + one-line description. Aside: "All features →" + "Deployment: Cloud or Self-hosted →".
- **Solutions panel**: 6 links with icon, 2 columns. **Resources**: Blog, Help center, FAQs, Documentation, Status.
- Behaviour: trigger is a `<button aria-expanded aria-controls>`; opens on click and on hover (150ms intent delay, desktop only); `Esc` closes and returns focus; Tab moves through items; panel links are real `<a>` in the DOM (crawlable even when closed: render hidden with CSS, not unmounted).
- **Mobile (<1024)**: hamburger `button aria-label="Open menu"` → full-screen sheet, accordion groups (`<details>`), CTAs pinned bottom. Body scroll locked; focus trapped.
- States: default, hover (ink → `--accent`), current page (`aria-current="page"` + 2px underline), open, focus.

## 2. Footer
`navy-950`, 4 link columns (Product, Solutions, Resources, Company: About, Contact, Book a demo, Deployment) + legal row (Privacy, Terms, Cookies, Refund) + `© {year} {brand.company}`. Contact details from `brand.ts` (placeholder until Sanka supplies, plan §2.4). No social icons until real accounts exist.

## 3. Buttons
| Variant | Style | Use |
|---|---|---|
| primary | `bg-blue-600 text-white hover:bg-blue-700`, radius md | One per view: Book a Demo / Start free trial |
| secondary | light: `border-line text-navy-950 bg-white`; dark: `border-white/20 text-white` | Second action |
| ghost | text only + underline on hover | Login, tertiary |
| link-arrow | `--accent` text + `→` that shifts 4px on hover | "Learn more" (anchor text must name the target, e.g. "Explore kitchen display", GEO rule 6) |

Sizes: sm 36h/14px · md 44h/16px · lg 52h/17px. Loading state: spinner replaces leading icon, label stays, `aria-busy`. Disabled per tokens.

## 4. Cards
- **Feature card**: icon tile, h3, 2-line body, link-arrow. Whole card clickable via the link's `::after` overlay (one link, not nested). Hover: lift 2px + `shadow-raised`.
- **Solution card**: illustrative mockup crop (top, 16:10), h3, one line, link.
- **Step card** (How it works): number badge 32px circle, h3, body. Connected by a 1px dashed line on lg.
- **Mockup frame**: `rounded-xl shadow-mockup`, fake window bar (3 dots), UI drawn in HTML/SVG or exported WebP. Content illustrative only: sample menu items, sample table numbers, **no revenue figures, no % growth, no real customer names**. Mark "Illustrative UI" in alt text, e.g. `alt="Illustrative DineOS POS screen with an open bill"`.

## 5. Feature grid
Responsive: 1 col <640, 2 col md, 3 col lg (4 col for the 18-feature index on xl). Optional filter chips on /features (All · Front of house · Kitchen & stock · Business) as anchor links, so every card is in the HTML.

## 6. Pricing toggles
Two segmented controls, stacked:
1. **Deployment**: `Cloud | Self-hosted` (shown only if both `deployment.cloud` and `deployment.selfHosted` flags are true; if one is off, hide the toggle and render that offer).
2. **Billing** (Cloud only): `Monthly | Yearly`. Hidden (not disabled) for Self-hosted.
- Markup: `role="radiogroup"` with `role="radio" aria-checked`, arrow keys switch. Pill track `rounded-full bg-slate-50 border-line`, thumb `bg-white shadow-card` slides 250ms.
- URL state: `?plan=cloud|self-hosted&billing=monthly|yearly` so links are shareable; default `cloud` + `monthly`.
- SSR both panels in HTML; the inactive one `hidden` (so crawlers see both offers).
- **Cloud tiers**: Starter / Professional / Business / Enterprise. Price slot = "Contact for pricing" until §2.3 answered; a `price` value in `src/data/pricing.ts` replaces it. No "save X%" badge on yearly until real numbers exist. CTA "Start free trial" (Enterprise: "Talk to sales").
- **Self-hosted card**: one card, "One-time licence", list: installed on your VPS · 3 months support included · updates after support: paid, on request. CTA "Request a quote" → /request-quote.
- Recommended tier: border `blue-500` + "Most popular" badge **only if Sanka confirms**; default none.

## 7. Comparison table
- Semantic `<table>` with `<caption>`, `<th scope="col|row">`. First column sticky on mobile; table scrolls horizontally inside its own `overflow-x-auto` box with a visible shadow edge.
- Cells: ✓ = Lucide `Check` + visually-hidden "Included"; — = "Not included" text; text values allowed.
- Group rows with a full-width `<th colspan>` row.
- Used on /pricing (tiers) and /deployment (Cloud vs Self-hosted).

## 8. FAQ
- Native `<details><summary>` (keyboard + crawlable, answer text in the HTML). Summary = the question as an `h3`-styled span; chevron rotates.
- First sentence of each answer answers directly (GEO answer-first). FAQPage JSON-LD only with the exact visible Q&A (flag for Forge/Rank).

## 9. Forms
- Label above field, 14px 600; input 44h, radius sm, `border-line`, focus ring. Required: "(required)" text, not just `*`.
- Error: red border + `AlertCircle` + message under field, linked by `aria-describedby`; summary at top with links to fields on submit.
- Submit states: idle → submitting (button loading) → result. Until Forge's API exists the result is honest: "Thanks. This form is not connected yet, so nothing was sent. Please email {brand.email}." Never a fake "We'll contact you".
- Demo form adds `Preferred deployment: Cloud / Self-hosted / Not sure` (radio).

## 10. CTA band
Full-width `rounded-xl` block, navy-950 → navy-900 gradient with an `electric` glow, h2 + one line + primary + secondary. One per page, just above the footer.

## 11. Section shell
`<section aria-labelledby>` with eyebrow, h2, lead; alternate `data-theme` dark/light. Only one `h1` per page (hero).

## 12. Breadcrumbs
All non-home pages: `Home / Features / Kitchen display`, `<nav aria-label="Breadcrumb">` + BreadcrumbList JSON-LD (Forge/Rank).

## Handoff flags (GEO rule 8)
- Forge/Rank: canonical per route, sitemap.ts includes all 18 feature + 6 solution pages, robots.ts, JSON-LD (Organization, SoftwareApplication, BreadcrumbList, FAQPage), lastModified only on real content change, 404 returns 404.
- Pixel: SSR panels for toggles/menus, `next/image` WebP/AVIF at display size, alt text from data files.

# HANDOFF — DineOS site

## Done (2026-12-24, Pixel)
- Phases 2–4 routes: /, /features(+18), /pricing, /deployment, /about.
- Phase 4/5: /solutions + 6 solution pages (`site/src/data/solutions.ts`), /contact, /book-demo (Zod client validation, honest "not sent" state), /privacy-policy, /terms (draft text, no invented company facts).

## Next
- Phase 6 (Forge): wire `LeadForm` submit to an API; replace the `notSent` state in `site/src/components/forms/LeadForm.tsx`.
- Remaining Phase 5: resources, account pages, /cookie-policy, /refund-policy (linked in footer, not built yet).
- Phase 7 (Rank): sitemap.ts / robots.ts do not exist yet.
- Sanka: items in `docs/LEGAL_TODO.md`.

## Gotchas
- Route names follow plan §5: `/book-demo` and `/privacy-policy` (not /demo, /privacy).
- Solution copy claims only Shipped/Partial rows of `docs/FEATURE_STATUS.md`; recheck with that file.
- Next.js 16: read `site/node_modules/next/dist/docs/` before using new APIs.

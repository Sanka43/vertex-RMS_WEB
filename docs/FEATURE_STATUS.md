# DineOS Feature Status Matrix (Phase 0)

> **Decision 2026-12-24 (Sanka):** the site is built as if RMS is finalised; all features get full pages. This matrix is the pre-publish gate: re-verify each row against final RMS before launch.

Draft for Sanka's approval. Sources (read-only, E:\RMS): `CLAUDE.md`, `HANDOFF.md` (2026-12-24, M10d end), `docs/feature-roadmap.md`, `docs/decisions.md`. Code was not opened; status comes from these docs.
Rule: Planned = "coming soon" label or omit. No stats, prices or AI claims. Rows with Partial: claim only the shipped part.

**Deployment columns.** The RMS app is multi-tenant (control plane, per-tenant DB, licensing: M0-M1, platform admin: M8) and has Docker/Nginx deploy files (M9). So the same build can serve both offers. But the Docker stack has not run on a real host, subscription/billing admin and the self-hosted installer/update procedure are Planned (M14). Both columns therefore say "Same app" for Shipped features and nothing is claimed about billing, installer or updates yet.

| # | Feature page | Status | Evidence (RMS) | Cloud? | Self-hosted? | What the site may claim |
|---|---|---|---|---|---|---|
| 1 | restaurant-pos | Shipped | M4 POS, bills, split payments, refunds, receipts; M10a shifts/cash-up, hold/resume, split bill; M10c pickup + promotions | Same app | Same app | Dine-in/takeaway/pickup orders, split payments, refunds, receipts, shifts and cash-up, hold/resume, promotions. |
| 2 | order-management | Shipped | M4; M10a transfer, merge, move items, hold/resume (`HANDOFF.md` §2/§3); M10d FOH ready list | Same app | Same app | Create, hold, transfer, merge and track orders from POS and QR; ready notification to front of house. Delivery orders: coming soon. |
| 3 | table-management | Shipped (core) | M3 floors/tables; M10 floor plan editor, waiter assignment, waiter call/bill request (roadmap C) | Same app | Same app | Floors, tables, visual plan, waiter assignment, table transfer/merge. "Cleaning" status and drawing merged tables on the plan: coming soon. |
| 4 | kitchen-display | Shipped | M5 KDS, stations, Reverb realtime; M10 hold/recall/prioritise, prep-time and delay alerts, order-ready notice, KOT printer (roadmap E) | Same app | Same app | Live tickets by station, hold/recall/priority, prep-time tracking, ready notices. Needs Reverb service (self-hosted). |
| 5 | inventory-management | Partial | M7 stock deduction on pay, refund restock, adjustments, low-stock flag. Not built: recipes, purchasing, stock counts, wastage, transfers (M11) | Same app | Same app | Stock levels, auto-deduction on sale, adjustments, low-stock flags. Recipes, suppliers, purchase orders, stock take, wastage: coming soon. |
| 6 | qr-ordering | Shipped (sign-off pending) | M10b/M10c: secure per-table token, public menu, cart, session, order tracking, waiter/bill request, rate limiting; `decisions.md`: "QR code waits for Aegis + Sanka security sign-off" | Same app | Same app | Table QR ordering with no app or login, order tracking, staff approval option, pay at counter. Online payment: coming soon. Confirm sign-off before launch. |
| 7 | multi-branch | Partial | Multiple branches per business, branch prices (M3), branch-scoped permissions (`CLAUDE.md`), per-branch currency (`decisions.md`). Not built: consolidated dashboard, branch comparison, inter-branch stock transfer | Same app | Same app | Several branches under one business with branch-level menus/prices and permissions. Consolidated multi-branch reports: coming soon. |
| 8 | employee-management | Partial | M2 users, roles, permissions, login history; M10a shifts. Not built: employee profiles, rota, attendance, payroll (payroll out of scope per `decisions.md`) | Same app | Same app | Staff accounts, roles and permissions, branch scope, login history, cashier shifts. Rota, attendance, performance: coming soon. No payroll claim. |
| 9 | customer-management | Partial | M8 customer profiles, order history, anonymise (privacy erase) | Same app | Same app | Customer profiles, order history, privacy anonymise. Consent, preferences, segments, campaigns: coming soon. |
| 10 | loyalty-rewards | Planned | Roadmap M (M12): points, tiers, rewards all `[ ]` | n/a | n/a | "Coming soon" only, or omit page from nav. |
| 11 | analytics | Partial | M8 sales reports, dashboard, exports, voids/refunds report. Not built: sales by channel, peak hours, inventory/food-cost, staff reports, branch comparison (M14) | Same app | Same app | Sales summary, dashboard, CSV export, voids/refunds. Other reports: coming soon. |
| 12 | expense-management | Planned | Roadmap O (M12): expenses, petty cash `[ ]`. Only shift cash in/out exists (M10a) | n/a | n/a | "Coming soon" only. Shift cash in/out may be mentioned on POS page, not here. |
| 13 | delivery-management | Planned | Roadmap G (M13) all `[ ]`. Only a pickup order type shipped (M10c) | n/a | n/a | "Coming soon" only. No zones, dispatch or PickMe/Uber Eats claims. |
| 14 | self-service-kiosk | Planned | Roadmap H (M13) all `[ ]` | n/a | n/a | "Coming soon" only. |
| 15 | ai-analytics | Planned | Roadmap Q: AI summaries and forecasts `[ ]` (would be labelled estimates) | n/a | n/a | "Coming soon" only. No AI claims until built. |
| 16 | offline-pos | Shipped (limited) | M6 PWA, IndexedDB queue, sync, conflicts; `decisions.md` "Offline: cash sales only" and sync rules | Same app | Same app | Keeps taking cash sales when internet drops, then syncs with conflict review. Not card or online payments, not all actions. |
| 17 | accounting-integration | Planned | Roadmap O: CSV export, QuickBooks/Xero connectors `[ ]` | n/a | n/a | "Coming soon" only. |
| 18 | hotel-integration | Planned | Roadmap P (M14) all `[ ]` | n/a | n/a | "Coming soon" only. No PMS names. |

## Summary
Shipped 6: rows 1, 2, 3, 4, 6, 16. Partial 5: rows 5, 7, 8, 9, 11. Planned 7: rows 10, 12, 13, 14, 15, 17, 18.

## Open questions for Sanka
1. Are Planned pages (7) built as "Coming soon" pages kept out of sitemap/nav, or dropped from launch? Default: built, labelled Coming soon, noindex, out of nav.
2. QR ordering: has the Aegis + Sanka security sign-off happened? Until then the page should not claim it is production-ready.
3. Cloud offer: does a hosted multi-tenant service exist yet? Subscription/billing admin is Planned (M14) and the Docker stack has not run on a real host. Which Cloud features may the site promise (trial, monthly/yearly)?
4. Self-hosted: installer and update procedure are Planned (M14). What exactly is delivered at purchase (Docker bundle, manual setup by your team)?
5. Table "reserved" exists but reservations/waitlist (roadmap I) are not on the 18-page list. Add a page later or skip?
6. Page names: "multi-branch", "employee-management" and "analytics" are Partial. OK to publish with only the shipped part claimed?
7. Currency and market: the app is Sri Lanka / LKR / English UI. Should the site say so or stay market-neutral?

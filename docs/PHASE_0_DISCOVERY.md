# Phase 0: Project Discovery & Architecture Assessment — Frameworkz

**Date:** 28 November 2026  
**Target Public MVP Launch:** Before 31 December 2026 (gated by legal/compliance and owner content sign-off)  
**PRD Baseline:** `Frameworkz_Final_Product_Requirements_Document_2027.pdf` (Version 1.2, 28 November 2026)

---

## 1. Discovery Findings

### Assets & References Found
- **PRD:** `C:\Users\mc\Downloads\Frameworkz_Final_Product_Requirements_Document_2027.pdf` (35 pages, Version 1.2).
- **Supplied Company Logo:** `C:\Users\mc\Documents\company logo.pdf` — contains a `2075 × 758` black handwritten/brush script wordmark reading **"Frame Workz"** with an embedded transparency mask (`SMask`). The visual artwork will be extracted losslessly into transparent PNG/WebP assets without altering its design. Typed copy, headings, titles, and SEO metadata will consistently use **"Frameworkz"**.
- **Website Inspiration:** `C:\Users\mc\Documents\inspiration.png` — warm cream background, black script wordmark top-left, minimalist top navigation, large horizontal framed-piece carousel with pagination dots, subtle color swatches, floating green WhatsApp icon bottom-right. (Unrelated poster art and the unverified `"500+ customers"` claim are explicitly excluded.)
- **Instagram Profile Snapshots:** `C:\Users\mc\Pictures\Screenshots\Screenshot (1).png` and `Screenshot (2).png` — confirms `@frame_workz.zw`, positioning `"Custom Frames | A4 to A0"`, `"For art, photos & memories"`, `"Crafted with precision"`, highlights (`FrameItFriday`, `testimonials`, `client cam`). Historical follower count (`2,124`) is excluded from customer/sales claims.
- **Project Workspace:** No existing Frameworkz codebase existed; created cleanly at `C:\Users\mc\.gemini\antigravity\scratch\frameworkz-website`.
- **Local Toolchain:** Node.js `v22.13.0`, npm `10.9.2` (`npm.cmd`), Microsoft Edge available for headless browser QA. Note: `git` CLI is not currently installed on system `PATH` (installer `Git-2.56.1-64-bit.exe` is present in Downloads; repository structure and `.gitignore` will be prepared so `git init` can be run as soon as Git is available/approved).

---

## 2. Recommended Technology Stack (Zero-Budget MVP)

| Layer | Selection | Justification |
| :--- | :--- | :--- |
| **Framework** | **Astro 5 + TypeScript (`strict`)** | Static-first HTML generation, minimal client JS, native image optimisation (`sharp`), zero runtime server cost, ideal for LCP ≤ 2.5s on Zimbabwe mobile networks. |
| **Styling** | **Custom CSS Design System (CSS Variables)** | Zero third-party CSS runtime bloat; full editorial control over warm cream palette, hairline borders, typography scale, and WCAG 2.2 AA focus/contrast states. |
| **Typography** | **Self-hosted `@fontsource` (Cormorant Garamond + Plus Jakarta Sans)** | Bundled locally at build time; prevents third-party font CDN requests and cross-border IP logging. |
| **Interactivity** | **Lightweight TypeScript DOM scripts** | Powers Quote Studio, Corporate Bulk Quote Builder, Gallery Filtering, Carousel (keyboard/touch), FAQ Accordion, Language Switch, and Mobile Drawer without heavy SPA bundles. |
| **Bilingual (EN/SN)** | **Dedicated static routes (`/` and `/sn/`) + typed i18n dictionaries** | SEO-friendly `hreflang` URLs, persistent language switching, zero machine translation on page load, human-review status tracking. |
| **CMS (Phase 8)** | **Repo-based Astro Content Collections + Evaluated Git-backed / Hosted CMS blueprint** | Zero-cost public-content schema (`services`, `gallery`, `testimonials`, `faqs`, `settings`). External CMS providers (Decap CMS / Pages CMS / Sanity) are formally assessed for cross-border/POTRAZ compliance before activation. |
| **Hosting** | **Free static hosting (Cloudflare Pages / GitHub Pages)** | Subject to owner account ownership and POTRAZ cross-border assessment (`docs/CMS_AND_HOSTING_ASSESSMENT.md`). |
| **Testing** | **Vitest (unit/logic) + Headless Edge / Playwright (UI, 360px–1440px, a11y, links)** | Automated verification of quote validation, URL encoding, build integrity, mobile overflow, and interactive journeys. |

---

## 3. Project Folder Structure

```text
frameworkz-website/
├── docs/                         # Phase reports, CMS/hosting assessment, handover & owner guides
├── public/
│   ├── images/                   # Extracted official logo & public static assets
│   └── robots.txt
├── src/
│   ├── config/                   # Centralised business & WhatsApp config (071 924 5537 / wa.me)
│   ├── content/                  # Owner-editable public content collections (JSON/Markdown)
│   ├── i18n/                     # English & Shona dictionaries + route helpers
│   ├── layouts/                  # BaseLayout (SEO, hreflang, schema, header, footer, WhatsApp)
│   ├── components/               # Reusable UI components (Navbar, Footer, Carousel, Cards, etc.)
│   ├── scripts/                  # Client-side TypeScript modules (Quote Studio, Corporate, Gallery)
│   ├── styles/                   # Design tokens, reset, typography, component utilities
│   └── pages/                    # EN routes (/) and SN routes (/sn/)
├── tests/                        # Automated unit and browser QA tests
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

---

## 4. Phased Delivery Roadmap

- **Phase 0:** Discovery, PRD audit, asset extraction, architecture & open-decisions baseline.
- **Phase 1:** Astro + TypeScript setup, config, layouts, routing skeleton, logo extraction, initial build verification.
- **Phase 2:** Warm editorial design system (`tokens.css`, typography, buttons, cards, forms, header, footer, floating WhatsApp).
- **Phase 3:** Homepage (Hero, Featured Carousel, Trust Strip, Services Overview, How It Works, Selected Work, Testimonials, FAQ Preview).
- **Phase 4:** All 10 core pages (Services, Gallery, How It Works, About, For Businesses, Delivery & Collection, FAQ, Contact, Privacy, Terms).
- **Phase 5:** Guided Quote Studio (`/quote` and `/sn/quote`) with 10-step wizard, A4–A0 + custom cm/inches validation, "I need help measuring", editable WhatsApp handoff.
- **Phase 6:** Corporate & Bulk Quote Flow (`/for-businesses` and `/sn/for-businesses`) with structured WhatsApp brief.
- **Phase 7:** Full English & Shona localisation across all pages, components, and quote composers, with review gating on legal copy.
- **Phase 8:** CMS evaluation (cross-border, MFA, privacy) + owner-editable structured public content workflow & admin guide.
- **Phase 9:** SEO (unique titles/descriptions, Open Graph, sitemap, JSON-LD LocalBusiness/Service schema, internal linking), image optimisation, WCAG 2.2 AA audit.
- **Phase 10:** Comprehensive QA at `360px`, `390px`, `768px`, `1024px`, `1440px`, Vitest + browser E2E, console/link checks.
- **Phase 11–12:** Deployment readiness checklist, hosting/domain guidance, complete documentation and owner handover guide.

---

## 5. Confirmed Requirements vs. Unresolved Business Decisions

### Confirmed Business Facts
- **Name:** Frameworkz (typed) / "Frame Workz" (supplied script logo artwork preserved).
- **Founded:** 2026, online-first Zimbabwean custom wooden-framing studio (no public walk-in retail shop).
- **Contact:** WhatsApp / Tel `071 924 5537` (`https://wa.me/263719245537`); Instagram `@frame_workz.zw` (`https://www.instagram.com/frame_workz.zw/`).
- **Collection:** By arrangement at **Vassan Building, Harare CBD** (collection point only).
- **Delivery:** Nationwide Zimbabwe by arrangement; delivery fee confirmed per quotation; installation not assumed included.
- **Sizes:** Standard `A4`, `A3`, `A2`, `A1`, `A0` + custom dimensions.
- **Items:** Photographs, paintings, certificates, sports jerseys, artwork, memorabilia, other suitable items.
- **Services:** Custom wooden frames, mounting, glass replacement, frame restoration, corporate/bulk framing, delivery, installation.
- **Explicit Exclusion:** **Canvas stretching is NOT offered.**
- **Commercial Terms:** Individual quotation; 50% deposit required after acceptance & before production; usually up to 3 business days or less (job-specific date confirmed in quote); remaining 50% due at collection/delivery; Cash, EcoCash, InnBucks (verified manually, no online payment gateway).
- **Languages:** English and Shona.

### Unresolved Business Decisions (from PRD OD-01 to OD-14)
1. **OD-01 (LAUNCH BLOCKER):** Legal controller name, registered legal address, and privacy contact email/route.
2. **OD-02 & OD-03 (LAUNCH BLOCKER):** Formal MSME classification, total data-subject count across WhatsApp/customers/suppliers, POTRAZ under-50 licensing confirmation, and written DPO requirement confirmation.
3. **OD-04:** Approved catalogue of wood finishes, frame profiles, glass types, mount options, and restoration limitations.
4. **OD-05:** Pricing calculation rules (kept quote-based until approved).
5. **OD-06:** Policy on custom sizes larger than A0 or smaller than A4 and preferred measurement units.
6. **OD-07:** Exact production clock start trigger and list of job types requiring >3 business days.
7. **OD-08 (LAUNCH BLOCKER for fee range display):** Confirmed currency (e.g., USD) and delivery zones for the `$5–$12` range, plus installation pricing rules.
8. **OD-09:** Specific Vassan Building collection instructions, hours, and advance-notice rules.
9. **OD-10 (LAUNCH BLOCKER for Terms):** Approved cancellation, deposit refund, amendment, and abandoned-order policy.
10. **OD-11:** Payment verification/proof-of-payment rules for Cash, EcoCash, and InnBucks.
11. **OD-12 (LAUNCH BLOCKER for live forms/CMS):** Approved processor list, cross-border transfer assessment, and POTRAZ notifications.
12. **OD-13:** Recorded publication consent for any customer photographs, client-camera submissions, and testimonials.
13. **OD-14:** Decision on when to fund a `.co.zw` domain and future operational infrastructure.

---

## 6. Public Launch Blockers
1. **Legal & Data Protection (CDPA [Chapter 12:07], S.I. 155 of 2024, CDPG 7 of 2025):** Missing statutory controller identity/address/privacy contact (OD-01), MSME data-subject count & POTRAZ licence/DPO confirmation (OD-02/03), and processor/cross-border sign-off (OD-12).
2. **Terms & Commercial Disclosures:** Unconfirmed delivery fee currency for `$5–$12` (OD-08) and unapproved cancellation/refund policy (OD-10).
3. **Genuine Visual Assets & Testimonials:** Owner must supply high-resolution Frameworkz project photographs with recorded publication permissions (OD-13) and review/approve proposed Shona translations (including legal notices).
4. **Source Control Tooling:** Install Git (`Git-2.56.1-64-bit.exe` in Downloads) and create an owner-controlled GitHub repository before production deployment.

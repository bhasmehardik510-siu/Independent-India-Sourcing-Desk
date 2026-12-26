# India-Based Sourcing & Procurement Agency Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete, production-ready, editorial B2B website for an independent, Nagpur-based sourcing and procurement agency serving both Indian and international buyers, with real server-validated enquiry workflows and dynamically generated watermarked PDF/CSV sample reports.

**Architecture:** Single unified Next.js App Router (TypeScript) application in `C:\Users\HARDIK\.gemini\antigravity\scratch\india-sourcing-agency` driven by centralized configuration (`src/config/*`) and structured domain data (`src/data/*`). Server Route Handlers manage separated National/International enquiry validation, spam protection, graceful local/webhook persistence, SMTP notifications via `.env`, and pure-JS `pdf-lib` / RFC-4180 CSV downloads so the app runs cleanly on both Node.js servers and serverless hosts.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, Lucide React, Zod, Nodemailer, pdf-lib, Vitest + React Testing Library.

**Spec:** [design-spec.md](file:///C:/Users/HARDIK/.gemini/antigravity/brain/e8c0d300-9e37-42cc-81f1-e7b53217e466/design-spec.md)

## Global Constraints

- Operating base: **Nagpur, Maharashtra, India**; founder-led early-stage operation (second-year university student disclosed honestly in `/about`, never used as the main marketing headline).
- Track 01 active for BOTH **Indian Buyers (INR)** and **International Buyers**; Track 02 Market Entry kept hidden (`features.track02Enabled = false`).
- Co-active initial categories: **Printing & Packaging** and **Food & Agriculture** (`status: "active"`), with future categories marked `status: "planned"` and zero false active claims.
- Zero fabricated authority: no invented registration numbers (GST/CIN), employee counts, branches, client names, testimonials, supplier network sizes, certifications, or financial figures.
- Zero AI slop: editorial industrial palette (`#0F172A` deep navy, `#FAF9F6` warm white, `#0F766E` muted teal, `#334155`/`#475569` slate), no neon, no glassmorphism, no decorative blobs, no stock handshakes/globes, no emojis as UI icons.
- Pricing rule: never publish fixed package prices; always state `"Each engagement is scoped and quoted according to the product, requirement, destination and verification work involved."`
- Legal & regulatory boundary: agency is a buyer-side service agency—never an importer of record, exporter, customs broker, food business operator, accredited lab, or certifier; all policy pages carry a provisional legal-review banner.
- Windows toolchain note: invoke npm/npx via `npm.cmd` and `npx.cmd` in PowerShell.

## Review Focus

1. **Unconfigured SMTP environment on enquiry submit:** Submitting a valid enquiry when `SMTP_HOST`/`SMTP_USER`/`SMTP_PASS`/`ENQUIRY_TO_EMAIL` are missing must return HTTP `503` with `code: "SMTP_NOT_CONFIGURED"` and missing env var names, preserve entered form values, and never show fake success. *(Pinned to Task 5 & Task 11)*
2. **Honeypot & burst rate-limit abuse on `/api/enquiry`:** Populating hidden `companyWebsite` or sending >5 requests in 15 minutes from one IP must reject with `400`/`429` without logging or emailing. *(Pinned to Task 5)*
3. **Read-only filesystem during enquiry logging:** If writing `data/enquiries.jsonl` throws `EROFS`/`EACCES`, `/api/enquiry` must fall back to structured console logging without throwing `500`. *(Pinned to Task 5)*
4. **Disabled Track 02 route & unknown Knowledge Centre slug:** Requesting `/market-entry` while `track02Enabled` is `false` or `/knowledge-centre/unknown-slug` must invoke `notFound()` (`404`). *(Pinned to Task 10)*
5. **Failed client form validation preserves input & manages focus:** Submitting an incomplete form must retain all typed inputs, focus a `role="alert"` error summary linking to invalid field IDs, and not validate untouched empty fields on blur. *(Pinned to Task 11)*

---

## File Structure Map

- `package.json`, `tsconfig.json`, `vitest.config.ts`, `.env.example`, `.gitignore` — Project toolchain, strict TS, test runner, environment contract.
- `src/app/globals.css`, `src/app/layout.tsx` — Editorial color/spacing CSS variables, Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), metadata, skip link, header/footer shell.
- `src/config/site.ts`, `src/config/industries.ts`, `src/config/services.ts` — Central configurable agency identity, focus industries, 10 services.
- `src/data/workflow.ts`, `src/data/verification.ts`, `src/data/sample-reports.ts`, `src/data/knowledge-centre.ts`, `src/data/faqs.ts` — Typed procurement domain content.
- `src/lib/enquiry-schema.ts`, `src/lib/rate-limit.ts`, `src/lib/enquiry-service.ts`, `src/lib/report-export.ts` — Validation, rate limiting, persistence/SMTP, CSV & `pdf-lib` PDF generation.
- `src/app/api/enquiry/route.ts`, `src/app/api/reports/comparison-csv/route.ts`, `src/app/api/reports/comparison-pdf/route.ts` — Backend API endpoints.
- `src/components/layout/*`, `src/components/ui/*`, `src/components/home/*`, `src/components/forms/*`, `src/components/reports/*` — Reusable layout, editorial primitives, homepage sections, interactive sample viewer, dual enquiry forms.
- `src/app/page.tsx`, `src/app/indian-buyers/page.tsx`, `src/app/international-buyers/page.tsx`, `src/app/services/page.tsx`, `src/app/how-we-work/page.tsx`, `src/app/supplier-verification/page.tsx`, `src/app/sample-reports/page.tsx`, `src/app/knowledge-centre/page.tsx`, `src/app/knowledge-centre/[slug]/page.tsx`, `src/app/about/page.tsx`, `src/app/faqs/page.tsx`, `src/app/contact/page.tsx`, `src/app/market-entry/page.tsx`, `src/app/legal/*/page.tsx` — All App Router pages.

---

### Task 1: Project Scaffold, Git Init, Test Runner & Design System Tokens

**Files:**
- Create: `C:\Users\HARDIK\.gemini\antigravity\scratch\india-sourcing-agency\package.json`
- Create: `C:\Users\HARDIK\.gemini\antigravity\scratch\india-sourcing-agency\tsconfig.json`
- Create: `C:\Users\HARDIK\.gemini\antigravity\scratch\india-sourcing-agency\vitest.config.ts`
- Create: `C:\Users\HARDIK\.gemini\antigravity\scratch\india-sourcing-agency\.env.example`
- Create: `C:\Users\HARDIK\.gemini\antigravity\scratch\india-sourcing-agency\.gitignore`
- Create: `C:\Users\HARDIK\.gemini\antigravity\scratch\india-sourcing-agency\src\app\globals.css`
- Test: `C:\Users\HARDIK\.gemini\antigravity\scratch\india-sourcing-agency\tests\smoke.test.ts`

**Interfaces:**
- Produces: Next.js App Router project with `@/*` path alias, Vitest (`npm.cmd test`), TypeScript check (`npx.cmd tsc --noEmit`), and CSS tokens `--color-navy`, `--color-warm-white`, `--color-teal`, `--color-slate`, `--color-border`.

- [ ] **Step 1: Scaffold Next.js App Router project with TypeScript and Tailwind CSS**

Run inside `C:\Users\HARDIK\.gemini\antigravity\scratch`:
```powershell
npx.cmd create-next-app@latest india-sourcing-agency --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes
```
Install runtime & test dependencies inside `india-sourcing-agency`:
```powershell
npm.cmd install lucide-react zod nodemailer pdf-lib clsx tailwind-merge
npm.cmd install -D @types/nodemailer vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```
Expected: `package.json` lists all runtime and dev dependencies; `git init` present or initialized.

- [ ] **Step 2: Configure `vitest.config.ts`, `tsconfig.json` (`strict: true`), `.env.example`, and `.gitignore`**

Write `vitest.config.ts` configuring `@vitejs/plugin-react`, `environment: "jsdom"`, `@/*` alias to `./src/*`, and setup file `tests/setup.ts` importing `@testing-library/jest-dom/vitest`.
Add `data/enquiries.jsonl` and `.env.local` to `.gitignore`.
Write `.env.example` documenting `NEXT_PUBLIC_BRAND_NAME`, `NEXT_PUBLIC_LEGAL_NAME`, `NEXT_PUBLIC_REGISTRATION_INFO`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_WEBHOOK_URL`.

- [ ] **Step 3: Write failing smoke test in `tests/smoke.test.ts` and run `npm.cmd test`**

```ts
import { describe, it, expect } from "vitest";
describe("toolchain", () => {
  it("runs vitest with path alias", () => {
    expect(true).toBe(true);
  });
});
```
Run: `npm.cmd test -- --run` -> Expected: PASS (verifying Vitest + jsdom works before feature tasks).

- [ ] **Step 4: Configure editorial industrial design tokens in `src/app/globals.css`**

Define `:root` custom properties and `@theme` mappings for Deep Navy (`#0F172A`), Slate (`#334155`), Muted Slate (`#475569`), Warm White (`#FAF9F6`), Pure Surface (`#FFFFFF`), Muted Teal (`#0F766E`), Teal Hover (`#115E59`), Soft Border (`#E2E8F0`), Strong Border (`#CBD5E1`), Error (`#DC2626`), plus accessible 2px focus-visible outline and `prefers-reduced-motion` safeguards.

- [ ] **Step 5: Commit Task 1**

```bash
git add -A && git commit -m "chore: scaffold Next.js TypeScript project, Vitest, and design tokens"
```

---

### Task 2: Central Configuration & Core Domain Data (`site`, `industries`, `services`, `faqs`)

**Files:**
- Create: `src/config/site.ts`
- Create: `src/config/industries.ts`
- Create: `src/config/services.ts`
- Create: `src/data/faqs.ts`
- Test: `tests/config-and-data.test.ts`

**Interfaces:**
- Produces:
  - `siteConfig` (`brandName`, `legalName`, `registrationNotice`, `location`, `responseCommitment`, `pricingStatement`, `features: { track02Enabled: boolean }`, `navLinks`, `footerLinks`, `provisionalLegalNotice`)
  - `industryCategories: IndustryCategory[]` & `getActiveIndustries(): IndustryCategory[]` & `getPlannedIndustries(): IndustryCategory[]`
  - `servicesCatalogue: ServiceItem[]` (10 items)
  - `faqItems: FaqItem[]` (16 items)

- [ ] **Step 1: Write failing unit tests in `tests/config-and-data.test.ts`**

Assert:
- `siteConfig.features.track02Enabled === false`
- `siteConfig.location === "Nagpur, Maharashtra, India"`
- `siteConfig.pricingStatement` equals `"Each engagement is scoped and quoted according to the product, requirement, destination and verification work involved."`
- `getActiveIndustries().map(i => i.id)` equals `["printing-packaging", "food-agriculture"]`
- `getPlannedIndustries().length >= 7` and every planned item has `status === "planned"`
- `servicesCatalogue` has length `10`, and every service has non-empty `includes`, `buyerReceives`, `excludes`, `specialistPerformer`, and `additionalExpensesNote`
- `faqItems.length >= 16`

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- --run tests/config-and-data.test.ts` -> Expected: FAIL (modules not found).

- [ ] **Step 3: Implement `src/config/site.ts`, `src/config/industries.ts`, `src/config/services.ts`, and `src/data/faqs.ts`**

Populate exact spec values with zero fabricated company stats, registration numbers, or testimonials. Ensure `site.ts` reads `NEXT_PUBLIC_*` env overrides cleanly.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- --run tests/config-and-data.test.ts` -> Expected: PASS.

- [ ] **Step 5: Commit Task 2**

```bash
git add src/config src/data/faqs.ts tests/config-and-data.test.ts && git commit -m "feat: add central site config, co-active industry registry, 10 services, and 16 FAQs"
```

---

### Task 3: Workflow, Verification, and Canonical Sample Reports Data

**Files:**
- Create: `src/data/workflow.ts`
- Create: `src/data/verification.ts`
- Create: `src/data/sample-reports.ts`
- Test: `tests/procurement-data.test.ts`

**Interfaces:**
- Produces:
  - `workflowStages: WorkflowStage[]` (10 stages)
  - `arrangementRoles: ArrangementRole[]` (4 parties: Agency, Manufacturer, Buyer, External Specialists)
  - `verificationStatuses: VerificationStatus[]` (7 statuses) & `nonConflationRules: string[]` & `verificationSpecimen`
  - `SAMPLE_WATERMARK` (`"ILLUSTRATIVE SAMPLE — FICTIONAL SUPPLIER DATA — NOT AN ACTUAL COMMERCIAL QUOTATION"`)
  - `sampleComparisonRows: SupplierComparisonRow[]` (Supplier A, Supplier B, Supplier C across all 10 required comparison fields)
  - `sampleReportsLibrary: SampleReportDocument[]` (6 reports with `docId`, `title`, `date`, `version`, `preparedBy`, `scope`, `evidence`, `observations`, `limitations`, `disclaimer`, `rows`/`sections`)

- [ ] **Step 1: Write failing unit tests in `tests/procurement-data.test.ts`**

Assert:
- `workflowStages.length === 10` and every stage defines `agencyAction`, `buyerInput`, `buyerDeliverable`, `approvalGate`
- `arrangementRoles.length === 4` covering `Agency`, `Manufacturer`, `Buyer`, `External Specialists`
- `verificationStatuses.length === 7` matching the exact 7 statuses from the spec
- `sampleComparisonRows.map(r => r.supplierLabel)` equals `["Supplier A", "Supplier B", "Supplier C"]`
- `sampleReportsLibrary.length === 6` and every report carries `docId`, `date`, `version`, `scope`, `evidence`, `observations`, `limitations`, `disclaimer`

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- --run tests/procurement-data.test.ts` -> Expected: FAIL.

- [ ] **Step 3: Implement `src/data/workflow.ts`, `src/data/verification.ts`, `src/data/sample-reports.ts`**

Create realistic, illustrative B2B procurement records (e.g., corrugated kraft cartons / mono-cartons for Printing & Packaging comparison) with realistic commercial nuances (tool charges, freight exclusions, unassessed quality gaps) and explicit fictional watermarks.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- --run tests/procurement-data.test.ts` -> Expected: PASS.

- [ ] **Step 5: Commit Task 3**

```bash
git add src/data/workflow.ts src/data/verification.ts src/data/sample-reports.ts tests/procurement-data.test.ts && git commit -m "feat: add 10-stage workflow, 7-status verification framework, and 6 illustrative sample reports"
```

---

### Task 4: Knowledge Centre Data (12 Factual Procurement Guides)

**Files:**
- Create: `src/data/knowledge-centre.ts`
- Test: `tests/knowledge-centre.test.ts`

**Interfaces:**
- Produces: `knowledgeArticles: KnowledgeArticle[]` (12 items), `getArticleBySlug(slug: string): KnowledgeArticle | undefined`, `knowledgeCategories: string[]`

- [ ] **Step 1: Write failing unit tests in `tests/knowledge-centre.test.ts`**

Assert:
- `knowledgeArticles.length === 12`
- Unique `slug` per article
- Each article has `sections.length >= 3`, non-empty `disclaimer`, and `sources.length >= 1`
- `getArticleBySlug("understanding-incoterms")` returns matching article; `getArticleBySlug("non-existent-slug")` returns `undefined`

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- --run tests/knowledge-centre.test.ts` -> Expected: FAIL.

- [ ] **Step 3: Implement `src/data/knowledge-centre.ts`**

Author all 12 factual, practical procurement articles (no AI hype filler, accurate ICC Incoterms overview, GST/MCA public registry context without claiming legal counsel, MOQ/tooling economics, golden sample workflow, audit limits, fee structures) with clear disclaimers and reference sources.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- --run tests/knowledge-centre.test.ts` -> Expected: PASS.

- [ ] **Step 5: Commit Task 4**

```bash
git add src/data/knowledge-centre.ts tests/knowledge-centre.test.ts && git commit -m "feat: add 12-article procurement knowledge centre registry"
```

---

### Task 5: Enquiry Validation, Rate Limiter, Persistence & `/api/enquiry`

**Files:**
- Create: `src/lib/enquiry-schema.ts`
- Create: `src/lib/rate-limit.ts`
- Create: `src/lib/enquiry-service.ts`
- Create: `src/app/api/enquiry/route.ts`
- Test: `tests/enquiry-api.test.ts`

**Interfaces:**
- Consumes: `src/config/industries.ts`
- Produces:
  - `nationalEnquirySchema`, `internationalEnquirySchema`, `enquiryPayloadSchema`, `PRODUCT_CATEGORY_OPTIONS`, `DELIVERY_TERM_OPTIONS`
  - `checkRateLimit(ip: string, now?: number): { allowed: boolean; remaining: number; retryAfterSeconds: number }`
  - `processEnquiry(payload: EnquiryPayload, deps?: EnquiryDeps): Promise<EnquiryResult>`
  - `POST /api/enquiry` returning `200`, `400`, `429`, or `503`

- [ ] **Step 1: Write failing unit tests in `tests/enquiry-api.test.ts`**

Test all 5 edge/review-focus cases:
1. Valid `national` and `international` payloads pass schema validation; missing consent or invalid email fails with field-level errors.
2. Populated `companyWebsite` honeypot returns `{ ok: false, code: "SPAM_DETECTED" }` (HTTP `400`) without logging or calling mailer.
3. 6th request from same IP within 15 minutes returns `{ allowed: false }` -> HTTP `429` with `Retry-After`.
4. Read-only filesystem (`EROFS` mock in `writeRecord`) logs warning and continues cleanly without throwing `500`.
5. Missing SMTP env vars returns HTTP `503` with `{ ok: false, code: "SMTP_NOT_CONFIGURED", missingEnvVars: ["SMTP_HOST", ...] }` and generated `referenceId`.
6. Configured SMTP mock dispatches email and returns HTTP `200` with `{ ok: true, referenceId, acknowledgedWithin: "2 working days" }`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- --run tests/enquiry-api.test.ts` -> Expected: FAIL.

- [ ] **Step 3: Implement `enquiry-schema.ts`, `rate-limit.ts`, `enquiry-service.ts`, and `src/app/api/enquiry/route.ts`**

Use dependency injection on `processEnquiry` so unit tests mock filesystem/mailer cleanly without hitting real SMTP or disk.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- --run tests/enquiry-api.test.ts` -> Expected: PASS.

- [ ] **Step 5: Commit Task 5**

```bash
git add src/lib/enquiry-schema.ts src/lib/rate-limit.ts src/lib/enquiry-service.ts src/app/api/enquiry/route.ts tests/enquiry-api.test.ts && git commit -m "feat: add dual enquiry validation, spam controls, graceful persistence, and SMTP status reporting"
```

---

### Task 6: Watermarked PDF & CSV Sample Comparison Endpoints

**Files:**
- Create: `src/lib/report-export.ts`
- Create: `src/app/api/reports/comparison-csv/route.ts`
- Create: `src/app/api/reports/comparison-pdf/route.ts`
- Test: `tests/report-export.test.ts`

**Interfaces:**
- Consumes: `sampleComparisonRows`, `SAMPLE_WATERMARK` from `src/data/sample-reports.ts`
- Produces:
  - `generateComparisonCsv(): string`
  - `generateComparisonPdf(): Promise<Uint8Array>`
  - `GET /api/reports/comparison-csv` (`text/csv; charset=utf-8`, `Content-Disposition: attachment`)
  - `GET /api/reports/comparison-pdf` (`application/pdf`, `Content-Disposition: attachment`)

- [ ] **Step 1: Write failing unit tests in `tests/report-export.test.ts`**

Assert:
- `generateComparisonCsv()` starts with watermark comment/banner line containing `SAMPLE_WATERMARK`, includes all 10 required column headers, and includes `"Supplier A"`, `"Supplier B"`, `"Supplier C"` rows properly RFC-4180 escaped.
- `generateComparisonPdf()` returns a `Uint8Array` beginning with `%PDF-`, parses cleanly via `PDFDocument.load(bytes)` (`pdf-lib`), and has `>= 1` page.
- Route handlers return `200` with exact `Content-Type` and `Content-Disposition` attachment headers.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- --run tests/report-export.test.ts` -> Expected: FAIL.

- [ ] **Step 3: Implement `src/lib/report-export.ts` and the two API routes**

Use `pdf-lib` with `StandardFonts.Helvetica`, `StandardFonts.HelveticaBold`, and `StandardFonts.Courier` (zero external font files). Draw an A4 landscape structured procurement comparison table with header metadata, risk observations, disclaimer, and diagonal/header watermark on every generated page.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- --run tests/report-export.test.ts` -> Expected: PASS.

- [ ] **Step 5: Commit Task 6**

```bash
git add src/lib/report-export.ts src/app/api/reports tests/report-export.test.ts && git commit -m "feat: add watermarked PDF and CSV sample comparison export endpoints"
```

---

### Task 7: Layout Shell, Editorial Navigation, Footer & Core UI Components

**Files:**
- Create: `src/components/layout/SiteHeader.tsx`
- Create: `src/components/layout/SiteFooter.tsx`
- Create: `src/components/ui/SectionHeader.tsx`
- Create: `src/components/ui/VerificationLabelCard.tsx`
- Create: `src/components/ui/PaymentFlowDiagram.tsx`
- Create: `src/components/ui/ProvisionalBanner.tsx`
- Create: `src/components/ui/DataTableWrapper.tsx`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Consumes: `siteConfig` from `src/config/site.ts`
- Produces: Reusable editorial UI components and root App Router layout with Google Fonts (`Plus_Jakarta_Sans`, `Inter`, `JetBrains_Mono`), semantic `<header>`, `<main id="main-content">`, `<footer>`, and mobile-friendly navigation drawer.

- [ ] **Step 1: Build `SiteHeader.tsx` and `SiteFooter.tsx`**

Include all 10 primary navigation destinations (grouping secondary knowledge/report links cleanly so header stays uncluttered and single-row on desktop, with full accessible mobile drawer), skip-to-content link, and restrained footer with Nagpur location, National/International links, and all 4 policy links.

- [ ] **Step 2: Build reusable UI primitives (`SectionHeader`, `VerificationLabelCard`, `PaymentFlowDiagram`, `ProvisionalBanner`, `DataTableWrapper`)**

Ensure `VerificationLabelCard` displays Status, Date Checked, Evidence/Source, Scope, and Not Assessed distinctly; `PaymentFlowDiagram` renders clean SVG/flex flow arrows for `BUYER → SERVICE FEE → AGENCY` and `BUYER → PRODUCT PAYMENT → MANUFACTURER`; `DataTableWrapper` handles horizontal scroll safely on mobile (`375px`).

- [ ] **Step 3: Wire `src/app/layout.tsx` and verify TypeScript**

Run: `npx.cmd tsc --noEmit` -> Expected: 0 errors.

- [ ] **Step 4: Commit Task 7**

```bash
git add src/components/layout src/components/ui src/app/layout.tsx && git commit -m "feat: add editorial layout shell, navigation, footer, and trust UI components"
```

---

### Task 8: Homepage (`/`) — Exact 13-Section Sequence (A–M)

**Files:**
- Create: `src/components/home/AudiencePathways.tsx`
- Create: `src/components/home/SampleComparisonPreview.tsx`
- Create: `src/components/home/IndependenceComparison.tsx`
- Create: `src/app/page.tsx`

**Interfaces:**
- Consumes: `siteConfig`, `getActiveIndustries()`, `servicesCatalogue`, `workflowStages`, `verificationSpecimen`, `sampleComparisonRows`, `faqItems`, `VerificationLabelCard`, `PaymentFlowDiagram`
- Produces: Complete `/` homepage adhering strictly to Sections A–M in order.

- [ ] **Step 1: Create modular homepage section components**

Implement `AudiencePathways` (equal prominence for Indian Buyers & International Buyers), `SampleComparisonPreview` (with PDF/CSV download links and fictional watermark banner), and `IndependenceComparison` (Online Directory vs. Independent Agency table).

- [ ] **Step 2: Compose `src/app/page.tsx` in strict A–M order**

Verify all 13 sections (A. Nav -> B. Hero -> C. Two Pathways -> D. What We Do + Co-Active Categories -> E. 10-Stage Process -> F. Supplier Verification -> G. Sample Comparison Preview -> H. Why Independent Agency -> I. Commercial Transparency + Payment Safety -> J. When Not to Hire Us -> K. Where We Are Today -> L. FAQs -> M. Final CTA & Footer) are present with zero AI slop or fake metrics.

- [ ] **Step 3: Verify TypeScript and build**

Run: `npx.cmd tsc --noEmit` -> Expected: 0 errors.

- [ ] **Step 4: Commit Task 8**

```bash
git add src/components/home src/app/page.tsx && git commit -m "feat: implement homepage following exact 13-section editorial sequence"
```

---

### Task 9: Core Buyer & Operational Pages

**Files:**
- Create: `src/app/indian-buyers/page.tsx`
- Create: `src/app/international-buyers/page.tsx`
- Create: `src/app/services/page.tsx`
- Create: `src/app/how-we-work/page.tsx`
- Create: `src/app/supplier-verification/page.tsx`
- Create: `src/app/sample-reports/page.tsx`
- Create: `src/components/reports/SampleReportLibrary.tsx`

**Interfaces:**
- Consumes: `industries.ts`, `services.ts`, `workflow.ts`, `verification.ts`, `sample-reports.ts`, `VerificationLabelCard`, `DataTableWrapper`
- Produces: All 6 operational pages with route-specific SEO `metadata` exports and interactive Sample Report document switcher + PDF/CSV downloads.

- [ ] **Step 1: Implement `/indian-buyers` and `/international-buyers`**

Address all Journey A (INR, domestic manufacturing hubs, MOQs, quote inconsistencies) and Journey B (overseas verification, spec alignment, Incoterms quote assumptions, explicit non-exporter/customs disclaimer) requirements, linking to `/contact?type=national` and `/contact?type=international`.

- [ ] **Step 2: Implement `/services` and `/how-we-work`**

Render all 10 services with all 5 required detail blocks + uniform scoping statement; render all 10 workflow stages (Agency Action, Buyer Input, Buyer Deliverable, Approval Gate) + 4-party Arrangement Matrix.

- [ ] **Step 3: Implement `/supplier-verification` ("How We Check Suppliers") and `/sample-reports`**

Render the 7 distinct statuses, non-conflation warnings, verification label specimen, and interactive 6-report Sample Document Library with PDF & CSV download triggers.

- [ ] **Step 4: Verify TypeScript**

Run: `npx.cmd tsc --noEmit` -> Expected: 0 errors.

- [ ] **Step 5: Commit Task 9**

```bash
git add src/app/indian-buyers src/app/international-buyers src/app/services src/app/how-we-work src/app/supplier-verification src/app/sample-reports src/components/reports && git commit -m "feat: add buyer journeys, 10-service catalogue, workflow, verification, and sample reports pages"
```

---

### Task 10: Knowledge Centre, About, FAQs, Legal Policies & Track 02 Guard

**Files:**
- Create: `src/app/knowledge-centre/page.tsx`
- Create: `src/app/knowledge-centre/[slug]/page.tsx`
- Create: `src/app/about/page.tsx`
- Create: `src/app/faqs/page.tsx`
- Create: `src/app/market-entry/page.tsx`
- Create: `src/app/legal/privacy-policy/page.tsx`
- Create: `src/app/legal/terms-and-conditions/page.tsx`
- Create: `src/app/legal/refund-and-stop-work-policy/page.tsx`
- Create: `src/app/legal/confidentiality-and-conflict-policy/page.tsx`
- Test: `tests/route-guards.test.ts`

**Interfaces:**
- Consumes: `siteConfig`, `knowledgeArticles`, `getArticleBySlug`, `faqItems`, `ProvisionalBanner`
- Produces: Knowledge Centre index + dynamic `[slug]` pages (`notFound()` on missing slug), About Us, FAQs, 4 Provisional Legal Policy pages, and `/market-entry` returning `notFound()` while `track02Enabled === false`.

- [ ] **Step 1: Write failing test in `tests/route-guards.test.ts`**

Import `/market-entry/page.tsx` and `/knowledge-centre/[slug]/page.tsx` and assert `notFound()` is called when `track02Enabled === false` and when `slug === "unknown-slug"`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- --run tests/route-guards.test.ts` -> Expected: FAIL.

- [ ] **Step 3: Implement Knowledge Centre, About, FAQs, Track 02 guard, and 4 Legal Policy pages**

Ensure `/about` factually notes the Nagpur base and founder's second-year university status without turning it into a headline, and all `/legal/*` pages include `ProvisionalBanner` marked for professional legal review.

- [ ] **Step 4: Run tests and TypeScript check**

Run: `npm.cmd test -- --run tests/route-guards.test.ts` and `npx.cmd tsc --noEmit` -> Expected: PASS.

- [ ] **Step 5: Commit Task 10**

```bash
git add src/app/knowledge-centre src/app/about src/app/faqs src/app/market-entry src/app/legal tests/route-guards.test.ts && git commit -m "feat: add knowledge centre, about, FAQs, legal policy pages, and Track 02 guard"
```

---

### Task 11: Dual Sourcing Brief Enquiry Portal (`/contact`)

**Files:**
- Create: `src/components/forms/EnquiryPortal.tsx`
- Create: `src/components/forms/NationalEnquiryForm.tsx`
- Create: `src/components/forms/InternationalEnquiryForm.tsx`
- Create: `src/app/contact/page.tsx`
- Test: `tests/enquiry-forms.test.tsx`

**Interfaces:**
- Consumes: `nationalEnquirySchema`, `internationalEnquirySchema`, `PRODUCT_CATEGORY_OPTIONS`, `DELIVERY_TERM_OPTIONS`, `siteConfig`
- Produces: Accessible dual-track enquiry forms with URL query sync (`?type=national|international`), focusable `role="alert"` error summary linking to fields, preserved values on validation/server error, hidden honeypot field, no file upload input, non-agency-relationship notice, and honest `SMTP_NOT_CONFIGURED` diagnostic display.

- [ ] **Step 1: Write failing component tests in `tests/enquiry-forms.test.tsx`**

Test:
1. Submitting empty National form renders focusable `role="alert"` error summary with links to invalid fields and preserves any partially entered inputs.
2. Submitting valid form when `fetch("/api/enquiry")` returns `503` `{ ok: false, code: "SMTP_NOT_CONFIGURED", missingEnvVars: ["SMTP_HOST"] }` displays the explicit missing-configuration message and keeps entered values (never displays fake success).
3. Submitting valid form when `fetch("/api/enquiry")` returns `200` `{ ok: true, referenceId: "ENQ-20261227-0001", acknowledgedWithin: "2 working days" }` renders confirmation with reference ID and 2-working-day commitment.
4. No `<input type="file">` exists in either form.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- --run tests/enquiry-forms.test.tsx` -> Expected: FAIL.

- [ ] **Step 3: Implement `NationalEnquiryForm.tsx`, `InternationalEnquiryForm.tsx`, `EnquiryPortal.tsx`, and `src/app/contact/page.tsx`**

Include all fields from Master Prompt Section 12, INR framing for National, country/currency/destination/Incoterms assumptions for International, explicit disclaimer that enquiry submission does not create an agency appointment, and clear privacy/NDA channel note.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm.cmd test -- --run tests/enquiry-forms.test.tsx` -> Expected: PASS.

- [ ] **Step 5: Commit Task 11**

```bash
git add src/components/forms src/app/contact tests/enquiry-forms.test.tsx && git commit -m "feat: add dual national and international sourcing brief forms with accessible error handling"
```

---

### Task 12: End-to-End Verification, Build & Responsive QA

**Files:**
- Modify/Verify: All built routes and endpoints

- [ ] **Step 1: Run full automated unit & component test suite**

Run: `npm.cmd test -- --run` -> Expected: All test files pass with 0 failures or skipped assertions.

- [ ] **Step 2: Run TypeScript typecheck and ESLint**

Run: `npx.cmd tsc --noEmit` and `npm.cmd run lint` -> Expected: 0 errors.

- [ ] **Step 3: Run production Next.js build**

Run: `npm.cmd run build` -> Expected: Clean production build of all static & dynamic routes.

- [ ] **Step 4: Start production server and verify all routes, PDF/CSV downloads, and API validation in a single command**

Start `npm.cmd run start` on port `3100` in the background within one PowerShell verification script, probe all page routes (`/`, `/indian-buyers`, `/international-buyers`, `/services`, `/how-we-work`, `/supplier-verification`, `/sample-reports`, `/knowledge-centre`, `/knowledge-centre/understanding-incoterms`, `/about`, `/faqs`, `/contact`, `/legal/privacy-policy`, `/legal/terms-and-conditions`, `/legal/refund-and-stop-work-policy`, `/legal/confidentiality-and-conflict-policy`), verify `/market-entry` returns `404`, verify `/api/reports/comparison-pdf` returns `%PDF-` `200`, verify `/api/reports/comparison-csv` returns `200` with Supplier A/B/C, verify `POST /api/enquiry` returns `503` with `SMTP_NOT_CONFIGURED` when unconfigured and `400` on invalid input, then cleanly stop the server process.

- [ ] **Step 5: Commit any QA fixes and verify clean git status**

```bash
git status
```

---

## Self-Review Summary
- **Spec coverage:** Every section (01–21) of the Master Project Prompt and `design-spec.md` is mapped to Tasks 1–12.
- **Type consistency:** Shared schemas (`enquiry-schema.ts`), config (`site.ts`, `industries.ts`, `services.ts`), and canonical `sample-reports.ts` types match across API routes, UI components, and tests.
- **Review Focus coverage:** All 5 failure modes are pinned to explicit tests in Tasks 5, 10, and 11.


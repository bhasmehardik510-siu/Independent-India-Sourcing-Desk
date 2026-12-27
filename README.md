# India Sourcing Agency Website

Next.js App Router website for a buyer-side sourcing and procurement representation desk based in Nagpur, Maharashtra, India, serving both Indian domestic buyers (INR) and international buyers.

## Central Configuration

- [`src/config/site.ts`](src/config/site.ts) — Central brand identity, legal/registration notices, contact display strings, response commitment, commercial/role boundary statements, navigation links, footer links, and feature flags (`features.track02Enabled`). Reads optional `NEXT_PUBLIC_*` overrides from the environment with conservative defaults.
- [`src/config/industries.ts`](src/config/industries.ts) — Industry category registry (`printing-packaging` and `food-agriculture` active; future expansion sectors marked `planned`).

## Environment Variables (`.env.example`)

Copy `.env.example` to `.env.local` and configure only verified values:

- `NEXT_PUBLIC_BRAND_NAME` — Public agency brand name (defaults to `"Independent India Sourcing Desk"`).
- `NEXT_PUBLIC_LEGAL_NAME` — Sole proprietorship / entity name shown in disclosures and legal pages.
- `NEXT_PUBLIC_REGISTRATION_INFO` — Trade/tax registration identifiers once issued.
- `NEXT_PUBLIC_CONTACT_EMAIL` — Public contact email display string (set before launch so buyers always have a fallback email).
- `NEXT_PUBLIC_CONTACT_PHONE` — Public contact phone display string (set before launch).
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` — SMTP transport for durable enquiry email delivery.
- `ENQUIRY_WEBHOOK_URL` — Durable webhook endpoint for forwarding enquiry payloads (counts as successful delivery if SMTP is not configured).

> **Serverless Hosting Warning:** `data/enquiries.jsonl` is local dev/single-server scratch logging only and **does not** persist reliably on serverless platforms (such as Vercel). Always configure `SMTP_*` and/or `ENQUIRY_WEBHOOK_URL` backed by a durable inbox or database, and send yourself a test enquiry before accepting live buyer submissions.

## Development & Verification

```powershell
# Run the development server
npm.cmd run dev

# Run the Vitest test suite
npm.cmd test -- --run

# Typecheck
npx.cmd tsc --noEmit

# Lint
npm.cmd run lint

# Production build
npm.cmd run build
```

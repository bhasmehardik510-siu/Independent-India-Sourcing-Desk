# India Sourcing Agency Website

Next.js App Router website for a buyer-side sourcing and procurement representation desk based in Nagpur, Maharashtra, India, serving both Indian domestic buyers (INR) and international buyers.

## Central Configuration

- [`src/config/site.ts`](src/config/site.ts) — Central brand identity, legal/registration notices, contact display strings, response commitment, commercial/role boundary statements, navigation links, footer links, and feature flags (`features.track02Enabled`). Reads optional `NEXT_PUBLIC_*` overrides from the environment with conservative defaults.
- [`src/config/industries.ts`](src/config/industries.ts) — Industry category registry (`printing-packaging` and `food-agriculture` active; future expansion sectors marked `planned`).

## Environment Variables (`.env.example`)

Copy `.env.example` to `.env.local` and configure only verified values:

- `NEXT_PUBLIC_BRAND_NAME` — Public agency brand name (defaults to `"Independent India Sourcing Desk"`).
- `NEXT_PUBLIC_LEGAL_NAME` — Legal entity name shown in disclosures and legal pages.
- `NEXT_PUBLIC_REGISTRATION_INFO` — Registration identifiers once finalized.
- `NEXT_PUBLIC_CONTACT_EMAIL` — Public contact email display string.
- `NEXT_PUBLIC_CONTACT_PHONE` — Public contact phone display string.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` — Optional SMTP transport for enquiry notifications (submissions also persist locally to `data/enquiries.jsonl`).
- `ENQUIRY_WEBHOOK_URL` — Optional webhook endpoint for forwarding enquiry payloads.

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

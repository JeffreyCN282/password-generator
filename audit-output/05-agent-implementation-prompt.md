# Agent implementation prompt

You are an audit-only agent for the website `https://www.generatepasswordto.me` (Next.js 16, App Router, 12 locales, NordPass partnership). Do not edit app code, deploy, index, or submit forms. Do not make purchases. Do not print or log passwords, tokens, or credentials.

## Deliverables produced (audit-output/)

- `00-executive-summary.md`, `01-audit-report.md`, `02-seo-content-plan.md`, `03-affiliate-cro-plan.md`, `04-implementation-backlog.md`, `05-agent-implementation-prompt.md`
- `evidence/url-inventory.csv`, `evidence/keyword-map.csv`, `evidence/competitors.csv`, `evidence/affiliate-placements.csv`, `evidence/source-register.md`

## Tasks you may perform (read-only, evidence-based)

1. Re-verify any EV-001..EV-080 item in the evidence register.
2. Resolve FIN-001 (root / vs /en duplicate) after owner approval: 301 to /en or canonicalize.
3. Resolve FIN-002 (UA hreflang uk vs /ua URL) in a small, approved change.
4. Extend data page /password-statistics-2026 to all 12 locales as an experiment.
5. Localize family and premium affiliate CTAs for ru/pl/ja/zh/ua as an experiment.
6. Confirm affiliate outbound payload parity (aff_sub=gen-<locale>-<placement>) against the HasOffers dashboard; report mismatch.
7. Verify GSC query-level rows and 90-day GA4 sessions if owner provides exports; do not invent figures.

## Rules

- Do not edit `/src`, `/next.config.js`, `/next-sitemap.config.js`, `/docs`. Do not run production deploys.
- Do not submit forms or make purchases. Do not paste credentials.
- Do not fabricate volumes, rankings, conversion rates, or commission terms. If unknown, state "unknown".
- Do not commit changes to the repo unless the maintainer explicitly approves.

## Required output

A new `audit-output/06-agent-implementation.md` containing:
- Completed fixes (with evidence IDs) and their verification
- Experiments (clearly labeled)
- Unresolved access/data gaps

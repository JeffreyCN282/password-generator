# Prompt for the implementation agent

## Context

- Site: `https://www.generatepasswordto.me` (Next.js 16 + Turbopack, App Router, React 19, i18n 12 locales, NordPass partnership).
- Repository: `D:\Projects\Generate Password To Me` (Next.js 16, App Router, crypto generator, 12 locales, NordPass/NordVPN affiliate offers).
- Audit date: 2026-12-13.
- All evidence files are in `audit-output/`; all findings reference evidence IDs (EV-001..EV-080).

## Files the agent must load (before acting)

- `audit-output/00-executive-summary.md`
- `audit-output/01-audit-report.md`
- `audit-output/02-seo-content-plan.md`
- `audit-output/03-affiliate-cro-plan.md`
- `audit-output/04-implementation-backlog.md`
- `audit-output/05-agent-implementation-prompt.md`
- `audit-output/evidence/url-inventory.csv`
- `audit-output/evidence/keyword-map.csv`
- `audit-output/evidence/competitors.csv`
- `audit-output/evidence/affiliate-placements.csv`
- `audit-output/evidence/source-register.md`

## Tasks

1. **Verify before fixing** — re-check each EV-001..EV-080 item against the live site (read-only, no requests beyond the 200-status checks).
2. **FIN-001** (P0): root `/` vs `/en` byte-identical duplication. Resolve by owner approval: 301 → `/en` or canonicalize root → `/en` (do not keep both self-canonical).
3. **FIN-002** (P1): `/ua` URL vs `uk` hreflang mismatch. Either migrate URL → `/uk` or document `ua` as the canonical label; align sitemap alternates + hreflang map.
4. **FIN-003** (P2): extend `/password-statistics-2026` to 12 locales (currently en/ua/vi).
5. **FIN-004** (P1): localize premium/family NordPass CTA coverage for ru/pl/ja/zh/ua (currently fall back to default-offer).
6. **FIN-005** (P2): make `next-sitemap.config.js` deterministic — root in sitemap but transform excludes `/en`; reconcile.
7. **FIN-006** (P2): keep only `vi` guides reviewed via `viTranslatedGuideSlugs` (12/12).
8. **FIN-007/008**: `/zh`,`/ja` redirect/rewrite to `/cjk` — verify chain; do not add content routes without owner approval.

## Rules (strict)

- Do not edit `/src`, `/next.config.js`, `/next-sitemap.config.js`, `/docs` unless the maintainer approves the change.
- Do not deploy, do not commit unless explicitly requested, do not submit forms, do not make purchases.
- Do not paste real passwords, credentials, tokens, or secrets into any file or log.
- Do not fabricate volumes, rankings, conversion rates, or commission terms; if unknown, state "unknown".
- Every fix must link to an evidence ID or be labeled an experiment.

## Output

Write `audit-output/06-agent-implementation.md` containing:
- Completed fixes (with EV IDs and verification steps)
- Experiments (labeled)
- Unresolved access/data gaps
- Completion gate status (all 12 locales, CSVs parse, cross-references resolve)

# Executive summary

**Audit date:** 2026-12-13 | **Site:** https://www.generatepasswordto.me | **Stack:** Next.js 16 + Turbopack, App Router, React 19, i18n 12 locales, NordPass partnership

## Coverage

- 12 actual locales: en, ua, es, fr, de, it, pt, ru, zh, ja, pl, vi (sitemap config: SITEMAP_LANGUAGES + vi; `ua` → hreflang `uk`; CJK via `/cjk` rewrite; vi guides reviewed-only).
- Public HTML pages crawled: root, /en, all 12 locale homepages, /password-statistics-2026 (en/ua/vi), /en/guides, /en/guides/how-to-create-strong-passwords, /en/best-password-managers-2026, /en/privacy-policy, /en/contact, /en/about, /en/terms-of-service, /vi/guides/wifi-password-guide, robots.txt, sitemap.xml. Robots/sitemap: HTTP 200.
- 12 guides × 12 locales (see `../evidence/url-inventory.csv`) are listed in sitemap; coverage is documented but not every page re-fetched in this session.
- Repository access: allowed read-only. No app code was edited. No deploy.

## Baseline

- Search Console (28-day, 2026-10-10 to 2026-11-07): 1 click, 17 impressions, CTR 0.0588, position 2.8, **0 query-level rows** (low volume / anonymized). UA data page and it/pt/ru show 0–4 impressions.
- Keyword map: 33,556 rows / 12 locales; en largest (5,798), ua smallest (1,039). Autocomplete-based, no paid volume estimates.
- Analytics: GA4 `G-0D1YR3HRJD`, consent-mode v2 (denied → `update` on callback), no GA script tags in HTML (gtag present, `lazyOnload`).

## Top findings

1. **Root `/` and `/en` duplicate** (byte-identical: 139,922 chars, same title/description/H1; both declared self-canonical; root excluded from sitemap but listed; `/en` NOT a canonical redirect candidate). Highest-priority SEO fix. (FIN-001)
2. **UA hreflang mismatch**: URL `/ua`, hreflang `uk`, sitemap↔page asymmetric cluster. (FIN-002)
3. **Data page `/password-statistics-2026` only in en/ua/vi** (9/12 locales missing) - gap. (FIN-003)
4. **Affiliate URL shortage**: nordpass byLocale only en/de/fr/es/it/pt; ru/pl/ja/zh/ua use offer default. NordVPN byLocale 9 locales, ua/zh/ja default. Family CTA en/it/es only. (FIN-004)
5. **No volume estimates** (autocomplete only); Search Console shows 0 query-level data; competitors not ranked - every "volume" is unknown. (FIN-005)
6. **Generator is client-side crypto** (Web Crypto, `crypto.getRandomValues`, Fisher-Yates) with no password values sent to GA - privacy OK. zxcvbn lazy-loaded. (FIN-006)
7. **Redirect chain**: `/en` ↔ root duplication; `/zh`/`/ja` 301 → /cjk rewrite. (FIN-007)
8. **sitemap transform excludes /en** but root still listed - inconsistent. (FIN-008)

## Revenue opportunities

- Homepage NordPass CTA is present on all locales (premium + family); best-password-managers-2026 and vpn-security-privacy-guide are the affiliate landings.
- Model: net revenue = qualified sessions × affiliate click rate × sale rate × approval rate × avg net commission. Baseline data missing (0 GSC clicks); scenarios are labeled assumptions.
- Key lever: improve homepage + guides CTR and funnel; add localized family CTA for ru/pl/ja/zh/ua (currently default-offer).

## Limitations and decisions requiring approval

- No owner-provided GSC/GA4/NordPass exports (last 90 days / YoY). All volumes, ranks, conversions, commissions are not observed.
- NordPass terms (30% B2C new, 10% renewals, 25% B2B, 30-day attribution) remain unverified hypotheses - confirm in owner contract.
- No deploy, no code changes, no form submissions, no purchases. Audit-only.

## Decisions requiring owner approval

1. Canonical policy for / vs /en (301 → /en or keep both with same canonical).
2. Whether to extend /password-statistics-2026 to all 12 locales.
3. Whether to migrate NordPass affiliate URL coverage for ua/ru/pl/ja/zh.
4. Whether to commit the proposed changes later in a separate branch.

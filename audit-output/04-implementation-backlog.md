# Implementation backlog

## 1. P0/P1 SEO fixes

- **FIN-001 (P0)**: root `/` vs `/en` duplicate content. Both byte-identical, both self-canonical, root in sitemap. Resolve: choose 301 → /en, or canonicalize root → /en. Require owner approval (FIN-001).
- **FIN-002 (P1)**: `/ua` URL vs `uk` hreflang. Either migrate URL to `/uk` or document `ua` as the canonical label. Sitemap/hreflang asymmetry (EV-003/015).
- **FIN-003 (P2)**: extend `/password-statistics-2026` to 12 locales (currently en/ua/vi). Localized page per locale or shared localized section.
- **FIN-004 (P1)**: NordPass premium URL coverage for ru/pl/ja/zh/ua (fallback = offer default); family CTA localized only en/it/es.
- **FIN-005 (P2)**: sitemap transform excludes /en but root still listed; make sitemap deterministic.
- **FIN-006 (P2)**: vi guides reviewed (12/12 via viTranslatedGuideSlugs); keep only reviewed slugs.

## 2. Content / data fixes

- Localized guides (12/12 slugs; coverage for ru/pl/ja/zh/ua and vi=reviewed) - content-depth not re-verified in this session; mark as unknown.
- Data page localization for en/ua/vi; extend to remaining locales.
- Competitor gap audit: no live SERP ranks - keep as hypothesis.

## 3. Affiliate / CRO fixes (unmeasured)

- Family CTA coverage (en/it/es only) - add ru/pl/ja/zh/ua.
- Premium CTA coverage (en/de/fr/es/it/pt only) - add ru/pl/ja/zh/ua.
- Verify NordPass payouts (30% B2C, 10% renewals, 25% B2B, 30-day attribution) against the network dashboard.
- Funnel events (affiliate_impression, affiliate_click, affiliate_outbound_click) - confirm payload parity.

## 4. Measurement / analytics

- GSC: 1 click / 17 impressions / 0 query rows - low signal; cannot resolve.
- GA4: G-0D1YR3HRJD present; 0 conversions observed in this session.
- Add `affiliate_outbound_click` payload parity with HasOffers dashboard.
- Lighthouse / INP / CLS: not measured this session.

## 5. Completion gate

- All 12 locales accounted for (url-inventory, keyword-map, competitors).
- Evidence files parse (UTF-8).
- Every fix links to EV id or is labeled an experiment.
- No code edits, no deploy, no form submissions, no purchases.
- Unresolved: live SERP ranks, query-level GSC rows, NordPass dashboard export, 90-day GA4 sessions.

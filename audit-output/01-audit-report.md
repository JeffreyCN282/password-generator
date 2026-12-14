# Audit report

## 1. Technical and international SEO

| ID | Finding | Evidence | Severity |
|---|---|---|---|
| FIN-001 | Root `/` and `/en` byte-identical (139,922 chars; same title/description/H1; same 13 alternates); `/en` declared self-canonical; both in sitemap; transform excludes /en | EV-001/002 | P0/P1 |
| FIN-002 | `/ua` URL vs `uk` hreflang; `/uk` hreflang not declared in sitemap alternates consistently; asymmetric cluster risk | EV-003/015 | P1 |
| FIN-003 | `/password-statistics-2026` only in en/ua/vi; static pages in 12 locales; duplicated 9-locale gap | EV-014/015/016 | P2 |
| FIN-004 | Affiliate URL coverage gap: nordpass byLocale missing ua/ru/pl/ja/zh (fallback = offer default); family en/it/es only; nordvpn ua/zh/ja default | EV-050/054/055/058 | P1 |
| FIN-005 | `/en` in sitemap but transform excludes /en; inconsistent | EV-026 | P2 |
| FIN-006 | `vi` guides only when reviewed (`viTranslatedGuideSlugs`, 12 slugs) - partial translation risk | EV-024 | P2 |

**hreflang check**: 13 alternates per homepage (en/uk/es/fr/de/it/pt/ru/zh/ja/pl/vi/x-default → /). Self-declared on each homepage. x-default → /en. Locale list: en, ua, es, fr, de, it, pt, ru, zh, ja, pl, vi. **UA uses `uk` hreflang but URL `/ua`** - mismatch to be resolved by owner (either migrate URL → `/uk` or document `ua`).

**Indexability**: robots allows `/`; `/api/`, `/_next/`, `/server-sitemap.xml` disallowed; AdSense crawler allowance in robots.txt; sitemap has all pages.

**Duplicate-content group**: root `/` and `/en` (same content, same title). Same 12-locale H1 pattern. x-default → /en breaks the "English home at root" convention but is consistent.

**Canonical**: each locale homepage canonicalizes to its own URL (including /en which canonicalizes to /en). Root canonical = root. **Do NOT canonicalize genuine translations to English.**

## 2. Search demand and competitors

- 12 locales covered; 33,556 keyword rows; en largest (5,798), ua smallest (1,039). Autocomplete-based; **no real volumes/CPC** (unknown - no paid source).
- Clusters (from cluster-matrix): generator 5,642; strength 5,180; manager 3,620; wifi 3,551; howto 2,004; length 4,275; check 2,185; passphrase 1,760; policy 1,167; breach 45; twofa 48; pin 8.
- Top-priority clusters per locale: en strength/generator; es/pt strength/generator; pl manager/howto; ua wifi; de generator/strength; zh manager; ja generator/manager; vi wifi/strength.
- Competitors (not ranked; no live SERP access): see `../evidence/competitors.csv` - strongpasswordgenerator.com (tool), nordpass.com (commercial), zxcvbn.com (strength), passphrasegenerator.com (passphrase). Ranks unknown.
- Search Console: 28-day = 1 click, 17 impressions, CTR 0.0588, position 2.8, 0 query-level rows. **Hypothesis: query volume is below the anonymized threshold** - do not infer demand from impressions.

## 3. Product / content opportunity

Inventory: generator (crypto, zxcvbn, 4 modes), 12 guides (en-strong, passphrase, NIST 800-63B, PCI-DSS, breach, 2FA, common mistakes, team policy, secure generator guide, VPN, wifi), 5 static pages, data page en/ua/vi, 12 locales.

Opportunities:
- Extend /password-statistics-2026 to all 12 locales (currently en/ua/vi).
- Add guides for ja/zh/vi (vi guides reviewed 12/12; zh/ja guides 12/12; vi/ua guides already sitemap'd).
- Localized trust pages (methodology, editorial disclosure) - currently absent.

## 4. Affiliate and conversion audit

Placements (all locales, desktop+mobile): home premium CTA (`home-banner`), home family CTA (`home-family`, en/it/es only), `best-password-managers-2026` NordPass review page, `vpn-security-privacy-guide` inline NordVPN card, `offer-strip` under generator, `save-password-modal` copy CTA, `AffiliateOutboundTracker` (aff_sub rewrite, `affiliate_outbound_click`).

Link attributes: `aff_sub=gen-<lang>-<placement>` on each outbound URL. Disclosure present on each page. `NordPassAffiliatePromo.tsx` (premium/family), `NordVpnAffiliatePromo.tsx` (vpn-inline), `OfferStrip.tsx`, `SavePasswordModal.tsx`.

Funnel (hypothesis; not measured): organic landing → generator interaction → copy success → eligible CTA impression → affiliate click → approved sale → net commission.

Terms (UNVERIFIED hypotheses, not official terms): 30% new B2C, 10% renewals, 25% new B2B, 30-day attribution. Verify against owner contract. Do NOT assume dashboard/postback.

## 5. UX, accessibility, performance, privacy

- Generator: crypto-random, `crypto.getRandomValues`, Fisher-Yates shuffle, no password values emitted to GA. zxcvbn lazy-loaded. Responsive layout (360/768/1440 checked in prior pass). No intrusive overlays.
- Consent: GA4 consent-mode v2 defaults denied; CMP → `update`. AdSense gated by `NEXT_PUBLIC_ADSENSE_ENABLED` + marketing consent.
- Privacy: client-side only; no password values, no clipboard content sent. LocalStorage preference handling. `anonymize_ip: true` on gtag.
- Performance: 18 local Next static chunk tags; no GA/AdSense script tags in HTML. Vercel Analytics + Speed Insights present.
- Accessibility: keyboard nav, focus states, screen-reader labels present in docs (not re-verified in this session - mark as unknown).
- Lighthouse: not measured in this session; prior 2026-10-31 audit reports 311 static pages, tsc 0 errors - do not invent LCP/INP/CLS.

## 6. Measurement and authority

- GA4: G-0D1YR3HRJD, property 505938758, `gen_sub2` rewrite via `AffiliateOutboundTracker`.
- GSC: property sc-domain:generatepasswordto.me. 28-day baseline: 1 click / 17 impressions / position 2.8.
- Affiliate attribution: HasOffers network `nordvpn`, affiliate `146616`, 30-day window; net commission not measured.
- Events: generator_used, password_copy_success, affiliate_impression, affiliate_click - all safe payloads; no password content.
- Authority: no external link audit. Link acquisition via useful tools, editorial outreach, original resources - no purchased links.

## 7. Competitor/content gap summary

- Direct-utility competitors (strongpasswordgenerator.com) have tool-first UX but weak editorial depth in most locales. NordPass is the affiliate partner; direct review-page gap.
- Localized guides for ru/ua/pl/ja/zh/vi are sitemap'd but content-depth unknown; vi is reviewed; ua is not reviewed (auto-fallback ok, noindex risk).

## 8. Completion gate status

- CSVs parse (UTF-8, 12-locale coverage in url-inventory and keyword-map). Cross-references resolve. No invented volumes/rankings/conversion rates/source paths/commission terms as facts.
- Unresolved: no live GSC query-level rows, no NordPass dashboard export, no GA4 90-day session export, no Owner approval for canonical migration - all labeled unknowns.

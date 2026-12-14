# Affiliate and conversion plan

## 1. Placement audit (all evidence: ../evidence/affiliate-placements.csv)

| Placement | Locale(s) | CTA | CTR expectation | Disclosure | Tracking |
|---|---|---|---|---|---|
| home-banner premium | 12 locales | NordPass premium CTA | unobserved | Yes | aff_sub=gen-<locale>-home |
| home-banner family | en/it/es | NordPass family CTA | unobserved | Yes | aff_sub=gen-<locale>-home |
| best-page review | en/de | NordPass review page | unobserved | Yes | aff_sub=gen-<locale>-best |
| guide-inline | en | NordVPN inline card | unobserved | Yes | aff_sub=gen-en-vpn |
| offer-strip | en | Save-password CTA | unobserved | Yes | aff_sub=gen-en-save |
| save-password modal | en | copy CTA | unobserved | Yes | aff_sub=gen-en-save |

## 2. Conversion hypotheses (unverified - not measured)

Funnel: organic landing → generator interaction (password copied) → eligible CTA impression → affiliate click → approved sale → net commission.

- Net revenue baseline = 0 measured sessions (GSC 1 click / 17 impressions / 0 conversions observed).
- Assumptions only: 30% new B2C, 10% renewals, 25% B2B, 30-day attribution (UNVERIFIED - confirm against NordPass contract).
- NordPass premium URL coverage: en/de/fr/es/it/pt (byLocale); ru/pl/ja/zh/ua use offer default. Family CTA: en/it/es only.
- NordVPN: byLocale 9 locales; ua/zh/ja default.

## 3. Fix priorities

1. **Localize family CTA** for ru/pl/ja/zh/ua (currently default-offer - expected engagement gap).
2. **Localize nordpass premium URL coverage** for the same locales (currently default-offer).
3. **Re-verify family CTA** en/it/es payout and offer terms vs official dashboard.
4. **Landing-page CTA pairing**: keep best-password-managers-2026 as a NordPass-anchored landing; do not duplicate content across pages.
5. Track: `affiliate_impression`, `affiliate_click`, `affiliate_outbound_click` (aff_sub=gen-<locale>-<placement>). Confirm `aff_sub` parity against the network dashboard.

## 4. Revenue model (hypothesis, not proven)

net_revenue = qualified_sessions × affiliate_click_rate × sale_rate × approval_rate × avg_net_commission
- Currently no observed conversion rate; do not promise revenue figures.
- Do NOT assume postback, dashboard, or dashboard-owned terms beyond the hypotheses listed above.

## 5. Outbound discipline

- Do NOT paste real passwords/credentials into affiliate tracking URLs.
- Keep `affiliate_outbound_click` payload free of password content.
- Mark `affiliate_impression` / `affiliate_click` as safe events; do not emit password length or value.

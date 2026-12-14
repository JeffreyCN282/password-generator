# SEO and content plan

## 1. Locale-specific search strategy

Each locale has a primary tool intent (password generator) + supporting content intents (strength guides, manager, passphrase, NIST/PCI policy, breach, 2FA, wifi). Do NOT mass-produce near-duplicate pages; one primary intent per locale canonically maps to one page.

| Locale | Primary intent (generator) | Primary content target | Supporting intent |
|---|---|---|---|
| en | how to create a strong password | /en/guides/how-to-create-strong-passwords | passphrase, NIST, manager |
| ua | надійний пароль | /ua/guides/how-to-create-strong-passwords | менеджер, NIST |
| es | contraseña segura | /es/guides/how-to-create-strong-passwords | passphrase, manager |
| fr | mot de passe sécurisé | /fr/guides/how-to-create-strong-passwords | manager, NIST |
| de | sicheres Passwort | /de/guides/how-to-create-strong-passwords | generator, manager |
| it | password sicuro | /it/guides/how-to-create-strong-passwords | generator, manager |
| pt | senha segura | /pt/guides/how-to-create-strong-passwords | passphrase, manager |
| ru | надёжный пароль | /ru/guides/how-to-create-strong-passwords | generator, manager |
| zh | 安全密码 | /zh/guides/how-to-create-strong-passwords | manager, policy |
| ja | 安全なパスワード | /ja/guides/how-to-create-strong-passwords | generator, manager |
| pl | bezpieczny hasło | /pl/guides/how-to-create-strong-passwords | generator, howto |
| vi | mật khẩu an toàn | /vi/guides/how-to-create-strong-passwords | strength, wifi |

## 2. Cluster mapping (from cluster-matrix.csv)

- **generator** 5,642 (en 547, es 711, pt 671, de 554) - primary generator intent.
- **strength** 5,180 (en 1,175, pl 632, strength-heavy) - strength guides.
- **manager** 3,620 (en 887, es 423, pt 349, it 296) - manager-review page.
- **wifi** 3,551 (en 477, ru 487, pl 328, vi 335, es 336) - wifi guide.
- **length** 4,275 (en 736, es 508, pt 486, pl 428) - length presets as separate pages only if distinct value.
- **howto** 2,004 (pl 816, pl-heavy) - guides beyond homepage.
- **passphrase** 1,760 (pl 284, it 309, de 311) - passphrase guide.
- **check** 2,185 (pl 496, vi 247) - strength checker section.

## 3. Content briefs (P1 - per-locale)

- **en /de**: how-to-create-strong-passwords (strength, length, 12-char examples, zxcvbn-based) - target 1,500 words, canonical /<locale>/guides/how-to-create-strong-passwords.
- **ua /ru /pl /zh /ja**: same guide with native terminology + editorial disclosure.
- **vi**: reviewed 12/12 guides - keep reviewed set only.
- **manager**: best-password-managers-2026 - NordPass + competitors (1Password, Bitwarden), localized CTA, payout disclosure.
- **data page**: extend /password-statistics-2026 to 12 locales - new page or localized section; do not duplicate content.

## 4. Internal linking plan

- Each guide links to generator (homepage) and manager page.
- Homepage links to every guide in nearest 3; guides link back to manager page and homepage.
- Static pages (privacy, terms, about, contact) cross-linked.
- Data page links to strength guide and manager page.

## 5. Competitor findings (not ranked)

- strongpasswordgenerator.com: tool-first; editorial thin.
- NordPass: affiliate partner; review page is the affiliate touchpoint.
- zxcvbn.com: strength estimation; not localized.
- passphrasegenerator.com: passphrase; niche.
- Direct tool competitors (no editorial); password-manager publishers (no tool depth).
- No live SERP ranking observed; do not infer.

## 6. AI-search visibility (hypothesis, not proven)

- llms.txt exists - site summary + key URLs + privacy/NIST/HIBP facts + affiliate disclosure.
- No evidence of AI citations; do not promise citations.

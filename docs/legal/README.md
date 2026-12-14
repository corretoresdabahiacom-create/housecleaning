# Legal drafts

> **DRAFT — requires review by a qualified attorney before use.**

The texts shown to users live in the app, not here:

| Page | Address | Source |
|---|---|---|
| Terms of Service | `#/terms` | `web/src/legal/content.ts` |
| Privacy Policy | `#/privacy` | `web/src/legal/content.ts` |
| Cookie Policy | `#/cookies` | `web/src/legal/content.ts` |
| Cancellation and refunds | `#/refunds` | `web/src/legal/content.ts` |

Company data (legal name, tax ID, address, contact emails, governing law) and the business rules quoted in the texts
(refund window, price-change notice, response time) are filled in **once** in `web/src/legal/company.ts`.
While a value is still in brackets, such as `[RAZÃO SOCIAL]`, it shows that way on screen. After the attorney review,
set `LEGAL_REVIEWED = true` to hide the "draft" notice.

When the Terms or the Privacy Policy change, bump `LEGAL_VERSION` (web) and `TERMS_VERSION` (`worker/src/lib/legal.ts`)
together; a test checks they match. Every acceptance is stored in `consent_records` with that version.

The other files in this folder (acceptable use, data handling, retention, consent notices) are internal drafts.

# معرض المركبة الذهبية للسيارات — Auto Golden Cars

Demo website built by **ARO Solutions** for an outreach pitch.

| | |
|---|---|
| **Business** | معرض المركبة الذهبية للسيارات · Auto Golden Cars |
| **Category** | Car dealer / used-car showroom |
| **Location** | شارع الرياض، الخبر الجنوبية، الخبر ٣٤٦٢٤، المملكة العربية السعودية |
| **Language** | Arabic (`ar`), full RTL |
| **pitch_type** | `site` |
| **Build date** | 2026-08-17 |
| **Demo URL** | https://aro-software.github.io/demo-auto-golden-car-show-room/ |

## Build notes

- Static single page: `index.html`, `styles.css`, `app.js`, `assets/`. No backend,
  no build step, no dependencies, no trackers, no storage.
- Fonts are self-hosted in `assets/fonts/` (arabic+latin subsets, 9 files, 139KB).
  The page makes **no third-party request** other than the lazy, below-the-fold
  Google Maps embed.
- Lighthouse mobile on the live URL: **performance 93-96, accessibility 100,
  best practices 100, SEO 100** (FCP ~1.5s, LCP ~2.7s, TBT 0ms, CLS 0).
- Mobile-first (designed at 375px), fluid type via `clamp()`, tap targets ≥ 44px.
- Motion: IntersectionObserver scroll-reveal, sticky header that condenses,
  gallery hover-zoom and lightbox — `transform`/`opacity` only, with a full
  `prefers-reduced-motion` block and a no-JS fallback that forces the final
  visible state.
- Arabic-Indic numerals (phone, clock times, postcode) are bidi-isolated per
  atomic number so they cannot reorder; time *ranges* are deliberately left
  un-isolated, because isolating a whole range reverses it.
- The hero storefront photo is painted at its full intrinsic aspect ratio so the
  business's own illuminated sign is never cropped out.

## Content grounding

Every claim on the page comes from the business's own storefront sign, its
Google Maps listing, or the screened photos. The four services
(بيع وشراء السيارات · التقسيط · تجديد الاستمارة · تأمين المركبات) are read off
their sign. The only numeric credibility metric is the Google rating (٤٫٢),
attributed to Google. No years-in-business, customer counts, prices, model
years, mileage, warranties or awards appear anywhere.

## Assets

Five privacy-screened photos, copied byte-for-byte (sha256-verified) from the
screening set — not re-encoded, re-cropped or retouched. Blurred regions
(licence plates and a conflicting phone number on the facade) are intentional.

---

Demo by ARO Solutions

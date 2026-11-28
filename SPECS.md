# Product Detail Page — Project Specs

> Status: **Phase 1 in progress** — structure, tokens, i18n, currency scaffolded. Visual Figma pass deferred.  
> Last updated: 2026-11-28

---

## 1. Goal

Build a production-quality **e-commerce product detail page** that:

1. Matches the Figma design as closely as possible (pixel-perfect where design tokens allow).
2. Fetches live product data from EasyOrders.
3. Manages a **persistent cart** with Zustand + Immer.
4. Supports dynamic variations, quantity rules, responsive UX, tests, and clear docs.

---

## 2. Current Baseline (already in repo)

| Item | Status |
|------|--------|
| CRA + TypeScript | ✅ Present (`react-scripts` 5) |
| React | ✅ `^19.3.1` (meets “18+”) |
| Tailwind CSS | ✅ Wired + design tokens from Figma screens |
| Zustand + Immer | ✅ Installed + locale/currency/cart stores |
| Headless UI | ✅ Installed (good for drawer/dialog) |
| Testing Library | ✅ Installed |
| React Query / SWR | ✅ TanStack Query + EasyOrders product API integrated |
| E2E runner | ❌ Not installed |
| App code | ✅ ProductPage shell (components return null until design phase) |
| Design tokens / Figma | ✅ Screens captured; tokens in `src/styles/tokens.css` |
| i18n | ✅ `en.json` + `ar.json` + locale store (RTL) |
| Multi-currency | ✅ USD/GBP/EGP/EUR store + formatter |

**Decision:** Keep CRA for this task (already scaffolded). Do **not** migrate to Vite/Next unless you ask.

---

## 3. Scope

### 3.1 In scope (MVP / must-have)

- Product page (single product: `Sneakers12` / clear-theme)
- Image gallery (main + thumbnails + hover/click zoom + transitions)
- Product info (title, HTML description, price/sale, stock, categories/tags)
- Variation selection (color image swatches + size buttons)
- Unavailable combination handling
- Variant-aware price updates
- Quantity selector (min/max)
- Add to cart with validation + success feedback
- Floating cart icon + badge count
- Persistent cart drawer (adjust qty, remove, totals, empty state)
- Loading / error / empty API states
- Mobile-first responsive layouts
- Unit + component + cart integration tests
- Setup + architecture documentation

### 3.2 Bonus (optional — pick later)

| Bonus | Suggested priority |
|-------|--------------------|
| Product reviews display | P1 (API supports `join=reviews`) |
| Wishlist | P2 |
| Social sharing | P2 |
| Keyboard navigation a11y polish | P1 |
| Product recommendations | P3 (needs extra API) |
| Product comparison | P3 |
| Analytics tracking | P3 |
| PWA features | P3 |

**Default recommendation:** MVP first → then Reviews + keyboard a11y → then Wishlist/Share if time.

### 3.3 Out of scope (unless you expand)

- Full checkout / payment
- Auth / user accounts
- Multi-product catalog / routing beyond one PDP
- Admin / CMS
- Real backend cart sync (cart is client-persisted only)

---

## 4. Design Reference

- **Figma screens:** provided (PDP hero, related, reviews, popular, footer)
- **Brand:** John Lewis & Partners
- **Page sections from design:**
  1. Promo banner + countdown
  2. Header (logo, search, categories, sign in, wishlist, cart badge)
  3. Breadcrumbs
  4. Gallery (main + thumbs + share/wishlist + vertical nav) + product info column
  5. Related products grid
  6. Product reviews (summary gauge, filters, tabs, cards, pagination)
  7. Popular this week
  8. Footer (newsletter, link columns, language + currency)

### 4.1 Design tokens (implemented)

| Token | Value |
|-------|-------|
| Font sans / brand | Clash Grotesk (400 / 500 / 600) |
| Black / primary | `#000000` |
| White / surface | `#FFFFFF` |
| BG muted (footer) | `#F5F5F5` |
| Text secondary | `#666666` |
| Text muted | `#71717A` |
| Border | `#E5E5E5` |
| Rating | `#F59E0B` / `#F97316` |
| Radius | 4px / 8px / 12px |
| Container | 1200px |

Source files: `src/styles/tokens.css`, `tailwind.config.js`

### Responsive targets

| Breakpoint | Layout intent |
|------------|---------------|
| Mobile (`<768`) | Stacked: gallery → info → CTA; touch-friendly controls; drawer full-width |
| Tablet (`768–1023`) | Balanced two-column |
| Desktop (`≥1024`) | Full-width two-column with comfortable spacing |

---

## 5. API Integration

### 5.1 Endpoint

```
GET https://api.easy-orders.net/api/v1/products/slug/clear-theme/Sneakers12?join=reviews
```

- Public GET (no API key observed for this slug endpoint).
- Env-configurable base + slug for flexibility.

### 5.2 Observed product payload (live)

| Field | Value / notes |
|-------|----------------|
| `id` | `d032e864-17cf-4417-9e34-a1a35620d42d` |
| `name` | Achilles Pro - Genuine Suede X Leather Sneakers |
| `slug` | `Sneakers12` |
| `price` | `190` |
| `sale_price` | `160` |
| `description` | **HTML string** (must render safely) |
| `thumb` | main thumbnail URL |
| `images` | gallery array (currently 1 image) |
| `quantity` | `0` |
| `track_stock` | `false` |
| `disable_orders_for_no_stock` | `false` |
| `is_quantity_hidden` | `false` |
| `custom_currency` | `""` (empty → fallback currency) |
| `categories` | array of `{ id, name, slug, thumb, ... }` |
| `variations` | `color` (`type: "image"`) + `size` (`type: "button"`) |
| `variants` | 9 combos (3 colors × 3 sizes) |
| `reviews` | **not present / empty** on current response despite `join=reviews` |

### 5.3 Variation model

**Variations (UI options):**

- `color` / `type: "image"` → props have `name` + `value` (image URL)
- `size` / `type: "button"` → props have `name` only (`38`, `40`, `42`)

**Variants (sellable SKUs):** each has:

- `id`, `price`, `sale_price`, `quantity`
- `variation_props[]`: `{ variation, variation_prop }` e.g. `color=brown`, `size=38`

### 5.4 Business rules derived from data

1. **Gallery sources:** `[thumb, ...images]` plus selected color prop image when available (dedupe URLs).
2. **Price resolution:**  
   - If a matching variant exists: use variant `price`.  
   - Sale: if variant `sale_price > 0`, use it; else fall back to product `sale_price` when `> 0`.  
   - Display sale only when sale price is valid and **less than** regular price.
3. **Stock / availability:**  
   - If `!track_stock` → treat as in stock (current product).  
   - If `track_stock && disable_orders_for_no_stock && quantity <= 0` → unavailable.  
   - Same rules at **variant** level when a full selection is matched.
4. **Unavailable combinations:** disable option values that have **no matching variant** for the current partial selection (and optionally zero-stock when tracking).
5. **Add to cart:** require all variation dimensions selected + qty valid + selected variant available.
6. **Currency:** use `custom_currency` if non-empty; else default **`EGP`** (product ships Egypt) unless design specifies otherwise.
7. **HTML description:** render with sanitization (e.g. DOMPurify) — no raw `dangerouslySetInnerHTML` without sanitize.

### 5.5 Data fetching strategy

**Recommended:** TanStack Query (`@tanstack/react-query`)

- Cache key: `['product', storeSlug, productSlug]`
- Stale time: 60s (configurable)
- Retry: 1–2
- UI states: loading skeleton, error retry, not-found

Alternative: SWR — acceptable; TanStack Query preferred for clearer mutation/cache patterns later.

---

## 6. Architecture

### 6.1 Proposed folder structure

```text
src/
  app/                    # providers, App shell
  pages/
    ProductPage/          # page composition only
  components/
    layout/               # Header, CartButton
    product/              # Gallery, Info, Variations, Qty, AddToCart, Reviews
    cart/                 # CartDrawer, CartItem, CartEmpty, CartSummary
    ui/                   # Button, Badge, Skeleton, Toast (thin wrappers)
  features/
    product/
      api/                # fetchProduct
      hooks/              # useProduct, useVariantSelection
      utils/              # price, stock, gallery, availability
      types.ts
    cart/
      store/              # cartStore (zustand+immer+persist)
      hooks/
      utils/
      types.ts
  lib/                    # http client, sanitize, formatMoney, cn
  constants/              # env, breakpoints labels
  styles/                 # tailwind entry + CSS variables
  __tests__/ or colocated *.test.ts(x)
```

**Rules (aligned with your preferences):**

- Follow this structure consistently once approved.
- Split logic into small components/hooks; no spaghetti.
- Share helpers in `lib/` / feature `utils/` — no duplicated business logic.
- Minimal short comments only.
- No `console.log` unless requested.
- Do **not** invent a separate design-system package; keep tokens in CSS variables + Tailwind theme extend.
- Hardcoded UI strings go through a simple i18n map (`en.json` now; `ar.json` ready) if we enable i18n — confirm language scope.

### 6.2 State management

#### A) Server state → React Query

- Product payload, loading, error, refetch.

#### B) Client UI state → local React state / small UI store

- Selected image index
- Zoom open/active
- Drawer open
- Toast / success feedback
- Quantity on PDP (before add)

#### C) Cart store → Zustand + Immer + persist

```ts
CartState {
  items: CartItem[]
  isOpen: boolean
  // actions
  addItem(payload)
  removeItem(lineId)
  updateQuantity(lineId, qty)
  clearCart()
  openCart()
  closeCart()
  toggleCart()
}

CartItem {
  lineId: string              // stable id (productId + variantId)
  productId: string
  variantId: string | null
  slug: string
  name: string
  image: string
  unitPrice: number           // resolved payable price at add-time
  compareAtPrice?: number     // original if on sale
  quantity: number
  maxQuantity?: number
  selectedVariations: Record<string, string>  // { color: 'brown', size: '40' }
}
```

**Computed selectors:**

- `itemCount` (sum of quantities)
- `subtotal`
- `isEmpty`

**Persistence:**

- `zustand/middleware` `persist` → `localStorage` key e.g. `pdp-cart-v1`
- Hydration-safe UI (avoid badge flicker / SSR mismatch — CRA is CSR-only, still guard first paint)

**Immer:** all mutations via `produce` / zustand immer middleware.

**Merge rule on add:** same `productId + variantId` → increment quantity (cap at max).

### 6.3 Variant selection hook

`useVariantSelection(product)`:

- `selected: Record<variationName, propName>`
- `setOption(name, value)`
- `selectedVariant | null`
- `resolvedPrice`
- `isOptionAvailable(name, value)`
- `isComplete`
- `canAddToCart`
- Side effect: when color changes, prefer that color’s image in gallery

---

## 7. UI Components (modular)

### Product

| Component | Responsibility |
|-----------|----------------|
| `ProductGallery` | Main image, thumbs, zoom, transitions, lazy load, aspect ratio |
| `ProductInfo` | Title, categories/tags, stock badge |
| `ProductPrice` | Regular + sale highlight + currency format |
| `ProductDescription` | Sanitized HTML |
| `VariationSelector` | Renders each variation by `type` (`image` / `button`; future: color hex if appears) |
| `QuantitySelector` | Min 1, max from stock rules / constant cap |
| `AddToCartButton` | Validates, adds, opens drawer or toast |
| `ProductReviews` | Bonus/P1 — list rating, user, comment, image |

### Cart / chrome

| Component | Responsibility |
|-----------|----------------|
| `Header` / `CartIconButton` | Badge with item count |
| `CartDrawer` | Slide-over (Headless UI Dialog/Drawer pattern) |
| `CartItem` | Qty +/-, remove, line total |
| `CartSummary` | Subtotal (shipping later N/A) |
| `CartEmpty` | Empty state CTA |
| `Toast` / inline success | Add-to-cart feedback |

### States

- Product loading skeleton
- Product error + retry
- Out of stock / cannot purchase
- Incomplete variations error message
- Cart empty

---

## 8. UX details

### Gallery

- Main image + thumbnail strip
- Keyboard: arrow keys when gallery focused
- Zoom on hover (desktop) and/or click/lightbox (mobile)
- Smooth fade/crossfade between images
- `loading="lazy"` on thumbs; priority load on main
- Maintain aspect ratio (from design; default square/4:5 until Figma)

### Variations

- Visual selected state
- Disabled style + `aria-disabled` for unavailable
- Selecting color updates gallery when image prop exists
- Price updates when full variant resolves

### Cart

- Persistent across refresh
- Drawer from right (confirm with Figma)
- Badge shows total quantity
- Success feedback on add (toast and/or auto-open drawer — **decide**)

### Accessibility

- Semantic headings
- Alt text from product name + variation
- Focus trap in drawer
- Esc closes drawer
- Sufficient contrast per design tokens
- Announce cart count changes where practical

---

## 9. Performance

- React Query caching
- Lazy-load below-fold (description/reviews)
- Avoid unnecessary re-renders: select narrow slices from Zustand
- Image lazy loading; explicit width/height or aspect classes
- Keep bundle lean: no heavy UI kits beyond Headless UI
- Memoization only where measured / list-heavy (per your React guidance: don’t sprinkle `useMemo`/`useCallback` by default)

---

## 10. Testing strategy

| Layer | Tools | Coverage |
|-------|-------|----------|
| Unit | Jest (CRA) | cart actions, price/stock/availability utils, selectors |
| Component | Testing Library | variation select, qty constraints, add validation, gallery thumb switch |
| Integration | Testing Library + persist mock | add → badge → drawer → update/remove → totals |
| E2E | Playwright (recommended add) | load product → select variants → add → persist reload |

**Minimum acceptance tests:**

1. Cart `addItem` merges same variant
2. Cart respects max qty
3. Unavailable size disabled after color pick (when applicable)
4. Add blocked until variations complete
5. Persisted cart restores after reload (unit/integration with localStorage mock; E2E if Playwright added)

---

## 11. Environment & config

```bash
# .env.example
REACT_APP_API_BASE_URL=https://api.easy-orders.net/api/v1
REACT_APP_STORE_SLUG=clear-theme
REACT_APP_PRODUCT_SLUG=Sneakers12
REACT_APP_DEFAULT_CURRENCY=EGP
```

Scripts (existing):

- `npm start` — dev server
- `npm test` — unit/component
- `npm run build` — production build

Docs deliverables will include: install, env, run, build/deploy (static hosting: Netlify/Vercel/GitHub Pages).

---

## 12. Documentation deliverables

1. **README** — setup, env, scripts, deploy
2. **SPECS.md** (this file) — source of truth
3. Short **ARCHITECTURE** section in README:
   - Store diagram (Query vs Zustand)
   - Cart persistence
   - API mapping
4. Component props documented via TypeScript types (JSDoc only where non-obvious)

---

## 13. Implementation phases (step-by-step)

We will execute **one phase at a time** after your OK:

| Phase | Work | Exit criteria |
|-------|------|----------------|
| **0** | Specs approval + design assets + open decisions | This doc signed off |
| **1** | Project wiring: Tailwind content/paths, CSS variables, folder skeleton, env, Query provider | App boots with empty ProductPage shell |
| **2** | Types + API client + `useProduct` + loading/error UI | Live product name/price/images render (unstyled OK) |
| **3** | Variant selection + price/stock utils | Correct option disable + price updates |
| **4** | Gallery interactions (thumbs, zoom, transitions) | Gallery UX complete |
| **5** | Cart store + persistence + unit tests | Store tests green |
| **6** | Add to cart UI + drawer + badge | Full cart UX |
| **7** | Visual pass to Figma (spacing, type, color) | Pixel match review |
| **8** | Responsive polish + a11y | Mobile/tablet/desktop OK |
| **9** | Component/integration tests + optional E2E | Coverage targets met |
| **10** | Docs + optional bonuses (reviews, wishlist, share) | Deliverables complete |

---

## 14. Evaluation mapping

| Criterion | How we hit it |
|-----------|----------------|
| Code quality 25% | TS types, modular features, sanitization, edge cases |
| State management 25% | Zustand+Immer+persist, selectors, Query for server state |
| UI implementation 25% | Figma match, responsive, a11y, interactions |
| Technical 25% | Robust API layer, perf, tests, docs |

---

## 15. Decisions

### Resolved
1. **Figma screens** — received (PDP + reviews + footer).
2. **i18n** — `en` + `ar` from day one (`src/locales/*.json`), RTL for `ar`.
3. **Multi-currency** — USD / GBP / EGP / EUR; API amounts treated as **EGP base**, converted for display.
4. **Phase 1 scope** — structure + tokens + i18n/currency only (no pixel design yet).

### Still open
1. **Data fetching lib:** TanStack Query (recommended) vs SWR?
2. **On add-to-cart success:** open drawer automatically, toast only, or both?
3. **Bonus scope timing:** build reviews/related from design in MVP UI phase?
4. **E2E:** Add Playwright now, or defer after MVP UI?
5. **Quantity max** when `track_stock` is false: hard cap (e.g. 10 / 99)?
6. **Cart line image:** product thumb vs selected color image?
7. **Strict unavailable rules:** disable zero-qty variants only when `track_stock` is true? (Recommended: yes)

---

## 16. Risks & notes

- **No Figma yet** → visual phase blocked; logic can proceed.
- **Variant `sale_price: 0`** while product `sale_price: 160` → must implement fallback rule or UI will show wrong price.
- **`quantity: 0` + `track_stock: false`** → must not mark product out of stock.
- **Reviews join empty** → reviews UI must support empty state.
- **HTML description** may contain messy markup / broken links from source CMS — sanitize and style typography carefully.
- CRA + Tailwind 3 is fine; avoid Tailwind v4 migration mid-task.

---

## 17. Definition of Done

- [ ] Product loads from EasyOrders with loading/error handling
- [ ] Gallery, info, variations, qty, add-to-cart match agreed design
- [ ] Cart persists, edits, removes, totals correctly
- [ ] Responsive on mobile/tablet/desktop
- [ ] Store + key interaction tests passing
- [ ] README + architecture/API docs complete
- [ ] No unrelated refactors; structure consistent

---

**Next step:** You confirm open decisions (section 15) + share Figma → we start **Phase 1** only.

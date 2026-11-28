# Product Page Task

A complete **product detail page** for an online store. Visitors can view a product, pick options (like color and size), add items to a cart or wishlist, read reviews, and browse related products.

This guide is written so anyone can open the project and run it — even if you are not a developer.

---

## What this project does

Think of it as a single product page from a shop like John Lewis, connected to real product data from **EasyOrders**.

On the page you can:

- See product photos (switch thumbnails, zoom on hover)
- Read the title, price, stock status, and description
- Choose variations (for example color and size)
- Set quantity and **Add to cart** (shows a short confirmation with a link to the cart)
- Click **Checkout Now** to add the item and go straight to the cart page
- Save items to a **wishlist** (heart icon)
- Share the product on WhatsApp, Facebook, or X, or copy the link
- Switch language between **English** and **Arabic** (Arabic layout is right-to-left)
- Switch display currency (**EGP**, **USD**, **GBP**, **EUR**)
- Read customer reviews
- Browse related and popular products

Your cart and wishlist are saved in the browser, so they stay after you refresh the page.

---

## What you need before starting

Install these on your computer first:

| Tool | Version | Why you need it |
|------|---------|-----------------|
| **Node.js** | **22** or above |
| **Yarn** or **npm** | Yarn 1.x or npm 9+ | Installs packages and starts the app |

### Check your Node version

Open a terminal and run:

```bash
node -v
```

You should see something like `v20.19.5`. If the number starts with `v18` or `v20`, you are fine.

If you use [nvm](https://github.com/nvm-sh/nvm), this repo includes an `.nvmrc` file. From the project folder run:

```bash
nvm install
nvm use
```

That selects **Node 20** automatically.

---

## How to start the project (step by step)

### 1. Open the project folder

```bash
cd product-page-task
```

### 2. Install dependencies

This downloads everything the app needs (one-time step, or after dependencies change).

With **Yarn** (recommended — this project has a `yarn.lock`):

```bash
yarn install
```

Or with **npm**:

```bash
npm install
```

> If Yarn complains about an “engine” / Node version mismatch, you can use:  
> `yarn install --ignore-engines`

### 3. (Optional) Add environment settings

Copy the example settings file:

```bash
cp .env.example .env
```

You can leave the defaults as they are. The app already knows how to talk to the demo EasyOrders store.

See [Environment settings](#environment-settings-optional) below if you want to change the product or API key.

### 4. Start the app

With Yarn:

```bash
yarn start
```

With npm:

```bash
npm start
```

### 5. Open it in your browser

The app usually opens at:

**[http://localhost:3000](http://localhost:3000)**

If the browser does not open by itself, paste that address into Chrome, Firefox, or Safari.

You should see the product page with the promo banner, header, product gallery, and details.

---

## Pages you can visit

| Address | What it shows |
|---------|----------------|
| `/` | Main product page (default product from settings) |
| `/products/your-product-slug` | Same page for a specific product |
| `/cart` | Shopping cart (edit quantities, clear all, see totals) |
| `/wishlist` | Saved wishlist items |
| `/404` | Friendly “page not found” screen |

---

## Common commands

Run these from the project folder:

| Command | What it does |
|---------|----------------|
| `yarn start` | Starts the local development site |
| `yarn test` | Runs automated tests (watch mode) |
| `yarn test:coverage` | Runs all tests once and shows coverage |
| `yarn build` | Creates a production-ready build in the `build/` folder |

If you use npm, replace `yarn` with `npm run` (for example `npm run build`). For start and test: `npm start` / `npm test`.

---

## Environment settings (optional)

Settings live in a `.env` file at the project root. Start from `.env.example`:

| Setting | Meaning | Example |
|---------|---------|---------|
| `REACT_APP_API_BASE_URL` | EasyOrders API address | `https://api.easy-orders.net/api/v1` |
| `REACT_APP_STORE_SLUG` | Store identifier | `clear-theme` |
| `REACT_APP_PRODUCT_SLUG` | Default product to show on `/` | `Sneakers12` |
| `REACT_APP_DEFAULT_CURRENCY` | Starting currency | `EGP` |
| `REACT_APP_API_KEY` | Optional public API key (helps load related/popular lists) | *(from EasyOrders dashboard)* |
| `REACT_APP_RELATED_PRODUCT_SLUGS` | Optional comma-separated slugs if you have no API key | `slug-a,slug-b` |
| `REACT_APP_POPULAR_PRODUCT_SLUGS` | Same idea for “popular” products | `slug-c,slug-d` |

After changing `.env`, stop the app (`Ctrl + C` in the terminal) and run `yarn start` again.

---

## How the project is organized (simple map)

You do not need to memorize this. It helps when you open the code:

```
product-page-task/
├── public/          Static files (favicon, index.html)
├── src/
│   ├── app/         App-wide providers (router, data fetching, toast)
│   ├── components/  Reusable UI pieces (gallery, cart, reviews, header…)
│   ├── features/    Business logic (cart, wishlist, product API, language, currency)
│   ├── pages/       Full screens (product, cart, wishlist, 404)
│   ├── locales/     Text for English (`en.json`) and Arabic (`ar.json`)
│   ├── styles/      Design tokens (colors, spacing, fonts)
│   └── lib/         Shared helpers (API client, formatting…)
├── .env.example     Template for settings
├── .nvmrc           Pins Node.js to version 20
├── package.json     Scripts and dependencies
├── SPECS.md         Detailed technical specification
└── README.md        This guide
```

---

## Features at a glance

| Area | Behavior |
|------|----------|
| **Product data** | Loaded live from EasyOrders (with a safe fallback when needed) |
| **Cart** | Saved in the browser; full cart page with clear-all |
| **Wishlist** | Saved in the browser; heart on gallery and product cards |
| **Share** | Social share menu (no broken “share canceled” browser dialog) |
| **Languages** | English + Arabic, including RTL layout |
| **Money** | Prices shown in the currency you pick |
| **Reviews** | Summary, filters, and review cards |
| **Accessibility** | Keyboard-friendly options and quantity controls |

---

## Troubleshooting

**“command not found: node”**  
Install Node.js 20 from [nodejs.org](https://nodejs.org/) or via nvm, then open a new terminal.

**Wrong Node version**  
Use Node 18 or 20. With nvm: `nvm use` inside this folder.

**Port 3000 already in use**  
Another app is using that port. Stop the other app, or when prompted, allow the starter to use another port (for example 3001) and open that URL instead.

**Blank page / product not found**  
Check your internet connection and that `REACT_APP_PRODUCT_SLUG` / store slug in `.env` are correct. Missing products show a 404 page.

**Install fails on engines**  
Try `yarn install --ignore-engines`, or upgrade Node to 20.

---

## Production build

To create files ready to host on a static host (Netlify, Vercel, GitHub Pages, etc.):

```bash
yarn build
```

The output is in the `build/` folder. Upload that folder to your host.

---

## More detail for developers

For architecture, API mapping, design tokens, test targets, and phase history, see **[SPECS.md](./SPECS.md)**.

---

## Quick start (cheat sheet)

```bash
# 1. Use Node 20
nvm use          # if you have nvm

# 2. Install
yarn install

# 3. Optional settings
cp .env.example .env

# 4. Run
yarn start

# 5. Open http://localhost:3000
```

# Raoua Studio — Milestone #1 Website

A professional, responsive software company website built strictly with semantic **HTML5**, modern **CSS3** (CSS variables, logical properties, gradients), and vanilla **JavaScript**.

No frameworks, no backend, no login, and no checkout flow are included in Milestone #1.

---

## Project Structure

```text
studio-website/
├── index.html          # Landing page (Hero, Services, Projects, Contact, Footer)
├── store.html          # E-Store powered by Fake Store API
├── legal.html          # Legal page (Privacy Policy & Terms and Conditions tabs)
├── css/
│   └── styles.css      # Shared design tokens, light/dark themes, RTL, layouts & modals
├── js/
│   ├── landing.js      # Headroom, theme, RTL, scroll reveals, tooltips, contact form
│   ├── store.js        # Fetch once, filter/search/sort/paginate, grid/list, modals, cart
│   └── legal.js        # Hash-synced accessible tabs, keyboard navigation, theme & RTL
└── README.md
```

All internal links and asset references use **relative paths** (`css/styles.css`, `store.html`, `legal.html#privacy`, etc.).

---

## Features

### Shared Across All 3 Pages
- **Identical Footer**: Links to Home (`index.html`), Store (`store.html`), Privacy Policy (`legal.html#privacy`), and Terms and Conditions (`legal.html#terms`).
- **Light & Dark Theme**: Defaults to `prefers-color-scheme`, toggleable from the header, persisted in `localStorage` (`raoua-theme`), styled via CSS variables.
- **Full RTL Support (EN / AR)**: Toggle updates `dir` and `lang` on `<html>`, persists in `localStorage` (`raoua-lang`), flips directional arrows, and uses CSS logical properties (`margin-inline-start`, `padding-inline`, `inset-inline-start`, `text-align: start`).
- **Headroom Header**: Hides on scroll down, reappears on scroll up, and always remains visible at the top of the page.
- **Responsive Design**: Clean layouts tested for `375px` (mobile), `768px` (tablet), and `1280px+` (desktop).

### Landing Page (`index.html`)
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), single `<h1>`, `<h2>` per section, `<h3>` for cards.
- Professional Hero with brand gradients (`#4F46E5`, `#7C3AED` → `#06B6D4`), key metrics, and inline SVG visual.
- Scroll reveal animations using `IntersectionObserver` (triggered once, respects `prefers-reduced-motion`).
- Card hover lift, shadow, and transition mirrored identically on `:focus-visible`.
- Projects showcase:
  - **E-Store Platform**: Live demo linking to `store.html`.
  - **Analytics Workspace & Client Portal Suite**: Disabled, faded, `"Coming soon"` badge, `aria-disabled="true"`, and `"Unavailable"` tooltip on hover, focus, and tap.
- Client-side validated contact inquiry form (no backend submission).

### E-Store (`store.html`)
- Uses `https://fakestoreapi.com/products` and `https://fakestoreapi.com/products/categories` only.
- **Fetches once on page load** (retry only on error via **Try again** button).
- **Pipeline order**: `filter` → `search` → `sort` → `paginate` (8 items per page).
- Loading skeletons for both category filters and product cards.
- Empty state (`No products match "xyz"` with **Clear filters** button) and error state (`Could not load products` with **Try again** button).
- Title search debounced by `300ms`.
- Category filter pills built dynamically from API response; works together with search and price sorting.
- Price sort (Low to High / High to Low).
- Pagination with Previous/Next buttons, numbered pages, disabled boundaries, and `Showing X-Y of Z` summary. Changing search, filter, or sort resets to page 1.
- **Grid / List toggle**: Switches a single `.is-list` class on the products container; state saved in `localStorage` (`raoua-store-view`) with `aria-pressed`.
- **Product Details Modal & Cart Modal**: Built with native `<dialog>` using `showModal()`, backdrop blur, body scroll lock, close via `Esc` / close button / backdrop click, and focus return to opener.
- **Cart**: Stored in JS state and `localStorage` (`raoua-cart`). Supports add (with loading feedback and header badge bump animation), increase/decrease quantity, delete item, and live total.
- **XSS Safety**: API text is strictly rendered with `document.createElement` and `textContent` — never `innerHTML`.
- **Structured Console Logs**:
  - `[store] fetching products and categories`
  - `[search] running for "shirt"`
  - `[filter] category = electronics`
  - `[sort] value = price-asc`
  - `[cart] added product 5`
  - `[cart] updated product 5 qty = 2`
  - `[cart] removed product 5`

### Legal Page (`legal.html`)
- Accessible tabs (`role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`) for **Privacy Policy** and **Terms and Conditions**.
- Controlled by URL hash (`legal.html#privacy` and `legal.html#terms`) and responds to `hashchange` events.
- Full keyboard support (`ArrowLeft`, `ArrowRight` reversed in RTL, `Home`, `End`, `Enter`/`Space`).
- Realistic English and Arabic headings with placeholder legal text.

---

## How to Run

### Option 1: Open directly
Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari).

### Option 2: Run with a local static server (recommended)
Using Python:
```bash
python -m http.server 5500
```
Or using Node:
```bash
npx serve .
```
Then visit `http://localhost:5500` in your browser.

---

## Screenshots

> Replace each placeholder below with your actual screenshots before submission.

### 1. Landing Page (`index.html`) — Light & Dark Theme
![Landing Page Light](screenshots/landing-light.png)
![Landing Page Dark](screenshots/landing-dark.png)

### 2. Landing Page — Arabic RTL Mode
![Landing Page RTL](screenshots/landing-rtl.png)

### 3. E-Store (`store.html`) — Grid & List Views
![E-Store Grid View](screenshots/store-grid.png)
![E-Store List View](screenshots/store-list.png)

### 4. E-Store — Product Details & Cart Modals
![Product Details Modal](screenshots/store-product-modal.png)
![Shopping Cart Modal](screenshots/store-cart-modal.png)

### 5. Legal Page (`legal.html`) — Tabs & RTL
![Legal Privacy Policy](screenshots/legal-privacy.png)
![Legal Terms RTL](screenshots/legal-terms-rtl.png)

### 6. Responsive Views (375px / 768px / 1280px)
![Mobile 375px](screenshots/responsive-375.png)
![Tablet 768px](screenshots/responsive-768.png)
![Desktop 1280px](screenshots/responsive-1280.png)

### 7. Browser DevTools — Network Tab (Products & Categories fetched once)
![DevTools Network Tab](screenshots/devtools-network.png)

### 8. Browser DevTools — Console Logs (No Errors)
![DevTools Console Logs](screenshots/devtools-console.png)

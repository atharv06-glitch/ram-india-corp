# Ram India Corp (RIC) — Website

Static-first React + Vite + Tailwind CSS v4 landing page for **Ram India Corp**, pre-rendered at build time with `vite-react-ssg` for SEO and ready to upload to Hostinger `public_html`.

---

## 1. Setup & Local Development

### Prerequisites
- Node.js 20+ and npm

### Install & Run
```powershell
npm install
copy .env.example .env
npm run dev
```
Open `http://localhost:5173`.

### Environment Variables (`.env`)
- `VITE_FORM_MODE=web3forms` (`web3forms` or `php`)
- `VITE_WEB3FORMS_KEY=...` (public Web3Forms access key when `VITE_FORM_MODE=web3forms`)
- `VITE_PHP_ENDPOINT=/server/enquiry.php` (used when `VITE_FORM_MODE=php`)

---

## 2. Production Build & Deploy to Hostinger (`public_html`)

```powershell
npm run build
```
This runs `vite-react-ssg build` and outputs the static site to `dist/`.

### Uploading to Hostinger
1. Upload the entire contents of `dist/` (including `dist/.htaccess`, `assets/`, `images/`, `fonts/`, `robots.txt`, `sitemap.xml`, and the pre-rendered `.html` files) into `public_html/`.
2. **If using PHP form mode (`VITE_FORM_MODE=php`)**:
   - Copy `server/enquiry.php` into `public_html/server/enquiry.php`.
   - The script automatically creates `../ric-leads/enquiries.csv` **outside** `public_html` so lead CSV data is never publicly accessible.
3. **Apache `.htaccess` & Pre-rendering note**:
   - `public/.htaccess` forces HTTPS, sets 1-year immutable cache headers for fingerprinted JS/CSS/fonts/images/videos, serves pre-rendered `.html` files (e.g. `/about` -> `/about.html`), and falls back to `/index.html` for any future client-side routes.

---

## 3. How to Add a New Page

1. Create your page component in `src/pages/` (e.g. `src/pages/About.jsx`), reusing `Header`, `Footer`, `Container`, `Section`, and `SectionHeading`.
2. Open `src/App.jsx` and replace the route's `element` in `routes`:
   ```js
   { path: '/about', element: <About /> },
   ```
3. Run `npm run build` — `vite-react-ssg` will automatically pre-render `/about.html`.
4. Add the URL to `public/sitemap.xml`.

---

## 4. How to Edit Content (`src/data/`)

All website copy, navigation, projects, and team details live in `src/data/` (not hard-coded in JSX):
- `src/data/site.js` — Phone, email, address, WhatsApp URL, social links, disclaimer, copyright
- `src/data/nav.js` — Header navigation and footer link columns
- `src/data/stats.js` — 4 headline counters (`30+`, `15+`, `11,000+`, `27 Mn+`)
- `src/data/projects.js` — Featured project (Palm Drive), ongoing/commercial project table, completed projects carousel, enquiry dropdown & configuration chips
- `src/data/promises.js` — "Five Promises" accordion items and tag row
- `src/data/timeline.js` — 1990–2023 journey milestones and 3 highlight stat cards
- `src/data/team.js` — Leadership quote, Founder & Chairman, Managing Directors

---

## 5. How to Enable the Turtle Mascot Video

The `<MascotPanel />` component (`src/components/ui/MascotPanel.jsx`) is already wired for the animated turtle walk-in:
1. Drop your two silent video files (3–5 seconds, ending on the arms-crossed pose) into `public/videos/`:
   - `public/videos/turtle-walk.webm`
   - `public/videos/turtle-walk.mp4` (required fallback)
2. No code change is needed. When the Philosophy section is ~40% visible, the video loads (`preload="none"`), plays **once**, and holds the final frame. If files are missing or `prefers-reduced-motion` is enabled, it gracefully displays `/images/turtle-mascot.webp`.

---

## 6. Placeholders to Replace & Known Design Notes

### Missing MahaRERA Numbers & QR Codes
In development mode (`npm run dev`), project cards and rows display `MahaRERA No.: to be added` wherever `reraNumber` is empty. Update `reraNumber` and `qrImage` in `src/data/projects.js` for:
- `Palm Drive` (`featuredProject`)
- `Swastika` (`projectList[0]`)
- `Swastika Commercial` (`projectList[1]`)
- `Green Hive Plus — Phursungi` (`projectList[2]`)
- `Green Hive Plus — Pune` (`projectList[3]`)
- Completed projects in `completedProjects` (`Unnati Heritage`, `Life Park`, `Green Divine`, `Mayur Vatika`, `Heritage+`, etc.)

### Environment / External Placeholders
- `.env`: Set `VITE_WEB3FORMS_KEY` (or switch `VITE_FORM_MODE=php`).
- `src/data/site.js`: Update `socials` URLs (`facebook`, `instagram`, `linkedin`) with the official Ram India Corp profile links.
- `index.html` & `public/sitemap.xml`: Confirm canonical domain (`https://ramindiacorp.com/`).

### Known Issues Preserved from the Design PDF
- **Duplicate Project Row**: "Green Hive Plus" appears twice in the projects list (rows `04` Phursungi, Pune and `05` Pune).
- **Timeline / Stats Copy**: The hero states "three decades of experience" alongside "REAL ESTATE SINCE 2006", and the stats row lists `27 Mn+ sq. ft. developed`.
- **Heritage+ Card**: The Heritage+ completed-project card has no photograph and renders as a solid blue logo block.
- **Views That Breathe Image**: The skyline image in Section 05 ("Views that breathe") is representational stock imagery and does not depict Pune.

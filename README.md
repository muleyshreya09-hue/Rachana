# RACHNA Website (frontend demo)

A responsive, multi-page demo of the RACHNA fashion platform. Plain **HTML, CSS and JavaScript**, so there is nothing to install or compile.
All data (products, tailors, orders, tracking, partners) is **sample data**. There is no backend, login, payment, delivery or AI.

## React/Vite migration workspace

The original site remains preserved in this folder. A React + Vite migration
workspace is available in `frontend/`; the Home page and shared navigation are
native React, while the other routes currently use compatibility frames to
preserve their design and demo interactions during incremental conversion.

```bash
cd frontend
npm install
npm run dev
```

## Run it in VS Code

**Option 1: Live Server (easiest)**
1. Open the `rachna-website` folder in VS Code (File > Open Folder).
2. Install the **Live Server** extension (VS Code will suggest it).
3. Right-click `index.html` and choose **Open with Live Server**.

**Option 2: Node (no install needed beyond Node.js)**
```bash
npm start
```
Then open http://localhost:5500

**Option 3: Python**
```bash
python -m http.server 5500
```
Then open http://localhost:5500

Always open `index.html` (the shell). Opening a file inside `pages/` on its own will show that page without the cross-page links working.

## How it is organised

```
rachna-website/
  index.html            Shell: routes between pages, global search, shared wishlist + bag store
  pages/
    home.html           Home (the only page with photographs)
    create.html         Create Your Outfit
    fabrics.html        Fabric Marketplace
    rewear.html         Rewear & Reuse
    tailor.html         Find a Tailor
    delivery.html       RACHNA Delivery
    account.html        My Account (customer dashboard)
    partner.html        Become a Partner + partner dashboard
    about.html          About
    contact.html        Contact Us
    faq.html            FAQ & Help Centre
    wishlist.html       Wishlist & Shopping Bag
  assets/
    base.css            Shared styles: palette, navbar, footer, buttons
    common.js           Shared navbar, menu and modal behaviour
    bridge.js / .css    Connects each page to the shell (links, icon counts, shared store)
    logo.jpg            RACHNA logo
    images/             Home page photographs
```

Each page lives in its own file and is shown inside `index.html`. Links between pages use `href="#/route"`
(for example `#/fabrics`); `assets/bridge.js` catches them and asks the shell to switch pages.

Routes: `home, create, fabrics, rewear, tailor, delivery, account, partner, about, contact, faq, wishlist, bag`.

## Common edits

- **Colours:** the CSS variables at the top of `assets/base.css` (`--ivory`, `--forest`, `--sage`, `--rose`, `--terra`, `--beige`, `--ink`).
- **Logo / photos:** replace files in `assets/` (keep the same file names).
- **Sample data:** each page's `<script>` has clearly labelled arrays (for example `PRODUCTS`, `TAILORS`, `FAQ`, `ITEMS`, `DATA`). Replace them with real data later.
- **Contact details and social links:** `pages/contact.html`, the `SOCIAL` list and the `[add email address here]` placeholders.
- **Search index:** the `IDX` array in `index.html`.
- **Shared wishlist and bag:** the Fabric Marketplace, Rewear & Reuse and Wishlist & Bag pages sync through the shell
  (see `ADAPT` code at the bottom of `fabrics.html`, `rewear.html`, and `save()` in `wishlist.html`). It is saved in the browser's localStorage under `rachna-preview-store-v1`.
- **No pictures except Home:** other pages use colour bars and text. Photo areas were removed with the `<style id="no-pictures">` block in each page.

## Notes

- This is not a React/Vite project. If you want it converted to React components with React Router, it can be done as a next step.
- Forms validate on the frontend and show demo confirmations. Nothing is sent anywhere.
- Google Fonts (Cormorant Garamond, DM Sans) load from the internet; offline, the browser uses fallback fonts.

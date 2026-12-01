# Cortec® Middle East — E-commerce Website

Online store for **Cortec® Middle East** (Jebel Ali Free Zone, Dubai). Static HTML/CSS/JS with no build step. The layout is modelled on the Framer **Commerce** template (https://commerce.framer.media/). Product data and images come from https://cortec-me.com and https://www.cortecvci.com.

## Brand

Built to the **Cortec Middle East – Phase 1** brand guidelines (The Brand Company, 2026):
- Logo: `assets/images/brand/` (`logo.svg` for light backgrounds, `logo-white.svg` for dark, `mark.svg` for the two-arrow "O", and `favicon.svg`)
- Colours: Cortec Green `#009E58` · Core Charcoal `#2B2B2B` · Ash Gray `#D8D8D8`
- Type: Zalando Sans Expanded (headlines) · Montserrat (body) · Verdana fallback
- Messages: "Preserve to Perform", "Keeping Performance Possible", "Your Asset Protection Partner"
- The brand layer is `assets/css/brand.css`, loaded last on every page.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: hero slideshow, client logos, Most Popular, categories, Who We Are, industry collections, VpCI®/MCI®/CorroLogic® showcase, EcoLine® ELP sample, features, certifications, applications |
| `shop.html` | Full catalogue (52 products) with category and industry filters, search, sort and an eco-only filter. Supports `?cat=`, `?ind=` and `?q=` |
| `product.html?id=…` | Product page: gallery, pack sizes, quantity, add to cart, quote request, details |
| `industries.html` | Oil & Gas, Construction, Manufacturing, Power & Water, Aviation, Mothballing |
| `about.html` | The Cortec® story, figures, client logo wall |
| `contact.html` | Quote, sample, datasheet and webinar request form. Supports `?subject=` |
| `checkout.html` | Checkout with contact, delivery, TRN/PO and payment method (demo only) |

```
cortec/
├── index.html  shop.html  product.html  industries.html  about.html  contact.html  checkout.html
├── assets/
│   ├── css/style.css        # all styles
│   ├── js/data.js           # products, categories, industries, image paths  ← edit this
│   ├── js/main.js           # header/footer, cart, product cards, helpers
│   └── images/              # local image copies (see below)
└── scripts/download-images.sh
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Images

All images come from cortec-me.com: logos, hero slider, parallax backgrounds, category photos, industry banners, the EcoLine® ELP shot, VpCI®/MCI®/CorroLogic® graphics and the 28 client logos. By default they load straight from cortec-me.com. To host them yourself:

```bash
bash scripts/download-images.sh
# then in assets/js/data.js:  const IMG_BASE = "local";
```

The **landing-page hero slides** are new free photos from Unsplash (Unsplash License, free for commercial use), set in `HERO_SLIDES` in `data.js`. They always load from images.unsplash.com.

cortec-me.com doesn't publish an individual photo for each product, so product cards use their category photo with the product name overlaid. To add real product shots, put them in `assets/images/` and update `productImage()` in `data.js`.

## ⚠️ Replace before going live

- **Prices**: every price in `data.js` is a **sample** (AED, excl. VAT). Use your real price list, or set `price: null` to show "Request a quote".
- **Pack sizes**: these are illustrative. Check them against your datasheets.
- **Delivery terms**: the "free over AED 1,500" banner (in `main.js`) and the AED 75 delivery fee (in `checkout.html`) are placeholders.
- **Checkout**: this is a demo only. Connect a UAE payment gateway such as Stripe, Telr, Network International or PayTabs, or move the catalogue to Shopify or WooCommerce.
- **Contact form**: it opens the visitor's email app. Point it at Formspree or your own backend.
- **Arabic**: the "عربي" link goes to cortec-me.com/ar/. An RTL version of this store isn't built yet.

## Deploy

This is a static site, so any static host works: GitHub Pages (Settings → Pages → deploy from `main`), Netlify or Vercel.

© Cortec® Middle East. Cortec®, VpCI®, MCI®, EcoLine®, MilCorr®, CorroLogic® and related marks are registered trademarks of Cortec® Corporation.

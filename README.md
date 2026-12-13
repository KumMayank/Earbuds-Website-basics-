# SONIQ Air Pro — Interactive 3D Wireless Earbuds Ecommerce Experience

A premium, interactive 3D wireless earbuds ecommerce storefront built with React, Vite, Three.js, React Three Fiber, Drei, Tailwind CSS, Framer Motion, React Router DOM, and Lucide React.

## Key Features

- **Custom Procedural 3D Hardware**:
  - **Charging Case (`ChargingCase.jsx`)**: Smooth pebble-shaped lower body and upper lid connected via a rear barrel hinge pivot, recessed sculpted earbud storage wells, gold-plated pogo charging pins, illuminated front LED indicator, recessed bottom USB-C charging port, and subtle `SONIQ` branding.
  - **Wireless Earbuds (`EarbudModel.jsx`)**: Separate left and right ergonomic in-ear shells with contoured touch stems, custom `LatheGeometry` soft silicone ear tips, fine perforated dark speaker grilles, dual microphone openings, metallic charging contacts, and `L`/`R` markings.
- **Interactive 3D Controls**:
  - Drag to rotate, scroll/pinch to zoom, toggle auto-rotation, and reset camera view.
  - Open/close the case lid smoothly around its rear hinge pivot.
  - Remove and inspect the left or right earbud individually (or click directly on earbuds in 3D), and insert both earbuds back into their charging slots with collision-free animation sequencing.
  - Inspect 6 interactive hardware hotspots (`Silicone Tips`, `Speaker Grille`, `Charging Contacts`, `USB-C Port`, `LED Indicator`, `Case Hinge`).
  - Switch between three studio lighting environments (`Studio White`, `Soft Mint`, `Dark Studio`).
- **Live Color Finishes (Zero Scene Reload)**:
  - Smoothly interpolates 3D materials, dynamic SVG thumbnails, and color labels between **Cloud White**, **Mint Green**, and **Midnight Gray**.
- **Ecommerce Demo Features**:
  - Configurable demo product details, pricing, rating, technical specs, and fictional sample customer reviews clearly labeled as demo content.
  - Persistent demo Cart & Wishlist backed by `localStorage`, slide-over Cart Drawer, dedicated `/cart` page, and responsive mobile sticky Add-to-Cart bar.
  - WebGL availability detection + ErrorBoundary studio vector fallback.

## Local Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Production Build

```bash
npm run build
```

This creates the optimized production bundle inside the `dist/` folder, including `.htaccess` copied automatically from `public/.htaccess`.

You can preview the production bundle locally with:

```bash
npm run preview
```

## Deploying to Hostinger Shared Hosting

1. Run `npm run build` locally to generate the `dist/` directory.
2. Log into your Hostinger hPanel and open **File Manager** (or connect via FTP/SFTP).
3. Navigate to `public_html/` for your domain (make sure hidden files are visible).
4. Upload **all contents inside `dist/`** (including `index.html`, the `assets/` folder, and `.htaccess`) directly into `public_html/`.
5. Verify that `.htaccess` is present in `public_html/` so React Router routes such as `/product` and `/cart` fall back cleanly to `index.html`.
6. Open your domain over HTTPS and test the 3D viewer, color variants, cart drawer, and mobile layout.

## Project Structure

```text
public/
  .htaccess
src/
  assets/lifestyle/
  components/
    three/
      ChargingCase.jsx
      EarbudModel.jsx
      ProductFallback.jsx
      ProductViewer.jsx
      proceduralTextures.js
    CartDrawer.jsx
    ColorSelector.jsx
    FAQ.jsx
    Footer.jsx
    Header.jsx
    ProductControls.jsx
    ProductGallery.jsx
    ProductHighlights.jsx
    ProductInfo.jsx
    ProductSpecifications.jsx
    Reviews.jsx
  data/
    productData.js
    reviews.js
  hooks/
    useCart.js
  pages/
    CartPage.jsx
    Home.jsx
    ProductPage.jsx
  App.jsx
  index.css
  main.jsx
```

# ARS Green static website

Complete 8-page Tailwind CSS website based on the supplied ARS website specification.

## Pages
- index.html
- about.html
- products.html
- grades.html
- manufacturing.html
- sustainability.html
- investors.html
- contact.html

## Structure
Each page has its own CSS and JavaScript file in `assets/css` and `assets/js`, plus shared `common.css` / `common.js`. Tailwind is loaded via CDN.

## Before production go-live
1. Replace the temporary ARS text lockup with the company-supplied official on-dark/on-light SVG or PNG logos and favicon.
2. Add the three supplied certificate PDFs and replace placeholder `href="#"` links on About.
3. Confirm director titles for Sanjeev Malhotra and Sarthak Malhotra.
4. Confirm the 7 triangle-flagged values in the extended alloy table.
5. Add 10–15 real daylight photos of the Palwal plant. No stock/foreign facility imagery should be used.
6. Decide whether investor correspondence email changes from `docs@arsllpindia.com` to an `arsgreen.com` mailbox.
7. If not deploying to Netlify, connect the Contact form to Formspree or a server-side handler.

## Local preview
Run with VS Code Live Server, or from this folder: `python -m http.server 8000` and open http://localhost:8000.


## Temporary free imagery
The current visual build uses free-to-use imagery from Unsplash and Pexels as temporary corporate/industry visuals. Replace manufacturing imagery with the company's real Palwal plant photography before final production, as required by the website specification.

- Unsplash: Salvador Escalante — aluminium/manufacturing conveyor (Unsplash License)
- Unsplash: Jimmy Nilsson Masth — industrial metal fabrication (Unsplash License)
- Pexels: Willians Huerta — industrial metal recycling facility (Pexels free-use license)

# Digital Marketing Hub (DMH)

Single-page portfolio website for **Digital Marketing Hub** — SEO, Google Ads Management & Web Development.
Tagline: *Smart Strategies. Measurable Growth.*
Hosted free on GitHub Pages. One page only: all sections live in `index.html`.

## Structure
```
index.html            — the entire website (one page)
css/style.css         — all styles
js/script.js          — nav, filters, lightbox, FAQ, back-to-top
assets/logo/          — DMH logo (SVG)
assets/images/        — hero + social sharing images
assets/images/seo/            — SEO portfolio screenshots go here
assets/images/google-ads/     — Google Ads portfolio screenshots go here
assets/images/web-development/— Web project screenshots go here
assets/icons/         — extra icons if needed
favicon.svg  sitemap.xml  robots.txt  .nojekyll
```

## How to update things

### 1. Logo
Replace `assets/logo/dmh-logo.svg` with your new logo file (keep the same filename, or update the two `<img src="assets/logo/dmh-logo.svg">` references in `index.html` — header and footer). Favicon: replace `favicon.svg`.

### 2. Email & phone
Search `index.html` for `hello@example.com` and `+1 (202) 555-0148` and replace every occurrence (contact card, footer, and the JSON-LD block in `<head>` — also update `+1-202-555-0148` there). Remove the "(temporary placeholder)" notes. Then enable the WhatsApp/Email buttons in the Contact section by replacing the disabled `<button>` elements with links, e.g. `<a class="btn btn-white" href="https://wa.me/1XXXXXXXXXX">WhatsApp</a>` and `<a class="btn btn-white" href="mailto:you@example.com">Email Us</a>`.

### 3. Social media links
In the Contact section and footer, replace each placeholder `<span title="...">` inside `.socials` with a link, e.g. `<a href="https://www.linkedin.com/company/..." aria-label="Digital Marketing Hub on LinkedIn">in</a>` (style links like the spans, or reuse the same circle style).

### 4. Final URL (canonical / OG / sitemap)
After deployment, replace `umarfqrooqseo` in: `index.html` (canonical, og:url, og:image, twitter:image, JSON-LD url/image/logo), `sitemap.xml`, and `robots.txt` with your real GitHub username.

### 5. SEO portfolio screenshots
Save real screenshots (WebP/PNG/JPG, descriptive names like `seo-client-search-console-2026.webp`) into `assets/images/seo/`. In `index.html`, find the SEO portfolio cards and change each card's `<img src="...">`, `alt`, `<h3>` title and `<p>` description. Keep the card's `data-category="seo"`. The lightbox updates automatically.

### 6. Google Ads portfolio screenshots
Same process, using `assets/images/google-ads/` and cards with `data-category="ads"`. Never publish screenshots containing client-identifying or sensitive account data without permission.

### 7. Web development projects
Same process, using `assets/images/web-development/` and cards with `data-category="web"`. To add a new project, copy any existing `.portfolio-card` block, change its image/title/description/category.

### 8. Testimonials & achievements
The Testimonials section in `index.html` is hidden (`hidden` attribute, search for `id="testimonials"`). Only activate it with genuine, permission-granted reviews: remove `hidden` and `aria-hidden="true"`, then paste real testimonials using the template comment inside that section. Achievements placeholder: search for `id="achievements"`.

### 9. Contact form
The form is in demonstration mode (it does not send data). To receive enquiries, point it to a form service (e.g. Formspree) by adding their form `action` URL, or replace it with the service's embed code.

### 10. Google Search Console
Add the site in Search Console, paste Google's verification meta tag where marked in `<head>`, and submit `sitemap.xml`.

## Notes
- All portfolio visuals currently included are labelled sample/demonstration images — they are not real client results.
- No rankings, traffic, leads or revenue are guaranteed anywhere on this site, by design.

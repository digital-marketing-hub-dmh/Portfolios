# Digital Marketing Hub (DMH)

> Update 30 Nov 2026: at the owner's request the contact form and the demo portfolio section were removed — this is now a simple landing page for running ads (Hero, About, Services, Why Choose DMH, Process, FAQs, Contact with Call/WhatsApp/Email buttons). The portfolio image folders remain in the repo for future use; the portfolio instructions below apply only if the section is restored.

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
Current contact details (set 30 Nov 2026): email `dmarketinghub468@gmail.com`, phone/WhatsApp `+1 (659) 229-0337`. To change them, search `index.html` for the email, `229-0337`, `16592290337` (used in tel:/wa.me links) and `+1-659-229-0337` (JSON-LD in `<head>`) and replace every occurrence.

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

### 9. Contact (no form)
The contact form was removed on 30 Nov 2026 at the owner's request — the page is a simple landing page for ads. Contact is via the Call, WhatsApp (wa.me/16592290337) and Email buttons in the Contact section.

### 10. Google Search Console
Add the site in Search Console, paste Google's verification meta tag where marked in `<head>`, and submit `sitemap.xml`.

## Notes
- All portfolio visuals currently included are labelled sample/demonstration images — they are not real client results.
- No rankings, traffic, leads or revenue are guaranteed anywhere on this site, by design.

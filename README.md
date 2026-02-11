# Mistr Mousse Website (v2)

Restructured for better user experience with security enhancements.

## Before Going Live Checklist

### 1. Placeholders to Fill In

#### Pricing (4 places)
- **Line 1131:** Custom Cakes - change `Starting at $XX`
- **Line 1141:** French Pastry - change `Starting at $XX`
- **Line 1151:** British Classics - change `Starting at $XX`
- **Line 1161:** Seasonal Specials - currently says "Pricing varies"

Also remove the `<br><span class="placeholder-note">[placeholder]</span>` under each price.

#### Lead Times (1 place)
- **Line 1202:** Change `[X days/weeks] for most items` and `[X weeks] for elaborate cakes`
- **Line 1203:** Remove the `(placeholder - update with actual lead times)` note after updating

#### Email Address (2 places)
- **Line 75:** Schema.org JSON - change `"email": "[PLACEHOLDER]"`
- **Line 1321:** Contact section - change `hello@mistrmousse.com` to real email
- **Line 1322:** Remove the `[placeholder email]` note after updating

#### Phone Number (1 place)
- **Line 74:** Schema.org JSON - change `"telephone": "[PLACEHOLDER]"` or remove the line entirely

#### About Section (2 places)
- **Line 1273-1275:** Replace the `about-image-placeholder` div with an actual image:
  ```html
  <img src="images/baker-photo.jpg" alt="[Name], owner of Mistr Mousse" class="about-image">
  ```
- **Lines 1282-1290:** Replace the entire `about-placeholder-text` div with:
  ```html
  <div class="about-body">
      <p>Your first paragraph - how you got into baking...</p>
      <p>Your second paragraph - your philosophy, what makes you different...</p>
  </div>
  ```

#### Domain URL (6 places) - Update when you know the final URL
- **Line 10:** `<link rel="canonical" href="https://mistrmousse.com">`
- **Line 16:** `<meta property="og:url" content="https://mistrmousse.com">`
- **Line 19:** `<meta property="og:image" content="https://mistrmousse.com/images/og-image.jpg">`
- **Line 30:** `<meta name="twitter:image" content="https://mistrmousse.com/images/og-image.jpg">`
- **Line 73:** Schema.org `"url": "https://mistrmousse.com"`
- **Line 93:** Schema.org `"image": "https://mistrmousse.com/images/og-image.jpg"`

### 2. Images to Create

| Image | Size | Purpose |
|-------|------|---------|
| `og-image.jpg` | 1200x630px | Social media share preview |
| `favicon-16x16.png` | 16x16px | Browser tab icon |
| `favicon-32x32.png` | 32x32px | Browser tab icon |
| `apple-touch-icon.png` | 180x180px | iOS home screen icon |

**Tip:** Use [realfavicongenerator.net](https://realfavicongenerator.net) to generate all favicon sizes from a single image.

### 3. Form Backend (REQUIRED)

The contact form currently shows a placeholder alert. You MUST connect it to a backend service before going live.

**Easy options (no code required):**

1. **Formspree** (free tier: 50 submissions/month)
   - Sign up at [formspree.io](https://formspree.io)
   - Create a form, get your endpoint
   - Change the form action to: `https://formspree.io/f/YOUR_FORM_ID`
   - Remove the `e.preventDefault()` from the submit handler (or modify to use fetch)

2. **Netlify Forms** (free with Netlify hosting)
   - Add `netlify` attribute to the form tag: `<form netlify>`
   - Add a hidden input: `<input type="hidden" name="form-name" value="contact">`
   - Forms appear in Netlify dashboard

3. **Formspark** (free tier: 250 submissions/month)
   - Similar to Formspree
   - [formspark.io](https://formspark.io)

**Update the CSP:** If using a different service than Formspree, update the Content-Security-Policy meta tag to allow your form endpoint.

### 4. Security Headers

See `security-headers-reference.txt` for copy-paste configs for your hosting platform:
- Netlify
- Vercel
- Cloudflare Pages
- Apache
- Nginx

The HTML already has meta tag fallbacks, but server headers are more secure.

---

## File Structure

```
moose-v2/
├── mistr-mousse.html              # Main site (rename to index.html for hosting)
├── 404.html                       # Custom 404 error page
├── robots.txt                     # Search engine crawl rules
├── README.md                      # This file
├── security-headers-reference.txt # Header configs for different hosts
└── images/
    ├── gallery-1.jpg through gallery-6.jpg  # Gallery images (compressed)
    └── (add og-image.jpg and favicons here)
```

---

## Hosting

### Recommended: Netlify (free)
1. Rename `mistr-mousse.html` to `index.html`
2. Go to [netlify.com/drop](https://app.netlify.com/drop)
3. Drag and drop the entire folder
4. Copy the `_headers` content from `security-headers-reference.txt`
5. Add a `_headers` file to your folder and redeploy

### Alternatives
- **Vercel** - vercel.com (use vercel.json for headers)
- **GitHub Pages** - Free, but no custom headers without Cloudflare
- **Cloudflare Pages** - Free, supports `_headers` file

### Custom Domain
- Purchase from Namecheap, Porkbun, Google Domains (~$12/year)
- Point DNS to your host (instructions vary by host)
- Update all URL references in the HTML

---

## Customization

### Colors
Edit CSS custom properties at top of file:
```css
:root {
    --color-gold: #D4AF37;
    --color-cream: #F5E6D3;
    --color-dark: #1A1612;
}
```

### Adding Gallery Images
Copy an existing gallery-item div and update:
- `src` - image path
- `alt` - description for accessibility
- `data-category` - shows on hover
- `data-caption` - shows in lightbox

### Changing Offerings
Edit the offerings-grid section. Each offering-card has:
- Icon (HTML entity or emoji)
- Name
- Description
- Price

---

## Security Features Included

- Content Security Policy (CSP)
- XSS protection headers
- Clickjacking prevention (X-Frame-Options)
- Honeypot spam field
- Form input validation
- Rate limiting on form submissions
- Referrer policy
- MIME type sniffing prevention

---

## Accessibility Features Included

- Skip link for keyboard users (press Tab on page load to see)
- ARIA labels on navigation, gallery, lightbox
- Keyboard navigation for gallery (Tab to focus, Enter/Space to open)
- Focus management (focus returns to gallery after closing lightbox)
- Focus-visible outlines for keyboard users
- Reduced motion support (`prefers-reduced-motion` media query)
- Semantic HTML (`<main>`, `<nav>`, `<footer>`, proper headings)
- Color contrast meets WCAG AA standards

---

## Testing Before Launch

1. [ ] All placeholders filled in
2. [ ] Form submissions working (test with your email)
3. [ ] Images loading correctly
4. [ ] Mobile responsive (test on phone)
5. [ ] Links working (especially Instagram)
6. [ ] Favicon showing in browser tab
7. [ ] Social share preview working (use [opengraph.xyz](https://opengraph.xyz) to test)
8. [ ] Security headers active (use [securityheaders.com](https://securityheaders.com) to test)
9. [ ] Keyboard navigation works (Tab through the page)
10. [ ] 404 page displays for invalid URLs

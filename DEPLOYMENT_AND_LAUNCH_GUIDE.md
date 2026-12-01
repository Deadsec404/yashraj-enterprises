# Yashraj Enterprises — Setup, Deployment & Post-Launch SEO Guide

## 1. Updating Your Business Details & Content (No Layout Edits Needed)
All business information, services, portfolio case studies, clients, testimonials, and gallery items are organized inside `/src/data/`:

- **`/src/data/siteConfig.ts`** — Replace `city`, `phoneDisplay`, `phoneHref`, `whatsappNumber`, `email`, `address`, `hours`, `googleMapsQuery`, `domain`, and `social` links. Updating this file automatically updates the Navbar, Footer, Contact page, WhatsApp CTAs, local SEO keywords, and JSON-LD `LocalBusiness` schema across every page.
- **`/src/data/services.ts`** — Edit descriptions, turnaround times, materials, use cases, or FAQs for all 6 services.
- **`/src/data/projects.ts`** — Replace the 6 sample case studies with your own client installs, results, and before/after photos.
- **`/src/data/clients.ts`** — Replace the 8 sample clients and 6 testimonials with real customer reviews.
- **`/src/data/gallery.ts`** — Add your own compressed WebP/JPG project photographs into `/src/assets/images/` and register them here.
- **`/public/sitemap.xml` & `/public/robots.txt`** — Replace `https://www.yashrajenterprises.com` with your live custom domain.

---

## 2. Deployment Guide (Vercel or Netlify)

### Local Run
```bash
npm install
npm run dev
```

### Deploy to Vercel
1. Push this project to a GitHub repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the detected **Vite** preset (`Build Command: npm run build`, `Output Directory: dist`).
4. Add a `vercel.json` SPA rewrite at the project root so deep links (`/services/led-signboard`, `/portfolio/...`) resolve cleanly:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```
5. Connect your custom domain and enable automatic HTTPS.

### Deploy to Netlify
1. Import the GitHub repository in Netlify.
2. Set `Build command` to `npm run build` and `Publish directory` to `dist`.
3. Add a `/public/_redirects` file with:
   ```text
   /* /index.html 200
   ```

---

## 3. Post-Launch Local SEO Checklist
1. **Replace Sample Photos with Real Workshop & Install Photos**: Compress real daylight/evening signage photos to WebP (< 200 KB each) with descriptive file names like `3d-led-signboard-pune.webp`.
2. **Verify Google Search Console**: Add your domain property via DNS TXT record, then submit `https://yourdomain.com/sitemap.xml` under **Sitemaps**.
3. **Optimize Google Business Profile (GBP)**:
   - Ensure Name, Address, and Phone (**NAP**) match `/src/data/siteConfig.ts` character-for-character.
   - Select primary category **Sign Shop** and secondary categories (**Neon Sign Shop**, **Print Shop**, **Corporate Gift Supplier**).
   - Link your live website URL and add weekly photos of completed LED and acrylic sign installations.
4. **Collect Google Reviews**: Share your direct GBP review link with recent clients immediately after installation and mirror their testimonials in `/src/data/clients.ts`.
5. **Connect Form Delivery**: Wire the Contact form submission handler in `/src/pages/ContactPage.tsx` to Formspree, Web3Forms, Resend, or a serverless endpoint so quote requests arrive directly in your inbox.

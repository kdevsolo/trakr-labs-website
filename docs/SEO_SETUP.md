# Search Console Setup

Complete these steps after deploying the SEO updates to `https://www.trakrlabs.com`.

## Google Search Console

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add property: `https://www.trakrlabs.com`
3. Verify ownership using one of:
   - **HTML tag** — copy the verification token into `SEARCH_CONSOLE.googleSiteVerification` in [`src/config/site.js`](../src/config/site.js), redeploy, then confirm in Search Console
   - **DNS TXT record** — add via your domain registrar (no code change needed)
4. Submit sitemap: `https://www.trakrlabs.com/sitemap.xml`
5. Set preferred domain to **www** if prompted
6. Monitor **Pages**, **FAQ rich results**, and **Core Web Vitals** weekly

## Bing Webmaster Tools

1. Go to [Bing Webmaster Tools](https://www.bing.com/webmasters)
2. Add site `https://www.trakrlabs.com`
3. Verify via HTML meta tag — set `SEARCH_CONSOLE.bingSiteVerification` in [`src/config/site.js`](../src/config/site.js) and redeploy
4. Submit sitemap: `https://www.trakrlabs.com/sitemap.xml`

Bing indexing also feeds Microsoft Copilot and other AI search experiences.

## Post-submit checks

- Confirm `/robots.txt` is reachable and lists the sitemap
- Confirm `/llms.txt` is reachable for AI crawlers
- Use [Rich Results Test](https://search.google.com/test/rich-results) on the homepage for FAQ and SoftwareApplication schema
- Use [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) or similar to validate OG tags

## Build note (prerendering)

Production builds run `vite build && node scripts/prerender.mjs`, which uses Puppeteer to bake static HTML for all 13 routes. Vercel build machines support this; if a CI environment lacks Chrome, install Puppeteer’s bundled browser or set `PUPPETEER_EXECUTABLE_PATH` to a system Chrome binary.

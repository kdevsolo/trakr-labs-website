# Off-Site SEO & AI Visibility Checklist

On-site SEO gets Trakr indexed and understood. **AI assistants (ChatGPT, Perplexity, Copilot) recommend products they can verify from multiple authoritative sources.** Use this checklist after deploying the website updates.

## Product listings (use consistent copy from `/llms.txt`)

Create profiles on:

- [Product Hunt](https://www.producthunt.com/)
- [G2](https://www.g2.com/)
- [Capterra](https://www.capterra.com/)
- [AlternativeTo](https://alternativeto.net/)
- [SaaSHub](https://www.saashub.com/)
- [Slant](https://www.slant.co/)

**Use the same product description everywhere:**

> Trakr is a contextual feedback platform for web apps — in-app screen recording, screenshot capture, AI triage, and crash reporting. Free plan available. Setup in 2 minutes with one script tag.

Include canonical URL: `https://www.trakrlabs.com`

## GitHub & developer presence

- Publish a widget starter or SDK repo with README linking to Trakr
- Add `https://www.trakrlabs.com` to repo homepage and package.json where applicable
- Keep GitHub org URL in sync with `SOCIAL.github` in [`src/config/site.js`](../src/config/site.js)

## Content & community

- Publish a "Show HN" post on Hacker News at launch
- Write guest posts on Dev.to or Hashnode (installation guide, contextual feedback best practices)
- Share comparison pages already on the site:
  - `/compare/trakr-vs-markerio`
  - `/compare/trakr-vs-userback`

## Case studies & social proof

- Re-enable testimonials on the homepage when real quotes are available
- Publish customer case studies with named companies (strong E-E-A-T signal)

## Monitor AI visibility

Search periodically for:

- "best contextual feedback tool"
- "in-app bug reporting with screen recording"
- "alternative to Marker.io"

Note which competitors appear and which third-party sources AI tools cite. Prioritize getting Trakr listed on those same sources.

## Referral tracking

Watch Vercel Analytics (and optional GA4/Plausible) for referrers from:

- `chatgpt.com`
- `perplexity.ai`
- `bing.com` / Copilot
- `claude.ai`

Add UTM parameters to external campaign links when sharing on social or directories.

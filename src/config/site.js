// Central place to configure the live product / dashboard destinations.
// Point these at your real auth + app URLs.
export const APP_URL = 'https://app.trakrlabs.com'
export const SIGN_IN_URL = `${APP_URL}/auth/login`
export const GET_STARTED_URL = `${APP_URL}/auth/signup`

export const SITE_URL = 'https://www.trakrlabs.com'

export const SEO_DEFAULTS = {
  title: 'Trakr — Contextual Feedback & In-App Bug Reporting',
  description:
    'Capture in-app screen recordings and screenshots, triage feedback with AI, and resolve bugs faster. Free plan available — setup in 2 minutes with one script tag.',
  ogImage: `${SITE_URL}/og-image.png`,
}

export const CONTACT = {
  privacy: 'privacy@trakrlabs.com',
  legal: 'legal@trakrlabs.com',
}

export const SOCIAL = {
  github: 'https://github.com/kdevsolo',
  twitter: 'https://x.com/keshav__dev',
  linkedin: 'https://www.linkedin.com/in/keshav--saini/',
}

// Embed URL for the product demo video (e.g. a YouTube/Vimeo embed link).
// Leave empty to show the poster + play button without an embedded player.
export const DEMO_VIDEO_URL = ''

export const BRAND = {
  name: 'Trakr',
  company: 'Trakr Labs',
}

// Google Search Console / Bing verification tokens (set after claiming the property).
export const SEARCH_CONSOLE = {
  googleSiteVerification: '',
  bingSiteVerification: '',
}

import { SEO_DEFAULTS } from '../config/site.js'

export const seoPages = {
  home: {
    title: SEO_DEFAULTS.title,
    heading: 'Build better products with Contextual Feedback',
    description: SEO_DEFAULTS.description,
    path: '/',
  },
  privacy: {
    title: 'Privacy Policy — Trakr Labs',
    heading: 'Trakr Labs Privacy Policy',
    description:
      'How Trakr Labs collects, uses, stores, and protects your data. Privacy-first feedback platform with DPA available at signup.',
    path: '/privacy',
  },
  terms: {
    title: 'Terms of Service — Trakr Labs',
    heading: 'Trakr Labs Terms of Service',
    description:
      'Terms governing your use of Trakr Labs contextual feedback platform, widgets, dashboards, and related services.',
    path: '/terms',
  },
  pricing: {
    title: 'Pricing — Trakr Contextual Feedback',
    heading: 'Simple pricing for teams of every size',
    description:
      'Free plan with crash reporting and unlimited feedback submissions. Pro at $25/mo and Power at $45/mo per org for teams, roles, and org-wide AI insights.',
    path: '/pricing',
  },
  about: {
    title: 'About Trakr Labs — Contextual Feedback from India',
    heading: 'About Trakr Labs',
    description:
      'Trakr Labs builds contextual feedback tools for modern product teams. Proudly building from India, for the world.',
    path: '/about',
  },
  gettingStarted: {
    title: 'Getting Started — Install the Trakr Feedback Widget',
    heading: 'Getting started with Trakr',
    description:
      'Add Trakr to any web app in minutes with a single script tag. Generate an access key, embed the widget, and start collecting contextual feedback.',
    path: '/docs/getting-started',
  },
  screenRecording: {
    title: 'In-App Screen Recording Bug Reports — Trakr',
    heading: 'In-app screen recording for bug reports',
    description:
      'Let users record their screen inside your app to report bugs with full context. No extensions required — one script tag setup.',
    path: '/features/screen-recording',
  },
  aiTriage: {
    title: 'AI Bug Triage & Feedback Analysis — Trakr',
    heading: 'AI-powered bug triage and feedback analysis',
    description:
      'Automatically categorize, prioritize, and analyze user feedback with AI. Sentiment detection, urgency scoring, and fix suggestions.',
    path: '/features/ai-triage',
  },
  crashReporting: {
    title: 'Web App Crash Reporting — Trakr',
    heading: 'Web app crash reporting built in',
    description:
      'Automatic crash event capture for web apps. 100 events/mo on Free, unlimited on Pro — paired with contextual feedback in one platform.',
    path: '/features/crash-reporting',
  },
  startups: {
    title: 'Bug Reporting for Startups — Trakr',
    heading: 'Bug reporting built for startups and indie hackers',
    description:
      'Ship fast and learn faster with free contextual feedback, crash reporting, and a 2-minute setup built for startups and indie hackers.',
    path: '/use-cases/startups',
  },
  githubIntegration: {
    title: 'GitHub Bug Reporting Integration — Trakr',
    heading: 'GitHub bug reporting integration',
    description:
      'Link GitHub repos to Trakr projects and route triaged feedback into your development workflow. Unlimited GitHub PR creation on Pro and Power plans.',
    path: '/integrations/github',
  },
  vsMarkerio: {
    title: 'Trakr vs Marker.io — In-App Feedback Comparison',
    heading: 'Trakr vs Marker.io',
    description:
      'Compare Trakr and Marker.io for in-app bug reporting, screen recordings, AI triage, crash reporting, and pricing for SaaS teams.',
    path: '/compare/trakr-vs-markerio',
  },
  vsUserback: {
    title: 'Trakr vs Userback — Contextual Feedback Comparison',
    heading: 'Trakr vs Userback',
    description:
      'Compare Trakr and Userback for in-app feedback widgets, screen capture, AI triage, crash reporting, and team workflows.',
    path: '/compare/trakr-vs-userback',
  },
}

export const PRERENDER_ROUTES = Object.values(seoPages).map((page) => page.path)

export function getSeoForPath(pathname) {
  const normalized =
    !pathname || pathname === '/' ? '/' : pathname.replace(/\/$/, '') || '/'
  return Object.values(seoPages).find((page) => page.path === normalized) ?? seoPages.home
}

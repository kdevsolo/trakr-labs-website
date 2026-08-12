import { SEO_DEFAULTS } from '../config/site.js'

export const seoPages = {
  home: {
    title: SEO_DEFAULTS.title,
    heading: 'AI-native software development agency',
    description: SEO_DEFAULTS.description,
    path: '/',
  },
  privacy: {
    title: 'Privacy Policy — Trakr Labs',
    heading: 'Trakr Labs Privacy Policy',
    description:
      'How Trakr Labs collects, uses, stores, and protects your data while delivering AI-native software development services.',
    path: '/privacy',
  },
  terms: {
    title: 'Terms of Service — Trakr Labs',
    heading: 'Trakr Labs Terms of Service',
    description:
      'Terms governing your use of Trakr Labs services, deliverables, and related AI software development engagements.',
    path: '/terms',
  },
  about: {
    title: 'About Trakr Labs — AI-Native Development Agency',
    heading: 'About Trakr Labs',
    description:
      'Trakr Labs is an AI-native software development agency helping teams design and ship production-grade AI products.',
    path: '/about',
  },
  services: {
    title: 'AI Engineering Services — Trakr Labs',
    heading: 'AI Engineering Services',
    description:
      'Explore Trakr Labs AI engineering services including strategy, rapid prototyping, production AI systems, and workflow automation.',
    path: '/services',
  },
  caseStudies: {
    title: 'AI Product Case Studies — Trakr Labs',
    heading: 'Case Studies',
    description:
      'See how Trakr Labs helps teams achieve measurable outcomes with AI-native product development and workflow automation.',
    path: '/case-studies',
  },
  contact: {
    title: 'Contact Trakr Labs — Start an AI Project',
    heading: 'Contact Trakr Labs',
    description:
      'Get in touch with Trakr Labs to discuss your AI initiative, constraints, and delivery goals.',
    path: '/contact',
  },
}

export const PRERENDER_ROUTES = Object.values(seoPages).map((page) => page.path)

export function getSeoForPath(pathname) {
  const normalized =
    !pathname || pathname === '/' ? '/' : pathname.replace(/\/$/, '') || '/'
  return Object.values(seoPages).find((page) => page.path === normalized) ?? seoPages.home
}

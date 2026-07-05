import { Helmet } from 'react-helmet-async'
import { SITE_URL, SEO_DEFAULTS, BRAND, CONTACT, SOCIAL, GET_STARTED_URL } from '../../config/site'
import { faqs } from '../../data/faqs'
import { pricing } from '../../data/pricing'

function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND.company,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    email: CONTACT.privacy,
    sameAs: [SOCIAL.github, SOCIAL.twitter, SOCIAL.linkedin].filter(Boolean),
  }
}

function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BRAND.name,
    url: SITE_URL,
    description: SEO_DEFAULTS.description,
    publisher: {
      '@type': 'Organization',
      name: BRAND.company,
    },
  }
}

function buildSoftwareApplicationSchema() {
  const freePlan = pricing.find((tier) => tier.name === 'Free')
  const proPlan = pricing.find((tier) => tier.name === 'Pro')

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: BRAND.name,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    url: SITE_URL,
    description: SEO_DEFAULTS.description,
    offers: [
      {
        '@type': 'Offer',
        name: freePlan.name,
        price: '0',
        priceCurrency: 'USD',
        description: freePlan.description,
        url: GET_STARTED_URL,
      },
      {
        '@type': 'Offer',
        name: proPlan.name,
        price: '20',
        priceCurrency: 'USD',
        description: proPlan.description,
        url: GET_STARTED_URL,
      },
    ],
    featureList: [
      'In-app screen recording',
      'Screenshot bug reports',
      'AI feedback triage',
      'Crash reporting',
      'GitHub integration',
      'Kanban issue tracking',
    ],
  }
}

function buildFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a,
      },
    })),
  }
}

function buildArticleSchema({ title, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: `${SITE_URL}${path}`,
    author: {
      '@type': 'Organization',
      name: BRAND.company,
    },
    publisher: {
      '@type': 'Organization',
      name: BRAND.company,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/favicon.svg`,
      },
    },
  }
}

export function HomeStructuredData() {
  const schemas = [
    buildOrganizationSchema(),
    buildWebSiteSchema(),
    buildSoftwareApplicationSchema(),
    buildFaqSchema(),
  ]

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schemas)}</script>
    </Helmet>
  )
}

export function ArticleStructuredData({ title, description, path }) {
  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(buildArticleSchema({ title, description, path }))}
      </script>
    </Helmet>
  )
}

import { Helmet } from 'react-helmet-async'
import { SITE_URL, SEO_DEFAULTS, BRAND, CONTACT, SOCIAL, PRIMARY_CTA_URL } from '../../config/site'
import { faqs } from '../../data/faqs'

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

function buildProfessionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: BRAND.company,
    url: SITE_URL,
    description: SEO_DEFAULTS.description,
    areaServed: 'Worldwide',
    serviceType: [
      'AI-native software development',
      'Custom AI agent systems',
      'RAG implementation',
      'AI workflow automation',
      'LLMOps and reliability engineering',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: CONTACT.hello,
      url: `${SITE_URL}${PRIMARY_CTA_URL}`,
    },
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
    buildProfessionalServiceSchema(),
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

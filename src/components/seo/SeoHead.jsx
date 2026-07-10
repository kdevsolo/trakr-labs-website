import { Helmet } from 'react-helmet-async'
import { SITE_URL, SEO_DEFAULTS, BRAND, SEARCH_CONSOLE, SOCIAL } from '../../config/site'

const TWITTER_HANDLE = SOCIAL.twitter?.replace(/https?:\/\/(x|twitter)\.com\//, '@') ?? ''

export default function SeoHead({
  title = SEO_DEFAULTS.title,
  description = SEO_DEFAULTS.description,
  path = '/',
  ogType = 'website',
  noindex = false,
}) {
  const canonicalUrl =
    path === '/' || path === '' ? `${SITE_URL}/` : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {path === '/' && (
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs" />
      )}
      <meta name="robots" content={noindex ? 'noindex,nofollow' : 'index,follow'} />
      {SEARCH_CONSOLE.googleSiteVerification && (
        <meta name="google-site-verification" content={SEARCH_CONSOLE.googleSiteVerification} />
      )}
      {SEARCH_CONSOLE.bingSiteVerification && (
        <meta name="msvalidate.01" content={SEARCH_CONSOLE.bingSiteVerification} />
      )}

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={SEO_DEFAULTS.ogImage} />
      <meta property="og:image:alt" content={`${BRAND.name} — contextual in-app feedback and bug reporting`} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={BRAND.name} />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      {TWITTER_HANDLE && <meta name="twitter:site" content={TWITTER_HANDLE} />}
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SEO_DEFAULTS.ogImage} />
    </Helmet>
  )
}

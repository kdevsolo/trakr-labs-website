import SeoHead from '../../components/seo/SeoHead'
import { ArticleStructuredData } from '../../components/seo/StructuredData'
import ContentPage, { ContentSection } from '../../components/layout/ContentPage'
import { seoPages } from '../../data/seoPages'
import { GET_STARTED_URL } from '../../config/site'

export default function GettingStarted() {
  const seo = seoPages.gettingStarted

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path={seo.path} />
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <ContentPage
        eyebrow="Documentation"
        title="Getting started with Trakr"
        lead="Trakr is a contextual feedback platform that lets users report bugs with screen recordings and screenshots directly inside your web app. This guide covers installation in about 2 minutes."
      >
        <ContentSection title="What you need">
          <p>A Trakr account and a web app where you can add a script tag. Trakr works with React, Vue, Angular, Next.js, and plain HTML — no framework-specific SDK required.</p>
        </ContentSection>

        <ContentSection title="Step 1 — Create a project">
          <p>
            Sign up at{' '}
            <a href={GET_STARTED_URL} className="font-medium text-brand-600 hover:underline">
              app.trakrlabs.com
            </a>{' '}
            and create a project. Your dashboard will generate a unique access key for the widget.
          </p>
        </ContentSection>

        <ContentSection title="Step 2 — Add the script tag">
          <p>Paste this script into your HTML <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">&lt;head&gt;</code> or before the closing <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">&lt;/body&gt;</code>:</p>
          <pre className="overflow-x-auto rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-800">
            <code>{'<script src="https://cdn.trakrlabs.com/w.js" data-key="YOUR_ACCESS_KEY"></script>'}</code>
          </pre>
          <p>Replace <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">YOUR_ACCESS_KEY</code> with the key from your dashboard. The widget loads asynchronously and will not block your page render.</p>
        </ContentSection>

        <ContentSection title="Step 3 — Start collecting feedback">
          <p>Once the script is live, users will see a feedback widget in your app. They can record their screen, capture screenshots, and submit bug reports with console logs, network calls, and device info attached automatically.</p>
          <p>Reports appear in your Trakr dashboard where your team can triage, assign, and resolve them — with AI-assisted categorization and prioritization on supported plans.</p>
        </ContentSection>

        <ContentSection title="Next steps">
          <ul className="list-disc space-y-2 pl-5">
            <li>Link a GitHub repo to your project for development workflow integration</li>
            <li>Invite team members and assign roles on the Pro plan</li>
            <li>Review crash events alongside user feedback in the dashboard</li>
          </ul>
        </ContentSection>
      </ContentPage>
    </>
  )
}

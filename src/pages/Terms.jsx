import SeoHead from '../components/seo/SeoHead'
import { seoPages } from '../data/seoPages'

export default function Terms() {
  const seo = seoPages.terms

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path={seo.path} />
      <main className="relative px-4 py-24 pt-32">
      <div className="mx-auto max-w-3xl">
        <header className="mb-12">
          <h1 className="font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Trakr Labs Terms of Service
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            <span className="font-medium text-gray-600">Last Updated:</span> June 2026
          </p>
        </header>

        <article className="space-y-12 text-gray-600">
          <section>
            <h2 className="font-display mb-4 text-xl font-semibold text-gray-900">
              Acceptance of Terms
            </h2>
            <div className="space-y-4 leading-relaxed">
              <p>
                By accessing or using Trakr Labs, you agree to be bound by these Terms of
                Service.
              </p>
              <p>If you do not agree to these terms, do not use the service.</p>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">Service Description</h2>
            <div className="space-y-4 leading-relaxed">
              <p>
                Trakr Labs provides software tools that enable businesses to collect, organize,
                analyze, and manage user feedback through embedded widgets and dashboards.
              </p>
              <p>
                We may modify, improve, suspend, or discontinue parts of the service at any time.
              </p>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">
              Account Registration
            </h2>
            <div className="space-y-4 leading-relaxed">
              <p>You are responsible for:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Providing accurate information</li>
                <li>Maintaining account security</li>
                <li>Protecting login credentials</li>
                <li>Activities occurring under your account</li>
              </ul>
              <p>You must be at least 18 years old to create an account.</p>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">
              Customer Responsibilities
            </h2>
            <div className="space-y-4 leading-relaxed">
              <p>Customers are responsible for:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Ensuring lawful use of the platform</li>
                <li>Obtaining any required user consent</li>
                <li>Maintaining compliant privacy disclosures</li>
                <li>Ensuring submitted content does not violate applicable laws</li>
              </ul>
              <p>
                Customers remain responsible for the information collected through their
                implementation of Trakr Labs.
              </p>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">Acceptable Use</h2>
            <div className="space-y-4 leading-relaxed">
              <p>You agree not to:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Upload malicious software</li>
                <li>Attempt unauthorized access</li>
                <li>Interfere with service operation</li>
                <li>Submit unlawful content</li>
                <li>Reverse engineer the platform</li>
                <li>Abuse platform resources</li>
              </ul>
              <p>Violation may result in suspension or termination.</p>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">
              Intellectual Property
            </h2>
            <div className="space-y-4 leading-relaxed">
              <p>
                All software, trademarks, logos, branding, and technology associated with Trakr
                Labs remain the exclusive property of Trakr Labs.
              </p>
              <p>Customers retain ownership of their submitted feedback and content.</p>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">AI Features</h2>
            <div className="space-y-4 leading-relaxed">
              <p>Certain platform features may utilize third-party AI services.</p>
              <p>
                AI-generated results are provided for informational purposes and may contain
                inaccuracies.
              </p>
              <p>
                Customers are responsible for reviewing AI-generated outputs before relying on
                them.
              </p>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">
              Subscription and Payments
            </h2>
            <div className="space-y-4 leading-relaxed">
              <p>
                Paid subscriptions are billed through Paddle, Lemon Squeezy, or other authorized
                payment providers.
              </p>
              <p>Fees are non-refundable unless required by applicable law.</p>
              <p>We reserve the right to modify pricing with reasonable notice.</p>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">Termination</h2>
            <div className="space-y-4 leading-relaxed">
              <p>We may suspend or terminate accounts that:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Violate these Terms</li>
                <li>Abuse platform resources</li>
                <li>Engage in unlawful activities</li>
              </ul>
              <p>Customers may cancel their subscriptions at any time.</p>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">
              Disclaimer of Warranties
            </h2>
            <div className="space-y-4 leading-relaxed">
              <p>
                The service is provided &quot;as is&quot; and &quot;as available.&quot;
              </p>
              <p>
                To the maximum extent permitted by law, Trakr Labs disclaims all warranties,
                express or implied.
              </p>
              <p>We do not guarantee uninterrupted or error-free operation.</p>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">
              Limitation of Liability
            </h2>
            <div className="space-y-4 leading-relaxed">
              <p>
                To the fullest extent permitted by law, Trakr Labs shall not be liable for:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Indirect damages</li>
                <li>Lost profits</li>
                <li>Lost business opportunities</li>
                <li>Data loss</li>
                <li>Consequential damages</li>
              </ul>
              <p>
                Our total liability shall not exceed the amount paid by the customer during the
                preceding 12 months.
              </p>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">Indemnification</h2>
            <div className="space-y-4 leading-relaxed">
              <p>
                You agree to indemnify and hold harmless Trakr Labs from claims arising from:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Your use of the platform</li>
                <li>Your violation of these Terms</li>
                <li>Your violation of applicable laws</li>
              </ul>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">Governing Law</h2>
            <div className="space-y-4 leading-relaxed">
              <p>These Terms shall be governed by and interpreted under the laws of India.</p>
              <p>
                Any disputes shall be subject to the exclusive jurisdiction of courts located in
                Rajasthan, India.
              </p>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">Changes to Terms</h2>
            <div className="space-y-4 leading-relaxed">
              <p>We may update these Terms periodically.</p>
              <p>
                Continued use of the service after changes become effective constitutes
                acceptance of the revised Terms.
              </p>
            </div>
          </section>

          <hr className="border-gray-200" />

          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-gray-900">Contact</h2>
            <div className="space-y-4 leading-relaxed">
              <p>
                <a
                  href="mailto:legal@trakrlabs.com"
                  className="text-brand-300 transition-colors hover:text-brand-400"
                >
                  legal@trakrlabs.com
                </a>
              </p>
              <p>
                Trakr Labs
                <br />
                India
              </p>
            </div>
          </section>
        </article>
      </div>
    </main>
    </>
  )
}

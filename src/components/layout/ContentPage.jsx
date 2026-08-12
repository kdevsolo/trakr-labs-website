import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CALENDLY_URL } from '../../config/site'

export default function ContentPage({ eyebrow, title, lead, children, cta = true }) {
  return (
    <main className="relative px-4 py-24 pt-32">
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-black/30 p-8 backdrop-blur-xl">
        <header className="mb-12">
          {eyebrow && (
            <p className="text-xs font-semibold tracking-wide text-brand-300 uppercase">{eyebrow}</p>
          )}
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            {title}
          </h1>
          {lead && <p className="mt-4 text-lg leading-relaxed text-zinc-300">{lead}</p>}
        </header>

        <article className="space-y-8 text-zinc-300">{children}</article>

        {cta && (
          <div className="mt-12 rounded-2xl border border-white/15 bg-white/5 p-6">
            <p className="font-display text-lg font-semibold text-zinc-100">
              Ready to build your AI roadmap?
            </p>
            <p className="mt-2 text-sm text-zinc-300">
              Book a discovery session and get a practical execution plan tailored to your team.
            </p>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-400"
            >
              Book a call
              <ArrowRight size={16} />
            </a>
            <p className="mt-4 text-sm text-zinc-400">
              Want to explore engagement options?{' '}
              <Link to="/services" className="font-medium text-brand-300 hover:underline">
                View services
              </Link>
            </p>
          </div>
        )}
      </div>
    </main>
  )
}

export function ContentSection({ title, children }) {
  return (
    <section>
      <h2 className="font-display mb-4 text-xl font-semibold text-zinc-100">{title}</h2>
      <div className="space-y-4 leading-relaxed">{children}</div>
    </section>
  )
}

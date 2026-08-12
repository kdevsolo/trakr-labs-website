import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Logo from '../ui/Logo'
import Socials from '../ui/Socials'
import { navLinks } from '../../data/nav'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#05060b] px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1.2fr]">
          <div>
            <Link to="/" aria-label="Trakr Labs home">
              <Logo />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-zinc-400">
              AI-native software development agency helping teams design, build, and scale
              production-ready AI products.
            </p>
            <Socials className="mt-6" />
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">Menu</h4>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.label}>
                  {'to' in l ? (
                    <Link to={l.to} className="text-sm text-zinc-300 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  ) : (
                    <a href={l.href} className="text-sm text-zinc-300 transition-colors hover:text-white">
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">Headquarters</h4>
            <p className="mt-5 text-sm leading-relaxed text-zinc-300">
              India
              <br />
              Remote-first, serving clients worldwide
            </p>
            <p className="mt-6 text-sm leading-relaxed text-zinc-300">
              <a href="mailto:hello@trakrlabs.com" className="transition-colors hover:text-white">
                hello@trakrlabs.com
              </a>
            </p>
          </div>

          <NewsletterForm />
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-zinc-500">© {new Date().getFullYear()} Trakr Labs. All rights reserved.</p>
          <div className="flex items-center gap-5 text-xs text-zinc-500">
            <Link to="/privacy" className="transition-colors hover:text-zinc-200">
              Privacy policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-zinc-200">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function NewsletterForm() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 2400)
    event.target.reset()
  }

  return (
    <div>
      <h4 className="text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">Newsletter</h4>
      <p className="mt-5 max-w-xs text-sm leading-relaxed text-zinc-400">
        Occasional notes on AI product design and delivery, no spam.
      </p>
      <form onSubmit={handleSubmit} className="mt-5 flex max-w-xs items-center gap-2">
        <input
          type="email"
          required
          placeholder="you@company.com"
          className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-500 text-white transition-colors hover:bg-brand-400"
        >
          {sent ? <Check size={16} /> : <ArrowRight size={16} />}
        </button>
      </form>
    </div>
  )
}

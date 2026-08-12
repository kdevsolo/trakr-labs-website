import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, ArrowRight } from 'lucide-react'
import Logo from '../ui/Logo'
import { navLinks } from '../../data/nav'
import { PRIMARY_CTA_URL, SECONDARY_CTA_URL } from '../../config/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 border-b bg-black/35 backdrop-blur-xl transition-shadow duration-300 ${
        scrolled ? 'border-white/15 shadow-[0_12px_30px_-20px_rgba(0,0,0,0.9)]' : 'border-transparent'
      }`}
    >
      <nav className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" aria-label="Trakr Labs home" className="relative z-10 shrink-0">
          <Logo />
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.label}>
              {'to' in l ? (
                <Link
                  to={l.to}
                  className="rounded-lg px-3 py-2 text-sm text-zinc-300 transition-colors hover:text-white"
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  href={l.href}
                  className="rounded-lg px-3 py-2 text-sm text-zinc-300 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="relative z-10 hidden items-center gap-2 md:flex">
          <a
            href={SECONDARY_CTA_URL}
            className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-200 transition-colors hover:bg-white/10"
          >
            Studio
          </a>
          <a
            href={PRIMARY_CTA_URL}
            className="group inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-400"
          >
            Let's talk
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="relative z-10 flex h-9 w-9 items-center justify-center rounded-lg text-zinc-200 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute inset-x-0 top-16 border-b border-white/10 bg-black/90 p-4 shadow-lg md:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((l) => (
                <li key={l.label}>
                  {'to' in l ? (
                    <Link
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 text-sm text-zinc-200 transition-colors hover:bg-white/10"
                    >
                      {l.label}
                    </Link>
                  ) : (
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 text-sm text-zinc-200 transition-colors hover:bg-white/10"
                    >
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
              <li className="mt-2 border-t border-white/10 pt-2">
                <a
                  href={SECONDARY_CTA_URL}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-center text-sm font-semibold text-zinc-200 transition-colors hover:bg-white/10"
                >
                  Studio
                </a>
              </li>
              <li>
                <a
                  href={PRIMARY_CTA_URL}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl bg-brand-500 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-brand-400"
                >
                  Let's talk
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

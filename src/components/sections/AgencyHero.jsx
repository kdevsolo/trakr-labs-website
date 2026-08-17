import { lazy, Suspense, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'
import { PRIMARY_CTA_URL, SECONDARY_CTA_URL } from '../../config/site'
import CanvasErrorBoundary from '../three/CanvasErrorBoundary'

const HeroScene = lazy(() => import('../three/HeroScene'))

function supportsWebGl() {
  if (typeof window === 'undefined') return false
  if (window.navigator.webdriver) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  const canvas = document.createElement('canvas')
  return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
}

function FallbackBackdrop() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-[#111327] via-[#0b0d18] to-[#120f1d]">
      <div className="absolute top-1/4 left-1/5 h-96 w-96 rounded-full bg-brand-400/25 blur-[130px]" />
      <div className="absolute right-1/5 bottom-1/4 h-96 w-96 rounded-full bg-violet-400/25 blur-[130px]" />
      <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-400/15 blur-[130px]" />
    </div>
  )
}

export default function AgencyHero() {
  const [canRender3d] = useState(() => supportsWebGl())

  const stats = useMemo(
    () => [
      { value: '4+', label: 'Products shipped to production' },
      { value: '14 days', label: 'Average concept sprint' },
      { value: '3', label: 'Industries served, fintech, edtech, and healthtech' },
    ],
    [],
  )

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden px-4 pb-16 pt-32 sm:pt-36">
      <div className="absolute inset-0 -z-10">
        {canRender3d ? (
          <CanvasErrorBoundary fallback={<FallbackBackdrop />}>
            <Suspense fallback={<FallbackBackdrop />}>
              <HeroScene />
            </Suspense>
          </CanvasErrorBoundary>
        ) : (
          <FallbackBackdrop />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05060b] via-[#05060b]/55 to-[#05060b]/25" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(5,6,11,0.55),transparent_70%)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase"
        >
          AI-native software studio
        </motion.span>
        <motion.a
          href="#work"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="group hidden items-center gap-2 text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase transition-colors hover:text-zinc-100 sm:flex"
        >
          Scroll down
          <ArrowDown size={13} className="transition-transform group-hover:translate-y-0.5" />
        </motion.a>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold tracking-wide text-brand-300 uppercase backdrop-blur-sm"
        >
          <Sparkles size={13} />
          AI-native studio for software and systems
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="font-display mt-7 text-5xl font-bold tracking-tight text-zinc-100 sm:text-6xl lg:text-7xl"
        >
          You feel the product
          <br className="hidden sm:block" />
          <span className="text-gradient"> before it speaks.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
        >
          We craft AI-native software with cinematic interaction, deep engineering, and model
          reliability from day one, so every release looks premium and performs in production.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={PRIMARY_CTA_URL}
            className="group inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition-transform hover:translate-y-[-1px] hover:bg-brand-400"
          >
            Start a project
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href={SECONDARY_CTA_URL}
            className="inline-flex items-center rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-zinc-200 backdrop-blur-sm transition-colors hover:border-brand-300 hover:text-white"
          >
            Explore studio capabilities
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
        >
          {[
            { label: 'View work', href: '#work' },
            { label: 'Trusted by', href: '#trusted' },
            { label: 'Watch approach', href: '#services' },
          ].map((pill) => (
            <a
              key={pill.label}
              href={pill.href}
              className="rounded-full border border-white/10 px-3.5 py-1.5 text-xs font-medium text-zinc-400 backdrop-blur-sm transition-colors hover:border-white/25 hover:text-zinc-100"
            >
              {pill.label}
            </a>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.38 }}
        className="relative z-10 mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3"
      >
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center backdrop-blur-sm"
          >
            <p className="font-display text-xl font-bold text-zinc-50">{item.value}</p>
            <p className="mt-1 text-xs text-zinc-400">{item.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

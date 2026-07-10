import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, Check, Gift } from 'lucide-react'
import Reveal from '../ui/Reveal'
import DotGridOverlay from '../ui/DotGridOverlay'
import { fadeUp, stagger, viewportOnce } from '../../lib/motion'
import { pricing } from '../../data/pricing'
import { GET_STARTED_URL } from '../../config/site'

const freeTier = pricing.find((t) => t.name === 'Free')

export default function FreePlanPromo() {
  const includedFeatures = freeTier.features.filter((f) => f.included)

  return (
    <section id="start-free" className="relative px-4 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewportOnce}>
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600"
          >
            <Gift size={13} /> Start with Free · No credit card required
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="font-display mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
          >
            Everything you need to ship — on us
          </motion.h2>

          <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-gray-600">
            {freeTier.description} Upgrade to Pro only when your team is ready for more scale.
          </motion.p>

          <motion.ul variants={stagger(0.08)} className="mt-7 space-y-3">
            {includedFeatures.map((f) => (
              <motion.li key={f.text} variants={fadeUp} className="flex items-start gap-2.5 text-sm text-gray-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-600">
                  <Check size={12} />
                </span>
                {f.text}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`${GET_STARTED_URL}?plan=${freeTier.name}`}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 active:scale-[0.98]"
            >
              Start with Free
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <Link
              to="/pricing"
              className="text-sm font-medium text-brand-600 transition-colors hover:text-brand-700"
            >
              View all plans
            </Link>
          </motion.div>
        </motion.div>

        <Reveal variants={fadeUp}>
          <div className="glass-strong relative overflow-hidden rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-teal-50 p-8 sm:p-10">
            <DotGridOverlay mask="wide" opacity="opacity-40" />

            <div className="relative">
              <p className="text-sm font-semibold tracking-wide text-brand-600 uppercase">{freeTier.name} plan</p>
              <div className="mt-3 flex items-end gap-1">
                <span className="font-display text-5xl font-extrabold text-gray-900">{freeTier.price}</span>
                <span className="mb-2 text-sm text-gray-500">{freeTier.cadence}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                Crash reporting, contextual feedback, and AI fix suggestions — no trial, no expiry.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  { label: 'Projects', value: '1' },
                  { label: 'Crash events', value: '100/mo' },
                  { label: 'AI suggestions', value: '5/mo' },
                  { label: 'Team size', value: '1 member' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-gray-100 bg-white/80 px-4 py-3"
                  >
                    <p className="text-xs text-gray-500">{stat.label}</p>
                    <p className="font-display mt-0.5 text-lg font-bold text-gray-900">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

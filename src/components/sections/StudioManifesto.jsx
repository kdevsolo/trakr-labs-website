import { motion } from 'motion/react'
import { fadeUp, viewportOnce } from '../../lib/motion'

const SCATTERED_TAGS = [
  { label: 'Ship faster with AI-native teams', className: 'left-[2%] top-[6%]' },
  { label: 'Production-grade from day one', className: 'right-[2%] top-[16%]' },
  { label: 'Built for outcomes, not demos', className: 'left-[2%] bottom-[16%]' },
  { label: 'Reliable AI, measured constantly', className: 'right-[2%] bottom-[6%]' },
]

export default function StudioManifesto() {
  return (
    <section className="relative overflow-hidden px-4 py-32">
      {SCATTERED_TAGS.map((tag, i) => (
        <motion.span
          key={tag.label}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
          className={`animate-float-slow pointer-events-none absolute z-0 hidden max-w-[9.5rem] rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] leading-snug text-zinc-400 backdrop-blur-sm xl:block ${tag.className}`}
          style={{ animationDelay: `${i * 0.6}s` }}
        >
          {tag.label}
        </motion.span>
      ))}

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        <p className="text-xs font-semibold tracking-[0.24em] text-zinc-400 uppercase">Studio Manifesto</p>
        <h2 className="font-display mt-6 text-4xl leading-tight font-bold tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl">
          You should feel the quality of an AI product
          <span className="text-gradient"> before it explains itself.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-300">
          We combine strategy, interaction craft, and deep engineering to create AI-native
          experiences that look distinctive, behave predictably, and scale over time.
        </p>
      </motion.div>
    </section>
  )
}

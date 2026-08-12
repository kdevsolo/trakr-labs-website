import { motion } from 'motion/react'

const STATEMENT =
  'A product is trusted before it is fully understood. The way an AI system behaves in its first five minutes decides whether people rely on it for years. We design that first impression on purpose.'

function GlitchWord({ word, index }) {
  return (
    <span className="relative inline-block">
      <motion.span
        aria-hidden
        initial={{ opacity: 0.85, x: -10 }}
        whileInView={{ opacity: 0, x: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, delay: index * 0.016, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 text-brand-400"
        style={{ mixBlendMode: 'screen' }}
      >
        {word}
      </motion.span>
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, delay: index * 0.016, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        {word}
      </motion.span>
    </span>
  )
}

export default function GlitchStatement() {
  const words = STATEMENT.split(' ')

  return (
    <section className="relative overflow-hidden px-4 py-32">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-display text-3xl leading-[1.2] font-bold tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl">
          {words.map((word, i) => (
            <span key={`${word}-${i}`}>
              <GlitchWord word={word} index={i} />
              {i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}

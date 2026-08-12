import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { PRIMARY_CTA_URL } from '../../config/site'

export default function CTASlim() {
  return (
    <section className="relative border-y border-white/10 px-4 py-14">
      <motion.a
        href={PRIMARY_CTA_URL}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="group mx-auto flex max-w-6xl items-center justify-between gap-6"
      >
        <span className="font-display text-4xl font-bold tracking-tight text-zinc-100 transition-colors group-hover:text-brand-300 sm:text-6xl lg:text-7xl">
          LET&apos;S BUILD
        </span>
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/20 text-zinc-100 transition-all duration-300 group-hover:rotate-45 group-hover:border-brand-300 group-hover:bg-brand-500/15 group-hover:text-brand-300 sm:h-20 sm:w-20">
          <ArrowUpRight size={28} />
        </span>
      </motion.a>
    </section>
  )
}

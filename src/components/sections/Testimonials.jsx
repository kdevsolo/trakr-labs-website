import { motion } from 'motion/react'
import { Quote, ArrowUpRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import TiltCard from '../ui/TiltCard'
import { fadeUp, stagger, viewportOnce } from '../../lib/motion'
import { testimonials } from '../../data/testimonials'

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by teams shipping AI into production"
            subtitle="Founders and product leaders partner with us when execution quality and speed both matter."
            center={false}
          />
          <a
            href="#contact"
            className="group mb-1 inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-zinc-200 hover:text-brand-300"
          >
            View all reviews
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3"
        >
          {testimonials.map((t, i) => (
            <TiltCard
              key={`${t.name}-${t.company}`}
              as={motion.figure}
              variants={fadeUp}
              tiltStrength={5}
              className={`glass relative mb-6 flex break-inside-avoid flex-col rounded-3xl p-7 ${
                i % 3 === 1 ? 'py-9' : ''
              }`}
            >
              <Quote size={22} className="text-brand-300" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-zinc-300">{t.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-violet-500 text-sm font-bold text-white">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-zinc-100">{t.name}</p>
                  <p className="text-xs text-zinc-400">
                    {t.role} · {t.company}
                  </p>
                </div>
              </figcaption>
            </TiltCard>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

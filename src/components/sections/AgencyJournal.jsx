import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import TiltCard from '../ui/TiltCard'
import { agencyJournal } from '../../data/agencyJournal'
import { fadeUp, stagger, viewportOnce } from '../../lib/motion'

const SPANS = ['lg:col-span-2', 'lg:col-span-1', 'lg:col-span-3']

export default function AgencyJournal() {
  return (
    <section id="journal" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Journal"
            title="Thinking behind the systems we ship"
            subtitle="Notes on AI product design, engineering execution, and operational reliability."
            center={false}
          />
          <a
            href="#journal"
            className="group mb-1 inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-zinc-200 hover:text-brand-300"
          >
            View all insights
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid gap-5 lg:grid-cols-3"
        >
          {agencyJournal.map((entry, i) => {
            const wide = i === 2
            return (
              <TiltCard
                key={entry.title}
                as={motion.article}
                variants={fadeUp}
                tiltStrength={6}
                className={`surface-3d rounded-3xl border border-white/10 bg-white/5 p-6 ${SPANS[i] ?? ''} ${
                  wide ? 'flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between' : ''
                }`}
              >
                <div>
                  <p className="text-xs font-semibold tracking-wide text-brand-300 uppercase">{entry.category}</p>
                  <h3 className="font-display mt-4 text-xl font-semibold text-zinc-100">{entry.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300">{entry.description}</p>
                </div>
                <button
                  className={`inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-zinc-100 transition-colors hover:text-brand-300 ${
                    wide ? '' : 'mt-6'
                  }`}
                >
                  Read more
                  <ArrowUpRight size={15} />
                </button>
              </TiltCard>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

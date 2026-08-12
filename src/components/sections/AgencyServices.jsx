import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { agencyServices } from '../../data/agencyServices'
import { fadeUp, stagger, viewportOnce } from '../../lib/motion'

export default function AgencyServices() {
  return (
    <section id="services" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="What we do"
          subtitle="Four ways we help teams turn AI opportunity into shipped, reliable software."
          center={false}
        />

        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 divide-y divide-white/10 border-t border-b border-white/10"
        >
          {agencyServices.map((service, i) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              className="group grid gap-4 py-9 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-10"
            >
              <span className="font-display text-sm text-zinc-500">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-2xl font-semibold text-zinc-100 transition-colors group-hover:text-brand-300 sm:text-3xl">
                  {service.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">{service.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.deliverables.map((deliverable) => (
                    <span
                      key={deliverable}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-400"
                    >
                      {deliverable}
                    </span>
                  ))}
                </div>
              </div>
              <ArrowUpRight
                size={22}
                className="hidden shrink-0 text-zinc-500 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-brand-300 sm:block"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

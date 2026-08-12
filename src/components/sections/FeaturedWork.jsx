import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { agencyProjects } from '../../data/agencyProjects'
import { fadeUp, stagger, viewportOnce } from '../../lib/motion'

export default function FeaturedWork() {
  return (
    <section id="work" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">Selected Work</p>
            <h2 className="font-display mt-4 max-w-xl text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Products we have shaped from strategy to production.
            </h2>
          </motion.div>
          <Link
            to="/case-studies"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-200 hover:text-brand-300"
          >
            View all work
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 divide-y divide-white/10 border-t border-white/10"
        >
          {agencyProjects.map((project, i) => (
            <motion.div key={project.title} variants={fadeUp}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 py-9 transition-colors sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-8"
              >
                <span className="font-display text-sm text-zinc-500">{String(i + 1).padStart(2, '0')}</span>

                <div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium tracking-wide text-zinc-400 uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-semibold text-zinc-100 transition-colors group-hover:text-brand-300 sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">{project.description}</p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-300 transition-colors group-hover:text-brand-300">
                  Visit live site
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

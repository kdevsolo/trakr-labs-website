import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Check, Mail } from 'lucide-react'
import { CALENDLY_URL, CONTACT } from '../../config/site'
import Reveal from '../ui/Reveal'

export default function AgencyContact() {
  return (
    <section id="contact" className="relative px-4 py-28">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="surface-3d h-full rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#121427] via-[#0d1019] to-[#1b1324] p-8">
            <p className="text-xs font-semibold tracking-wide text-brand-300 uppercase">Let us build with you</p>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Ready to launch your next AI product?
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-300">
              Tell us your goals and constraints. We will propose a practical delivery roadmap with
              milestones, architecture direction, and execution model.
            </p>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-400"
            >
              Book a discovery call <ArrowRight size={15} />
            </a>
            <p className="mt-6 flex items-center gap-2 text-sm text-zinc-300">
              <Mail size={15} className="text-brand-300" />
              Prefer email? Reach us at{' '}
              <a className="font-medium text-brand-300 hover:underline" href={`mailto:${CONTACT.hello}`}>
                {CONTACT.hello}
              </a>
            </p>
          </div>
        </Reveal>

        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}

function ContactForm() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 2400)
    event.target.reset()
  }

  return (
    <div className="surface-3d rounded-[2rem] border border-white/10 bg-black/35 p-8 backdrop-blur-xl">
      <h3 className="font-display text-2xl font-semibold text-zinc-100">Start a project brief</h3>
      <p className="mt-2 text-sm text-zinc-300">Share your idea and we will get back with next steps.</p>
      <motion.form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" name="name" placeholder="Jane Doe" />
          <Field label="Work email" name="email" type="email" placeholder="jane@company.com" />
        </div>
        <Field label="Company" name="company" placeholder="Acme Inc." />
        <Field label="What are you building?" name="project" placeholder="AI copilot for support teams" />
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-zinc-300">Project context</span>
          <textarea
            name="context"
            required
            rows={4}
            placeholder="Goals, constraints, timelines, compliance requirements..."
            className="w-full resize-none rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </label>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-white"
        >
          {sent ? (
            <>
              <Check size={16} /> Brief submitted
            </>
          ) : (
            <>
              Submit brief <ArrowRight size={15} />
            </>
          )}
        </button>
      </motion.form>
    </div>
  )
}

function Field({ label, name, type = 'text', placeholder }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-zinc-300">{label}</span>
      <input
        name={name}
        required
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
      />
    </label>
  )
}

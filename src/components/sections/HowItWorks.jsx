import { useState } from 'react'
import { motion } from 'motion/react'
import { KeyRound, Code2, MessageSquareHeart, Copy, Check } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import DotGridOverlay from '../ui/DotGridOverlay'
import { fadeUp, stagger, viewportOnce } from '../../lib/motion'

export default function HowItWorks() {
  return (
    <section id="how" className="relative px-4 py-24">
      <DotGridOverlay mask="wide" opacity="opacity-35" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Integration"
          title="Up and running in minutes"
          subtitle="Trakr works with any web technology. No complex build steps required."
        />

        <motion.div
          variants={stagger(0.16)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative mt-14 grid gap-6 md:grid-cols-3"
        >
          {/* connecting line */}
          <div className="pointer-events-none absolute top-12 left-0 hidden h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent md:block" />

          <Step
            n="01"
            icon={KeyRound}
            title="Get Access Key"
            desc="Create a project in your dashboard to generate your unique access key."
          >
            <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5">
              <span className="text-xs text-gray-500">Passkey</span>
              <code className="text-xs text-brand-600">lk_live_592…</code>
            </div>
          </Step>

          <Step
            n="02"
            icon={Code2}
            title="Add Script Tag"
            desc="Paste the widget script into your HTML head or body. That's it."
          >
            <ScriptSnippet />
          </Step>

          <Step
            n="03"
            icon={MessageSquareHeart}
            title="Start Collecting"
            desc="Your users can now report bugs with screen recordings and full context."
          >
            <div className="flex items-center gap-2 rounded-xl border border-accent-200 bg-accent-50 px-3 py-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-500" />
              </span>
              <span className="text-xs font-medium text-accent-700">Widget active</span>
            </div>
          </Step>
        </motion.div>
      </div>
    </section>
  )
}

function Step({ n, icon: Icon, title, desc, children }) {
  return (
    <motion.div
      variants={fadeUp}
      className="glass relative rounded-3xl p-7"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 bg-brand-50 text-brand-600">
          <Icon size={20} />
        </span>
        <span className="font-display text-4xl font-extrabold text-gray-100">{n}</span>
      </div>
      <h3 className="font-display mt-5 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">{desc}</p>
      <div className="mt-5">{children}</div>
    </motion.div>
  )
}

function ScriptSnippet() {
  const [copied, setCopied] = useState(false)
  const snippet = '<script src="https://cdn.trakrlabs.com/w.js" data-key="lk_live_592"></script>'

  const copy = () => {
    navigator.clipboard?.writeText(snippet)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5">
      <code className="truncate text-xs text-gray-700">
        &lt;script src=<span className="text-accent-600">"…/w.js"</span>&gt;
      </code>
      <button
        onClick={copy}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
        aria-label="Copy script"
      >
        {copied ? <Check size={14} className="text-accent-600" /> : <Copy size={14} />}
      </button>
    </div>
  )
}

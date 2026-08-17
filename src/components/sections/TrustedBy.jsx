import { clients } from '../../data/clients'

export default function TrustedBy() {
  const loop = [...clients, ...clients]

  return (
    <section id="trusted" className="relative border-y border-white/10 py-10">
      <p className="text-center text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">
        Trusted by teams across fintech, social impact, and healthtech
      </p>
      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-14">
          {loop.map((client, i) => (
            <span
              key={`${client.name}-${i}`}
              className="font-display shrink-0 text-2xl font-bold tracking-tight text-zinc-500 transition-colors hover:text-zinc-200"
            >
              {client.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

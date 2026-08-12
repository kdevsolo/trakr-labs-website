import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'

export default function TiltCard({
  children,
  className = '',
  as: Component = motion.div,
  tiltStrength = 8,
  glare = true,
  ...props
}) {
  const ref = useRef(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(py, [0, 1], [tiltStrength, -tiltStrength]), {
    stiffness: 260,
    damping: 22,
  })
  const rotateY = useSpring(useTransform(px, [0, 1], [-tiltStrength, tiltStrength]), {
    stiffness: 260,
    damping: 22,
  })

  const glareX = useTransform(px, [0, 1], ['0%', '100%'])
  const glareY = useTransform(py, [0, 1], ['0%', '100%'])
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.16), transparent 55%)`

  const handlePointerMove = (event) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    px.set((event.clientX - rect.left) / rect.width)
    py.set((event.clientY - rect.top) / rect.height)
  }

  const handlePointerLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <Component
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={`relative [transform-style:preserve-3d] ${className}`}
      {...props}
    >
      {children}
      {glare && (
        <motion.span
          aria-hidden
          style={{ background: glareBackground }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-screen"
        />
      )}
    </Component>
  )
}

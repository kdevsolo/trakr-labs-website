import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

const PARTICLE_COUNT = 260

function createFieldPositions() {
  return Float32Array.from({ length: PARTICLE_COUNT * 3 }, (_, i) => {
    const axis = i % 3
    if (axis === 2) return (Math.random() - 0.5) * 18 - 6
    return (Math.random() - 0.5) * 20
  })
}

function DriftingField() {
  const groupRef = useRef(null)
  const pointsRef = useRef(null)
  const positions = useMemo(() => createFieldPositions(), [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.015
      groupRef.current.rotation.x = Math.sin(t * 0.05) * 0.05
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.z = t * 0.008
    }
  })

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={PARTICLE_COUNT}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#8f9bff"
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  )
}

export default function AmbientField() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      dpr={[1, 1.4]}
      gl={{ alpha: true, antialias: false }}
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.4} />
      <DriftingField />
    </Canvas>
  )
}

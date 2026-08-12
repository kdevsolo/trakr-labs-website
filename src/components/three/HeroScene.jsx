import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  MeshWobbleMaterial,
  RoundedBox,
  Sparkles,
} from '@react-three/drei'

function CrystalAsset({ position, color, speed, scale }) {
  const ref = useRef(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.22
  })

  return (
    <Float speed={speed} rotationIntensity={1.35} floatIntensity={1.6}>
      <mesh ref={ref} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 2]} />
        <MeshTransmissionMaterial
          color={color}
          roughness={0.08}
          thickness={0.7}
          chromaticAberration={0.04}
          anisotropy={0.15}
          distortion={0.15}
          distortionScale={0.2}
          temporalDistortion={0.18}
        />
      </mesh>
    </Float>
  )
}

function MonolithAsset({ position, rotation, color }) {
  return (
    <Float speed={1.25} rotationIntensity={0.65} floatIntensity={0.7}>
      <RoundedBox args={[2.4, 1.3, 0.14]} radius={0.12} position={position} rotation={rotation}>
        <meshStandardMaterial color={color} roughness={0.32} metalness={0.68} />
      </RoundedBox>
    </Float>
  )
}

function OrbitalRingAsset({ position, color }) {
  return (
    <Float speed={1.35} rotationIntensity={1.5} floatIntensity={1}>
      <mesh position={position} rotation={[Math.PI / 2.8, 0.2, 0.3]}>
        <torusKnotGeometry args={[0.65, 0.24, 180, 36]} />
        <MeshWobbleMaterial color={color} factor={0.18} speed={1.5} roughness={0.2} metalness={0.7} />
      </mesh>
    </Float>
  )
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0.3, 8], fov: 54 }} dpr={[1, 1.8]}>
      <color attach="background" args={['#090b12']} />
      <fog attach="fog" args={['#090b12', 7, 18]} />
      <ambientLight intensity={0.26} />
      <directionalLight position={[4, 5, 3]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-3, -1, 2]} intensity={1.45} color="#a855f7" />
      <pointLight position={[3, 1, 2]} intensity={1.25} color="#14b8a6" />
      <spotLight position={[0, 4, 3]} intensity={1.3} color="#6f78ff" angle={0.5} penumbra={0.7} />

      <group rotation={[0.15, -0.4, 0]}>
        <MonolithAsset position={[-4.4, 0.9, -1.4]} rotation={[0.2, 0.2, -0.08]} color="#676cfb" />
        <MonolithAsset position={[4.6, -0.6, -1.8]} rotation={[-0.18, -0.28, 0.12]} color="#16b7a9" />
        <MonolithAsset position={[0.2, -2.6, -2.2]} rotation={[0.16, 0.12, -0.05]} color="#1f2138" />
      </group>

      <CrystalAsset position={[-5.6, 1.8, -1]} color="#a855f7" speed={1.2} scale={0.78} />
      <CrystalAsset position={[5.4, -1.7, -1.2]} color="#14b8a6" speed={1.5} scale={0.9} />
      <CrystalAsset position={[0.2, 2.9, -2.6]} color="#7d83ff" speed={1.05} scale={0.68} />
      <OrbitalRingAsset position={[0, 0.1, -2.4]} color="#8c90ff" />

      <Sparkles count={110} scale={[18, 8, 8]} size={2} speed={0.3} color="#b6beff" />
      <ContactShadows position={[0, -3, 0]} opacity={0.35} scale={16} blur={2.6} far={4.8} />

      {/* Procedural, network-free environment lighting (no external HDRI fetch). */}
      <Environment resolution={256}>
        <group>
          <Lightformer intensity={2.2} color="#8b7bff" position={[0, 4, -6]} scale={[6, 3, 1]} />
          <Lightformer intensity={1.6} color="#2dd4bf" position={[-6, 0, 2]} rotation={[0, Math.PI / 2, 0]} scale={[6, 3, 1]} />
          <Lightformer intensity={1.6} color="#6366f1" position={[6, 0, 2]} rotation={[0, -Math.PI / 2, 0]} scale={[6, 3, 1]} />
          <Lightformer intensity={0.9} color="#ffffff" position={[0, -4, 2]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 4, 1]} />
        </group>
      </Environment>
    </Canvas>
  )
}

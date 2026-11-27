import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer } from '@react-three/drei'
import { useRef } from 'react'
import type { Group } from 'three'

function Compass() {
  const needle = useRef<Group>(null)
  const orbit = useRef<Group>(null)
  const root = useRef<Group>(null)
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    if (needle.current) needle.current.rotation.z = Math.sin(t * 0.9) * 0.9 + t * 0.15
    if (orbit.current) orbit.current.rotation.z += dt * 0.6
    if (root.current) {
      root.current.rotation.y += ((s.pointer.x * 0.6) - root.current.rotation.y) * 0.06
      root.current.rotation.x += ((-s.pointer.y * 0.4 + 0.25) - root.current.rotation.x) * 0.06
    }
  })
  return (
    <group ref={root} scale={1.05}>
      <mesh>
        <torusGeometry args={[1.5, 0.26, 48, 128]} />
        <meshPhysicalMaterial color="#ffd23f" metalness={0.55} roughness={0.18} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
      <mesh position={[0, 0, -0.08]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.42, 1.42, 0.16, 96]} />
        <meshPhysicalMaterial color="#e4217a" roughness={0.3} clearcoat={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.05, 1.05, 0.06, 96]} />
        <meshPhysicalMaterial color="#6a2cf5" roughness={0.25} clearcoat={1} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[Math.sin((i * Math.PI) / 2) * 1.22, Math.cos((i * Math.PI) / 2) * 1.22, 0.1]} rotation={[0, 0, -(i * Math.PI) / 2]}>
          <boxGeometry args={[0.12, 0.3, 0.08]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}
      <group ref={needle} position={[0, 0, 0.2]}>
        <mesh position={[0, 0.5, 0]}>
          <coneGeometry args={[0.2, 1.0, 32]} />
          <meshPhysicalMaterial color="#ff5d73" roughness={0.2} clearcoat={1} />
        </mesh>
        <mesh position={[0, -0.5, 0]} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[0.2, 1.0, 32]} />
          <meshPhysicalMaterial color="#2ee6a6" roughness={0.2} clearcoat={1} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.15, 32, 32]} />
          <meshStandardMaterial color="#ffd23f" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
      <group ref={orbit}>
        {[['#4cc9f0', 0], ['#2ee6a6', 2.1], ['#ff8a3d', 4.2]].map(([c, a]) => (
          <mesh key={c as string} position={[Math.cos(a as number) * 2.0, Math.sin(a as number) * 2.0, 0.2]}>
            <icosahedronGeometry args={[0.2, 1]} />
            <meshPhysicalMaterial color={c as string} roughness={0.15} clearcoat={1} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

export default function Hero3D({ still = false }: { still?: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0, 8.4], fov: 38 }} dpr={[1, 1.75]} frameloop={still ? 'demand' : 'always'} aria-hidden="true">
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[0, 4, 4]} scale={[8, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={3} position={[-5, 0, 2]} scale={[2, 6, 1]} color="#4cc9f0" />
        <Lightformer form="rect" intensity={3} position={[5, -1, 2]} scale={[2, 6, 1]} color="#ff8a3d" />
      </Environment>
      <Float speed={still ? 0 : 1.6} rotationIntensity={0.25} floatIntensity={0.7}>
        <Compass />
      </Float>
    </Canvas>
  )
}

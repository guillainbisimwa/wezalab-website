import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function Core() {
  const group = useRef()
  const outer = useRef()
  const { viewport } = useThree()
  const wide = viewport.width > 9
  const wire = useRef()
  const ringA = useRef()
  const ringB = useRef()
  const ringC = useRef()

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const { x, y } = state.pointer
    if (outer.current) {
      outer.current.position.x = THREE.MathUtils.lerp(outer.current.position.x, wide ? viewport.width * 0.27 : 0, 0.08)
      outer.current.position.y = THREE.MathUtils.lerp(outer.current.position.y, wide ? 0 : viewport.height * 0.2, 0.08)
      outer.current.scale.setScalar(wide ? 1 : 0.7)
    }
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x * 0.6 + t * 0.12, 0.05)
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.4, 0.05)
    }
    if (wire.current) {
      wire.current.rotation.y -= dt * 0.25
      wire.current.rotation.z += dt * 0.1
    }
    if (ringA.current) ringA.current.rotation.x += dt * 0.5
    if (ringB.current) ringB.current.rotation.y += dt * 0.35
    if (ringC.current) ringC.current.rotation.z -= dt * 0.28
  })

  return (
    <group ref={outer}>
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.8}>
        <mesh>
          <icosahedronGeometry args={[1.25, 24]} />
          <MeshDistortMaterial color="#7a0f3a" emissive="#f8327c" emissiveIntensity={0.55}
            roughness={0.15} metalness={0.85} distort={0.42} speed={1.8} />
        </mesh>
        <mesh ref={wire}>
          <icosahedronGeometry args={[1.75, 2]} />
          <meshBasicMaterial color="#ff9cc0" wireframe transparent opacity={0.35} />
        </mesh>
        <mesh ref={ringA}>
          <torusGeometry args={[2.25, 0.012, 16, 160]} />
          <meshBasicMaterial color="#f8327c" />
        </mesh>
        <mesh ref={ringB} rotation={[1.1, 0.4, 0]}>
          <torusGeometry args={[2.6, 0.012, 16, 160]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh ref={ringC} rotation={[0.3, 1.2, 0.5]}>
          <torusGeometry args={[2.95, 0.01, 16, 160]} />
          <meshBasicMaterial color="#ff7aa8" />
        </mesh>
      </Float>
    </group>
    </group>
  )
}

function Field() {
  const ref = useRef()
  const positions = useMemo(() => {
    const n = 1800
    const arr = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const r = 4 + Math.random() * 9
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(ph) * Math.cos(th)
      arr[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th)
      arr[i * 3 + 2] = r * Math.cos(ph)
    }
    return arr
  }, [])
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.03
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#ffc2d8" transparent opacity={0.8} sizeAttenuation depthWrite={false} />
    </points>
  )
}

export default function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 0, 7.2], fov: 50 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 4, 5]} intensity={60} color="#f8327c" />
      <pointLight position={[-6, -3, 3]} intensity={45} color="#ffffff" />
      <pointLight position={[0, 5, -4]} intensity={30} color="#ff7aa8" />
      <Core />
      <Field />
      <Sparkles count={70} scale={[12, 7, 8]} size={3} speed={0.35} color="#ffffff" opacity={0.7} />
    </Canvas>
  )
}

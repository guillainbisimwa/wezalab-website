import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Image, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { PROJECTS } from '../data.js'

const N = PROJECTS.length
const RADIUS = 5.2
const STEP = (Math.PI * 2) / N

function Card({ project, index, active, onSelect }) {
  const ref = useRef()
  const [hover, setHover] = useState(false)
  const angle = index * STEP

  useFrame((_, dt) => {
    if (!ref.current) return
    const s = active ? 1.12 : hover ? 1.05 : 0.92
    ref.current.scale.x = THREE.MathUtils.damp(ref.current.scale.x, s, 6, dt)
    ref.current.scale.y = THREE.MathUtils.damp(ref.current.scale.y, s, 6, dt)
  })

  return (
    <group position={[Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS]} rotation={[0, angle, 0]}>
      <group ref={ref}>
        {/* glow frame */}
        <mesh position={[0, 0, -0.03]}>
          <planeGeometry args={[3.36, 2.16]} />
          <meshBasicMaterial color={project.color} transparent opacity={active ? 0.95 : 0.35} />
        </mesh>
        <Image
          url={project.img}
          scale={[3.2, 2]}
          toneMapped={false}
          onClick={(e) => { e.stopPropagation(); onSelect(index) }}
          onPointerOver={() => { setHover(true); document.body.style.cursor = 'pointer' }}
          onPointerOut={() => { setHover(false); document.body.style.cursor = '' }}
        />
        {/* reflection */}
        <Image url={project.img} scale={[3.2, 2]} position={[0, -2.15, 0]} rotation={[Math.PI, 0, 0]}
          transparent opacity={0.12} toneMapped={false} />
      </group>
    </group>
  )
}

function Ring({ selected, onSelect, paused }) {
  const group = useRef()
  const drag = useRef({ down: false, x: 0, offset: 0, moved: 0 })
  const rot = useRef(0)

  useFrame((state, dt) => {
    if (!group.current) return
    const d = drag.current
    // target rotation so selected card faces the camera
    let target = -selected * STEP + d.offset
    // shortest path
    let diff = target - rot.current
    diff = ((diff + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI
    rot.current += diff * Math.min(1, dt * 4)
    group.current.rotation.y = rot.current
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.08
    if (!d.down) d.offset = THREE.MathUtils.damp(d.offset, 0, 3, dt)
  })

  const onDown = (e) => {
    drag.current.down = true
    drag.current.x = e.clientX
    drag.current.moved = 0
    e.target.setPointerCapture?.(e.pointerId)
  }
  const onMove = (e) => {
    const d = drag.current
    if (!d.down) return
    const dx = e.clientX - d.x
    d.x = e.clientX
    d.moved += Math.abs(dx)
    d.offset += dx * 0.006
  }
  const onUp = () => {
    const d = drag.current
    d.down = false
    if (Math.abs(d.offset) > STEP * 0.25) {
      const dir = d.offset > 0 ? -1 : 1
      // dragging right → previous card
      onSelect((selected + dir + N) % N)
    }
  }

  return (
    <>
      {/* invisible catcher for drag gestures */}
      <mesh position={[0, 0, 0]} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp}>
        <sphereGeometry args={[30, 8, 8]} />
        <meshBasicMaterial side={THREE.BackSide} transparent opacity={0} depthWrite={false} />
      </mesh>
      <group ref={group}>
        {PROJECTS.map((p, i) => (
          <Card key={p.id} project={p} index={i} active={i === selected} onSelect={onSelect} />
        ))}
      </group>
    </>
  )
}

function Rig() {
  useFrame((state) => {
    const { x, y } = state.pointer
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, x * 0.8, 0.04)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 0.6 + y * 0.4, 0.04)
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

export default function Showcase3D({ selected, onSelect }) {
  return (
    <Canvas camera={{ position: [0, 0.5, 9.4], fov: 42 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <fog attach="fog" args={['#0a0a0b', 12, 24]} />
      <Suspense fallback={null}>
        <Ring selected={selected} onSelect={onSelect} />
      </Suspense>
      <Sparkles count={60} scale={[16, 6, 12]} size={2.5} speed={0.3} color="#ffc2d8" opacity={0.6} />
      <Rig />
    </Canvas>
  )
}

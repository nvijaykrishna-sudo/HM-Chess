'use client'

import { Canvas } from '@react-three/fiber'
import { Vector2 } from 'three'
import { useEffect, useState } from 'react'
import { canRenderWebGL } from '@/src/lib/webgl'

const profile = [
  [0, 0], [.48, .04], [.5, .14], [.38, .2], [.28, .3], [.24, .58], [.34, .67], [.28, .77], [.2, .88], [.25, .98], [.36, 1.08], [.34, 1.2], [.23, 1.28], [.15, 1.32], [0, 1.32],
].map(([radius, height]) => new Vector2(radius, height))

function SculptedKing() {
  return (
    <group position={[0,-.94,0]}>
      <group rotation={[0, -0.32, 0]}>
        <mesh castShadow receiveShadow>
          <latheGeometry args={[profile, 64]} />
          <meshPhysicalMaterial color="#eee3ce" metalness={0.18} roughness={0.2} clearcoat={1} clearcoatRoughness={0.12} />
        </mesh>
        <mesh position={[0, 1.58, 0]} castShadow>
          <boxGeometry args={[0.15, 0.54, 0.15]} />
          <meshPhysicalMaterial color="#f0d27a" metalness={0.94} roughness={0.15} clearcoat={1} />
        </mesh>
        <mesh position={[0, 1.65, 0]} castShadow>
          <boxGeometry args={[0.4, 0.14, 0.15]} />
          <meshPhysicalMaterial color="#f0d27a" metalness={0.94} roughness={0.15} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2,0,0]}>
          <torusGeometry args={[0.39, 0.025, 12, 64]} />
          <meshPhysicalMaterial color="#f2d27c" metalness={0.96} roughness={0.16} />
        </mesh>
      </group>
    </group>
  )
}

export function ClosingKing() {
  const [webGLAvailable, setWebGLAvailable] = useState(false)

  useEffect(() => {
    let cancelled = false
    canRenderWebGL().then((available) => {
      if (!cancelled) setWebGLAvailable(available)
    })
    return () => { cancelled = true }
  }, [])

  return (
    <div className="closing-king" role="img" aria-label={webGLAvailable ? 'A sculpted golden chess king' : 'Warm golden light in the closing composition'}>
      {webGLAvailable ? <Canvas dpr={[1, 1.5]} shadows frameloop="demand" camera={{ position: [0, .2, 3.6], fov: 34 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
        <ambientLight intensity={0.55} />
        <spotLight castShadow position={[3, 5, 4]} intensity={85} angle={0.5} penumbra={0.7} color="#ffe5a3" />
        <pointLight position={[-3, 1, -1]} intensity={24} color="#8eb7d2" />
        <mesh position={[0,-.94,0]} rotation={[-Math.PI/2,0,0]} receiveShadow><circleGeometry args={[1.6,64]} /><meshStandardMaterial color="#295246" /></mesh><SculptedKing />
      </Canvas> : <div className="closing-king-fallback" aria-hidden="true" />}
    </div>
  )
}

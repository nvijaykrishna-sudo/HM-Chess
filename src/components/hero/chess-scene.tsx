'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import type { MotionValue } from 'framer-motion'
import { MeshReflectorMaterial } from '@react-three/drei'
import { useInView } from 'framer-motion'
import { Component, useEffect, useMemo, useRef, useState } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { CanvasTexture, CylinderGeometry, Color, Shape, Vector2, PMREMGenerator } from 'three'

const profiles = {
  king: [[0, 0], [.32, .04], [.34, .12], [.23, .19], [.16, .3], [.15, .52], [.2, .6], [.16, .72], [.12, .85], [.14, .98], [.2, 1.08], [.17, 1.18], [.11, 1.21], [0, 1.21]],
  queen: [[0, 0], [.31, .04], [.33, .12], [.22, .19], [.15, .3], [.15, .52], [.2, .6], [.16, .71], [.11, .82], [.13, .94], [.19, 1.02], [.2, 1.1], [.14, 1.13], [0, 1.13]],
  pawn: [[0, 0], [.3, .04], [.31, .11], [.2, .17], [.14, .27], [.14, .44], [.19, .52], [.16, .62], [.12, .69], [.13, .76], [.19, .84], [.2, .94], [.15, 1], [0, 1]],
} as const

type PieceKind = keyof typeof profiles

function createArchShape(width: number, height: number, inset: number) {
  const shape = new Shape()
  const radius = width / 2
  const spring = height - radius
  shape.moveTo(-radius,0)
  shape.lineTo(-radius,spring)
  shape.absarc(0,spring,radius,Math.PI,0,true)
  shape.lineTo(radius,0)
  shape.lineTo(radius-inset,0)
  shape.lineTo(radius-inset,spring)
  shape.absarc(0,spring,radius-inset,0,Math.PI,false)
  shape.lineTo(-radius+inset,0)
  shape.closePath()
  return shape
}

function FloorChessboard() {
  const marble = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const context = canvas.getContext('2d')
    if (!context) return undefined

    const base = context.createLinearGradient(0, 0, 512, 512)
    base.addColorStop(0, '#292a2b')
    base.addColorStop(.48, '#101112')
    base.addColorStop(1, '#242322')
    context.fillStyle = base
    context.fillRect(0, 0, 512, 512)

    // Paint the chess inlay into the same stone surface as the surrounding hall.
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        context.fillStyle = (row + col) % 2 ? '#193a30' : '#d9cdb9'
        context.fillRect(176 + col * 20, 176 + row * 20, 20, 20)
      }
    }
    context.strokeStyle = '#a5895b'
    context.strokeRect(174.5,174.5,163,163)
    for (let vein = 0; vein < 34; vein += 1) {
      const startY = vein * 17 - 20
      context.beginPath()
      context.moveTo(-10, startY)
      for (let x = 0; x <= 540; x += 8) {
        const y = startY + Math.sin(x * .015 + vein * 1.8) * 10 + Math.sin(x * .037 + vein) * 3
        context.lineTo(x, y)
      }
      context.strokeStyle = vein % 5 === 0 ? 'rgba(197,164,105,.18)' : 'rgba(228,224,213,.08)'
      context.lineWidth = vein % 5 === 0 ? 1.5 : .7
      context.stroke()
    }

    const texture = new CanvasTexture(canvas)
    texture.colorSpace = 'srgb'
    texture.wrapS = texture.wrapT = 1000
    texture.anisotropy = 4
    return texture
  }, [])

  useEffect(() => () => marble?.dispose(), [marble])
  return <mesh position={[0,0,-4.8]} rotation={[-Math.PI / 2,0,0]} receiveShadow>
    <planeGeometry args={[55,55]} />
    <MeshReflectorMaterial map={marble} resolution={256} mirror={.18} mixStrength={.65} roughness={.24} metalness={.12} />
  </mesh>
}

function Column({ position, height = 10, color = '#ddd2b9', radius = .48 }: { position: [number, number, number]; height?: number; color?: string; radius?: number }) {
  const shaft = useMemo(() => {
    const stone = new CylinderGeometry(radius * .88,radius,height,144)
    const points = stone.attributes.position
    for (let i = 0; i < points.count; i++) {
      const x = points.getX(i), z = points.getZ(i)
      const flute = 1 - .075 * (1 + Math.cos(24 * Math.atan2(z,x))) / 2
      points.setXYZ(i,x * flute,points.getY(i),z * flute)
    }
    stone.computeVertexNormals()
    return stone
  }, [height,radius])
  useEffect(() => () => shaft.dispose(), [shaft])
  return <group position={position}>
    {[.49,.62,height+.75,height+1].map(y => <mesh key={y} position={[0,y,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[radius*1.27,.063,8,40]} /><meshStandardMaterial color="#b4a185" roughness={.38} /></mesh>)}
    <mesh position={[0, .32, 0]} castShadow receiveShadow><boxGeometry args={[1.55, .64, 1.55]} /><meshStandardMaterial color="#b79c68" metalness={.48} roughness={.32} /></mesh>
    <mesh position={[0, .72, 0]} castShadow><cylinderGeometry args={[radius * 1.42, radius * 1.42, .18, 32]} /><meshStandardMaterial color="#d8cfbb" metalness={.13} roughness={.3} /></mesh>
    <mesh position={[0, height / 2 + .8, 0]} castShadow receiveShadow><primitive object={shaft} attach="geometry" /><meshStandardMaterial color={color} metalness={.12} roughness={.28} /></mesh>
    <mesh position={[0, height + .88, 0]} castShadow><cylinderGeometry args={[radius * 1.36, radius * 1.36, .22, 32]} /><meshStandardMaterial color="#d8cfbb" metalness={.2} roughness={.25} /></mesh>
    <mesh position={[0, height + 1.08, 0]} castShadow><boxGeometry args={[1.4, .32, 1.4]} /><meshStandardMaterial color="#c8ad75" metalness={.42} roughness={.28} /></mesh>
  </group>
}

function PalaceArchitecture() {
  const arch = useMemo(() => createArchShape(7, 7.5, .52), [])
  return <group>
    <mesh position={[0,7,-42]}><boxGeometry args={[26,14,.8]} /><meshStandardMaterial color="#a59a7e" /></mesh>
    {[-8,-4,0,4,8].map(x => <group key={x} position={[x,0,-40]}>
      <mesh position={[0,4.1,0]}><boxGeometry args={[2.9,8.2,.25]} /><meshStandardMaterial color="#987853" roughness={.54} /></mesh>
      <mesh position={[0,4.1,.15]}><boxGeometry args={[2.55,7.7,.08]} /><meshStandardMaterial color="#3e5648" roughness={.44} /></mesh>
    </group>)}
    <mesh position={[0,13.8,-11]}><boxGeometry args={[20,.75,48]} /><meshStandardMaterial color="#38584b" /></mesh>
    {[-25,-18,-11,-4,3,10].map(z => <group key={z} position={[0,0,z]}>
      <mesh position={[0,9.85,0]} scale={[2.58,.48,.85]} castShadow><extrudeGeometry args={[arch,{depth:1,bevelSize:.09,bevelThickness:.08}]} /><meshStandardMaterial color="#d6c7ab" /></mesh>
      <mesh position={[0,13.32,0]}><boxGeometry args={[18.7,.25,.45]} /><meshStandardMaterial color="#9c8258" /></mesh>
    </group>)}
    {[-1,1].map(side => <group key={side} position={[side * 9,0,0]}>
      {[-24,-17,-10,-3,4].map(z => <group key={z} position={[0,0,z]}>
        <Column position={[0,0,-3.5]} height={5.4} radius={.55} />
        <mesh rotation={[0,Math.PI/2,0]} position={[-.46,2.5,0]} castShadow receiveShadow>
          <extrudeGeometry args={[arch,{depth:.92,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:2}]} />
          <meshStandardMaterial color="#ded2bb" roughness={.43} />
        </mesh>
        <mesh position={[0,10.1,0]} castShadow><boxGeometry args={[1.45,.35,7]} /><meshStandardMaterial color="#aa906b" /></mesh>
      </group>)}
    </group>)}
    {[-24,-32,-40].map(z => <mesh key={z} position={[0,0,z]} scale={[2.6,1.8,1]} castShadow>
      <extrudeGeometry args={[arch,{depth:1,bevelEnabled:true,bevelSize:.09,bevelThickness:.1}]} />
      <meshStandardMaterial color="#d4c5ac" roughness={.36} />
    </mesh>)}
  </group>
}

function MonumentalPiece({ kind, position, scale, dark }: { kind: PieceKind; position: [number, number, number]; scale: number; dark: boolean }) {
  const profile = useMemo(() => profiles[kind].map(([radius, height]) => new Vector2(radius, height)), [kind])
  const body = dark ? '#16382e' : '#e9dfca'
  const gold = '#b99a55'

  return <group position={position} scale={scale}>
    <mesh castShadow receiveShadow>
      <latheGeometry args={[profile, 64]} />
      <meshPhysicalMaterial color={body} metalness={dark ? .32 : .12} roughness={dark ? .16 : .22} clearcoat={1} clearcoatRoughness={.1} envMapIntensity={1.5} />
    </mesh>
    <mesh position={[0, .13, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[.25, .023, 12, 48]} /><meshPhysicalMaterial color={gold} metalness={.82} roughness={.2} /></mesh>
    {kind === 'king' && <group position={[0, 1.23, 0]}>
      <mesh castShadow><boxGeometry args={[.075, .46, .075]} /><meshPhysicalMaterial color={gold} metalness={.88} roughness={.16} /></mesh>
      <mesh castShadow><boxGeometry args={[.28, .075, .075]} /><meshPhysicalMaterial color={gold} metalness={.88} roughness={.16} /></mesh>
      <mesh position={[0, .18, 0]}><sphereGeometry args={[.028, 24, 16]} /><meshPhysicalMaterial color={gold} metalness={.9} roughness={.17} /></mesh>
    </group>}
    {kind === 'queen' && <group position={[0, 1.14, 0]}>
      <mesh><torusGeometry args={[.16, .022, 12, 48]} /><meshPhysicalMaterial color={gold} metalness={.9} roughness={.16} /></mesh>
      {[0, 1, 2, 3, 4].map((index) => <mesh key={index} position={[Math.sin(index * Math.PI * .4) * .15, .1 + (index % 2) * .03, Math.cos(index * Math.PI * .4) * .15]} castShadow><sphereGeometry args={[.04, 20, 16]} /><meshPhysicalMaterial color={gold} metalness={.9} roughness={.15} /></mesh>)}
    </group>}
    {kind === 'pawn' && <mesh position={[0, 1, 0]} castShadow><sphereGeometry args={[.17, 32, 24]} /><meshPhysicalMaterial color={body} metalness={dark ? .32 : .12} roughness={.18} clearcoat={1} /></mesh>}
  </group>
}

function PalaceCamera({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const cameraTarget = useRef(new Vector2())

  useFrame(({ pointer, camera, size }, delta) => {
    cameraTarget.current.set(pointer.x * .24, pointer.y * .12)
    camera.position.x += (cameraTarget.current.x - camera.position.x) * Math.min(1, delta * 1.2)
    camera.position.y += (4.8 + cameraTarget.current.y - camera.position.y) * Math.min(1, delta * 1.2)
    camera.lookAt(size.width < 900 ? 4.2 : -1.6, 3.8 + scrollProgress.get() * .18, -8.8)
  })

  return null
}

function PalaceReflections() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const studio = new RoomEnvironment()
    const generator = new PMREMGenerator(gl)
    const target = generator.fromScene(studio, .035)
    scene.environment = target.texture
    scene.environmentIntensity = .65
    studio.dispose()
    generator.dispose()
    return () => { scene.environment = null; target.dispose() }
  }, [gl, scene])
  return null
}

function PalaceKnight() {
  const silhouette = useMemo(() => {
    const horse = new Shape()
    horse.moveTo(-.38,.21)
    horse.bezierCurveTo(-.32,.57,-.1,.67,-.09,.92)
    horse.lineTo(-.37,.77)
    horse.quadraticCurveTo(-.54,.76,-.5,.94)
    horse.lineTo(-.26,1.22)
    horse.lineTo(-.18,1.46)
    horse.lineTo(-.08,1.32)
    horse.lineTo(.04,1.48)
    horse.lineTo(.1,1.29)
    horse.bezierCurveTo(.47,1.11,.51,.6,.32,.21)
    horse.closePath()
    return horse
  }, [])
  return <group position={[4.8,0,2.6]} scale={3.95} rotation={[0,-.38,0]}>
    <mesh position={[0,.065,0]} castShadow><cylinderGeometry args={[.47,.51,.13,64]} /><meshStandardMaterial color="#d6c5a9" /></mesh>
    <mesh position={[0,.17,0]} castShadow><cylinderGeometry args={[.37,.46,.11,64]} /><meshStandardMaterial color="#af9062" /></mesh>
    <mesh position={[0,0,-.12]} castShadow receiveShadow><extrudeGeometry args={[silhouette,{depth:.24,bevelThickness:.075,bevelSize:.06,bevelSegments:5,curveSegments:28}]} /><meshPhysicalMaterial color="#f1e7d3" roughness={.29} clearcoat={.4} /></mesh>
    {[-1,1].map(side => <group key={side} scale={[1,1,side]}>
      <mesh position={[.1,.72,.105]} rotation={[0,0,-.2]} scale={[.22,.46,.12]} castShadow><sphereGeometry args={[1,32,24]} /><meshPhysicalMaterial color="#e8dbc3" roughness={.35} /></mesh>
      <mesh position={[-.12,1.045,.12]} rotation={[0,0,-.3]} scale={[.15,.18,.1]}><sphereGeometry args={[1,28,20]} /><meshPhysicalMaterial color="#ebdfc9" roughness={.33} /></mesh>
      <mesh position={[-.437,.905,.17]} scale={[.038,.019,.024]}><sphereGeometry args={[1,16,10]} /><meshStandardMaterial color="#8d785b" /></mesh>
    </group>)}
    <mesh position={[-.18,1.14,.204]}><sphereGeometry args={[.027,12,8]} /><meshStandardMaterial color="#68543b" /></mesh>
  </group>
}

function PalaceChess() {
  const pieces: Array<{ kind: PieceKind; position: [number, number, number]; scale: number; dark: boolean }> = [
    { kind: 'king', position: [1.5, 0, -2.3], scale: 4.7, dark: true },
    { kind: 'queen', position: [4.15, 0, -6.4], scale: 4.7, dark: false },
    { kind: 'pawn', position: [7.6, 0, -5.8], scale: 2.35, dark: false },
    { kind: 'pawn', position: [-3.9, 0, -7.4], scale: 2.1, dark: true },
    { kind: 'pawn', position: [5.7, 0, -9.5], scale: 1.75, dark: true },
  ]
  return <group><PalaceKnight />{pieces.map((piece, index) => <MonumentalPiece key={`${piece.kind}-${index}`} {...piece} />)}</group>
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(_error: Error, _info: ErrorInfo) { this.setState({ failed: true }) }
  render() { return this.state.failed ? null : this.props.children }
}

export function ChessScene({ scrollProgress, animate = true, onSceneReady }: { scrollProgress: MotionValue<number>; animate?: boolean; onSceneReady?: () => void }) {
  const [revealing, setRevealing] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => setRevealing(false), 2800)
    return () => clearTimeout(timer)
  }, [])
  const container = useRef<HTMLDivElement>(null)
  const visible = useInView(container, { amount: .02 })

  return <div ref={container} className="h-full w-full" aria-hidden="true">
    <SceneBoundary>
      <Canvas dpr={[1, 1.25]} frameloop={visible && animate && revealing ? 'always' : 'demand'} camera={{ position: [0, 4.9, 18.8], fov: 40 }} shadows onCreated={() => onSceneReady?.()}>
        <color attach="background" args={[new Color('#e3cdaa')]} />
        <fog attach="fog" args={['#d8bea0', 20, 61]} />
        <hemisphereLight args={["#fff2d9","#566c5b",.8]} /><ambientLight intensity={.35} color="#e6d7b6" />
        <directionalLight position={[8, 17, -2]} intensity={2.8} color="#ffdb92" castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-22} shadow-camera-right={22} shadow-camera-top={22} shadow-camera-bottom={-18} shadow-bias={-.00015} shadow-normalBias={.025} />
        <directionalLight position={[-10, 9, 7]} intensity={1.2} color="#d8e0ee" />
        <PalaceCamera scrollProgress={scrollProgress} />
        <PalaceReflections /><FloorChessboard />
        <PalaceArchitecture />
        <PalaceChess />
      </Canvas>
    </SceneBoundary>
  </div>
}

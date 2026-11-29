'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars, useTexture } from '@react-three/drei'
import { useInView, useReducedMotion } from 'framer-motion'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Color, Group, Vector3, SRGBColorSpace } from 'three'
import { canRenderWebGL } from '@/src/lib/webgl'

const countries = [
  { name: 'India', lat: 22.5, lon: 79, cities: [{ name: 'Bengaluru', zone: 'Asia/Kolkata' }, { name: 'New Delhi', zone: 'Asia/Kolkata' }] },
  { name: 'United States', lat: 39, lon: -98, cities: [{ name: 'New York', zone: 'America/New_York' }, { name: 'Chicago', zone: 'America/Chicago' }, { name: 'Denver', zone: 'America/Denver' }, { name: 'Los Angeles', zone: 'America/Los_Angeles' }] },
  { name: 'United Kingdom', lat: 54, lon: -2, cities: [{ name: 'London', zone: 'Europe/London' }] },
  { name: 'United Arab Emirates', lat: 24, lon: 54, cities: [{ name: 'Dubai', zone: 'Asia/Dubai' }] },
  { name: 'Australia', lat: -25, lon: 134, cities: [{ name: 'Sydney', zone: 'Australia/Sydney' }, { name: 'Adelaide', zone: 'Australia/Adelaide' }, { name: 'Perth', zone: 'Australia/Perth' }] },
  { name: 'Canada', lat: 57, lon: -106, cities: [{ name: 'Toronto', zone: 'America/Toronto' }, { name: 'Vancouver', zone: 'America/Vancouver' }, { name: 'Edmonton', zone: 'America/Edmonton' }] },
  { name: 'Singapore', lat: 1.3, lon: 103.8, cities: [{ name: 'Singapore', zone: 'Asia/Singapore' }] },
  { name: 'Germany', lat: 51, lon: 10, cities: [{ name: 'Berlin', zone: 'Europe/Berlin' }] },
] as const

type Country = (typeof countries)[number]
const pointFor = (lat: number, lon: number, radius = 1.012) => {
  const phi = (90 - lat) * Math.PI / 180
  const theta = (lon + 180) * Math.PI / 180
  return new Vector3(-radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta))
}

function Earth({ selected, onSelect, reduced }: { selected: Country; onSelect: (country: Country) => void; reduced: boolean }) {
  const group = useRef<Group>(null)
  const targetRotation = useRef(0)
  const map = useTexture('/images/earth.jpg')
  map.colorSpace = SRGBColorSpace
  const destination = useMemo(() => pointFor(selected.lat, selected.lon), [selected])
  const selectedLongitude = Math.atan2(destination.x, destination.z)
  useEffect(() => { targetRotation.current = -selectedLongitude }, [selectedLongitude])
  useFrame((_, delta) => {
    if (!group.current) return
    const current = group.current.rotation.y
    let difference = targetRotation.current - current
    difference = Math.atan2(Math.sin(difference), Math.cos(difference))
    group.current.rotation.y += difference * Math.min(1, delta * 1.4)
    const targetScale = Math.abs(difference) < .08 ? 1.08 : 1
    group.current.scale.setScalar(group.current.scale.x + (targetScale - group.current.scale.x) * Math.min(1, delta * .8))
  })
  function selectFromSurface(event: { point: Vector3; stopPropagation: () => void }) {
    event.stopPropagation()
    const local = group.current?.worldToLocal(event.point.clone()) ?? event.point
    const lat = 90 - Math.acos(Math.max(-1, Math.min(1, local.y))) * 180 / Math.PI
    const lon = Math.atan2(local.z, -local.x) * 180 / Math.PI - 180
    const nearest = countries.reduce<{ country: Country; score: number }>((best, country) => {
      const latDistance = Math.abs(country.lat - lat)
      const lonDistance = Math.min(Math.abs(country.lon - lon), 360 - Math.abs(country.lon - lon)) * Math.cos(lat * Math.PI / 180)
      const score = latDistance ** 2 + lonDistance ** 2
      return score < best.score ? { country, score } : best
    }, { country: countries[0], score: Number.POSITIVE_INFINITY })
    onSelect(nearest.country)
  }
  return <group rotation={[0,0,-.28]}><group ref={group}>
    <mesh onClick={selectFromSurface}>
      <sphereGeometry args={[1, 96, 64]} />
      <meshStandardMaterial map={map} color="#b8c3b7" roughness={.86} metalness={.04} />
    </mesh>
    <mesh scale={1.013}><sphereGeometry args={[1, 48, 32]} /><meshBasicMaterial color="#dfc27a" wireframe transparent opacity={.055} /></mesh>
    {countries.map((country) => {
      const point = pointFor(country.lat, country.lon, 1.025)
      const active = country.name === selected.name
      return <group key={country.name} position={point.toArray()}>
        <mesh onClick={(event) => { event.stopPropagation(); onSelect(country) }}><sphereGeometry args={[active ? .028 : .018, 18, 12]} /><meshBasicMaterial color={active ? '#f5df9e' : '#d4b260'} /></mesh>
        {active && <mesh><ringGeometry args={[.042, .052, 48]} /><meshBasicMaterial color="#f5df9e" side={2} /></mesh>}
      </group>
    })}
    <mesh scale={1.07}><sphereGeometry args={[1, 48, 32]} /><meshBasicMaterial color="#6da1c1" transparent opacity={.055} side={1} /></mesh>
    <pointLight position={[2, 1.5, 2.5]} intensity={2.2} color="#f4d690" distance={6} />
  </group></group>
}

export function GlobalGlobe() {
  const stage = useRef<HTMLDivElement>(null)
  const visible = useInView(stage, { margin: "100px" })
  const reduced = useReducedMotion()
  const [selected, setSelected] = useState<Country>(countries[0])
  const [city, setCity] = useState<Country['cities'][number]>(countries[0].cities[0])
  const [webgl, setWebgl] = useState(false)
  useEffect(() => { canRenderWebGL().then(setWebgl) }, [])
  const [query, setQuery] = useState('')
  const [clock, setClock] = useState('')
  const clockZone = city.zone
  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat('en', { timeZone: clockZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).format(new Date()))
    update()
    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [clockZone])
  function selectCountry(country: Country) {
    setQuery('')
    setSelected(country)
    setCity(country.cities[0])
  }
  function changeCountry(name: string) {
    selectCountry(countries.find((item) => item.name === name) ?? countries[0])
  }
  return <div className="atlas-layout">
    <div ref={stage} className="atlas-stage" role="region" aria-label="Interactive 3D globe. Drag to rotate and select a country by clicking its marker or the globe surface.">
      {webgl ? <Canvas frameloop={visible ? "always" : "demand"} dpr={[1, 1.25]} camera={{ position: [0, 0, 3.25], fov: 42 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
        <color attach="background" args={[new Color('#101614')]} />
        <ambientLight intensity={1.2} />
        <directionalLight position={[-3, 2, 4]} intensity={2.5} color="#fff2d0" />
        <Suspense fallback={null}><Earth selected={selected} onSelect={selectCountry} reduced={Boolean(reduced)} /></Suspense>
        <Stars radius={6} depth={2} count={380} factor={1.3} saturation={0} fade speed={reduced ? 0 : .08} />
        <mesh rotation={[1.15,.15,-.4]}><torusGeometry args={[1.22,.003,6,100]} /><meshBasicMaterial color="#b99a65" /></mesh>
        <OrbitControls autoRotate={!reduced} autoRotateSpeed={.65} enablePan={false} enableZoom={false} rotateSpeed={.45} enableDamping={!reduced} dampingFactor={.08} />
      </Canvas> : <div className="atlas-globe-fallback" role="group" aria-label="WebGL is unavailable. Choose a country to explore."><span className="atlas-fallback-orb" />{countries.map((country) => <button key={country.name} type="button" className={`atlas-fallback-country ${country.name === selected.name ? 'is-active' : ''}`} onClick={() => selectCountry(country)}>{country.name}</button>)}</div>}
      <span className="atlas-instruction" aria-hidden="true">DRAG TO EXPLORE <span>·</span> SELECT A MARKER</span>
    </div>
    <aside className="atlas-panel" aria-label="Select a coaching location">
      <p className="section-label">Explore the atlas</p>
      <h3 className="atlas-country">{selected.name}</h3>
      <label className="atlas-field"><span>Search countries</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Enter a country" /></label>
      {query && <div className="country-results">{countries.filter(c => c.name.toLowerCase().includes(query.trim().toLowerCase())).map(c => <button type="button" key={c.name} onClick={() => selectCountry(c)}>{c.name}</button>)}{!countries.some(c => c.name.toLowerCase().includes(query.trim().toLowerCase())) && <p>No matching country.</p>}</div>}
      <label className="atlas-field"><span>Country</span><select aria-label="Select country" value={selected.name} onChange={(event) => changeCountry(event.target.value)}>{countries.map((country) => <option key={country.name} value={country.name}>{country.name}</option>)}</select></label>
      <label className="atlas-field"><span>City &amp; time zone</span><select aria-label="Select city and time zone" value={city.name} onChange={(event) => setCity(selected.cities.find((item) => item.name === event.target.value) ?? selected.cities[0])}>{selected.cities.map((item) => <option key={item.name} value={item.name}>{item.name} — {item.zone}</option>)}</select></label>
      <div className="atlas-clock"><span>LOCAL TIME</span><time>{clock || '—'}</time><small>{city.zone}</small></div>
      <p className="atlas-note">Private lessons, thoughtfully timed around life in {city.name}.</p>
    </aside>
  </div>
}

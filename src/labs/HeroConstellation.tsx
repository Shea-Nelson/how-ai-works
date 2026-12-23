import { Line, OrbitControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { WebGLCanvas } from '../components/WebGLCanvas'
import { useReducedMotion } from '../hooks/useReducedMotion'

type Node = { position: THREE.Vector3; layer: number }

function eraCount(year: number) {
  if (year < 1956) return 1
  if (year < 1969) return 8
  if (year < 1986) return 6
  if (year < 2012) return 18
  if (year < 2017) return 28
  return 42
}

function eraLabel(year: number) {
  if (year < 1943) return '1843 · Lovelace: machines that manipulate symbols'
  if (year < 1956) return '1943 · a single McCulloch–Pitts neuron'
  if (year < 1969) return '1958 · Rosenblatt’s perceptron with sensory inputs'
  if (year < 1986) return '1969 · winter, a sparse surviving network'
  if (year < 2012) return '1986–1998 · multilayer nets, convolutions, LSTM memory'
  if (year < 2017) return '2012 · deep GPU-trained stacks'
  return '2017–2026 · dense attention graph'
}

function buildNodes(count: number): Node[] {
  if (count === 1) return [{ position: new THREE.Vector3(0, 0, 0), layer: 0 }]
  const nodes: Node[] = []
  const layers = count < 10 ? 2 : count < 20 ? 3 : 4
  for (let i = 0; i < count; i += 1) {
    const layer = Math.floor((i / count) * layers)
    const inLayer = Math.ceil(count / layers)
    const idx = i % inLayer
    const x = (layer - (layers - 1) / 2) * 1.7
    const y = (idx - (inLayer - 1) / 2) * 0.42
    const z = Math.sin(i * 1.7) * 0.35
    nodes.push({ position: new THREE.Vector3(x, y, z), layer })
  }
  return nodes
}

function SignalScene({ year }: { year: number }) {
  const reduced = useReducedMotion()
  const group = useRef<THREE.Group>(null)
  const { pointer } = useThree()
  const count = eraCount(year)
  const nodes = useMemo(() => buildNodes(count), [count])
  const attention = year >= 2017

  const edges = useMemo(() => {
    const pairs: [THREE.Vector3, THREE.Vector3][] = []
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const sameNext = nodes[j].layer === nodes[i].layer + 1
        const attend = attention && Math.abs(i - j) % 3 === 0
        if (sameNext || attend) pairs.push([nodes[i].position, nodes[j].position])
      }
    }
    return pairs.slice(0, 90)
  }, [nodes, attention])

  useFrame((state) => {
    if (!group.current || reduced) return
    group.current.rotation.y = state.clock.elapsedTime * 0.12 + pointer.x * 0.25
    group.current.rotation.x = pointer.y * 0.15
  })

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 4, 6]} intensity={18} color="#d4a054" />
      <pointLight position={[-4, -2, 3]} intensity={10} color="#3ecfc4" />
      <group ref={group}>
        {edges.map((pair, index) => (
          <Line
            key={index}
            points={pair}
            color={attention ? '#2bb8ae' : '#c4923f'}
            transparent
            opacity={attention ? 0.42 : 0.55}
            lineWidth={1}
          />
        ))}
        {nodes.map((node, index) => (
          <mesh key={index} position={node.position}>
            <sphereGeometry args={[count === 1 ? 0.28 : 0.09, 16, 16]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? '#d4a054' : '#3ecfc4'}
              emissive={index % 2 === 0 ? '#d4a054' : '#3ecfc4'}
              emissiveIntensity={0.35}
            />
          </mesh>
        ))}
      </group>
      <OrbitControls enablePan={false} enableZoom={false} />
    </>
  )
}

export function HeroConstellation() {
  const [year, setYear] = useState(2017)
  return (
    <div>
      <WebGLCanvas
        label="Interactive 3D neural constellation that evolves from a single neuron to an attention graph"
        fallback={
          <p>
            WebGL is unavailable. The learning path still works: start with one neuron, then layers, then attention.
          </p>
        }
        camera={{ position: [0, 0, 8.4], fov: 42 }}
      >
        <SignalScene year={year} />
      </WebGLCanvas>
      <div className="lab-body">
        <div className="control">
          <label htmlFor="era-scrub">Scrub the era: {year}</label>
          <input
            id="era-scrub"
            type="range"
            min={1843}
            max={2026}
            value={year}
            onChange={(event) => setYear(Number(event.target.value))}
          />
        </div>
        <p className="lab-caption">{eraLabel(year)}. Move the pointer to tilt the constellation.</p>
      </div>
    </div>
  )
}

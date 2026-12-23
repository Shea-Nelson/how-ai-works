import { OrbitControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { WebGLCanvas } from '../components/WebGLCanvas'
import { useReducedMotion } from '../hooks/useReducedMotion'

function loss(x: number, z: number) {
  return 0.18 * (x * x + z * z) + 0.55 * Math.sin(1.3 * x) * Math.cos(1.1 * z) + 0.2 * Math.sin(2.2 * x + z)
}

function grad(x: number, z: number) {
  const e = 0.01
  return {
    dx: (loss(x + e, z) - loss(x - e, z)) / (2 * e),
    dz: (loss(x, z + e) - loss(x, z - e)) / (2 * e),
  }
}

function Terrain({
  marble,
  setMarble,
}: {
  marble: { x: number; z: number }
  setMarble: (p: { x: number; z: number }) => void
}) {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(6, 6, 70, 70)
    geo.rotateX(-Math.PI / 2)
    const pos = geo.attributes.position
    const colors = new Float32Array(pos.count * 3)
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      const y = loss(x, z)
      pos.setY(i, y)
      const t = THREE.MathUtils.clamp((y + 0.4) / 1.8, 0, 1)
      colors[i * 3] = 0.18 + t * 0.72
      colors[i * 3 + 1] = 0.28 + t * 0.42
      colors[i * 3 + 2] = 0.32 + (1 - t) * 0.28
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geo.computeVertexNormals()
    return geo
  }, [])

  return (
    <mesh
      geometry={geometry}
      onPointerDown={(event) => {
        event.stopPropagation()
        setMarble({ x: event.point.x, z: event.point.z })
      }}
    >
      <meshStandardMaterial vertexColors roughness={0.48} metalness={0.08} />
      <mesh position={[marble.x, loss(marble.x, marble.z) + 0.12, marble.z]}>
        <sphereGeometry args={[0.12, 20, 20]} />
        <meshStandardMaterial color="#d4a054" emissive="#d4a054" emissiveIntensity={0.4} />
      </mesh>
    </mesh>
  )
}

function Scene({
  marble,
  setMarble,
  playing,
  lr,
}: {
  marble: { x: number; z: number }
  setMarble: (p: { x: number; z: number }) => void
  playing: boolean
  lr: number
}) {
  const reduced = useReducedMotion()
  const live = useRef(marble)

  useFrame(() => {
    live.current = marble
    if (!playing || reduced) return
    const { dx, dz } = grad(live.current.x, live.current.z)
    let x = live.current.x - lr * dx
    let z = live.current.z - lr * dz
    x = THREE.MathUtils.clamp(x, -2.8, 2.8)
    z = THREE.MathUtils.clamp(z, -2.8, 2.8)
    setMarble({ x, z })
  })

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 3]} intensity={1.8} />
      <directionalLight position={[-3, 2, -2]} intensity={0.6} color="#3ecfc4" />
      <Terrain marble={marble} setMarble={setMarble} />
      <OrbitControls enablePan={false} />
    </>
  )
}

export function LossLandscape() {
  const [marble, setMarble] = useState({ x: 2.1, z: -1.8 })
  const [lr, setLr] = useState(0.12)
  const [playing, setPlaying] = useState(false)
  const height = loss(marble.x, marble.z)

  return (
    <section className="lab-frame" id="lab-loss">
      <div className="lab-head">
        <h3>3D Loss Landscape & Gradient Descent</h3>
        <span className="stat">loss {height.toFixed(3)}</span>
      </div>
      <div className="lab-body">
        <WebGLCanvas
          label="Interactive 3D loss landscape with a marble following gradient descent"
          fallback={<p>WebGL is unavailable. Gradient descent still means: step opposite the slope of the loss.</p>}
          camera={{ position: [4.2, 3.4, 4.8], fov: 42 }}
        >
          <Scene marble={marble} setMarble={setMarble} playing={playing} lr={lr} />
        </WebGLCanvas>
        <div className="lab-grid" style={{ marginTop: 16 }}>
          <div className="control">
            <label htmlFor="lr">Learning rate η = {lr.toFixed(2)}</label>
            <input id="lr" type="range" min={0.02} max={0.85} step={0.01} value={lr} onChange={(e) => setLr(Number(e.target.value))} />
          </div>
          <div className="chip-row">
            <button type="button" className="btn btn-primary" onClick={() => setPlaying((v) => !v)}>
              {playing ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setPlaying(false)
                setMarble({ x: 2.1, z: -1.8 })
              }}
            >
              Reset marble
            </button>
          </div>
        </div>
        <p className="lab-caption">
          Click the terrain to drop the marble. A modest learning rate rolls toward a valley. A high rate overshoots and
          can bounce or explode off the useful region.
        </p>
      </div>
    </section>
  )
}

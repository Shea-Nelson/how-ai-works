import { Line, OrbitControls } from '@react-three/drei'
import { useMemo, useState } from 'react'
import * as THREE from 'three'
import { WebGLCanvas } from '../components/WebGLCanvas'

type Word = { word: string; cluster: string; pos: [number, number, number] }

const WORDS: Word[] = [
  { word: 'king', cluster: 'royalty', pos: [1.6, 1.1, 0.2] },
  { word: 'queen', cluster: 'royalty', pos: [1.5, 1.0, 1.1] },
  { word: 'prince', cluster: 'royalty', pos: [1.9, 0.6, 0.4] },
  { word: 'man', cluster: 'people', pos: [0.4, 0.2, 0.1] },
  { word: 'woman', cluster: 'people', pos: [0.3, 0.1, 1.0] },
  { word: 'paris', cluster: 'capitals', pos: [-1.6, 0.8, 0.3] },
  { word: 'france', cluster: 'countries', pos: [-1.8, 0.2, 0.1] },
  { word: 'tokyo', cluster: 'capitals', pos: [-1.4, 0.9, 1.2] },
  { word: 'japan', cluster: 'countries', pos: [-1.6, 0.3, 1.1] },
  { word: 'berlin', cluster: 'capitals', pos: [-1.1, 1.1, 0.6] },
  { word: 'cat', cluster: 'animals', pos: [0.2, -1.4, 0.2] },
  { word: 'kitten', cluster: 'animals', pos: [0.5, -1.6, 0.4] },
  { word: 'dog', cluster: 'animals', pos: [-0.2, -1.5, 0.1] },
  { word: 'gpu', cluster: 'tech', pos: [1.5, -1.1, -1.1] },
  { word: 'cuda', cluster: 'tech', pos: [1.8, -0.8, -1.3] },
  { word: 'tensor', cluster: 'tech', pos: [1.2, -1.3, -0.8] },
]

const COLORS: Record<string, string> = {
  royalty: '#d4a054',
  people: '#f0c57a',
  capitals: '#3ecfc4',
  countries: '#7ee8df',
  animals: '#e07a5f',
  tech: '#9ad0ff',
}

function cosine(a: THREE.Vector3, b: THREE.Vector3) {
  return a.dot(b) / (a.length() * b.length())
}

function Scene({ analogy }: { analogy: 'royalty' | 'capitals' | null }) {
  const vectors = useMemo(
    () => Object.fromEntries(WORDS.map((item) => [item.word, new THREE.Vector3(...item.pos)])),
    [],
  )

  const arrow = useMemo(() => {
    if (analogy === 'royalty') {
      const result = vectors.king.clone().sub(vectors.man).add(vectors.woman)
      return { from: vectors.king, to: result, target: vectors.queen, label: 'king − man + woman' }
    }
    if (analogy === 'capitals') {
      const result = vectors.paris.clone().sub(vectors.france).add(vectors.japan)
      return { from: vectors.paris, to: result, target: vectors.tokyo, label: 'paris − france + japan' }
    }
    return null
  }, [analogy, vectors])

  return (
    <>
      <ambientLight intensity={0.8} />
      <pointLight position={[3, 3, 4]} intensity={12} />
      {WORDS.map((item) => (
        <mesh key={item.word} position={item.pos}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color={COLORS[item.cluster]} emissive={COLORS[item.cluster]} emissiveIntensity={0.35} />
        </mesh>
      ))}
      {arrow && (
        <>
          <Line points={[arrow.from, arrow.to]} color="#d4a054" lineWidth={2} />
          <mesh position={arrow.to}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
        </>
      )}
      <OrbitControls />
    </>
  )
}

export function EmbeddingExplorer() {
  const [analogy, setAnalogy] = useState<'royalty' | 'capitals' | null>('royalty')
  const vectors = useMemo(
    () => Object.fromEntries(WORDS.map((item) => [item.word, new THREE.Vector3(...item.pos)])),
    [],
  )
  const score =
    analogy === 'royalty'
      ? cosine(vectors.king.clone().sub(vectors.man).add(vectors.woman), vectors.queen)
      : analogy === 'capitals'
        ? cosine(vectors.paris.clone().sub(vectors.france).add(vectors.japan), vectors.tokyo)
        : cosine(vectors.cat, vectors.kitten)

  return (
    <section className="lab-frame" id="lab">
      <div className="lab-head">
        <h3>3D Semantic Embedding Space</h3>
        <span className="stat">cosine {score.toFixed(3)}</span>
      </div>
      <div className="lab-body">
        <WebGLCanvas
          label="Orbitable 3D word embedding clusters with analogy arrows"
          fallback={<p>WebGL is unavailable. Embeddings still place similar words nearby so analogies become arithmetic.</p>}
          camera={{ position: [3.4, 2.2, 4.2], fov: 45 }}
        >
          <Scene analogy={analogy} />
        </WebGLCanvas>
        <div className="chip-row" style={{ marginTop: 12 }}>
          <button type="button" className="chip" aria-pressed={analogy === 'royalty'} onClick={() => setAnalogy('royalty')}>
            King − Man + Woman ≈ Queen
          </button>
          <button type="button" className="chip" aria-pressed={analogy === 'capitals'} onClick={() => setAnalogy('capitals')}>
            Paris − France + Japan ≈ Tokyo
          </button>
          <button type="button" className="chip" aria-pressed={analogy === null} onClick={() => setAnalogy(null)}>
            Free orbit
          </button>
        </div>
        <div className="chip-row" style={{ marginTop: 12 }}>
          {WORDS.map((item) => (
            <span key={item.word} className="badge" style={{ borderColor: COLORS[item.cluster], color: COLORS[item.cluster] }}>
              {item.word}
            </span>
          ))}
        </div>
        <p className="lab-caption">
          Teaching coordinates, not a live Word2Vec model. Gold is royalty, cream is people, teal is capitals and
          countries, coral is animals, blue is hardware. Analogy mode draws the vector arithmetic and reports cosine
          similarity to the expected neighbor.
        </p>
      </div>
    </section>
  )
}

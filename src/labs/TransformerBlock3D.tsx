import { OrbitControls } from '@react-three/drei'
import { useState } from 'react'
import { WebGLCanvas } from '../components/WebGLCanvas'

const LAYERS = [
  {
    id: 'tokens',
    name: 'Input Tokens',
    y: -2.6,
    color: '#8f8778',
    equation: 'text → BPE ids',
    criticality: 'Foundational',
    detail: 'The model never sees raw characters as the main unit. Tokenization decides the sequence the rest of the stack will process. Remove it and there is no discrete input.',
  },
  {
    id: 'embed',
    name: 'Embeddings + Position',
    y: -1.7,
    color: '#d4a054',
    equation: 'x = E[token] + PE(pos)',
    criticality: 'Foundational',
    detail: 'Lookup turns ids into vectors. Positional waves or rotary codes inject order. Without position, attention sees a bag of tokens.',
  },
  {
    id: 'attn',
    name: 'Multi-Head Self-Attention',
    y: -0.8,
    color: '#3ecfc4',
    equation: 'softmax(QKᵀ / √dₖ) V',
    criticality: 'Foundational',
    detail: 'Tokens exchange information in parallel. Remove attention and the transformer collapses into independent per-token MLPs with no context.',
  },
  {
    id: 'norm1',
    name: 'Add & Norm',
    y: 0,
    color: '#7ee8df',
    equation: 'LayerNorm(x + Attn(x))',
    criticality: 'Core',
    detail: 'Residuals keep the original signal alive. LayerNorm stabilizes scale. Remove either and deep stacks become hard or impossible to train.',
  },
  {
    id: 'ffn',
    name: 'Feed-Forward Network',
    y: 0.8,
    color: '#f0c57a',
    equation: 'W₂ GELU(W₁ x)',
    criticality: 'Foundational',
    detail: 'Each position computes privately after mixing. Much of the model’s stored knowledge lives here. Remove the FFN and the block can route but barely transform.',
  },
  {
    id: 'out',
    name: 'Linear + Softmax',
    y: 1.6,
    color: '#e07a5f',
    equation: 'P(next) = softmax(W x)',
    criticality: 'Core',
    detail: 'The final projection scores every vocabulary item. Softmax turns scores into a distribution for sampling or greedy decoding.',
  },
]

function Stack({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <>
      <ambientLight intensity={0.75} />
      <pointLight position={[3, 4, 4]} intensity={16} color="#d4a054" />
      {LAYERS.map((layer) => (
        <mesh
          key={layer.id}
          position={[0, layer.y, selected === layer.id ? 0.35 : 0]}
          onClick={(event) => {
            event.stopPropagation()
            onSelect(layer.id)
          }}
        >
          <boxGeometry args={[2.8, 0.38, 1.5]} />
          <meshStandardMaterial
            color={layer.color}
            emissive={layer.color}
            emissiveIntensity={selected === layer.id ? 0.45 : 0.12}
          />
        </mesh>
      ))}
      <OrbitControls enablePan={false} />
    </>
  )
}

export function TransformerBlock3D() {
  const [selected, setSelected] = useState('attn')
  const layer = LAYERS.find((item) => item.id === selected) ?? LAYERS[2]

  return (
    <section className="lab-frame" id="lab-block">
      <div className="lab-head">
        <h3>3D Exploded Transformer Block</h3>
        <span className="stat">{layer.criticality}</span>
      </div>
      <div className="lab-body lab-grid">
        <WebGLCanvas
          label="Exploded 3D transformer stack. Click a layer to inspect it."
          fallback={<p>WebGL is unavailable. Use the layer list to inspect each transformer component.</p>}
          camera={{ position: [4.8, 0.1, 6.0], fov: 42 }}
        >
          <Stack selected={selected} onSelect={setSelected} />
        </WebGLCanvas>
        <div>
          <div className="chip-row">
            {LAYERS.map((item) => (
              <button key={item.id} type="button" className="chip" aria-pressed={selected === item.id} onClick={() => setSelected(item.id)}>
                {item.name}
              </button>
            ))}
          </div>
          <h3 style={{ marginTop: 16 }}>{layer.name}</h3>
          <p className="eq">{layer.equation}</p>
          <p>{layer.detail}</p>
        </div>
      </div>
    </section>
  )
}

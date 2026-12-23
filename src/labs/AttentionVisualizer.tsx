import { useMemo, useState } from 'react'

type Head = 'coreference' | 'syntax' | 'semantic'

const SENTENCES = {
  tired: 'The animal didn\'t cross the street because it was too tired'.split(' '),
  wide: 'The animal didn\'t cross the street because it was too wide'.split(' '),
  trophy: 'The trophy doesn\'t fit in the suitcase because it is too big'.split(' '),
}

function weightsFor(tokens: string[], focus: number, head: Head) {
  const scores = tokens.map((token, index) => {
    const word = token.toLowerCase().replace(/[^a-z']/g, '')
    let score = 0.08
    if (index === focus) score += 0.35
    if (head === 'coreference' && (word === 'it' || word === 'animal' || word === 'street' || word === 'trophy' || word === 'suitcase')) {
      score += 0.25
    }
    if (head === 'syntax' && Math.abs(index - focus) === 1) score += 0.3
    if (head === 'semantic' && ['tired', 'wide', 'big', 'cross', 'fit'].includes(word)) score += 0.28
    if (tokens[focus].toLowerCase() === 'it') {
      const tired = tokens.some((t) => t.toLowerCase().includes('tired'))
      const wide = tokens.some((t) => t.toLowerCase().includes('wide'))
      const big = tokens.some((t) => t.toLowerCase().includes('big'))
      if (tired && word === 'animal') score += 0.55
      if (wide && word === 'street') score += 0.55
      if (big && word === 'trophy') score += 0.55
    }
    return score
  })
  const sum = scores.reduce((a, b) => a + b, 0)
  return scores.map((s) => s / sum)
}

export function AttentionVisualizer() {
  const [key, setKey] = useState<keyof typeof SENTENCES>('tired')
  const [focus, setFocus] = useState(7)
  const [head, setHead] = useState<Head>('coreference')
  const tokens = SENTENCES[key]
  const weights = useMemo(() => weightsFor(tokens, Math.min(focus, tokens.length - 1), head), [tokens, focus, head])

  return (
    <section className="lab-frame" id="lab-attention">
      <div className="lab-head">
        <h3>Interactive Self-Attention Visualizer</h3>
        <span className="stat">{head} head</span>
      </div>
      <div className="lab-body">
        <div className="chip-row">
          <button type="button" className="chip" aria-pressed={key === 'tired'} onClick={() => { setKey('tired'); setFocus(7) }}>
            too tired
          </button>
          <button type="button" className="chip" aria-pressed={key === 'wide'} onClick={() => { setKey('wide'); setFocus(7) }}>
            too wide
          </button>
          <button type="button" className="chip" aria-pressed={key === 'trophy'} onClick={() => { setKey('trophy'); setFocus(7) }}>
            trophy / suitcase
          </button>
        </div>
        <div className="chip-row" style={{ marginTop: 10 }}>
          {(['coreference', 'syntax', 'semantic'] as Head[]).map((item) => (
            <button key={item} type="button" className="chip" aria-pressed={head === item} onClick={() => setHead(item)}>
              {item} head
            </button>
          ))}
        </div>
        <div style={{ margin: '16px 0' }}>
          {tokens.map((token, index) => (
            <button
              key={`${token}-${index}`}
              type="button"
              className="token"
              aria-pressed={focus === index}
              onClick={() => setFocus(index)}
              style={{ opacity: 0.45 + weights[index] * 1.4 }}
            >
              {token}
            </button>
          ))}
        </div>
        <svg viewBox="0 0 720 220" className="attention-svg" role="img" aria-label="Attention arcs from the selected token">
          {tokens.map((token, index) => {
            const x1 = 40 + focus * (640 / Math.max(tokens.length - 1, 1))
            const x2 = 40 + index * (640 / Math.max(tokens.length - 1, 1))
            const mid = (x1 + x2) / 2
            const lift = 24 + weights[index] * 150
            return (
              <g key={index}>
                <path
                  d={`M ${x1} 190 Q ${mid} ${190 - lift} ${x2} 190`}
                  fill="none"
                  stroke="#3ecfc4"
                  strokeWidth={1.2 + weights[index] * 10}
                  opacity={0.28 + weights[index]}
                />
                <text x={x2} y="210" textAnchor="middle" fill="currentColor" fontSize="9">
                  {token}
                </text>
              </g>
            )
          })}
        </svg>
        <div className="callout">
          <strong>Q / K / V intuition. </strong>
          The selected token emits a Query: “what am I looking for?” Every token, including itself, offers a Key: “what do I
          contain?” Softmax turns those matches into weights. Values carry the content that actually gets mixed. Click “it”
          in the tired sentence and the coreference head should lean toward animal; in the wide sentence, toward street.
        </div>
        <p className="eq">softmax(QKᵀ / √dₖ) V</p>
        <p className="lab-caption">
          Weights here are pedagogical, hand-shaped to teach the classic Winograd-style ambiguity. A real model learns them.
        </p>
      </div>
    </section>
  )
}

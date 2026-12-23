import { useMemo, useState } from 'react'

const CANDIDATES = [
  { token: 'attention', logit: 3.4 },
  { token: 'weights', logit: 2.7 },
  { token: 'layers', logit: 2.2 },
  { token: 'tokens', logit: 1.8 },
  { token: 'history', logit: 1.1 },
  { token: 'bananas', logit: 0.2 },
]

function softmax(temp: number) {
  const scaled = CANDIDATES.map((item) => Math.exp(item.logit / Math.max(temp, 0.05)))
  const sum = scaled.reduce((a, b) => a + b, 0)
  return CANDIDATES.map((item, i) => ({ ...item, p: scaled[i] / sum }))
}

function applyTopP(rows: { token: string; logit: number; p: number }[], topP: number) {
  const sorted = [...rows].sort((a, b) => b.p - a.p)
  let cum = 0
  const keep = new Set<string>()
  for (const row of sorted) {
    keep.add(row.token)
    cum += row.p
    if (cum >= topP) break
  }
  const filtered = rows.map((row) => ({ ...row, p: keep.has(row.token) ? row.p : 0 }))
  const sum = filtered.reduce((a, b) => a + b.p, 0) || 1
  return filtered.map((row) => ({ ...row, p: row.p / sum }))
}

export function TokenSampler() {
  const [temp, setTemp] = useState(0.9)
  const [topP, setTopP] = useState(0.9)
  const [sampled, setSampled] = useState('attention')
  const dist = useMemo(() => applyTopP(softmax(temp), topP), [temp, topP])

  const sample = () => {
    const r = Math.random()
    let acc = 0
    for (const row of dist) {
      acc += row.p
      if (r <= acc) {
        setSampled(row.token)
        return
      }
    }
    setSampled(dist[0].token)
  }

  return (
    <section className="lab-frame" id="lab-sample">
      <div className="lab-head">
        <h3>Next-Token Sampling Lab</h3>
        <span className="stat">sampled “{sampled}”</span>
      </div>
      <div className="lab-body">
        <p>
          Prompt: <span className="mono">The museum exhibit explains that transformers mix</span>
        </p>
        <div className="control">
          <label htmlFor="temp">Temperature = {temp.toFixed(2)}</label>
          <input id="temp" type="range" min={0.1} max={1.8} step={0.05} value={temp} onChange={(e) => setTemp(Number(e.target.value))} />
        </div>
        <div className="control">
          <label htmlFor="topp">Top-P = {topP.toFixed(2)}</label>
          <input id="topp" type="range" min={0.3} max={1} step={0.01} value={topP} onChange={(e) => setTopP(Number(e.target.value))} />
        </div>
        {dist.map((row) => (
          <div className="prob-row" key={row.token}>
            <span className="mono">{row.token}</span>
            <div className="prob-bar">
              <span style={{ width: `${row.p * 100}%` }} />
            </div>
            <span className="mono">{(row.p * 100).toFixed(1)}%</span>
          </div>
        ))}
        <button type="button" className="btn btn-primary" onClick={sample} style={{ marginTop: 12 }}>
          Sample next token
        </button>
        <p className="lab-caption">
          Low temperature sharpens the favorite. High temperature flattens the distribution and lets odd tokens through.
          Top-P keeps the smallest set of tokens whose probabilities sum past the threshold, then renormalizes.
        </p>
      </div>
    </section>
  )
}

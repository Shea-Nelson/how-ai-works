import { useEffect, useMemo, useRef, useState } from 'react'

type Point = { x: number; y: number; label: 1 | -1 }

const AND_POINTS: Point[] = [
  { x: -0.7, y: -0.7, label: -1 },
  { x: -0.7, y: 0.7, label: -1 },
  { x: 0.7, y: -0.7, label: -1 },
  { x: 0.7, y: 0.7, label: 1 },
]

const XOR_POINTS: Point[] = [
  { x: -0.7, y: -0.7, label: -1 },
  { x: -0.7, y: 0.7, label: 1 },
  { x: 0.7, y: -0.7, label: 1 },
  { x: 0.7, y: 0.7, label: -1 },
]

function predict(w1: number, w2: number, b: number, x: number, y: number) {
  return w1 * x + w2 * y + b >= 0 ? 1 : -1
}

export function PerceptronPlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [w1, setW1] = useState(1)
  const [w2, setW2] = useState(1)
  const [b, setB] = useState(-0.4)
  const [xor, setXor] = useState(false)
  const [points, setPoints] = useState<Point[]>(AND_POINTS)

  const accuracy = useMemo(() => {
    const hits = points.filter((p) => predict(w1, w2, b, p.x, p.y) === p.label).length
    return points.length ? hits / points.length : 0
  }, [points, w1, w2, b])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const size = 420
    canvas.width = size
    canvas.height = size
    const styles = getComputedStyle(document.documentElement)
    const bg = styles.getPropertyValue('--bg-inset').trim()
    const gold = styles.getPropertyValue('--gold').trim()
    const teal = styles.getPropertyValue('--teal').trim()
    const text = styles.getPropertyValue('--text-3').trim()
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, size, size)
    ctx.strokeStyle = text
    ctx.beginPath()
    ctx.moveTo(size / 2, 0)
    ctx.lineTo(size / 2, size)
    ctx.moveTo(0, size / 2)
    ctx.lineTo(size, size / 2)
    ctx.stroke()

    const toCanvas = (x: number, y: number) => ({
      cx: ((x + 1) / 2) * size,
      cy: ((1 - y) / 2) * size,
    })

    if (Math.abs(w2) > 0.001) {
      const yAt = (x: number) => -(w1 * x + b) / w2
      const p1 = toCanvas(-1, yAt(-1))
      const p2 = toCanvas(1, yAt(1))
      ctx.strokeStyle = gold
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(p1.cx, p1.cy)
      ctx.lineTo(p2.cx, p2.cy)
      ctx.stroke()
    }

    for (const point of points) {
      const { cx, cy } = toCanvas(point.x, point.y)
      const ok = predict(w1, w2, b, point.x, point.y) === point.label
      ctx.beginPath()
      ctx.fillStyle = point.label === 1 ? teal : gold
      ctx.arc(cx, cy, 8, 0, Math.PI * 2)
      ctx.fill()
      if (!ok) {
        ctx.strokeStyle = '#e07a5f'
        ctx.lineWidth = 2
        ctx.stroke()
      }
    }
  }, [points, w1, w2, b])

  return (
    <section className="lab-frame" id="lab">
      <div className="lab-head">
        <h3>Interactive Perceptron Playground</h3>
        <span className="stat">accuracy {(accuracy * 100).toFixed(0)}%</span>
      </div>
      <div className="lab-body lab-grid">
        <canvas
          ref={canvasRef}
          className="points-canvas"
          width={420}
          height={420}
          aria-label="Perceptron decision boundary. Click to add a point."
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect()
            const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
            const y = 1 - ((event.clientY - rect.top) / rect.height) * 2
            setPoints((current) => [...current, { x, y, label: event.shiftKey ? -1 : 1 }])
          }}
        />
        <div>
          <div className="control">
            <label htmlFor="w1">Weight w₁ = {w1.toFixed(2)}</label>
            <input id="w1" type="range" min={-2} max={2} step={0.01} value={w1} onChange={(e) => setW1(Number(e.target.value))} />
          </div>
          <div className="control">
            <label htmlFor="w2">Weight w₂ = {w2.toFixed(2)}</label>
            <input id="w2" type="range" min={-2} max={2} step={0.01} value={w2} onChange={(e) => setW2(Number(e.target.value))} />
          </div>
          <div className="control">
            <label htmlFor="bias">Bias b = {b.toFixed(2)}</label>
            <input id="bias" type="range" min={-2} max={2} step={0.01} value={b} onChange={(e) => setB(Number(e.target.value))} />
          </div>
          <div className="chip-row">
            <button
              type="button"
              className="chip"
              aria-pressed={!xor}
              onClick={() => {
                setXor(false)
                setPoints(AND_POINTS)
              }}
            >
              AND mode
            </button>
            <button
              type="button"
              className="chip"
              aria-pressed={xor}
              onClick={() => {
                setXor(true)
                setPoints(XOR_POINTS)
              }}
            >
              XOR mode
            </button>
            <button type="button" className="chip" onClick={() => setPoints(xor ? XOR_POINTS : AND_POINTS)}>
              Reset points
            </button>
          </div>
          <p className="lab-caption">
            Click to add a positive point. Shift-click to add a negative point. The gold line is w₁x + w₂y + b = 0.
            {xor
              ? ' In XOR mode no straight line can isolate the teal points: a single perceptron fails.'
              : ' AND is linearly separable, so the perceptron can succeed.'}
          </p>
        </div>
      </div>
    </section>
  )
}

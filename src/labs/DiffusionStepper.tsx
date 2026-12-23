import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

function drawClean(ctx: CanvasRenderingContext2D, size: number) {
  ctx.fillStyle = '#1a140c'
  ctx.fillRect(0, 0, size, size)
  ctx.fillStyle = '#d4a054'
  ctx.beginPath()
  ctx.arc(size * 0.5, size * 0.42, size * 0.18, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#3ecfc4'
  ctx.fillRect(size * 0.28, size * 0.62, size * 0.44, size * 0.18)
  ctx.fillStyle = '#f3eee3'
  ctx.fillRect(size * 0.46, size * 0.66, size * 0.08, size * 0.14)
}

export function DiffusionStepper() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cleanRef = useRef<ImageData | null>(null)
  const noiseRef = useRef<Float32Array | null>(null)
  const [t, setT] = useState(100)
  const [playing, setPlaying] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const size = 220
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    drawClean(ctx, size)
    cleanRef.current = ctx.getImageData(0, 0, size, size)
    const noise = new Float32Array(size * size * 3)
    for (let i = 0; i < noise.length; i += 1) noise[i] = Math.random() * 255
    noiseRef.current = noise
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const clean = cleanRef.current
    const noise = noiseRef.current
    if (!canvas || !clean || !noise) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const mix = t / 100
    const image = ctx.createImageData(clean.width, clean.height)
    for (let i = 0, p = 0; i < clean.data.length; i += 4, p += 3) {
      image.data[i] = clean.data[i] * (1 - mix) + noise[p] * mix
      image.data[i + 1] = clean.data[i + 1] * (1 - mix) + noise[p + 1] * mix
      image.data[i + 2] = clean.data[i + 2] * (1 - mix) + noise[p + 2] * mix
      image.data[i + 3] = 255
    }
    ctx.putImageData(image, 0, 0)
  }, [t])

  useEffect(() => {
    if (!playing || reduced) return
    const id = window.setInterval(() => {
      setT((value) => {
        if (value <= 0) {
          setPlaying(false)
          return 0
        }
        return value - 2
      })
    }, 60)
    return () => window.clearInterval(id)
  }, [playing, reduced])

  return (
    <section className="lab-frame" id="lab-diffusion">
      <div className="lab-head">
        <h3>Diffusion Denoising Stepper</h3>
        <span className="stat">t = {t}%</span>
      </div>
      <div className="lab-body lab-grid">
        <canvas ref={canvasRef} className="diffusion-canvas" width={220} height={220} aria-label="Denoising from noise to a structured exhibit icon" />
        <div>
          <div className="control">
            <label htmlFor="noise-t">Noise schedule t = {t}%</label>
            <input id="noise-t" type="range" min={0} max={100} value={t} onChange={(e) => setT(Number(e.target.value))} />
          </div>
          <div className="chip-row">
            <button type="button" className="btn btn-primary" onClick={() => setPlaying((v) => !v)}>
              {playing ? 'Pause' : 'Auto-play denoise'}
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setPlaying(false)
                setT(100)
              }}
            >
              Reset to noise
            </button>
          </div>
          <p className="lab-caption">
            A teaching simulation of reverse diffusion: at t = 100% the canvas is pure noise; at t = 0% the structured
            image remains. Real models predict the noise residual at each step and subtract it.
          </p>
        </div>
      </div>
    </section>
  )
}

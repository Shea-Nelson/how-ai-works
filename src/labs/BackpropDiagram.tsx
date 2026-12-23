import { useEffect, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const STEPS = [
  { title: 'Forward pass', detail: 'Inputs x flow through hidden activations h = f(Wx + b) to a prediction ŷ.' },
  { title: 'Loss', detail: 'A loss L(ŷ, y) scores the mistake. Cross-entropy or squared error turns error into a number.' },
  { title: 'Backward pass', detail: 'The chain rule sends ∂L/∂h backward. Each weight learns how much it contributed.' },
  { title: 'Update', detail: 'Gradient descent nudges every weight: w ← w − η ∂L/∂w. The next forward pass should hurt less.' },
]

export function BackpropDiagram() {
  const [step, setStep] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2200)
    return () => window.clearInterval(id)
  }, [reduced])

  const forward = step === 0 || step === 1
  const backward = step === 2 || step === 3

  return (
    <section className="lab-frame" id="lab-backprop">
      <div className="lab-head">
        <h3>Animated Forward & Backward Pass</h3>
        <span className="stat">
          step {step + 1} / {STEPS.length}
        </span>
      </div>
      <div className="lab-body">
        <svg viewBox="0 0 720 220" className="attention-svg" role="img" aria-label="Forward and backward pass through a small network">
          {[80, 220, 360, 500].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy="70" r="18" fill={forward ? '#3ecfc4' : '#334'} />
              <circle cx={x} cy="150" r="18" fill={forward ? '#3ecfc4' : '#334'} />
              {i < 3 && (
                <>
                  <line x1={x + 18} y1="70" x2={x + 122} y2="70" stroke={forward ? '#d4a054' : backward ? '#e07a5f' : '#666'} strokeWidth="3" />
                  <line x1={x + 18} y1="150" x2={x + 122} y2="150" stroke={forward ? '#d4a054' : backward ? '#e07a5f' : '#666'} strokeWidth="3" />
                  <line x1={x + 18} y1="70" x2={x + 122} y2="150" stroke={forward ? '#d4a054' : backward ? '#e07a5f' : '#555'} strokeWidth="2" />
                  <line x1={x + 18} y1="150" x2={x + 122} y2="70" stroke={forward ? '#d4a054' : backward ? '#e07a5f' : '#555'} strokeWidth="2" />
                </>
              )}
            </g>
          ))}
          <text x="80" y="200" textAnchor="middle" fill="currentColor" fontSize="12">
            input
          </text>
          <text x="220" y="200" textAnchor="middle" fill="currentColor" fontSize="12">
            hidden
          </text>
          <text x="360" y="200" textAnchor="middle" fill="currentColor" fontSize="12">
            hidden
          </text>
          <text x="500" y="200" textAnchor="middle" fill="currentColor" fontSize="12">
            output
          </text>
          <text x="620" y="110" fill="#d4a054" fontSize="14">
            {step === 1 ? 'L' : step >= 2 ? '∂L' : 'ŷ'}
          </text>
        </svg>
        <div className="chip-row">
          {STEPS.map((item, index) => (
            <button key={item.title} type="button" className="chip" aria-pressed={step === index} onClick={() => setStep(index)}>
              {item.title}
            </button>
          ))}
        </div>
        <p>
          <strong>{STEPS[step].title}. </strong>
          {STEPS[step].detail}
        </p>
      </div>
    </section>
  )
}

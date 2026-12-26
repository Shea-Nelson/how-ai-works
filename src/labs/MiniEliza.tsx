import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { ELIZA_RULES, replyEliza, type ElizaTurn } from './eliza'

type ChatLine = {
  role: 'user' | 'bot'
  text: string
  turn?: ElizaTurn
}

const STARTERS = ['Hello', 'I feel tired today', 'My boss ignored me', 'The sky is green']

export function MiniEliza() {
  const inputId = useId()
  const logRef = useRef<HTMLDivElement>(null)
  const [draft, setDraft] = useState('')
  const [inside, setInside] = useState<'rules' | 'llm'>('rules')
  const [catchallIndex, setCatchallIndex] = useState(0)
  const [lines, setLines] = useState<ChatLine[]>([
    { role: 'bot', text: 'Hello. I am a tiny rule-based therapist. Type a sentence and watch which if-statement fires.' },
  ])
  const lastTurn = [...lines].reverse().find((line) => line.turn)?.turn

  useEffect(() => {
    const log = logRef.current
    if (!log) return
    log.scrollTop = log.scrollHeight
  }, [lines])

  const send = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const turn = replyEliza(trimmed, catchallIndex)
    if (turn.ruleId === 'catchall') setCatchallIndex((value) => value + 1)
    setLines((current) => [
      ...current,
      { role: 'user', text: trimmed },
      { role: 'bot', text: turn.reply, turn },
    ])
    setDraft('')
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    send(draft)
  }

  return (
    <section className="lab-frame" id="lab-eliza">
      <div className="lab-head">
        <h3>Mini ELIZA Lab</h3>
        <span className="stat">{lastTurn ? lastTurn.ruleLabel : 'waiting for a rule'}</span>
      </div>
      <div className="lab-body">
        <div className="black-box" aria-labelledby="black-box-title">
          <p className="kicker" id="black-box-title">
            Same chat box, different insides
          </p>
          <div className="black-box-row">
            <div className="black-box-cell">
              <span className="badge">Input</span>
              <p>Your typed message</p>
            </div>
            <span className="black-box-arrow" aria-hidden="true">
              →
            </span>
            <div className="black-box-cell black-box-process">
              <span className="badge badge-gold">Process</span>
              <div className="chip-row">
                <button type="button" className="chip" aria-pressed={inside === 'rules'} onClick={() => setInside('rules')}>
                  If-statements
                </button>
                <button type="button" className="chip" aria-pressed={inside === 'llm'} onClick={() => setInside('llm')}>
                  LLM
                </button>
              </div>
              <p>
                {inside === 'rules'
                  ? 'This lab runs transparent pattern rules. Nothing here understands the sentence.'
                  : 'A production chat box can keep this same input and output while the process becomes next-token prediction over a file of weights.'}
              </p>
            </div>
            <span className="black-box-arrow" aria-hidden="true">
              →
            </span>
            <div className="black-box-cell">
              <span className="badge">Output</span>
              <p>A reply in the same window</p>
            </div>
          </div>
        </div>

        <ol className="rule-list">
          {ELIZA_RULES.map((rule) => (
            <li key={rule.id} className={lastTurn?.ruleId === rule.id ? 'is-fired' : undefined}>
              <strong>{rule.label}.</strong> {rule.pattern}
            </li>
          ))}
        </ol>

        <div className="chat-log" ref={logRef} role="log" aria-live="polite" aria-relevant="additions">
          {lines.map((line, index) => (
            <div key={`${line.role}-${index}`} className={`chat-bubble chat-${line.role}`}>
              <span className="chat-role">{line.role === 'user' ? 'You' : 'Mini ELIZA'}</span>
              <p>{line.text}</p>
              {line.turn ? (
                <p className="rule-fired">
                  Rule fired: <strong>{line.turn.ruleLabel}</strong> — {line.turn.pattern}
                </p>
              ) : null}
            </div>
          ))}
        </div>

        <div className="chip-row" style={{ marginBottom: 12 }}>
          {STARTERS.map((starter) => (
            <button key={starter} type="button" className="chip" onClick={() => send(starter)}>
              {starter}
            </button>
          ))}
        </div>

        <form className="chat-form" onSubmit={onSubmit}>
          <label htmlFor={inputId}>Your message</label>
          <div className="chat-form-row">
            <input
              id={inputId}
              name="eliza-message"
              className="search"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              autoComplete="off"
              placeholder="Try “I feel…” or “my …”"
            />
            <button type="submit" className="btn btn-primary">
              Send
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setLines([
                  {
                    role: 'bot',
                    text: 'Hello. I am a tiny rule-based therapist. Type a sentence and watch which if-statement fires.',
                  },
                ])
                setCatchallIndex(0)
                setDraft('')
              }}
            >
              Reset chat
            </button>
          </div>
        </form>
        <p className="lab-caption">
          Each reply is chosen by the first matching if-statement. The highlighted rule is the one that just fired. A
          fluent answer is not evidence of understanding.
        </p>
      </div>
    </section>
  )
}

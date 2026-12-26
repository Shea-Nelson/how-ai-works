import { useState } from 'react'

const TURNS = [
  {
    user: 'Always answer in one sentence.',
    assistant: 'Understood. I will keep replies to a single sentence.',
  },
  {
    user: 'What is a token?',
    assistant: 'A token is a reusable piece of text that a language model reads instead of raw words.',
  },
  {
    user: 'And embeddings?',
    assistant: 'Embeddings turn those tokens into vectors so similar meanings sit nearby.',
  },
  {
    user: 'Keep going, and remember the one-sentence rule.',
    assistant: 'Each new request still has to resend that earlier instruction, because the model itself stored nothing.',
  },
]

export function StatelessTurn() {
  const [turn, setTurn] = useState(1)
  const visible = TURNS.slice(0, turn)
  const latest = visible[visible.length - 1]

  return (
    <section className="lab-frame" id="lab-stateless">
      <div className="lab-head">
        <h3>Stateless Conversation Lab</h3>
        <span className="stat">turn {turn} of {TURNS.length}</span>
      </div>
      <div className="lab-body">
        <p>
          The chat window looks continuous. The model call is not. Every turn rebuilds one package: system prompt, full
          history, then the new message.
        </p>
        <div className="payload-stack" aria-live="polite">
          <div className="payload-block">
            <span className="badge badge-gold">System prompt</span>
            <p>You are a careful museum guide. Follow the visitor’s formatting rules.</p>
          </div>
          <div className="payload-block">
            <span className="badge">Conversation history</span>
            {visible.slice(0, -1).length ? (
              <ul>
                {visible.slice(0, -1).map((item) => (
                  <li key={item.user}>
                    <strong>Visitor:</strong> {item.user}
                    <br />
                    <strong>Guide:</strong> {item.assistant}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No earlier turns yet. History is empty on the first request.</p>
            )}
          </div>
          <div className="payload-block">
            <span className="badge">New message</span>
            <p>{latest.user}</p>
          </div>
        </div>
        <p className="callout">
          <strong>Reply after this request. </strong>
          {latest.assistant}
        </p>
        <div className="chip-row">
          <button type="button" className="btn" onClick={() => setTurn(1)} disabled={turn === 1}>
            First turn
          </button>
          <button type="button" className="btn" onClick={() => setTurn((value) => Math.max(1, value - 1))} disabled={turn === 1}>
            Previous turn
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setTurn((value) => Math.min(TURNS.length, value + 1))}
            disabled={turn === TURNS.length}
          >
            Next turn
          </button>
        </div>
        <p className="lab-caption">
          Nothing from the previous reply stays inside the model. If the resent history grows past the context window,
          early instructions can fall off the left edge or lose attention to later tokens.
        </p>
      </div>
    </section>
  )
}

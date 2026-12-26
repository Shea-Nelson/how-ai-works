import { useId, useMemo, useState } from 'react'
import {
  DEFAULT_BPE_TEXT,
  applyMerges,
  formatToken,
  mergesThrough,
  trainBpe,
} from './bpe'

const RARE_WORD = 'according'

export function BpeMergeStepper() {
  const textId = useId()
  const budgetId = useId()
  const [text, setText] = useState(DEFAULT_BPE_TEXT)
  const [budget, setBudget] = useState(8)
  const [stepIndex, setStepIndex] = useState(0)

  const steps = useMemo(() => trainBpe(text, budget), [text, budget])
  const safeIndex = Math.min(stepIndex, Math.max(steps.length - 1, 0))
  const step = steps[safeIndex]
  const merges = mergesThrough(steps, safeIndex)
  const rareTokens = applyMerges(RARE_WORD, merges)

  const resetTo = (nextBudget: number, nextText = text) => {
    setBudget(nextBudget)
    setText(nextText)
    setStepIndex(0)
  }

  if (!step) {
    return (
      <section className="lab-frame" id="lab-bpe">
        <div className="lab-head">
          <h3>BPE Merge Stepper</h3>
        </div>
        <div className="lab-body">
          <p>Enter letters so the tokenizer has pairs to count.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="lab-frame" id="lab-bpe">
      <div className="lab-head">
        <h3>BPE Merge Stepper</h3>
        <span className="stat">
          step {safeIndex} / {Math.max(steps.length - 1, 0)} · vocab {step.vocab.length}
        </span>
      </div>
      <div className="lab-body">
        <div className="control">
          <label htmlFor={textId}>Training text</label>
          <input
            id={textId}
            className="search"
            value={text}
            onChange={(event) => resetTo(budget, event.target.value)}
            spellCheck={false}
          />
        </div>
        <div className="control">
          <label htmlFor={budgetId}>Vocabulary budget: {budget} merges</label>
          <input
            id={budgetId}
            type="range"
            min={0}
            max={24}
            value={budget}
            onChange={(event) => resetTo(Number(event.target.value))}
          />
        </div>

        <p>
          {step.merge ? (
            <>
              Next merge: <span className="mono">{formatToken(step.merge.left)}</span> +{' '}
              <span className="mono">{formatToken(step.merge.right)}</span> appears {step.merge.count} time
              {step.merge.count === 1 ? '' : 's'}.
            </>
          ) : (
            'No further pair remains under this budget. Rare words stay split into leftover pieces.'
          )}
        </p>

        <div className="bpe-words" aria-live="polite">
          {step.words.map((item) => (
            <div className="bpe-word" key={item.word}>
              <span className="mono">
                {item.word} ×{item.count}
              </span>
              <div className="token-row">
                {item.tokens.map((token, index) => (
                  <span
                    key={`${item.word}-${token}-${index}`}
                    className={`token token-static${
                      step.merge &&
                      index < item.tokens.length - 1 &&
                      item.tokens[index] === step.merge.left &&
                      item.tokens[index + 1] === step.merge.right
                        ? ' is-pair'
                        : ''
                    }`}
                  >
                    {formatToken(token)}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <caption>Most frequent adjacent pairs at this step</caption>
            <thead>
              <tr>
                <th scope="col">Pair</th>
                <th scope="col">Count</th>
              </tr>
            </thead>
            <tbody>
              {step.pairs.length ? (
                step.pairs.map((pair) => (
                  <tr key={`${pair.left}-${pair.right}`} className={step.merge === pair ? 'is-next' : undefined}>
                    <td className="mono">
                      {formatToken(pair.left)} + {formatToken(pair.right)}
                    </td>
                    <td>{pair.count}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={2}>No pairs left.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="callout">
          <strong>Rare word under this budget. </strong>
          “{RARE_WORD}” currently splits into{' '}
          <span className="mono">{rareTokens.map(formatToken).join(' · ')}</span>
          {rareTokens.length > 2
            ? '. A small merge budget cannot afford a whole-word token for a rare string, so the model sees subwords.'
            : '. More merges let frequent pieces glue together, and a common enough word can become one token.'}
        </div>

        <div className="chip-row">
          <button type="button" className="btn" onClick={() => setStepIndex(0)} disabled={safeIndex === 0}>
            First step
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setStepIndex((value) => Math.max(0, value - 1))}
            disabled={safeIndex === 0}
          >
            Previous merge
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setStepIndex((value) => Math.min(steps.length - 1, value + 1))}
            disabled={safeIndex >= steps.length - 1}
          >
            Next merge
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setStepIndex(steps.length - 1)}
            disabled={safeIndex >= steps.length - 1}
          >
            Last step
          </button>
        </div>
        <p className="lab-caption">
          Byte Pair Encoding starts from characters, then repeatedly glues the most frequent adjacent pair into a new
          symbol. The gold outline marks the pair about to merge. A middle dot marks a word boundary. This teaching
          tokenizer works on letters; production BPE usually works on bytes.
        </p>
      </div>
    </section>
  )
}

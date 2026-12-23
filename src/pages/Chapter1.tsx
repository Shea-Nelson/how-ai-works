import { BioCard } from '../components/BioCard'
import { ChapterShell, chapterNav } from '../components/ChapterShell'
import { TermBlock } from '../components/TermBlock'
import { TermPill } from '../components/TermPill'
import { PerceptronPlayground } from '../labs/PerceptronPlayground'

const TERMS = [
  'lovelace-objection',
  'turing-test',
  'artificial-neuron',
  'weights',
  'bias',
  'activation-function',
  'perceptron',
  'linear-separability',
  'xor-problem',
  'symbolic-ai',
]

export function Chapter1() {
  const nav = chapterNav('1')
  return (
    <ChapterShell
      kicker="Chapter 01 · 1843–1969"
      title="The Spark of AI"
      lead="Before chatbots, there was a question: can a machine manipulate symbols, and could that look like thought? The first answers mixed Lovelace’s notes, Turing’s test, logic, neurons, and a learning rule simple enough to build from photocells."
      badges={['Beginner', '26 min', 'Logic & neurons']}
      toc={[
        { id: 'intuition', label: 'Intuition' },
        { id: 'history', label: 'History' },
        { id: 'terms', label: 'Terms' },
        { id: 'lab', label: 'Lab' },
        { id: 'integral', label: 'Why it lasts' },
      ]}
      {...nav}
    >
      <section className="section prose reveal" id="intuition">
        <h2>Intuition: a neuron is a vote with a threshold.</h2>
        <p>
          Imagine three friends voting on whether to go outside. Each friend’s opinion has a strength. You add the
          weighted votes, compare the total to a threshold, and decide. That is an{' '}
          <TermPill id="artificial-neuron" />. The strengths are <TermPill id="weights" />. The threshold’s offset is a{' '}
          <TermPill id="bias" />. The yes/no rule is an <TermPill id="activation-function" />.
        </p>
        <p>
          A <TermPill id="perceptron" /> is that neuron made trainable. Show it examples, and it nudges its weights until
          a straight cut separates the classes — if such a cut exists. That “if” is <TermPill id="linear-separability" />.
        </p>
      </section>

      <section className="section reveal" id="history">
        <h2>History and creators</h2>
        <p className="prose">
          In 1843 Ada Lovelace published Notes on Charles Babbage’s Analytical Engine, including a Bernoulli-number
          algorithm and the claim that a computing machine could manipulate symbols and even music, not only numbers. In
          1936 Turing defined computation; in 1950 he asked how we would recognize machine thought, and he answered
          Lovelace’s Objection that machines only do what we order them to perform. In 1943 McCulloch and Pitts treated
          neurons as logic gates. In 1956 McCarthy, Minsky, Rochester, and Shannon convened Dartmouth, coined
          “artificial intelligence,” and launched the field. Rosenblatt then built a machine that learned. In 1969 Minsky
          and Papert showed what a single-layer perceptron could not do, and funding for neural nets froze. Symbolic{' '}
          <TermPill id="symbolic-ai" /> filled the gap.
        </p>
        <BioCard id="lovelace" />
        <div className="callout">
          <strong>Lovelace’s Objection. </strong>
          “The Analytical Engine has no pretensions whatever to originate anything. It can do whatever we know how to
          order it to perform.” That sentence is not a dismissal of computing. It is a warning against confusing a
          machine’s obedience with originality — the same warning Turing took up in 1950, and the same warning that
          still applies when a language model sounds fluent.
        </div>
        <BioCard id="turing" />
        <div className="callout">
          <strong>Two Turing papers, two questions. </strong>
          1936: what can a machine compute? 1950: how would we recognize machine thought? The first made universal
          computation precise. The second replaced “Can machines think?” with the imitation game, now called the{' '}
          <TermPill id="turing-test" />.
        </div>
        <BioCard id="mcculloch-pitts" />
        <BioCard id="mccarthy" />
        <BioCard id="minsky" />
        <BioCard id="rosenblatt" />
        <div className="callout">
          <strong>Dartmouth, 1956. </strong>
          John McCarthy chose the name “artificial intelligence” for the 1955 proposal. Nathaniel Rochester of IBM and
          Claude Shannon of Bell Labs joined McCarthy and Minsky. Shannon had already founded information theory;
          Rochester brought industrial computing. The workshop did not solve intelligence. It created a research program
          and a field with a name.
        </div>
      </section>

      <section className="section reveal" id="terms">
        <h2>Terms in detail</h2>
        {TERMS.map((id) => (
          <TermBlock key={id} id={id} />
        ))}
      </section>

      <section className="section reveal">
        <h2>Lab: draw the boundary, then break it.</h2>
        <p className="prose">
          AND can be solved with one line. XOR cannot. Switch modes and try to push accuracy to 100%. The failure is the
          point: hidden layers exist because some truths are not linearly separable.
        </p>
        <PerceptronPlayground />
      </section>

      <section className="section prose reveal" id="integral">
        <h2>Why this is still integral</h2>
        <p>
          Lovelace’s leap still frames the field: a computer is interesting because it can manipulate symbols, not only
          numbers. Turing’s test still frames the public argument about machine thought. Every dense layer in a modern
          network is a descendant of the perceptron. The XOR lesson still holds: raw tokens are rarely linearly
          separable until a stack of nonlinear layers remaps them. The first winter also taught a lasting institutional
          lesson — a sharp critique can freeze a fertile idea for a decade.
        </p>
      </section>
    </ChapterShell>
  )
}

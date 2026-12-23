import { BioCard } from '../components/BioCard'
import { ChapterShell, chapterNav } from '../components/ChapterShell'
import { TermBlock } from '../components/TermBlock'
import { TermPill } from '../components/TermPill'
import { PerceptronPlayground } from '../labs/PerceptronPlayground'

const TERMS = [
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
      kicker="Chapter 01 · 1943–1969"
      title="The Spark of AI"
      lead="Before chatbots, there was a question: can a machine compute something like thought? The first answers mixed logic, neurons, and a learning rule simple enough to build from photocells."
      badges={['Beginner', '22 min', 'Logic & neurons']}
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
          In 1943 McCulloch and Pitts treated neurons as logic gates. In 1950 Turing asked how we would recognize machine
          thought. In 1956 McCarthy, Minsky, Rochester, and Shannon convened Dartmouth and named the field. Rosenblatt
          then built a machine that learned. In 1969 Minsky and Papert showed what a single-layer perceptron could not
          do, and funding for neural nets froze. Symbolic <TermPill id="symbolic-ai" /> filled the gap.
        </p>
        <BioCard id="mcculloch-pitts" />
        <BioCard id="turing" />
        <BioCard id="mccarthy" />
        <BioCard id="minsky" />
        <BioCard id="rosenblatt" />
        <div className="callout">
          <strong>Dartmouth, 1956. </strong>
          Nathaniel Rochester of IBM and Claude Shannon of Bell Labs joined McCarthy and Minsky on the proposal. Shannon
          had already founded information theory; Rochester brought industrial computing. The workshop did not solve
          intelligence. It created a research program and a name.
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
          Every dense layer in a modern network is a descendant of the perceptron. The XOR lesson still holds: raw tokens
          are rarely linearly separable until a stack of nonlinear layers remaps them. The first winter also taught a
          lasting institutional lesson — a sharp critique can freeze a fertile idea for a decade.
        </p>
      </section>
    </ChapterShell>
  )
}

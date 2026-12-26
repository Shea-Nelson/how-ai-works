import { BioCard } from '../components/BioCard'
import { ChapterShell, chapterNav } from '../components/ChapterShell'
import { TermBlock } from '../components/TermBlock'
import { TermPill } from '../components/TermPill'
import { WeightFileTable } from '../components/WeightFileTable'
import { MiniEliza } from '../labs/MiniEliza'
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
  'eliza-effect',
]

export function Chapter1() {
  const nav = chapterNav('1')
  return (
    <ChapterShell
      kicker="Chapter 01 · 1843–1969"
      title="The Spark of AI"
      lead="Before chatbots, there was a question: can a machine manipulate symbols, and could that look like thought? The first answers mixed Lovelace’s notes, Turing’s test, Shannon’s guessing game, logic, neurons, and a learning rule simple enough to build from photocells."
      badges={['Beginner', '36 min', 'Logic & neurons']}
      toc={[
        { id: 'intuition', label: 'Intuition' },
        { id: 'history', label: 'History' },
        { id: 'chatbots', label: 'Chatbots' },
        { id: 'terms', label: 'Terms' },
        { id: 'lab', label: 'Perceptron' },
        { id: 'lab-eliza', label: 'ELIZA lab' },
        { id: 'integral', label: 'Why it lasts' },
      ]}
      {...nav}
    >
      <section className="section prose reveal" id="intuition">
        <h2>Intuition: language is predictable, and a neuron is a vote.</h2>
        <div className="callout">
          <strong>Shannon’s 1950 guessing game. </strong>
          Claude Shannon, the founder of information theory, sat with his wife Betty and hid the next letter of a
          passage. Betty guessed letter by letter, and Shannon counted how often she was right. Given enough context, the
          next letter was often nearly certain. He was measuring how predictable written English is. More than seventy
          years later, a large language model is still doing a statistical version of that game: predict what comes next.
        </div>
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
        <BioCard id="shannon" />
        <BioCard id="mcculloch-pitts" />
        <BioCard id="mccarthy" />
        <BioCard id="minsky" />
        <BioCard id="rosenblatt" />
        <div className="callout">
          <strong>Dartmouth, 1956. </strong>
          John McCarthy chose the name “artificial intelligence” for the 1955 proposal. Nathaniel Rochester of IBM and
          Claude Shannon of Bell Labs joined McCarthy and Minsky. The Rockefeller Foundation grant was $7,500. The plan
          gathered about ten researchers for eight weeks on the top floor of the Dartmouth mathematics department, on
          the conjecture that every aspect of learning or intelligence could be described precisely enough for a machine
          to simulate it. They thought one summer would be enough. Shannon had already founded information theory;
          Rochester brought industrial computing. The workshop did not solve intelligence. It created a research program
          and a field with a name. Seventy years later the work is still unfinished.
        </div>
      </section>

      <section className="section reveal" id="chatbots">
        <h2>Rule-based chatbots: conversation as if-statements</h2>
        <p className="prose">
          Turing’s imitation game set a conversational target. The first programs that chased it did not learn language.
          They matched patterns. In 1966 Joseph Weizenbaum at MIT built ELIZA, a script that played a Rogerian therapist
          by rewriting the user’s words. If you typed “I feel unhappy,” a rule could answer “Why do you feel unhappy?”
          The program had no model of sadness. A programmer had written the branches in advance.
        </p>
        <BioCard id="weizenbaum" />
        <div className="callout">
          <strong>Please leave the room. </strong>
          Weizenbaum’s secretary used ELIZA and asked him to leave so she could talk to it privately. He later wrote that
          he had not realized extremely short exposures to a relatively simple program could induce powerful delusional
          thinking in quite normal people. That habit of reading a mind into a text box is now called the{' '}
          <TermPill id="eliza-effect" />.
        </div>
        <p className="prose">
          In 1972 Kenneth Colby at Stanford built PARRY, a script that simulated a paranoid patient with internal states
          for anger, fear, and mistrust. Psychiatrists who interviewed PARRY by teletype often could not reliably tell it
          from human patients. Later that year ELIZA and PARRY were connected so a therapist script could talk to a
          patient script. In 1995 Richard Wallace released ALICE, with about 41,000 handwritten patterns. In 2001
          SmarterChild arrived on AOL Instant Messenger and became one of the first chatbots millions of people used
          daily: weather, facts, jokes, and small talk, still driven by scripts.
        </p>
        <p className="prose">
          Every one of those systems was rules, templates, or decision trees. A person sat down and programmed the
          replies. The jump from ELIZA to a modern LLM is a different mechanism. The chat box can look the same —
          input, process, output — while the process inside changes from if-statements to next-token prediction over a
          file of weights.
        </p>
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
        <div className="prose">
          <h3>A model is just a file of weights</h3>
          <p>
            After training, nothing mystical remains. A single-layer perceptron that reads two inputs is three numbers:
            two <TermPill id="weights" /> and one <TermPill id="bias" />. A tiny multilayer net that can solve XOR is
            still a small table of the same kind of numbers. Frontier models are that idea scaled until the table holds
            billions of entries. The file is the model.
          </p>
        </div>
        <WeightFileTable />
      </section>

      <section className="section reveal">
        <h2>Lab: talk to a stack of if-statements.</h2>
        <p className="prose">
          Mini ELIZA uses the same chat shape as a modern assistant. Try “I feel…”, “my…”, or a sentence that matches
          nothing. The lab names the rule that fired, so the trick stays visible.
        </p>
        <MiniEliza />
      </section>

      <section className="section prose reveal" id="integral">
        <h2>Why this is still integral</h2>
        <p>
          Lovelace’s leap still frames the field: a computer is interesting because it can manipulate symbols, not only
          numbers. Turing’s test still frames the public argument about machine thought. Shannon’s guessing game still
          frames language modeling: prediction is possible because text is redundant. Every dense layer in a modern
          network is a descendant of the perceptron. The XOR lesson still holds: raw tokens are rarely linearly
          separable until a stack of nonlinear layers remaps them. ELIZA still warns that a fluent reply can be a
          handful of rules. The first winter also taught a lasting institutional lesson — a sharp critique can freeze a
          fertile idea for a decade.
        </p>
      </section>
    </ChapterShell>
  )
}

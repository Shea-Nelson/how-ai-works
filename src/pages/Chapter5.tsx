import { BioCard } from '../components/BioCard'
import { ChapterShell, chapterNav } from '../components/ChapterShell'
import { TermBlock } from '../components/TermBlock'
import { TermPill } from '../components/TermPill'
import { DiffusionStepper } from '../labs/DiffusionStepper'
import { TokenSampler } from '../labs/TokenSampler'

const TERMS = [
  'pretraining',
  'scaling-laws',
  'emergent-capabilities',
  'fine-tuning',
  'lora',
  'rlhf',
  'diffusion',
  'moe',
  'test-time-compute',
  'tool-use-agents',
  'hallucination',
]

export function Chapter5() {
  const nav = chapterNav('5')
  return (
    <ChapterShell
      kicker="Chapter 05 · 2018–2026"
      title="Modern Frontiers"
      lead="Once the transformer existed, the field scaled it, aligned it, taught it to draw by denoising, and gave it tools. The architecture stayed recognizable. The systems around it did not."
      badges={['Modern Frontier', '28 min', '2018–2026']}
      toc={[
        { id: 'intuition', label: 'Intuition' },
        { id: 'history', label: 'History' },
        { id: 'terms', label: 'Terms' },
        { id: 'lab-sample', label: 'Sampling' },
        { id: 'lab-diffusion', label: 'Diffusion' },
        { id: 'integral', label: 'Why it lasts' },
      ]}
      {...nav}
    >
      <section className="section prose reveal" id="intuition">
        <h2>Intuition: first learn the world of text, then learn to be useful.</h2>
        <p>
          <TermPill id="pretraining" /> reads a huge corpus with a simple objective. <TermPill id="scaling-laws" /> say
          the loss falls predictably as compute, data, and parameters grow. Some skills look like{' '}
          <TermPill id="emergent-capabilities" />. <TermPill id="fine-tuning" /> and <TermPill id="lora" /> specialize the
          base model. <TermPill id="rlhf" /> teaches preference.
        </p>
        <p>
          Images often come from <TermPill id="diffusion" />. Capacity can grow through <TermPill id="moe" />. Hard
          problems may need <TermPill id="test-time-compute" />. Useful systems add <TermPill id="tool-use-agents" /> and
          fight <TermPill id="hallucination" /> with grounding.
        </p>
      </section>

      <section className="section reveal" id="history">
        <h2>History and creators</h2>
        <p className="prose">
          Radford’s GPT papers showed decoder-only pre-training. Devlin’s BERT showed bidirectional understanding.
          Kaplan’s scaling laws made bigger runs forecastable. Sohl-Dickstein, Ho, and Rombach made diffusion practical
          and then efficient. Christiano and Leike made human preference a training signal. Shazeer pushed sparse
          experts. By the mid-2020s, reasoning models and tool-using agents became the public face of the field.
        </p>
        <BioCard id="radford" />
        <BioCard id="devlin" />
        <BioCard id="kaplan" />
        <BioCard id="ho-rombakh" />
        <BioCard id="christiano" />
        <BioCard id="leike" />
        <BioCard id="shazeer" />
      </section>

      <section className="section reveal" id="terms">
        <h2>Terms in detail</h2>
        {TERMS.map((id) => (
          <TermBlock key={id} id={id} />
        ))}
      </section>

      <section className="section reveal">
        <h2>Labs: sample a token, then denoise an image.</h2>
        <TokenSampler />
        <DiffusionStepper />
      </section>

      <section className="section prose reveal" id="integral">
        <h2>Why this is still integral</h2>
        <p>
          A 2026 assistant is a stack of ideas from every earlier hall: neurons and weights, gradients, embeddings,
          attention, then scale, preference learning, retrieval, and tools. Understanding modern AI means holding that
          whole stack in mind, including the failure modes. Fluency is cheap. Grounding, evaluation, and oversight are
          the remaining hard problems.
        </p>
      </section>
    </ChapterShell>
  )
}

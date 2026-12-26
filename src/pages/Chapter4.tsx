import { lazy } from 'react'
import { BioCard } from '../components/BioCard'
import { ChapterShell, chapterNav } from '../components/ChapterShell'
import { LazyLab } from '../components/LazyLab'
import { AttentionPaperCallout } from '../components/PaperCallout'
import { PaperLinks } from '../components/PaperLinks'
import { TermBlock } from '../components/TermBlock'
import { TermPill } from '../components/TermPill'
import { attentionPaperLinks } from '../data/papers'
import { AttentionVisualizer } from '../labs/AttentionVisualizer'
import { BpeMergeStepper } from '../labs/BpeMergeStepper'

const TransformerBlock3D = lazy(() =>
  import('../labs/TransformerBlock3D').then((mod) => ({ default: mod.TransformerBlock3D })),
)

const TERMS = [
  'tokenization',
  'embedding-matrix',
  'positional-encoding',
  'self-attention',
  'qkv',
  'scaled-dot-product',
  'multi-head-attention',
  'residual-connections',
  'layer-normalization',
  'ffn',
  'encoder-decoder',
  'autoregressive',
  'context-window',
]

export function Chapter4() {
  const nav = chapterNav('4')
  return (
    <ChapterShell
      kicker="Chapter 04 · 2014–2017 · Flagship"
      title="The Transformer Revolution"
      lead="Attention let a decoder look back at every encoder state. The transformer then threw away recurrence entirely. Parallel attention unlocked the LLM era."
      badges={['Deep Architecture', '38 min', 'Attention']}
      toc={[
        { id: 'intuition', label: 'Intuition' },
        { id: 'history', label: 'History' },
        { id: 'paper', label: 'The paper' },
        { id: 'terms', label: 'Terms' },
        { id: 'lab-bpe', label: 'BPE lab' },
        { id: 'lab-attention', label: 'Attention lab' },
        { id: 'lab-block', label: '3D block' },
        { id: 'integral', label: 'Why it lasts' },
      ]}
      {...nav}
    >
      <section className="section prose reveal" id="intuition">
        <h2>Intuition: every word asks the rest of the sentence a question.</h2>
        <p>
          An RNN reads left to right and squeezes history into one hidden state. That bottleneck forgets, and it cannot
          use a GPU’s full width because step t waits for step t−1. <TermPill id="self-attention" /> lets every token
          look at every other token at once.
        </p>
        <p>
          The lookup uses <TermPill id="qkv" />. The math is <TermPill id="scaled-dot-product" />. Several heads run in
          parallel as <TermPill id="multi-head-attention" />. Text arrives as <TermPill id="tokenization" />, becomes
          vectors in an <TermPill id="embedding-matrix" />, and receives <TermPill id="positional-encoding" /> so order
          survives.
        </p>
        <p>
          Context is why the same spelling can change meaning. In “the bank of the river was muddy,” attention lets
          bank borrow from river and muddy. In “I went to the bank to deposit money,” the same token borrows from
          deposit and money. Static embeddings from Chapter 3 stored one vector for bank. Self-attention writes a new
          vector after reading the sentence.
        </p>
      </section>

      <section className="section reveal" id="history">
        <h2>History and creators</h2>
        <p className="prose">
          In 2014 Bahdanau, Cho, and Bengio added attention to neural translation so the decoder was not trapped behind a
          single sentence vector. In 2017 Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan
          N. Gomez, Łukasz Kaiser, and Illia Polosukhin published “Attention Is All You Need.” All eight are equal
          contributors; the paper’s footnote says the listing order is random. They kept attention, dropped recurrence,
          and showed that a fully parallel architecture could beat RNN translators.
        </p>
        <AttentionPaperCallout id="paper" />
        <BioCard id="bahdanau" />
        <BioCard id="bengio" />
        <BioCard id="vaswani" />
        <BioCard id="shazeer" />
        <BioCard id="parmar" />
        <BioCard id="uszkoreit" />
        <BioCard id="llion-jones" />
        <BioCard id="gomez" />
        <BioCard id="kaiser" />
        <BioCard id="polosukhin" />
        <div className="callout">
          <strong>What each author is credited with. </strong>
          The paper’s footnote is unusually specific. Jakob proposed replacing RNNs with self-attention. Ashish, with
          Illia, designed and implemented the first Transformer models. Noam proposed scaled dot-product attention,
          multi-head attention, and the parameter-free position representation. Niki designed, implemented, tuned, and
          evaluated model variants. Llion wrote the initial codebase and handled efficient inference and visualizations.
          Łukasz and Aidan built Tensor2Tensor, replacing the earlier codebase and speeding up the research.
        </div>
        <div className="callout">
          <strong>The parallelization wall. </strong>
          LSTMs were accurate and slow to train on long sequences because recurrence is sequential. Transformers turned
          sequence mixing into matrix multiplies. Hardware that already loved matrix multiplies suddenly loved language
          models.
        </div>
      </section>

      <section className="section reveal" id="terms">
        <h2>Terms in deep detail</h2>
        <p className="prose">
          Each component below is load-bearing. The lab after this section lets you remove the mystery by clicking the
          stack itself.
        </p>
        {TERMS.map((id) => (
          <TermBlock key={id} id={id} />
        ))}
        <div className="callout">
          <strong>What fails if you remove a piece. </strong>
          No tokenizer: no discrete input. No embeddings: ids have no geometry. No positions: order vanishes. No
          attention: tokens cannot share context. No residuals or LayerNorm: deep stacks destabilize. No FFN: the block
          mixes but barely computes. No causal mask: a decoder cheats by seeing the future. No context window large
          enough: the prompt falls off the edge.
        </div>
      </section>

      <section className="section reveal">
        <h2>Labs: merge tokens, watch attention, then explode the block.</h2>
        <p className="prose">
          Byte Pair Encoding began in 1994 as Philip Gage’s data-compression algorithm: count adjacent pairs, glue the
          most frequent pair into a new symbol, and repeat. Neural translation later reused that merge loop to build
          vocabularies. Step through the merges. With a small budget, a rarer word such as “according” stays split into
          subwords while frequent pieces glue together.
        </p>
        <BpeMergeStepper />
        <AttentionVisualizer />
        <LazyLab label="Loading the transformer block…">
          <TransformerBlock3D />
        </LazyLab>
      </section>

      <section className="section prose reveal" id="integral">
        <h2>Why this is still integral</h2>
        <p>
          GPT, BERT, modern multimodal models, and most reasoning systems are transformers or close descendants. The 2017
          paper is not a historical curiosity. It is the floor plan of the current industry. Later chapters add scale,
          alignment, and tools; they do not replace this floor plan.
        </p>
        <div className="callout" id="references">
          <strong>References. </strong>
          Vaswani, Shazeer, Parmar, Uszkoreit, Jones, Gomez, Kaiser, and Polosukhin. Attention Is All You Need. NeurIPS
          2017. arXiv:1706.03762.
          <PaperLinks links={attentionPaperLinks} primary />
        </div>
      </section>
    </ChapterShell>
  )
}

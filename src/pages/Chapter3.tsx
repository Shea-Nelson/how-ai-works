import { lazy } from 'react'
import { BioCard } from '../components/BioCard'
import { ChapterShell, chapterNav } from '../components/ChapterShell'
import { LazyLab } from '../components/LazyLab'
import { TermBlock } from '../components/TermBlock'
import { TermPill } from '../components/TermPill'

const EmbeddingExplorer = lazy(() =>
  import('../labs/EmbeddingExplorer').then((mod) => ({ default: mod.EmbeddingExplorer })),
)

const TERMS = [
  'deep-learning',
  'gpu-parallelism',
  'relu',
  'dropout',
  'vector-embeddings',
  'distributional-semantics',
  'skip-gram',
  'latent-space',
  'cosine-similarity',
  'reinforcement-learning',
  'gan',
]

export function Chapter3() {
  const nav = chapterNav('3')
  return (
    <ChapterShell
      kicker="Chapter 03 · 2009–2016"
      title="The Deep Learning Explosion"
      lead="The algorithms were older than the headlines. What changed was data, GPUs, and a few training tricks that let deep nets finally win in public."
      badges={['Advanced', '30 min', 'Scale of data']}
      toc={[
        { id: 'intuition', label: 'Intuition' },
        { id: 'history', label: 'History' },
        { id: 'embeddings', label: 'Embeddings' },
        { id: 'terms', label: 'Terms' },
        { id: 'lab', label: 'Lab' },
        { id: 'integral', label: 'Why it lasts' },
      ]}
      {...nav}
    >
      <section className="section prose reveal" id="intuition">
        <h2>Intuition: meaning can be a place in space.</h2>
        <p>
          <TermPill id="deep-learning" /> means the model learns its own features through many layers.{' '}
          <TermPill id="gpu-parallelism" /> made the matrix math fast enough. <TermPill id="relu" /> and{' '}
          <TermPill id="dropout" /> made deep stacks trainable and less brittle.
        </p>
        <p>
          Words became <TermPill id="vector-embeddings" />. Similar meanings sat nearby in a{' '}
          <TermPill id="latent-space" />. <TermPill id="cosine-similarity" /> measured that nearness. Meanwhile{' '}
          <TermPill id="reinforcement-learning" /> learned from reward, and <TermPill id="gan" />s learned to generate.
        </p>
      </section>

      <section className="section reveal" id="embeddings">
        <h2>Where embeddings come from</h2>
        <p className="prose">
          The geometric idea is older than neural networks. In 1884 Gottlob Frege stated the context principle: never
          ask for the meaning of a word in isolation, only in the context of a proposition. In 1957 J. R. Firth wrote
          the sentence that stuck: “You shall know a word by the company it keeps.” That claim is{' '}
          <TermPill id="distributional-semantics" />. If two words keep similar company, they probably do similar work.
        </p>
        <p className="prose">
          Word2Vec’s <TermPill id="skip-gram" /> training made the claim mechanical. Slide a window across a corpus and
          pair each word with its neighbors. For “king is a man who rules,” skip-gram can emit pairs such as (king, is),
          (king, man), (king, who), and (king, rules). Training pulls paired vectors together and pushes unrelated
          vectors apart. After enough passes, king sits near queen because both keep company with throne, crown, and
          reign — not because anyone labeled royalty.
        </p>
        <div className="skip-gram" aria-label="Skip-gram pairing example">
          <div className="skip-gram-row">
            <span className="badge badge-gold">Target</span>
            <span className="token token-static">king</span>
          </div>
          <div className="skip-gram-row">
            <span className="badge">Neighbors in the window</span>
            <span className="token token-static">is</span>
            <span className="token token-static">a</span>
            <span className="token token-static">man</span>
            <span className="token token-static">who</span>
            <span className="token token-static">rules</span>
          </div>
        </div>
        <p className="prose">
          Static embeddings still give each spelling one vector. That is already useful, and already incomplete. “Bank”
          in “the bank of the river was muddy” and “bank” in “I went to the bank to deposit money” share letters, so a
          Word2Vec table looks up the same point. Chapter 4 shows how attention rebuilds the vector from context.
        </p>
        <div className="bank-compare">
          <div className="callout">
            <strong>bank of the river. </strong>
            Neighbors such as river, muddy, and shore pull the reading toward a slope of land.
          </div>
          <div className="callout">
            <strong>went to the bank to deposit money. </strong>
            Neighbors such as deposit and money pull the reading toward a financial institution.
          </div>
        </div>
      </section>

      <section className="section reveal" id="history">
        <h2>History and creators</h2>
        <p className="prose">
          Fei-Fei Li’s ImageNet gave vision a mountain of labeled examples. AlexNet, trained by Krizhevsky, Sutskever, and
          Hinton on GPUs, won the 2012 contest by a margin that ended the hand-feature era. Word2Vec made embedding
          arithmetic famous, implementing Firth’s “company it keeps” as skip-gram training. GANs made generation vivid.
          AlphaGo made reinforcement learning a public event. Hinton, LeCun, and Bengio’s long defense of deep nets was
          the research climate that made 2012 possible.
        </p>
        <BioCard id="fei-fei-li" />
        <BioCard id="hinton" />
        <BioCard id="krizhevsky" />
        <BioCard id="sutskever" />
        <BioCard id="lecun" />
        <BioCard id="mikolov" />
        <BioCard id="goodfellow" />
        <BioCard id="hassabis" />
        <BioCard id="bengio" />
      </section>

      <section className="section reveal" id="terms">
        <h2>Terms in detail</h2>
        {TERMS.map((id) => (
          <TermBlock key={id} id={id} />
        ))}
      </section>

      <section className="section reveal">
        <h2>Lab: walk through a semantic space.</h2>
        <p className="prose">
          Orbit the clusters. Run the analogies. The coordinates are pedagogical, but the geometry is the real idea:
          relationships become directions.
        </p>
        <LazyLab label="Loading the embedding explorer…">
          <EmbeddingExplorer />
        </LazyLab>
      </section>

      <section className="section prose reveal" id="integral">
        <h2>Why this is still integral</h2>
        <p>
          Transformers still begin with embeddings. Training still depends on accelerators. Retrieval still uses cosine
          or dot-product similarity. Skip-gram’s pull-together, push-apart lesson survives in modern contrastive
          training. RLHF is reinforcement learning applied to human preference. The 2012–2016 explosion built the
          industrial base the transformer then occupied.
        </p>
      </section>
    </ChapterShell>
  )
}

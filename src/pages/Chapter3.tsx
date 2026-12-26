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
      badges={['Advanced', '24 min', 'Scale of data']}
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

      <section className="section reveal" id="history">
        <h2>History and creators</h2>
        <p className="prose">
          Fei-Fei Li’s ImageNet gave vision a mountain of labeled examples. AlexNet, trained by Krizhevsky, Sutskever, and
          Hinton on GPUs, won the 2012 contest by a margin that ended the hand-feature era. Word2Vec made embedding
          arithmetic famous. GANs made generation vivid. AlphaGo made reinforcement learning a public event. Hinton,
          LeCun, and Bengio’s long defense of deep nets was the research climate that made 2012 possible.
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
          or dot-product similarity. RLHF is reinforcement learning applied to human preference. The 2012–2016 explosion
          built the industrial base the transformer then occupied.
        </p>
      </section>
    </ChapterShell>
  )
}

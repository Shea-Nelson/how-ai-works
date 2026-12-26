import { lazy } from 'react'
import { BioCard } from '../components/BioCard'
import { ChapterShell, chapterNav } from '../components/ChapterShell'
import { LazyLab } from '../components/LazyLab'
import { TermBlock } from '../components/TermBlock'
import { TermPill } from '../components/TermPill'
import { BackpropDiagram } from '../labs/BackpropDiagram'

const LossLandscape = lazy(() => import('../labs/LossLandscape').then((mod) => ({ default: mod.LossLandscape })))

const TERMS = [
  'mlp',
  'hidden-layer',
  'loss-function',
  'gradient-descent',
  'learning-rate',
  'backpropagation',
  'chain-rule',
  'vanishing-gradient',
  'cnn',
  'rnn',
  'lstm',
]

export function Chapter2() {
  const nav = chapterNav('2')
  return (
    <ChapterShell
      kicker="Chapter 02 · 1970–1998"
      title="Learning From Mistakes"
      lead="If a single line cannot solve XOR, add a hidden layer. If a hidden layer cannot learn, send the error backward. This chapter is the birth of trainable depth."
      badges={['Intermediate', '26 min', 'Gradients']}
      toc={[
        { id: 'intuition', label: 'Intuition' },
        { id: 'history', label: 'History' },
        { id: 'terms', label: 'Terms' },
        { id: 'lab-loss', label: 'Loss lab' },
        { id: 'lab-backprop', label: 'Backprop' },
        { id: 'integral', label: 'Why it lasts' },
      ]}
      {...nav}
    >
      <section className="section prose reveal" id="intuition">
        <h2>Intuition: error is a landscape, learning is walking downhill.</h2>
        <p>
          A <TermPill id="mlp" /> stacks layers so the network can rewrite inputs before it classifies them. The rewrite
          happens in <TermPill id="hidden-layer" />s. A <TermPill id="loss-function" /> scores the current mistake.{' '}
          <TermPill id="gradient-descent" /> changes weights to reduce that score. The <TermPill id="learning-rate" /> is
          the step size.
        </p>
        <p>
          <TermPill id="backpropagation" /> is how a deep stack gets those gradients. It is the{' '}
          <TermPill id="chain-rule" /> organized for a computational graph.
        </p>
      </section>

      <section className="section reveal" id="history">
        <h2>History and creators</h2>
        <p className="prose">
          Linnainmaa described reverse-mode differentiation in 1970. Werbos applied it to neural nets in 1974. In 1986
          Rumelhart, Hinton, and Williams showed that backprop could learn internal representations. Hinton kept neural
          networks alive through the winters that followed. LeCun’s convolutional nets read digits. Hochreiter diagnosed
          vanishing gradients; with Schmidhuber he built LSTM memory. Hinton, LeCun, and Bengio later shared the 2018
          Turing Award for making deep neural networks a critical component of computing.
        </p>
        <BioCard id="linnainmaa" />
        <BioCard id="werbos" />
        <BioCard id="rumelhart-hinton-williams" />
        <BioCard id="hinton" />
        <BioCard id="lecun" />
        <BioCard id="bengio" />
        <BioCard id="hochreiter-schmidhuber" />
        <div className="callout">
          <strong>The 2018 Turing Award. </strong>
          Geoffrey Hinton, Yann LeCun, and Yoshua Bengio were cited together “for conceptual and engineering
          breakthroughs that have made deep neural networks a critical component of computing.” Backpropagation,
          convolutional networks, and neural language models had survived the winters. The award marked that survival as
          the foundation of modern AI.
        </div>
      </section>

      <section className="section reveal" id="terms">
        <h2>Terms in detail</h2>
        {TERMS.map((id) => (
          <TermBlock key={id} id={id} />
        ))}
      </section>

      <section className="section reveal">
        <h2>Labs: feel the slope, then watch the error travel backward.</h2>
        <LazyLab label="Loading the loss landscape…">
          <LossLandscape />
        </LazyLab>
        <BackpropDiagram />
      </section>

      <section className="section prose reveal" id="integral">
        <h2>Why this is still integral</h2>
        <p>
          Transformers did not retire gradient descent. They made the graphs larger. Every LLM training run is still a
          forward pass, a loss, a backward pass, and an optimizer step. CNNs, RNNs, and LSTMs remain the architectures
          that taught the field how to handle space and time before attention unified them.
        </p>
      </section>
    </ChapterShell>
  )
}

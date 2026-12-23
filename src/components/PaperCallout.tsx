import { ATTENTION_PAPER, attentionPaperLinks } from '../data/papers'
import { PaperLinks } from './PaperLinks'

export function AttentionPaperCallout({ id }: { id?: string }) {
  return (
    <div className="callout" id={id}>
      <strong>Read the original paper. </strong>
      {ATTENTION_PAPER.title} ({ATTENTION_PAPER.year}) introduced the Transformer. All eight authors are equal
      contributors; the printed listing order is random. The work was done at Google Brain and Google Research, with
      Aidan N. Gomez listed from the University of Toronto after an internship at Google Brain, and Illia Polosukhin
      listed after work at Google Research.
      <PaperLinks links={attentionPaperLinks} primary />
    </div>
  )
}

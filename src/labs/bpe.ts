export type BpeWord = {
  word: string
  count: number
  tokens: string[]
}

export type BpePair = {
  left: string
  right: string
  count: number
}

export type BpeStep = {
  index: number
  words: BpeWord[]
  pairs: BpePair[]
  merge: BpePair | null
  vocab: string[]
}

const WORD_RE = /[a-z]+/g

export const DEFAULT_BPE_TEXT =
  'the cat sat on the mat according to the record the recorder recorded the accord'

export function splitWords(text: string): BpeWord[] {
  const counts = new Map<string, number>()
  for (const word of text.toLowerCase().match(WORD_RE) ?? []) {
    counts.set(word, (counts.get(word) ?? 0) + 1)
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([word, count]) => ({
      word,
      count,
      tokens: [...word, '</w>'],
    }))
}

export function countPairs(words: BpeWord[]): BpePair[] {
  const counts = new Map<string, BpePair>()
  for (const item of words) {
    for (let i = 0; i < item.tokens.length - 1; i += 1) {
      const left = item.tokens[i]
      const right = item.tokens[i + 1]
      const key = `${left}\u0000${right}`
      const current = counts.get(key)
      if (current) current.count += item.count
      else counts.set(key, { left, right, count: item.count })
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || `${a.left}${a.right}`.localeCompare(`${b.left}${b.right}`))
}

export function mergePair(words: BpeWord[], left: string, right: string): BpeWord[] {
  const joined = `${left}${right}`
  return words.map((item) => {
    const tokens: string[] = []
    for (let i = 0; i < item.tokens.length; i += 1) {
      if (i < item.tokens.length - 1 && item.tokens[i] === left && item.tokens[i + 1] === right) {
        tokens.push(joined)
        i += 1
      } else {
        tokens.push(item.tokens[i])
      }
    }
    return { ...item, tokens }
  })
}

export function vocabOf(words: BpeWord[]): string[] {
  return [...new Set(words.flatMap((item) => item.tokens))].sort((a, b) => a.localeCompare(b))
}

export function applyMerges(word: string, merges: Array<[string, string]>): string[] {
  let tokens = [...word.toLowerCase(), '</w>']
  for (const [left, right] of merges) {
    const next: string[] = []
    for (let i = 0; i < tokens.length; i += 1) {
      if (i < tokens.length - 1 && tokens[i] === left && tokens[i + 1] === right) {
        next.push(`${left}${right}`)
        i += 1
      } else {
        next.push(tokens[i])
      }
    }
    tokens = next
  }
  return tokens
}

export function trainBpe(text: string, maxMerges: number): BpeStep[] {
  const steps: BpeStep[] = []
  let words = splitWords(text)
  const limit = Math.max(0, maxMerges)

  for (let index = 0; index <= limit; index += 1) {
    const pairs = countPairs(words)
    const merge = index < limit ? (pairs[0] ?? null) : null
    steps.push({
      index,
      words,
      pairs: pairs.slice(0, 8),
      merge: merge && merge.count > 0 ? merge : null,
      vocab: vocabOf(words),
    })
    if (!merge || merge.count < 1) break
    words = mergePair(words, merge.left, merge.right)
  }

  return steps
}

export function mergesThrough(steps: BpeStep[], stepIndex: number): Array<[string, string]> {
  return steps
    .slice(0, stepIndex)
    .map((step) => step.merge)
    .filter((merge): merge is BpePair => merge !== null)
    .map((merge) => [merge.left, merge.right])
}

export function formatToken(token: string): string {
  return token.replaceAll('</w>', '·')
}

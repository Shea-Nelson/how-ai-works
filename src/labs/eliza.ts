export type ElizaRuleId = 'greeting' | 'feel' | 'my' | 'catchall'

export type ElizaTurn = {
  reply: string
  ruleId: ElizaRuleId
  ruleLabel: string
  pattern: string
}

const GREETINGS = ['hello', 'hi', 'hey', 'good morning', 'good afternoon']

const CATCHALLS = [
  'Please go on.',
  'Tell me more about that.',
  'How does that make you feel?',
  'I see. And what else comes to mind?',
]

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function swapPronouns(text: string) {
  return text
    .replace(/\bi'm\b/g, 'you are')
    .replace(/\bi am\b/g, 'you are')
    .replace(/\bi\b/g, 'you')
    .replace(/\bmy\b/g, 'your')
    .replace(/\bme\b/g, 'you')
    .replace(/\bmine\b/g, 'yours')
}

export const ELIZA_RULES: { id: ElizaRuleId; label: string; pattern: string }[] = [
  { id: 'greeting', label: 'Greeting matcher', pattern: 'if the message is a greeting such as hello or hi' },
  { id: 'feel', label: '“I feel…” pattern', pattern: 'if the message starts with “I feel”' },
  { id: 'my', label: '“my …” pattern', pattern: 'if the message contains “my” plus a following word' },
  { id: 'catchall', label: 'Catch-all continuation', pattern: 'if no earlier rule matched' },
]

export function replyEliza(input: string, catchallIndex = 0): ElizaTurn {
  const cleaned = normalize(input)
  if (!cleaned) {
    return {
      reply: 'Please type a sentence so a rule can fire.',
      ruleId: 'catchall',
      ruleLabel: 'Empty input',
      pattern: 'if the message is empty',
    }
  }

  if (GREETINGS.some((greeting) => cleaned === greeting || cleaned.startsWith(`${greeting} `))) {
    return {
      reply: 'Hello. How can I help you today?',
      ruleId: 'greeting',
      ruleLabel: 'Greeting matcher',
      pattern: ELIZA_RULES[0].pattern,
    }
  }

  const feel = cleaned.match(/^i feel(?: like)? (.+)$/)
  if (feel) {
    const feeling = swapPronouns(feel[1])
    return {
      reply: `Why do you feel ${feeling}?`,
      ruleId: 'feel',
      ruleLabel: '“I feel…” pattern',
      pattern: ELIZA_RULES[1].pattern,
    }
  }

  const mine = cleaned.match(/\bmy ([a-z0-9']+)/)
  if (mine) {
    return {
      reply: `Tell me more about your ${mine[1]}.`,
      ruleId: 'my',
      ruleLabel: '“my …” pattern',
      pattern: ELIZA_RULES[2].pattern,
    }
  }

  const reply = CATCHALLS[catchallIndex % CATCHALLS.length]
  return {
    reply,
    ruleId: 'catchall',
    ruleLabel: 'Catch-all continuation',
    pattern: ELIZA_RULES[3].pattern,
  }
}

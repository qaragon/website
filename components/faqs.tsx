import Accordion from './accordion'

const faqs = [
  {
    q: 'How does my app connect to Qaragon?',
    a: 'Your backend authenticates the user and calls Qaragon with a tenant API key. For actions on behalf of a player, it also sends their platform identity. Your app keeps its existing sign-in flow.',
  },
  {
    q: 'Which contests can I schedule?',
    a: 'Choose Quiz, Prediction, Word Chain or Word Reveal for a Space. On each selected day, Qaragon checks for an existing contest and prepares an edition if the selected format has suitable content.',
  },
  {
    q: 'Who sends rewards to winners?',
    a: 'Your team fulfills the rewards. Qaragon records who earned the main reward and, for formats that support them, any bonuses attached to finishing positions within a group.',
  },
  {
    q: 'How do I verify a webhook?',
    a: 'Use your subscription signing secret to verify the timestamp and HMAC-SHA256 signature in X-FC-Signature against the raw request body. The Go and TypeScript SDKs include verification helpers.',
  },
  {
    q: 'How should I handle retries?',
    a: 'Check the operation in the API reference and reuse the same idempotency key for supported requests. On your webhook receiver, use the stable delivery identifier to avoid processing a retry twice.',
  },
]

export default function Faqs() {
  return (
    <section className="frame section split">
      <header>
        <p className="eyebrow">Common questions</p>
        <h2 className="section-title">What integrators ask first</h2>
      </header>
      <div>
        {faqs.map((item, index) => (
          <Accordion key={item.q} id={`faq-${index}`} title={item.q} active={index === 0}>{item.a}</Accordion>
        ))}
      </div>
    </section>
  )
}

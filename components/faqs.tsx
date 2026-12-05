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
    <section className="relative">

      {/* Blurred shape */}
      <div className="absolute top-0 -translate-y-1/3 left-1/2 -translate-x-1/2 ml-24 blur-2xl opacity-50 pointer-events-none -z-10" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" width="434" height="427">
          <defs>
            <linearGradient id="bs-faq-a" x1="19.609%" x2="50%" y1="14.544%" y2="100%">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path fill="url(#bs-faq-a)" fillRule="evenodd" d="m410 0 461 369-284 58z" transform="matrix(1 0 0 -1 -410 427)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="py-12 md:py-20 border-t [border-image:linear-gradient(to_right,transparent,var(--color-slate-800),transparent)1]">

          {/* Section header */}
          <div className="max-w-3xl mx-auto text-center pb-12 md:pb-16">
            <div>
              <div className="inline-flex font-medium bg-clip-text text-transparent bg-linear-to-r from-purple-500 to-purple-200 pb-3">Common questions</div>
            </div>
            <h2 className="h2 bg-clip-text text-transparent bg-linear-to-r from-slate-200/60 via-slate-200 to-slate-200/60 pb-4">What integrators ask first</h2>
          </div>

          {/* Accordion list */}
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((item, index) => (
              <Accordion
                key={index}
                id={`faq-${index}`}
                title={item.q}
                active={index === 0}
              >
                {item.a}
              </Accordion>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

const terms = [
  ['What we ask', 'Your monthly volume of contests, participants, and webhook events.'],
  ['What we offer', 'A custom agreement for your integration.'],
  ['Timeline', 'Keys issued in days. Integrated within a sprint.'],
]

export default function PricingSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2'
  return (
    <section className="frame section">
      <header className="section-intro">
        <div className="eyebrow">Pricing</div>
        <Heading className={standalone ? 'h1 mb-4' : 'section-title'}>Pricing scales with your contests</Heading>
        <p>We’re in private beta with custom pricing for each integration. Tell us about your audience, your contests, and your timeline.</p>
      </header>
      <dl className="details-grid price-grid">
        {terms.map(([label, detail]) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}
      </dl>
      <a className="primary-action mt-8" href={standalone ? '/#contact' : '#contact'}>Talk to us →</a>
    </section>
  )
}

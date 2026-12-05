import Link from 'next/link'

export default function DailyContests() {
  return (
    <section id="daily" aria-labelledby="daily-title" className="frame section">
      <div className="split">
        <div>
          <p className="eyebrow">Daily contests</p>
          <h2 id="daily-title" className="section-title">Set a rhythm for your Space</h2>
          <p className="description">Choose a Space, a local schedule and the formats your members enjoy. Qaragon can prepare a quiz, a sports prediction, a Word Chain or a Word Reveal using available content.</p>
          <Link href="/changelog#scheduled-contests" className="text-link mt-5">How scheduling works <span aria-hidden="true">→</span></Link>
        </div>

        <figure className="panel schedule">
          <figcaption className="flex flex-wrap items-baseline justify-between gap-1 border-b border-rule pb-4">
            <span className="text-lg font-bold">Example quiz schedule</span>
            <span className="text-sm text-bronze">Space local time</span>
          </figcaption>
          <dl className="divide-y divide-rule">
            <div className="flex items-baseline gap-5 py-5">
              <dt className="text-2xl font-bold tabular-nums text-bronze">04:00</dt>
              <dd className="text-sm leading-6 text-muted">Qaragon checks for an existing contest and prepares an edition when content is available.</dd>
            </div>
            <div className="flex items-baseline gap-5 pt-5">
              <dt className="text-2xl font-bold tabular-nums text-bronze">19:00</dt>
              <dd className="text-sm leading-6 text-muted">The evening quiz opens and members can submit their answers.</dd>
            </div>
          </dl>
        </figure>
      </div>
    </section>
  )
}

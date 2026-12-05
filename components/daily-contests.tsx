import Link from 'next/link'

export default function DailyContests() {
  return (
    <section id="daily" aria-labelledby="daily-title" className="daily-section">
      <div className="frame section split">
        <div>
          <p className="eyebrow">Daily contests</p>
          <h2 id="daily-title" className="section-title">
            Set a rhythm for your Space
          </h2>
          <p className="description">
            Choose a local schedule and a format for your Space. Qaragon can prepare a quiz, sports
            prediction, Word Chain or Word Reveal from available content.
          </p>
          <Link href="/changelog#scheduled-contests" className="text-link mt-5">
            How scheduling works <span aria-hidden="true">→</span>
          </Link>
        </div>

        <figure className="schedule">
          <figcaption>
            <strong>Example quiz schedule</strong>
            <span>Space local time</span>
          </figcaption>
          <div className="day-scale" aria-hidden="true">
            <span className="prepare-mark">04:00</span>
            <span className="open-mark">19:00</span>
          </div>
          <dl className="schedule-events">
            <div>
              <dt>
                <span className="sr-only">04:00 · </span>Prepare the edition
              </dt>
              <dd>Check for an existing contest. Prepare a quiz if content is available.</dd>
            </div>
            <div>
              <dt>
                <span className="sr-only">19:00 · </span>Open for entries
              </dt>
              <dd>Members can enter the evening quiz and submit their answers.</dd>
            </div>
          </dl>
        </figure>
      </div>
    </section>
  )
}

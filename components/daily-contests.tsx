import Link from 'next/link'

export default function DailyContests() {
  return (
    <section id="daily" aria-labelledby="daily-title" className="max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-20">
      <div className="grid items-center gap-8 rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6 sm:p-10 md:grid-cols-2 md:gap-16 md:p-12">
        <div>
          <p className="font-medium text-purple-300 pb-3">Daily contests</p>
          <h2 id="daily-title" className="h2 bg-clip-text text-transparent bg-linear-to-r from-slate-200/60 via-slate-200 to-slate-200/60 pb-4">Set a rhythm for your Space</h2>
          <p className="text-lg text-slate-400">Choose a Space, a local schedule and the formats your members enjoy. Qaragon can prepare a quiz, a sports prediction, a Word Chain or a Word Reveal using available content.</p>
          <Link href="/changelog#scheduled-contests" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-purple-200 hover:text-white">How scheduling works <span aria-hidden="true">→</span></Link>
        </div>

        <figure className="rounded-2xl border border-slate-700 bg-linear-to-br from-slate-800 via-slate-900 to-indigo-950/60 p-5 sm:p-7">
          <figcaption className="flex flex-wrap items-baseline justify-between gap-1 border-b border-slate-700 pb-4">
            <span className="text-lg font-bold">Example quiz schedule</span>
            <span className="text-sm text-purple-200">Space local time</span>
          </figcaption>
          <dl className="divide-y divide-slate-700/60">
            <div className="flex items-baseline gap-5 py-5">
              <dt className="text-2xl font-bold tabular-nums text-purple-200">04:00</dt>
              <dd className="text-sm leading-6 text-slate-300">Qaragon checks for an existing contest and prepares an edition when content is available.</dd>
            </div>
            <div className="flex items-baseline gap-5 pt-5">
              <dt className="text-2xl font-bold tabular-nums text-purple-200">19:00</dt>
              <dd className="text-sm leading-6 text-slate-300">The evening quiz opens and members can submit their answers.</dd>
            </div>
          </dl>
        </figure>
      </div>
    </section>
  )
}

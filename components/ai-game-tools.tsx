import Link from 'next/link'

const chain = ['Rain', 'Bow', 'Tie', 'Dye', 'Job', 'Site']

export default function AiGameTools() {
  return (
    <section id="ai" aria-labelledby="ai-title" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-12 sm:px-6 md:pb-20">
      <div className="grid items-center gap-8 border-t border-slate-800 pt-12 md:grid-cols-2 md:gap-16 md:pt-16">
        <div>
          <p className="pb-3 font-medium text-purple-300">AI game tools</p>
          <h2 id="ai-title" className="h2 bg-linear-to-r from-slate-200/60 via-slate-200 to-slate-200/60 bg-clip-text pb-4 text-transparent">Turn a theme into a word board</h2>
          <p className="text-lg text-slate-400">Qaragon uses AI to draft Word Chain and Word Reveal boards from a brief. A reviewer checks the clues and answers before a board enters the shared library.</p>
          <p className="mt-4 text-slate-400">AI also helps judge live games. In Fans Feud, it can recognise “sofa” as a match for “couch.” The game then applies the points set for that answer.</p>
          <Link href="/changelog#creator-word-boards" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-purple-200 hover:text-white">Preview private AI board suggestions <span aria-hidden="true">→</span></Link>
        </div>
        <figure className="rounded-3xl border border-slate-700 bg-linear-to-br from-slate-800 via-slate-900 to-indigo-950/60 p-6 sm:p-8">
          <figcaption className="text-sm font-medium text-purple-300">Word Chain · Example draft</figcaption>
          <blockquote className="my-5 text-2xl font-bold text-slate-100">“Start with rain. Link six words using everyday expressions.”</blockquote>
          <ol aria-label="Draft word chain" className="flex flex-wrap gap-2 border-t border-slate-700 pt-5">
            {chain.map(word => (
              <li key={word} className="rounded-lg border border-purple-400/30 bg-purple-500/10 px-3 py-1.5 font-medium text-purple-200">{word}</li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-slate-400">Each pair makes a word or phrase, from “rainbow” to “job site.”</p>
        </figure>
      </div>
    </section>
  )
}

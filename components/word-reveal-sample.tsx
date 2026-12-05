'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'

const board = [
  { answer: 'Monday', clue: 'M··D··' },
  { answer: 'Tuesday', clue: 'T···D··' },
  { answer: 'Wednesday', clue: 'W····S···' },
]

export default function WordRevealSample() {
  const [submitted, setSubmitted] = useState<string[] | null>(null)

  function scoreBoard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    setSubmitted(board.map(({ answer }) => String(fields.get(answer) ?? '').trim().toLowerCase()))
  }

  return (
    <div id="word-reveal" className="relative min-w-0 scroll-mt-20 rounded-3xl border border-slate-700 bg-linear-to-br from-slate-800 via-slate-900 to-indigo-950 p-6 sm:p-8">
      <p className="mb-2 text-sm font-medium text-purple-300">Word Reveal · Sample round</p>
      <h3 className="text-2xl font-bold text-slate-100">Start the week</h3>
      <p className="mt-2 mb-6 text-slate-400">Fill in the first three days, starting with Monday.</p>
      <form onSubmit={scoreBoard} onReset={() => setSubmitted(null)}>
        <div className="divide-y divide-slate-700/70 border-y border-slate-700">
          {board.map(({ answer, clue }, index) => (
            <label key={answer} className="grid gap-2.5 py-3.5">
              <span className="sr-only">Day {index + 1}</span>
              <span className="flex gap-1" aria-hidden="true">
                {Array.from(clue, (letter, position) => (
                  <span key={position} className={`grid h-7 w-6 place-items-center rounded border font-mono text-sm sm:w-7 ${letter === '·' ? 'border-slate-700 text-slate-500' : 'border-purple-400/40 bg-purple-500/15 text-purple-200'}`}>
                    {letter}
                  </span>
                ))}
              </span>
              <input name={answer} required readOnly={submitted !== null} autoComplete="off" spellCheck={false} aria-label={`Day ${index + 1}, clue: ${Array.from(clue, letter => letter === '·' ? 'blank' : letter).join(', ')}`}
                className="min-w-0 rounded-lg border border-slate-600 bg-slate-950/60 px-3 py-2 text-sm text-white focus:border-purple-400 focus:ring-purple-400" />
            </label>
          ))}
        </div>
        <p role="status" className="mt-4 text-sm text-slate-200">
          {submitted && `Your score: ${board.filter(({ answer }, index) => answer.toLowerCase() === submitted[index]).length} of ${board.length}. Answers: ${board.map(({ answer }) => answer).join(', ')}.`}
        </p>
        {submitted ? (
          <button type="reset" key="reset" className="btn mt-2 bg-slate-700 text-white hover:bg-slate-600">Play again</button>
        ) : (
          <button type="submit" key="submit" className="btn mt-2 bg-slate-100 text-slate-900 hover:bg-white">Score my board <span aria-hidden="true" className="ml-2 text-purple-600">→</span></button>
        )}
      </form>
    </div>
  )
}

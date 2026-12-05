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
    <div id="word-reveal" className="panel min-w-0">
      <p className="mb-2 text-sm font-medium text-bronze">Word Reveal · Sample round</p>
      <h3 className="text-2xl font-bold text-ink">Start the week</h3>
      <p className="mt-2 mb-6 text-muted">Fill in the first three days, starting with Monday.</p>
      <form onSubmit={scoreBoard} onReset={() => setSubmitted(null)}>
        <div className="divide-y divide-rule border-y border-rule">
          {board.map(({ answer, clue }, index) => (
            <label key={answer} className="grid gap-2.5 py-3.5">
              <span className="sr-only">Day {index + 1}</span>
              <span className="flex gap-1" aria-hidden="true">
                {Array.from(clue, (letter, position) => (
                  <span key={position} className={`grid h-7 w-6 place-items-center rounded border font-mono text-sm sm:w-7 ${letter === '·' ? 'border-rule text-muted' : 'border-bronze bg-stone text-bronze'}`}>
                    {letter}
                  </span>
                ))}
              </span>
              <input name={answer} required readOnly={submitted !== null} autoComplete="off" spellCheck={false} aria-label={`Day ${index + 1}, clue: ${Array.from(clue, letter => letter === '·' ? 'blank' : letter).join(', ')}`}
                className="min-w-0 rounded-sm border border-muted bg-white px-3 py-2 text-sm text-ink focus:border-bronze focus:ring-bronze" />
            </label>
          ))}
        </div>
        <p role="status" className="mt-4 text-sm text-ink">
          {submitted && `Your score: ${board.filter(({ answer }, index) => answer.toLowerCase() === submitted[index]).length} of ${board.length}. Answers: ${board.map(({ answer }) => answer).join(', ')}.`}
        </p>
        {submitted ? (
          <button type="reset" key="reset" className="primary-action mt-2">Play again</button>
        ) : (
          <button type="submit" key="submit" className="primary-action mt-2">Score my board <span aria-hidden="true" className="ml-2">→</span></button>
        )}
      </form>
    </div>
  )
}

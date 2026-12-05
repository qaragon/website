'use client'

import { useState } from 'react'

export default function WordChainSample() {
  const [revealed, setRevealed] = useState(false)
  return (
    <div className="chain-sample">
      <p>Word Chain · Sample round</p>
      <div className="chain-row">
        <div className="chain">
          Coffee <span aria-hidden="true">→</span>
          <strong className="chain-answer">
            {revealed ? 'Cup' : <span className="sr-only">blank</span>}
          </strong>
          <span aria-hidden="true">→</span> Cake
        </div>
        <button type="button" className="text-link" onClick={() => setRevealed(!revealed)}>
          {revealed ? 'Reset round' : 'Reveal answer'}{' '}
          <span aria-hidden="true">{revealed ? '↺' : '↗'}</span>
        </button>
      </div>
      <span role="status" className="sr-only">
        {revealed ? 'Cup. Coffee cup and cupcake.' : ''}
      </span>
    </div>
  )
}

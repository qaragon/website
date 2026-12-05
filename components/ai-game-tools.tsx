import Link from 'next/link'
import WordChainSample from './word-chain-sample'

export default function AiGameTools() {
  return (
    <section id="ai" className="frame ai-section" aria-labelledby="ai-title">
      <div className="ai-strip">
        <div>
          <p className="eyebrow">AI game tools</p>
          <h2 id="ai-title">Turn a theme into a word board</h2>
        </div>
        <WordChainSample />
      </div>
      <div className="ai-details">
        <p>
          Qaragon uses AI to draft Word Chain and Word Reveal boards from a brief. A reviewer checks the
          clues and answers before a board enters the shared library.
        </p>
        <div>
          <p>
            In Fans Feud, AI can recognise “sofa” as a match for “couch.” The game then applies the points
            set for that answer.
          </p>
          <Link className="text-link" href="/changelog#creator-word-boards">
            Preview private AI board suggestions →
          </Link>
        </div>
      </div>
    </section>
  )
}

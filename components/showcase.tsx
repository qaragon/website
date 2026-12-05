import Testimonials from './testimonials'
import WordRevealSample from './word-reveal-sample'

export default function Showcase() {
  return (
    <section id="showcase" className="band">
      <div className="frame section">
        <div className="split">
          <div>
            <p className="eyebrow">Customer story · Fans Contest</p>
            <h2 className="section-title">From a word board to the scoreboard</h2>
            <p className="description">Fans Contest is an independent company that uses Qaragon to power contests in its app. Players join a Space, fill in a Word Reveal board and submit it. When the contest closes, they can see their score and group rank. Friends who accept a Buddy Board invitation can compare results from that same contest.</p>
            <div className="mt-6 flex flex-wrap gap-5">
              <a className="text-link" href="https://apps.apple.com/us/app/fans-contest/id1660521129" target="_blank" rel="noopener noreferrer">App Store ↗</a>
              <a className="text-link" href="https://play.google.com/store/apps/details?id=com.fanscontest" target="_blank" rel="noopener noreferrer">Google Play ↗</a>
              <a className="text-link" href="https://fanscontest.com" target="_blank" rel="noopener noreferrer">fanscontest.com ↗</a>
            </div>
          </div>
          <WordRevealSample />
        </div>
        <Testimonials />
      </div>
    </section>
  )
}

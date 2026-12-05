import Image from 'next/image'
import FansContestLogo from '@/public/images/logo.png'
import ArenaFigure from './arena-figure'
import WordRotator from './word-rotator'

export default function Hero() {
  return (
    <section className="hero frame" aria-labelledby="hero-title">
      <div className="hero-copy">
        <a
          className="customer-link"
          href="https://fanscontest.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image src={FansContestLogo} width={30} height={30} alt="" />
          Now powering Fans Contest <span aria-hidden="true">↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <h1 id="hero-title">
          <span>Social contests</span> <span>and live game shows</span>{' '}
          <WordRotator words={['in your app', 'in your shop', 'at your event', 'in your community']} />
        </h1>
        <p>
          Run live games and daily contests through one API. Qaragon handles schedules, scoring and
          standings.
        </p>
        <div className="hero-actions">
          <a className="primary-action" href="#contact">
            Apply for keys <span aria-hidden="true">→</span>
          </a>
          <a
            className="docs-link"
            href="https://api.qaragon.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the docs <span aria-hidden="true">↗</span>
          </a>
          <a className="text-link" href="#developers">
            Build with MCP
          </a>
        </div>
      </div>
      <ArenaFigure />
    </section>
  )
}

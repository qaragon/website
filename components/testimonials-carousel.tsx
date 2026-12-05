'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Swiper, { A11y, Navigation } from 'swiper'
import 'swiper/swiper.min.css'

const formats = [
  {
    title: 'Word Chain',
    sample: 'Rain → ___ → Tie',
    copy: 'Coffee, ___, cake. Find the word that links its neighbours, then submit the completed chain for scoring.',
    href: '/changelog#community-word-games',
    link: 'Explore word games',
  },
  {
    title: 'Word Reveal',
    sample: 'M · · D · ·',
    copy: 'A few letters are given. Fill the gaps and put each answer in its place before submitting the board.',
    href: '/changelog#community-word-games',
    link: 'Read about Word Reveal',
  },
  {
    title: 'Fans Feud',
    sample: 'Buzz in → Steal',
    copy: 'Two teams buzz in and steal answers. The host takes the winning team through a timed finale.',
    href: '/changelog#hosted-games',
    link: 'Explore hosted games',
  },
  {
    title: 'Code Swap',
    sample: 'Player A ⇄ Player B',
    copy: 'Players enroll, meet their assigned roommates and exchange codes. The first rooms to finish win together.',
    href: '/changelog#cooperative-play',
    link: 'See how rooms work',
  },
  {
    title: 'Moment',
    sample: 'Watch → Answer',
    copy: 'Show players a photo or a video clip, then ask a multiple-choice question about what they saw.',
    href: '/changelog#media-quizzes',
    link: 'Explore media quizzes',
  },
  {
    title: 'Predictions',
    sample: 'Home / Draw / Away',
    copy: 'Invite players to call the outcome before kickoff. A Daily edition can draw its match from upcoming sports Highlights.',
    href: '/changelog#scheduled-contests',
    link: 'Explore daily predictions',
  },
]

export default function TestimonialsCarousel() {
  const carousel = useRef<HTMLDivElement>(null)
  const previous = useRef<HTMLButtonElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!carousel.current || !previous.current || !next.current) return
    const swiper = new Swiper(carousel.current, {
      modules: [Navigation, A11y],
      slidesPerView: 1,
      breakpoints: { 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } },
      spaceBetween: 32,
      navigation: { prevEl: previous.current, nextEl: next.current },
    })
    return () => swiper.destroy(true, true)
  }, [])
  return (
    <section className="frame section">
      <header className="section-intro">
        <div className="eyebrow">Contest formats</div>
        <h2 className="section-title">Choose a format for your community</h2>
        <p>
          Give players a puzzle to solve on their own time, or bring a host and two teams together for a
          live game.
        </p>
      </header>
      <div className="stellar-carousel" ref={carousel}>
        <div className="swiper-wrapper">
          {formats.map((format) => (
            <article key={format.title} className="swiper-slide format">
              <div className="format-preview" aria-hidden="true">
                {format.sample}
              </div>
              <h3>{format.title}</h3>
              <p>{format.copy}</p>
              <Link className="text-link" href={format.href}>
                {format.link} →
              </Link>
            </article>
          ))}
        </div>
      </div>
      <div className="carousel-controls">
        <button ref={previous} type="button" aria-label="Previous formats">
          ←
        </button>
        <button ref={next} type="button" aria-label="Next formats">
          →
        </button>
      </div>
    </section>
  )
}

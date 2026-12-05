'use client'

import { useEffect, useState } from 'react'

const reviews = [
  {
    quote:
      'I am recommending this app because of its value-adding contests, swift scoring system, and amazing rewards. User Interface is quite friendly.',
    name: 'Shadrach Chukwuemeka',
    role: 'via Google Play',
  },
  {
    quote:
      "Fans Contest is more than an app, it's an impressive initiative, hosting the combination of fun, thrill, education and wins in one platform. Kudos!",
    name: 'Olateju Benjamin',
    role: 'via Google Play',
  },
  {
    quote:
      'This is an excellent app to challenge your knowledge while getting rewarded. It covers various aspects, including languages (Yoruba, Igbo), General Knowledge, Islamic Studies and other subjects.',
    name: 'Soliu Badmus',
    role: 'via Google Play',
  },
  {
    quote: 'The best app for competitions.',
    name: 'Osita Isibor',
    role: 'via Google Play',
  },
  {
    quote: 'I love what you guys are doing.',
    name: 'Stanley Somto',
    role: 'via Google Play',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [rotate, setRotate] = useState(true)
  useEffect(() => {
    if (!rotate) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const timer = setInterval(() => {
      if (!preference.matches) setActive((i) => (i + 1) % reviews.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [rotate])
  return (
    <div className="review" onFocus={() => setRotate(false)}>
      <figure>
        <blockquote>“{reviews[active].quote}”</blockquote>
        <figcaption className="mt-3">
          {reviews[active].name} · {reviews[active].role}
        </figcaption>
      </figure>
      <div className="flex flex-wrap gap-x-5 text-sm mt-4">
        {reviews.map((review, i) => (
          <button
            key={review.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i)
              setRotate(false)
            }}
          >
            {review.name}
          </button>
        ))}
      </div>
      <a
        className="text-link mt-3"
        href="https://play.google.com/store/apps/details?id=com.fanscontest"
        target="_blank"
        rel="noopener noreferrer"
      >
        See more on Google Play ↗
      </a>
    </div>
  )
}

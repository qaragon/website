'use client'

import { useEffect, useState } from 'react'

export default function WordRotator({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: ReturnType<typeof setInterval>
    function update() {
      clearInterval(timer)
      if (preference.matches) setIndex(0)
      else timer = setInterval(() => setIndex((value) => (value + 1) % words.length), 3200)
    }
    update()
    preference.addEventListener('change', update)
    return () => {
      clearInterval(timer)
      preference.removeEventListener('change', update)
    }
  }, [words.length])

  return (
    <span className="locations">
      <span className="sr-only">{words[0]}</span>
      {words.map((word, i) => (
        <span key={word} aria-hidden="true" className={i === index ? 'current' : ''}>
          {word}
        </span>
      ))}
    </span>
  )
}

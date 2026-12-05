import Image from 'next/image'
import arena from '@/public/images/qaragon-arena.webp'

export default function ArenaFigure() {
  return (
    <figure className="arena">
      <Image src={arena} alt="" preload sizes="(max-width: 760px) 85vw, (max-width: 1620px) 43vw, 680px" />
      <figcaption>
        <span className="sr-only">Qaragon’s platform layers, from top to bottom.</span>
        <ol>
          <li>Contests</li>
          <li>Scoring</li>
          <li>Standings</li>
        </ol>
      </figcaption>
    </figure>
  )
}

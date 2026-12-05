import Image from 'next/image'
import Link from 'next/link'
import spaces from '@/public/images/qaragon-spaces.webp'

const controls = [
  {
    group: 'Membership and eligibility',
    items: [
      [
        'Space access',
        'Open your Space to everyone, share an access code or approve members individually.',
      ],
      ['Groups', 'Let participants choose a group or assign one when they enter.'],
      ['Regional eligibility', 'Set country eligibility for a contest and check it on entry.'],
    ],
  },
  {
    group: 'Discovery and social play',
    items: [
      ['Featured contests', 'Choose the order members see contests in each Space.'],
      ['Buddy Boards', 'Friends can accept an invitation to compare scores from the same contest.'],
      ['Creative contests', 'Invite members to enter photos or performances for a jury to score.'],
    ],
  },
  {
    group: 'Tournaments and rewards',
    items: [
      ['Tournament rounds', 'Connect contests into rounds and advance qualifiers to the final.'],
      ['Live standings', 'Show rankings during play and the final scoreboard after the contest settles.'],
      [
        'Main and bonus rewards',
        'Qaragon records the winners and eligible group-position bonuses. Your team fulfills them.',
      ],
    ],
  },
]

export default function Features02() {
  return (
    <section className="frame section spaces-section" aria-labelledby="spaces-title">
      <header className="spaces-heading">
        <p className="eyebrow">Spaces</p>
        <h2 className="section-title" id="spaces-title">
          Bring your community into play
        </h2>
        <p className="description">Choose who can join, what they see and how they compete.</p>
      </header>
      <Image
        className="spaces-model"
        src={spaces}
        alt=""
        sizes="(max-width: 760px) 94vw, (max-width: 1650px) 47vw, 760px"
      />
      <div className="spaces-options">
        <div className="space-controls">
          {controls.map(({ group, items }, index) => (
            <details key={group} name="space-controls" open={index === 0}>
              <summary>{group}</summary>
              <dl>
                {items.map(([term, definition]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{definition}</dd>
                  </div>
                ))}
              </dl>
            </details>
          ))}
        </div>
        <Link className="text-link mt-5" href="/changelog#scheduled-contests">
          See a Space in action →
        </Link>
      </div>
    </section>
  )
}

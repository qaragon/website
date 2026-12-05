import Link from 'next/link'

const features = [
  {
    title: 'Give each community a Space',
    copy: 'Open a public Space for anyone to join, share an access code with a group, or approve members in a private Space.',
  },
  {
    title: 'Choose what players discover',
    copy: 'Feature selected contests in the order you want members to find them. Each Space keeps its own entry rules.',
  },
  {
    title: 'Invite friends to a Buddy Board',
    copy: 'Friends accept an invitation to compare their scores from the same contest on a private board.',
  },
  {
    title: 'Open or assigned groups',
    copy: 'Let participants pick a group or have Qaragon assign one when they enter.',
  },
  {
    title: 'Regional eligibility',
    copy: 'Set country eligibility for a contest and check it when a participant enters.',
  },
  {
    title: 'Multi-round tournaments',
    copy: 'Connect contests into rounds and advance qualifiers to the final.',
  },
  {
    title: 'Main and bonus rewards',
    copy: 'Qaragon records who earned the main reward and any eligible group-position bonuses. Your team fulfills them.',
  },
  {
    title: 'Creative contests',
    copy: 'Invite members to enter work for a jury to score, from photos to performances.',
  },
  {
    title: 'Live standings',
    copy: 'Show rankings during play and the final scoreboard after the contest settles.',
  },
]

export default function Features02() {
  return (
    <section className="frame section">
      <header className="section-intro">
        <h2 className="section-title">Bring your community into play</h2>
        <p>Choose who can join, what they see and how they compete.</p>
      </header>
      <div className="details-grid">
        {features.map(({ title, copy }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
      <Link className="text-link mt-6" href="/changelog#scheduled-contests">
        See a Space in action →
      </Link>
    </section>
  )
}

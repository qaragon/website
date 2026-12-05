import Link from 'next/link'

export default function Logo() {
  return (
    <Link className="inline-flex" href="/" aria-label="Qaragon">
      <span className="wordmark">
        Qaragon
      </span>
    </Link>
  )
}

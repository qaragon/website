export const metadata = {
  title: 'Changelog',
  description: 'Product updates for brands building games and contests with Qaragon.',
}

import { getUpdatePosts } from '@/components/mdx/utils'
import PostItem from './post-item'
import Cta from '@/components/cta'

export default function Changelog() {
  const allUpdates = getUpdatePosts();

  // Sort posts by date
  allUpdates.sort((a, b) => {
    return (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)) ? -1 : 1
  })

  return (
    <>

      <section className="frame section">
        <header className="section-intro">
          <div className="eyebrow">Changelog</div>
          <h1 className="h1 mb-4">What’s new</h1>
          <p>New contests, game formats and tools for your community.</p>
        </header>
        <div className="max-w-5xl">
          {allUpdates.map(post => <PostItem key={post.slug} {...post} />)}
        </div>
      </section>
      <Cta />
    </>
  )
}

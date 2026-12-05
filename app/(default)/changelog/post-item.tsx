import Image from 'next/image'
import PostDate from '@/components/post-date'
import { CustomMDX } from '@/components/mdx/mdx'

type Post = {
  slug: string
  metadata: { publishedAt: string; title: string; image?: string }
  content: string
}

export default function PostItem({ slug, metadata, content }: Post) {
  return (
    <article id={slug} className="release">
      <PostDate dateString={metadata.publishedAt} />
      <div className="min-w-0">
        <h2 className="h4 mb-5">{metadata.title}</h2>
        {metadata.image && <Image className="w-full mb-6" src={metadata.image} width={574} height={326} alt={metadata.title} />}
        <div className="prose max-w-none text-muted prose-a:text-bronze prose-strong:text-ink">
          <CustomMDX source={content} />
        </div>
      </div>
    </article>
  )
}

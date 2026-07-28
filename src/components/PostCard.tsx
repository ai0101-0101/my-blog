import Link from "next/link";
import type { PostMeta } from "@/types/post";
import { TagBadge } from "@/components/TagBadge";
import { formatDate } from "@/lib/format";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="py-8 first:pt-0">
      <time dateTime={post.date} className="text-xs tracking-wide text-ink-soft">
        {formatDate(post.date)}
      </time>
      <Link href={`/posts/${post.slug}`} className="group mt-1 block">
        <h2 className="font-serif text-2xl leading-snug group-hover:text-accent">
          {post.title}
        </h2>
      </Link>
      <p className="mt-3 leading-relaxed text-ink-soft">{post.excerpt}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <TagBadge key={tag} tag={tag} />
        ))}
      </div>
    </article>
  );
}

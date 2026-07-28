import Link from "next/link";
import { getAllTags } from "@/lib/posts";

export const metadata = {
  title: "标签",
};

export default async function TagsPage() {
  const tags = await getAllTags();

  return (
    <div>
      <h1 className="border-b border-line pb-6 font-serif text-3xl">标签</h1>
      <div className="mt-6 flex flex-wrap gap-3">
        {tags.map(({ tag, count }) => (
          <Link
            key={tag}
            href={`/tags/${encodeURIComponent(tag)}`}
            className="rounded-full border border-line px-4 py-2 text-sm transition hover:border-accent hover:text-accent"
          >
            {tag} <span className="text-ink-soft">({count})</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

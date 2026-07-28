import Link from "next/link";

export function TagBadge({ tag }: { tag: string }) {
  return (
    <Link
      href={`/tags/${encodeURIComponent(tag)}`}
      className="rounded-full border border-line px-3 py-1 text-xs text-ink-soft transition hover:border-accent hover:text-accent"
    >
      {tag}
    </Link>
  );
}

import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <div>
      <section className="border-b border-line pb-8">
        <h1 className="font-serif text-4xl leading-tight">随手写点东西</h1>
        <p className="mt-3 text-ink-soft">
          关于技术、生活和阅读的一些零碎记录。
        </p>
      </section>
      <div className="divide-y divide-line">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}

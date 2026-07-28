export type PostFrontmatter = {
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  draft?: boolean;
};

export type PostMeta = PostFrontmatter & { slug: string };

export type Post = PostMeta & { contentHtml: string };

export type TagCount = { tag: string; count: number };

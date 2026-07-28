export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-2xl px-6 py-8 text-sm text-ink-soft">
        © {new Date().getFullYear()} 我的博客. 用 Next.js 和 Markdown 搭建。
      </div>
    </footer>
  );
}

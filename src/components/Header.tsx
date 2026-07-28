import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-6">
        <Link href="/" className="font-serif text-2xl tracking-tight">
          我的博客
        </Link>
        <nav className="flex items-center gap-5 text-sm text-ink-soft">
          <Link href="/" className="transition hover:text-accent">
            首页
          </Link>
          <Link href="/tags" className="transition hover:text-accent">
            标签
          </Link>
          <Link href="/about" className="transition hover:text-accent">
            关于我
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

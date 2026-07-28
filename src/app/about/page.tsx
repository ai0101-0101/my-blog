export const metadata = {
  title: "关于我",
};

export default function AboutPage() {
  return (
    <div className="prose max-w-none dark:prose-invert">
      <h1 className="font-serif">关于我</h1>
      <p>
        你好，我是这个博客的作者。这里记录一些关于技术、生活和阅读的随笔。
      </p>
      <p>
        这个博客用 Next.js 搭建，文章内容都是本地的 Markdown 文件，没有数据库，也没有后台管理系统——写文章就是加一个文件这么简单。
      </p>
      <h2 className="font-serif">联系方式</h2>
      <ul>
        <li>邮箱：you@example.com</li>
        <li>GitHub：github.com/yourname</li>
      </ul>
    </div>
  );
}

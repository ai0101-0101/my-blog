---
title: "用 App Router 写一个纯 Markdown 博客的几个坑"
date: "2026-07-23"
tags: ["Next.js", "前端", "技术"]
excerpt: "记录搭建过程中踩到的几个坑：动态路由 params 变成了 Promise、Tailwind v4 的暗色模式配置方式变了。"
---

搭这个博客的时候踩了两个和"版本升级"有关的坑，记一下。

### 1. `params` 现在是 Promise

```ts
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
}
```

### 2. Tailwind CSS v4 的暗色模式

配合 `next-themes` 的 `attribute="class"`，切换主题只是给 `<html>` 加/去掉一个 `dark` class，`dark:` 前缀的样式会自动生效。

### 3. 列表页和详情页分开解析

首页只需要文章的标题、日期、摘要、标签，不需要把 Markdown 转成 HTML；只有进入详情页时才做一次完整的 Markdown → HTML 转换，避免不必要的开销。

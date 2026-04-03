import Link from "next/link";
import { posts } from "./posts";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 text-zinc-900 dark:bg-black dark:text-zinc-100">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <div className="flex flex-col gap-4">
          <Link
            href="/"
            className="w-fit rounded-full border border-black/10 px-4 py-2 text-sm transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
          >
            返回首页
          </Link>
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Blog
            </p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              最新文章
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              这里展示两篇示例 blog 卡片，你之后可以把静态数据替换成真实文章、接口数据，或者 Markdown 内容。
            </p>
          </div>
        </div>

        <section className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:border-white/10 dark:bg-zinc-950 dark:focus:ring-zinc-600"
            >
              <div className="flex items-center justify-between gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                <span className="rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-900">
                  {post.tag}
                </span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="mt-5 text-2xl font-semibold tracking-tight">
                {post.title}
              </h2>
              <p className="mt-4 leading-7 text-zinc-600 dark:text-zinc-400">
                {post.description}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4 text-sm text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                <span>{post.date}</span>
                <span>点击查看详情</span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}

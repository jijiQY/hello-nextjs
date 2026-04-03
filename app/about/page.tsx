import Link from "next/link";

const features = [
  {
    title: "基于 React 的全栈框架",
    description:
      "Next.js 在 React 的基础上补齐了路由、数据获取、构建优化和部署体验，让你不用从零搭脚手架。",
  },
  {
    title: "App Router",
    description:
      "在 app 目录下通过文件系统定义路由，例如 app/about/page.tsx 对应 /about，结构直观、维护简单。",
  },
  {
    title: "多种渲染方式",
    description:
      "它支持静态生成、动态渲染和流式输出，你可以根据页面内容和性能目标选择合适方案。",
  },
  {
    title: "默认性能优化",
    description:
      "内置代码分割、图片优化、字体优化和服务端组件能力，帮助应用更快加载、更易扩展。",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 text-zinc-900 dark:bg-black dark:text-zinc-100">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-10">
        <div className="flex flex-col gap-4">
          <Link
            href="/"
            className="w-fit rounded-full border border-black/10 px-4 py-2 text-sm transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
          >
            返回首页
          </Link>
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              About Next.js
            </p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              什么是 Next.js？
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Next.js 是一个基于 React 的现代 Web 框架，适合构建内容站点、后台系统、电商页面以及需要良好性能和 SEO 的应用。
              它把开发中常见的能力整合在一起，让你能更专注在业务功能本身。
            </p>
          </div>
        </div>

        <section className="grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950"
            >
              <h2 className="text-xl font-semibold">{feature.title}</h2>
              <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-400">
                {feature.description}
              </p>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-950">
          <h2 className="text-2xl font-semibold">为什么很多项目会选它？</h2>
          <div className="mt-4 space-y-4 leading-7 text-zinc-600 dark:text-zinc-400">
            <p>
              对开发者来说，Next.js
              把路由、布局、接口能力和构建流程都做了统一规范，团队协作时更容易形成一致的项目结构。
            </p>
            <p>
              对用户来说，它能通过服务端渲染、静态预渲染和资源优化提升首屏体验，也更利于搜索引擎理解页面内容。
            </p>
            <p>
              如果你正在学习 React，Next.js
              也是一个很好的进阶方向，因为它能帮助你理解现代前端项目在真实生产环境中的组织方式。
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tag: string;
  readTime: string;
  content: string[];
};

export const posts: BlogPost[] = [
  {
    slug: "app-router-intro",
    title: "认识 Next.js App Router",
    description:
      "快速了解 app 目录、布局、页面文件约定，以及为什么这种路由组织方式更适合现代 React 项目。",
    date: "2026-04-03",
    tag: "Next.js",
    readTime: "4 min read",
    content: [
      "App Router 是 Next.js 近几年最重要的更新之一。它以 app 目录为核心，通过文件和文件夹来组织页面、布局和加载状态，让路由结构和界面结构天然对应起来。",
      "例如，`app/blog/page.tsx` 会生成 `/blog` 页面，`app/blog/[slug]/page.tsx` 会生成动态文章详情页。这样的约定式路由减少了手动配置，也让团队更容易理解项目结构。",
      "在 App Router 中，页面默认是 Server Component，这意味着很多数据获取逻辑可以直接写在服务端组件中，减少客户端负担，同时提升首屏渲染体验。",
      "对于博客、官网、文档站这类内容驱动的应用，App Router 特别适合，因为你可以把布局、导航、详情页和异常状态都拆分得很清晰。随着页面变多，维护成本也会更低。",
    ],
  },
  {
    slug: "nextjs-for-content-sites",
    title: "为什么说 Next.js 适合做内容站点",
    description:
      "从 SEO、预渲染、性能优化和开发体验几个角度，看看 Next.js 为什么常被用来搭建博客和官网。",
    date: "2026-04-03",
    tag: "Blog",
    readTime: "5 min read",
    content: [
      "内容站点通常非常关注首屏速度和搜索引擎表现，而 Next.js 在这两方面都提供了成熟方案。你可以使用静态生成提前产出 HTML，也可以按需选择动态渲染。",
      "对 SEO 来说，搜索引擎更容易理解服务端输出的页面内容。对用户来说，页面打开更快，内容展示更稳定，这对博客、营销页和产品官网都很重要。",
      "除此之外，Next.js 还自带图片优化、字体优化、路由分割等能力。开发者不需要自己拼装太多基础设施，就能快速搭建一个结构合理、体验不错的网站。",
      "如果后续你还想把文章数据接入 CMS、Markdown 或数据库，Next.js 也很容易扩展。先从静态页面起步，再逐步升级到真实内容系统，是非常常见的一条路径。",
    ],
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}

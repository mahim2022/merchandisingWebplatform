import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CTAButton from "@/components/ui/CTAButton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildBreadcrumbSchema, buildPageMetadata, getSiteUrl } from "@/lib/seo";
import { getBlogPosts } from "@/lib/blog";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Apparel Sourcing Blog & Manufacturing Guides",
  description:
    "Free buyer guides on MOQ, factory compliance, capacity planning, and apparel sourcing best practices. Learn how to choose manufacturers in Bangladesh, evaluate quality, and launch faster.",
  path: "/blog",
  keywords: [
    "apparel sourcing blog",
    "garment manufacturing guides",
    "MOQ compliance capacity articles",
    "how to choose apparel manufacturer",
    "factory vetting checklist",
    "Bangladesh manufacturing guides",
    "apparel manufacturing blog",
    "garment sourcing articles",
    "clothing manufacturer research",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema({
  title: "Blog",
  path: "/blog",
});

export default function BlogPage() {
  const blogPosts = getBlogPosts();
  const news = blogPosts.filter((post) => post.category === "News");
  const guides = blogPosts.filter((post) => post.category !== "News");
  const featuredPost = guides[0];
  const siteUrl = getSiteUrl();
  const categories = Array.from(new Set(blogPosts.map((post) => post.category)));
  const pillarPages = [
    { label: "Capabilities", href: "/capabilities" },
    { label: "Capacity", href: "/capacity" },
    { label: "Compliance", href: "/compliance" },
    { label: "Factory", href: "/factory" },
    { label: "Quality", href: "/quality" },
  ];

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Apparel Sourcing Blog & Manufacturing Guides",
    description:
      "Free buyer guides on MOQ, factory compliance, capacity planning, and apparel sourcing best practices.",
    url: new URL("/blog", siteUrl).toString(),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [...news, ...guides].map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: post.title,
        url: new URL(`/blog/${post.slug}`, siteUrl).toString(),
      })),
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              Sourcing Guides & News
            </Badge>
            <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-foreground lg:text-6xl">
              Apparel sourcing guides for buyers
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground lg:text-xl">
              Compare factory quotes, check supplier documents and plan your first production run in Bangladesh.
            </p>
          </div>
        </div>
      </section>

      {news.length > 0 && (
        <section aria-labelledby="sourcing-news" className="mx-auto max-w-7xl px-6 pt-10 lg:px-8">
          <h2 id="sourcing-news" className="text-2xl font-bold tracking-tight">Latest sourcing news</h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {news.map((post) => (
              <li key={post.slug} className="py-4">
                <time dateTime={post.publishedAt} className="text-sm text-muted-foreground">
                  {new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(post.publishedAt))}
                </time>
                <h3 className="mt-1 font-semibold">
                  <Link href={`/blog/${post.slug}`} className="underline-offset-4 hover:underline">{post.title}</Link>
                </h3>
                <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{post.excerpt}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-10 px-6 py-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.55fr)] lg:px-8 lg:py-14">
        <div className="space-y-10">
          <Card className="overflow-hidden border-border">
            {featuredPost.heroImage && (
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={featuredPost.heroImage}
                  alt={featuredPost.heroAlt ?? featuredPost.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover"
                  priority
                />
              </div>
            )}
            <CardContent className="p-6 lg:p-8">
              <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <Badge variant="secondary">Featured Article</Badge>
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" />
                  {new Date(featuredPost.publishedAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4" />
                  {featuredPost.readTime}
                </span>
              </div>
              <h2 className="mb-3 text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
                <Link href={`/blog/${featuredPost.slug}`} className="hover:text-primary transition-colors">
                  {featuredPost.title}
                </Link>
              </h2>
              <p className="max-w-3xl text-base leading-7 text-muted-foreground lg:text-lg">
                {featuredPost.excerpt}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <CTAButton href={`/blog/${featuredPost.slug}`} size="sm">
                  Read the full article
                </CTAButton>
                <CTAButton href={featuredPost.supportPage.href} variant="outline" size="sm" className="h-auto whitespace-normal py-2 text-center">
                  {featuredPost.supportPage.label}
                </CTAButton>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {guides.slice(1).map((post) => (
              <Card key={post.slug} className="overflow-hidden border-border transition-shadow hover:shadow-md">
                <div className={post.heroImage ? "grid gap-0 md:grid-cols-[220px_minmax(0,1fr)]" : "grid"}>
                  {post.heroImage && (
                    <div className="relative min-h-45 overflow-hidden">
                      <Image
                        src={post.heroImage}
                        alt={post.heroAlt ?? post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 220px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      <Badge variant="secondary">{post.category}</Badge>
                      <span>{post.readTime}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="normal-case tracking-normal">
                        {new Date(post.publishedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <h3 className="mb-3 text-2xl font-bold tracking-tight text-foreground">
                      <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mb-5 text-sm leading-7 text-muted-foreground lg:text-base">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center text-sm font-medium text-primary transition-colors hover:text-primary/80"
                      >
                        Read article <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                      <Link
                        href={post.supportPage.href}
                        className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                      >
                        {post.supportPage.label}
                      </Link>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <aside className="space-y-6 self-start lg:sticky lg:top-24">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-bold tracking-tight text-foreground">
                About this blog
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <p>
                This section combines buyer-focused guides with sourced updates on apparel
                sourcing developments. Articles connect practical questions with the
                main manufacturing pages.
              </p>
              <p>
                If you are still comparing options, start with the guides. If you are
                ready to confirm production details, move to the inquiry page.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-bold tracking-tight text-foreground">
                Manufacturing services
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {pillarPages.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-primary"
                >
                  {page.label}
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card className="border-2 border-primary bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg font-bold tracking-tight text-foreground">
                Checking a supplier for an EU order?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="leading-6 text-muted-foreground">
                Review fibre labels, factory documents and the evidence to request before approving production.
              </p>
              <CTAButton href="/blog/european-apparel-sourcing-compliance-guide" size="sm" className="h-auto w-full whitespace-normal py-2 text-center">
                EU compliance checklist
              </CTAButton>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-bold tracking-tight text-foreground">
                By category
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              {categories.map((category) => (
                <div key={category} className="py-2 px-0 border-b border-border last:border-b-0">
                  <p className="font-medium text-foreground">{category}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {blogPosts.filter(p => p.category === category).length} article{blogPosts.filter(p => p.category === category).length !== 1 ? 's' : ''}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-accent">
            <CardContent className="space-y-4 p-6">
              <p className="text-sm font-medium uppercase tracking-wide text-accent-foreground">
                Ready to source?
              </p>
              <p className="text-sm leading-7 text-accent-foreground/90">
                Share your product details, order quantity and delivery window for review.
              </p>
              <CTAButton href="/inquiry" size="sm" className="w-full">
                Request an apparel quote
              </CTAButton>
            </CardContent>
          </Card>
        </aside>
      </section>
    </div>
  );
}

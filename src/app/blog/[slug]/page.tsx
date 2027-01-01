import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  getContactEmail,
  getLogoUrl,
  getSiteName,
  getSiteUrl,
} from "@/lib/seo";
import { getBlogPostBySlug, getBlogPosts, buildFAQSchema } from "@/lib/blog";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from "lucide-react";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return buildPageMetadata({
      title: "Blog Post",
      description: "Not found.",
      path: `/blog/${slug}`,
    });
  }

  const baseMetadata = buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
  });

  return {
    ...baseMetadata,
    openGraph: {
      ...baseMetadata.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      ...(post.heroImage && {
        images: [
          {
            url: post.heroImage,
            width: 1200,
            height: 630,
            alt: post.heroAlt,
          },
        ],
      }),
    },
    twitter: {
      ...baseMetadata.twitter,
      ...(post.heroImage && { images: [post.heroImage] }),
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const siteName = getSiteName();
  const siteUrl = getSiteUrl();
  const logoUrl = getLogoUrl();
  const contactEmail = getContactEmail();

  const breadcrumbSchema = buildBreadcrumbSchema({
    title: post.title,
    path: `/blog/${post.slug}`,
  });

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    ...(post.heroImage && { image: new URL(post.heroImage, siteUrl).toString() }),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Organization",
      name: siteName,
    },
    publisher: {
      "@type": "Organization",
      name: siteName,
      ...(logoUrl ? { logo: { "@type": "ImageObject", url: logoUrl } } : {}),
    },
    mainEntityOfPage: new URL(`/blog/${post.slug}`, siteUrl).toString(),
  };

  const relatedPosts = getBlogPosts().filter((entry) => post.relatedSlugs.includes(entry.slug));
  const faqSchema = buildFAQSchema(post);
  const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
  const manufacturingPages = [
    { label: "Compliance", href: "/compliance" },
    { label: "Capacity", href: "/capacity" },
    { label: "Factory", href: "/factory" },
    { label: "Quality inspections", href: "/quality" },
    { label: "Small-batch production", href: "/low-moq-clothing-manufacturer" },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            <ArrowLeft className="h-4 w-4" /> Back to blog
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Badge>{post.category}</Badge>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>
            </span>
            {post.updatedAt !== post.publishedAt && (
              <span className="text-sm text-muted-foreground">
                Updated <time dateTime={post.updatedAt}>{dateFormat.format(new Date(post.updatedAt))}</time>
              </span>
            )}
            <span className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Clock3 className="h-4 w-4" />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {post.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground lg:text-xl">
            {post.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Link href={post.supportPage.href} className="inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline">
              {post.supportPage.label} <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
            {post.sources?.length ? (
              <a href="#sources" className="text-sm font-medium underline underline-offset-4">View sources</a>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.42fr)]">
          <article className="space-y-10">
            {post.heroImage && (
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={post.heroImage}
                    alt={post.heroAlt ?? post.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                    priority
                  />
                </div>
                {post.imageCaption && <p className="px-4 py-3 text-sm text-muted-foreground">{post.imageCaption}</p>}
              </div>
            )}

            <div className="prose prose-neutral max-w-none">
              <p className="text-lg leading-8 text-muted-foreground">
                {post.intro}
              </p>
            </div>

            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-5 border-b border-border pb-10 last:border-b-0 last:pb-0">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">
                  {section.heading}
                </h2>
                <div className="space-y-5">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base leading-8 text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul className="space-y-3 text-base leading-7 text-muted-foreground">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>• {bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                  {section.callout ? (
                    <div className="rounded-xl border border-border bg-muted/40 p-5 text-base leading-7 text-foreground/85">
                      {section.callout}
                    </div>
                  ) : null}
                </div>
              </section>
            ))}

            <section className="rounded-2xl border border-border bg-muted/30 p-6 lg:p-8">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
                Key takeaways
              </h2>
              <ul className="space-y-3 text-base leading-8 text-muted-foreground">
                  {post.takeaways.map((takeaway) => (
                    <li key={takeaway}>• {takeaway}</li>
                  ))}
              </ul>
            </section>

            {post.sources && (
              <section id="sources" className="scroll-mt-28 space-y-3">
                <h2 className="text-3xl font-bold tracking-tight">Sources</h2>
                <ul className="space-y-2">{post.sources.map((source) => (
                  <li key={source.url}><a className="text-primary underline" href={source.url}>{source.label}</a></li>
                ))}</ul>
              </section>
            )}
            {post.faqs && post.faqs.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">
                  Frequently asked questions
                </h2>
                <div className="space-y-3">
                  {post.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-lg border border-border bg-background p-4 transition-colors hover:bg-accent/40"
                    >
                      <summary className="cursor-pointer text-base font-semibold leading-7 text-foreground">
                        {faq.question}
                      </summary>
                      <p className="mt-3 text-base leading-7 text-muted-foreground">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}
            <nav aria-label="Manufacturing services" className="flex flex-wrap gap-x-5 gap-y-3 border-t border-border pt-6 text-sm">
              {manufacturingPages.map((page) => (
                <Link key={page.href} href={page.href} className="font-medium text-primary underline underline-offset-4">
                  {page.label}
                </Link>
              ))}
            </nav>
          </article>

          <aside className="space-y-6 self-start lg:sticky lg:top-24">
            <Card className="bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="text-2xl font-bold tracking-tight text-primary-foreground">
                  Planning an apparel order?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-7 text-primary-foreground/90">
                  Share your garment type, fabric, quantity by style, delivery market and target date.
                  Include a tech pack if you have one.
                </p>
                <Button asChild variant="secondary" className="w-full">
                  <Link href="/inquiry">Send a sourcing brief <ArrowRight aria-hidden="true" /></Link>
                </Button>
                {contactEmail && (
                  <a href={`mailto:${contactEmail}`} className="block break-all text-sm underline underline-offset-4">
                    {contactEmail}
                  </a>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold tracking-tight text-foreground">
                  Related guides
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.slug}
                    href={`/blog/${relatedPost.slug}`}
                    className="block rounded-xl border border-border bg-background p-4 transition-colors hover:bg-accent"
                  >
                    <p className="text-xs font-medium uppercase tracking-wide text-primary">
                      {relatedPost.category}
                    </p>
                    <p className="mt-2 text-sm font-semibold leading-6 text-foreground">
                      {relatedPost.title}
                    </p>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </div>
  );
}

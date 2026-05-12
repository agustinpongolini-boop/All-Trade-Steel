import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/articles";
import { Clock, Calendar, ArrowLeft, ChevronRight } from "lucide-react";
import ScrollProgress from "@/components/ScrollProgress";
import TableOfContents from "@/components/TableOfContents";

export function generateStaticParams() {
  return getAllArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: `${article.title} | All Trade Steel`,
    description: article.excerpt,
    keywords: article.tags.join(", "),
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      locale: "es_AR",
      publishedTime: article.date,
      authors: [article.author],
      tags: article.tags,
      siteName: "All Trade Steel",
      url: `https://alltradesteel.com/blog/${article.slug}`,
      images: article.image
        ? [
            {
              url: `https://alltradesteel.com${article.image}`,
              width: 1600,
              height: 900,
              alt: article.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: article.image
        ? [`https://alltradesteel.com${article.image}`]
        : undefined,
    },
    alternates: {
      canonical: `https://alltradesteel.com/blog/${article.slug}`,
    },
  };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function extractHeadings(content: string) {
  const headings: { id: string; text: string; level: number }[] = [];
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (trimmed.startsWith("## ") && !trimmed.startsWith("### ")) {
      const text = trimmed.replace("## ", "");
      headings.push({ id: slugify(text), text, level: 2 });
    } else if (trimmed.startsWith("### ")) {
      const text = trimmed.replace("### ", "");
      headings.push({ id: slugify(text), text, level: 3 });
    }
  }
  return headings;
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article || !article.published) {
    notFound();
  }

  const related = getRelatedArticles(article.slug, 3);
  const headings = extractHeadings(article.content);

  // JSON-LD: Article
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    image: article.image
      ? [`https://alltradesteel.com${article.image}`]
      : undefined,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "All Trade Steel",
      url: "https://alltradesteel.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://alltradesteel.com/blog/${article.slug}`,
    },
  };

  // JSON-LD: BreadcrumbList
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: "https://alltradesteel.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://alltradesteel.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `https://alltradesteel.com/blog/${article.slug}`,
      },
    ],
  };

  // JSON-LD: FAQ
  const faqJsonLd =
    article.faq && article.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <ScrollProgress />

      {/* JSON-LD schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <div className="lg:grid lg:grid-cols-[1fr_240px] lg:gap-10">
        <article>
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm font-heading mb-6 flex-wrap">
            <Link
              href="/"
              className="text-body/40 hover:text-white transition-colors"
            >
              Inicio
            </Link>
            <ChevronRight size={12} className="text-body/20" />
            <Link
              href="/blog"
              className="text-body/40 hover:text-white transition-colors"
            >
              Blog
            </Link>
            <ChevronRight size={12} className="text-body/20" />
            <span className="text-body/60 truncate max-w-[200px] sm:max-w-none">
              {article.title}
            </span>
          </nav>

          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-body/50 font-heading hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            Volver al blog
          </Link>

          {/* Hero image */}
          {article.image && (
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-8 border border-border">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 920px"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/10 to-transparent" />
            </div>
          )}

          {/* Article header */}
          <header className="mb-10">
            <span className="text-xs font-heading font-medium text-accent bg-accent/10 px-2.5 py-1 rounded-full">
              {article.category}
            </span>

            <h1 className="text-2xl lg:text-3xl font-heading font-bold text-white mt-4 mb-4 leading-tight">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-body/50 font-heading">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} />
                <time dateTime={article.date}>
                  {new Date(article.date).toLocaleDateString("es-AR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={14} />
                <span>{article.readingTime} de lectura</span>
              </div>
              <span>{article.author}</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-body/40 font-heading bg-darker px-2.5 py-1 rounded-full border border-border"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </header>

          {/* Article content */}
          <div className="prose-blog">
            {article.content.split("\n").map((line, i) => {
              const trimmed = line.trim();
              if (!trimmed) return null;

              // H2
              if (trimmed.startsWith("## ") && !trimmed.startsWith("### ")) {
                const text = trimmed.replace("## ", "");
                return (
                  <h2
                    key={i}
                    id={slugify(text)}
                    className="text-xl font-heading font-bold text-white mt-10 mb-4 scroll-mt-24"
                  >
                    {text}
                  </h2>
                );
              }

              // H3
              if (trimmed.startsWith("### ")) {
                const text = trimmed.replace("### ", "");
                return (
                  <h3
                    key={i}
                    id={slugify(text)}
                    className="text-lg font-heading font-semibold text-white mt-8 mb-3 scroll-mt-24"
                  >
                    {text}
                  </h3>
                );
              }

              // Bold list item
              if (trimmed.startsWith("- **")) {
                const match = trimmed.match(/^- \*\*(.+?)\*\*[:\s]*(.*)$/);
                if (match) {
                  return (
                    <li
                      key={i}
                      className="text-body/70 font-body text-[18px] leading-relaxed ml-4 mb-1.5 list-disc"
                    >
                      <strong className="text-white font-heading font-medium">
                        {match[1]}
                      </strong>
                      {match[2] && `: ${match[2]}`}
                    </li>
                  );
                }
              }

              // Regular list item
              if (trimmed.startsWith("- ")) {
                return (
                  <li
                    key={i}
                    className="text-body/70 font-body text-[18px] leading-relaxed ml-4 mb-1.5 list-disc"
                  >
                    {trimmed.replace("- ", "")}
                  </li>
                );
              }

              // Numbered list
              if (/^\d+\.\s/.test(trimmed)) {
                return (
                  <li
                    key={i}
                    className="text-body/70 font-body text-[18px] leading-relaxed ml-4 mb-1.5 list-decimal"
                  >
                    {trimmed.replace(/^\d+\.\s/, "")}
                  </li>
                );
              }

              // Table
              if (trimmed.startsWith("|")) {
                if (trimmed.match(/^\|[\s-|]+\|$/)) return null;

                const cells = trimmed
                  .split("|")
                  .filter(Boolean)
                  .map((c) => c.trim());

                const isHeader =
                  article.content
                    .split("\n")
                    .findIndex((l) => l.trim() === trimmed) ===
                  article.content
                    .split("\n")
                    .findIndex((l) => l.trim().startsWith("|"));

                return (
                  <div key={i} className="overflow-x-auto mb-1">
                    <table className="w-full text-[16px]">
                      <tbody>
                        <tr
                          className={
                            isHeader
                              ? "border-b border-border"
                              : "border-b border-border/50"
                          }
                        >
                          {cells.map((cell, j) =>
                            isHeader ? (
                              <th
                                key={j}
                                className="text-left py-2 pr-4 font-heading font-semibold text-white text-sm"
                              >
                                {cell}
                              </th>
                            ) : (
                              <td
                                key={j}
                                className="py-2 pr-4 text-body/60 font-heading text-sm"
                              >
                                {cell}
                              </td>
                            )
                          )}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                );
              }

              // Paragraph
              return (
                <p
                  key={i}
                  className="text-body/70 font-body text-[18px] leading-relaxed mb-4"
                >
                  {trimmed}
                </p>
              );
            })}
          </div>

          {/* FAQ section */}
          {article.faq && article.faq.length > 0 && (
            <div className="mt-12 pt-10 border-t border-border">
              <h2 className="text-xl font-heading font-bold text-white mb-6">
                Preguntas frecuentes
              </h2>
              <div className="space-y-6">
                {article.faq.map((f, i) => (
                  <div
                    key={i}
                    className="bg-card border border-border rounded-xl p-6"
                  >
                    <h3 className="font-heading font-semibold text-white text-[16px] mb-3">
                      {f.question}
                    </h3>
                    <p className="text-body/70 font-body text-[18px] leading-relaxed">
                      {f.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="mt-12 bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 rounded-2xl p-6 sm:p-8">
            <h3 className="font-heading font-semibold text-white text-lg mb-2">
              ¿Querés avanzar con tu proyecto?
            </h3>
            <p className="text-[18px] text-body/60 font-heading mb-4">
              Cotizá tu nave industrial importada. Co-diseño, fabricación e
              importación llave en mano.
            </p>
            <Link
              href="/#cotizar"
              className="inline-block bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-lg text-sm font-heading font-medium transition-colors"
            >
              Cotizar mi proyecto
            </Link>
          </div>

          {/* Related articles */}
          {related.length > 0 && (
            <div className="mt-12 pt-10 border-t border-border">
              <h3 className="font-heading font-semibold text-white text-lg mb-6">
                Artículos relacionados
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {related
                  .filter((r) => r.published)
                  .map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/blog/${rel.slug}`}
                      className="group bg-card border border-border rounded-xl p-4 hover:border-accent/40 transition-all"
                    >
                      <span className="text-xs font-heading text-accent">
                        {rel.category}
                      </span>
                      <h4 className="font-heading font-medium text-white text-sm mt-1 mb-2 group-hover:text-accent transition-colors leading-snug">
                        {rel.title}
                      </h4>
                      <div className="flex items-center gap-1 text-xs text-body/40 font-heading">
                        <Clock size={10} />
                        <span>{rel.readingTime}</span>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          )}
        </article>

        {/* TOC sidebar (desktop) */}
        <aside className="hidden lg:block">
          <TableOfContents items={headings} />
        </aside>
      </div>
    </>
  );
}

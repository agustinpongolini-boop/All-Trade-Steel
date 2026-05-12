import Link from "next/link";
import Image from "next/image";
import { getPublishedArticles } from "@/lib/articles";
import { Clock, ArrowRight, BookOpen } from "lucide-react";

export default function BlogPreview() {
  const latest = [...getPublishedArticles()]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  if (latest.length === 0) return null;

  return (
    <section id="blog" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-2 mb-6">
              <BookOpen size={14} className="text-steel" />
              <span className="text-xs font-heading font-medium tracking-widest text-steel uppercase">
                Recursos
              </span>
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
              Aprendé sobre naves industriales
            </h2>
            <p className="text-body/70 font-body max-w-2xl text-lg leading-relaxed">
              Guías técnicas, comparativas y casos de aplicación para que tu
              proyecto arranque con la información correcta.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-accent hover:text-accent-hover font-heading font-medium transition-colors whitespace-nowrap"
          >
            Ver todos los artículos <ArrowRight size={16} />
          </Link>
        </div>

        {/* Articles grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {latest.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group block bg-card border border-border rounded-2xl overflow-hidden hover:border-accent/40 transition-all duration-300"
            >
              {/* Cover image */}
              {article.image ? (
                <div className="relative h-48 overflow-hidden border-b border-border">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/20 to-transparent" />
                </div>
              ) : (
                <div className="h-48 bg-darker flex items-center justify-center border-b border-border">
                  <span className="text-body/20 font-heading text-sm">
                    {article.category}
                  </span>
                </div>
              )}

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-heading font-medium text-accent bg-accent/10 px-2.5 py-1 rounded-full">
                    {article.category}
                  </span>
                  <span className="text-xs text-body/40 font-heading">
                    {article.readingTime}
                  </span>
                </div>

                <h3 className="font-heading font-semibold text-white text-lg mb-2 group-hover:text-accent transition-colors leading-snug line-clamp-2">
                  {article.title}
                </h3>

                <p className="text-[15px] text-body/50 font-body leading-relaxed line-clamp-3 mb-4">
                  {article.excerpt}
                </p>

                <div className="flex items-center gap-1.5 text-xs text-body/40 font-heading pt-4 border-t border-border">
                  <Clock size={12} />
                  <time dateTime={article.date}>
                    {new Date(article.date).toLocaleDateString("es-AR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

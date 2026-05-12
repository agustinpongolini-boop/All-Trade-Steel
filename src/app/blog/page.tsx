import Link from "next/link";
import Image from "next/image";
import { getPublishedArticles } from "@/lib/articles";
import { Clock, ArrowRight } from "lucide-react";

export default function BlogPage() {
  const publishedArticles = getPublishedArticles();

  return (
    <div>
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl lg:text-4xl font-heading font-bold text-white mb-3">
          Blog
        </h1>
        <p className="text-body/60 font-heading text-lg max-w-2xl">
          Información técnica y práctica sobre naves industriales, importación
          desde China, normativa y más.
        </p>
      </div>

      {/* Articles grid */}
      {publishedArticles.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2">
          {publishedArticles.map((article) => (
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
                    sizes="(max-width: 768px) 100vw, 50vw"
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
                {/* Category + date */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-heading font-medium text-accent bg-accent/10 px-2.5 py-1 rounded-full">
                    {article.category}
                  </span>
                  <span className="text-xs text-body/40 font-heading">
                    {new Date(article.date).toLocaleDateString("es-AR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>

                {/* Title */}
                <h2 className="font-heading font-semibold text-white text-lg mb-2 group-hover:text-accent transition-colors leading-snug">
                  {article.title}
                </h2>

                {/* Excerpt */}
                <p className="text-[18px] text-body/50 font-body leading-relaxed line-clamp-2 mb-4">
                  {article.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-body/40 font-heading">
                    <Clock size={12} />
                    <span>{article.readingTime} de lectura</span>
                  </div>
                  <span className="flex items-center gap-1 text-sm text-accent font-heading font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Leer más <ArrowRight size={14} />
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
                  {article.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-body/40 font-heading bg-darker px-2 py-0.5 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="bg-card border border-border rounded-2xl p-12 text-center">
          <p className="text-body/50 font-heading">
            Próximamente: artículos técnicos sobre naves industriales.
          </p>
        </div>
      )}
    </div>
  );
}

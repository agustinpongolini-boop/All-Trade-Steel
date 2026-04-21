import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getCategories, getPublishedArticles } from "@/lib/articles";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog | All Trade Steel — Naves Industriales Importadas",
  description:
    "Artículos sobre naves industriales, importación desde China, normativa CIRSOC, cerramientos y más. Información técnica y práctica para tu proyecto.",
  openGraph: {
    title: "Blog | All Trade Steel",
    description:
      "Artículos técnicos sobre naves industriales importadas, estructura de alma llena y construcción industrial.",
    type: "website",
    locale: "es_AR",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categories = getCategories();
  const recentArticles = getPublishedArticles().slice(0, 4);

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-20">
        {/* Breadcrumb */}
        <div className="border-b border-border bg-darker/50">
          <div className="max-w-7xl mx-auto px-6 py-3">
            <nav className="flex items-center gap-2 text-sm font-heading">
              <Link
                href="/"
                className="text-body/50 hover:text-white transition-colors"
              >
                Inicio
              </Link>
              <ChevronRight size={14} className="text-body/30" />
              <Link
                href="/blog"
                className="text-body/70 hover:text-white transition-colors"
              >
                Blog
              </Link>
            </nav>
          </div>
        </div>

        {/* Main content + Sidebar */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="lg:grid lg:grid-cols-[1fr_300px] lg:gap-12">
            {/* Content */}
            <main>{children}</main>

            {/* Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-8">
                {/* Categories */}
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h3 className="font-heading font-semibold text-white text-sm mb-4">
                    Categorías
                  </h3>
                  <ul className="space-y-2">
                    {categories.map((cat) => (
                      <li key={cat}>
                        <span className="text-sm text-body/60 font-heading hover:text-accent transition-colors cursor-pointer">
                          {cat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recent articles */}
                {recentArticles.length > 0 && (
                  <div className="bg-card border border-border rounded-2xl p-6">
                    <h3 className="font-heading font-semibold text-white text-sm mb-4">
                      Artículos recientes
                    </h3>
                    <ul className="space-y-4">
                      {recentArticles.map((article) => (
                        <li key={article.slug}>
                          <Link
                            href={`/blog/${article.slug}`}
                            className="group block"
                          >
                            <p className="text-sm text-body/70 font-heading group-hover:text-accent transition-colors leading-snug">
                              {article.title}
                            </p>
                            <p className="text-xs text-body/40 font-heading mt-1">
                              {article.readingTime} de lectura
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA */}
                <div className="bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 rounded-2xl p-6">
                  <h3 className="font-heading font-semibold text-white text-sm mb-2">
                    ¿Tenés un proyecto?
                  </h3>
                  <p className="text-sm text-body/60 font-heading mb-4">
                    Cotizá tu nave industrial en minutos.
                  </p>
                  <Link
                    href="/#cotizar"
                    className="inline-block bg-accent hover:bg-accent-hover text-white px-5 py-2.5 rounded-lg text-sm font-heading font-medium transition-colors"
                  >
                    Cotizar mi proyecto
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

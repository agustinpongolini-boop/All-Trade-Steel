import type { Metadata } from "next";
import { Outfit, Libre_Baskerville } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import ErrorBoundary from "@/components/ErrorBoundary";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const libre = Libre_Baskerville({
  subsets: ["latin"],
  variable: "--font-libre",
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "All Trade Steel | Naves Industriales Importadas — Sistema Alma Llena",
  description:
    "Naves industriales de alma llena pre-ingenierizadas e importadas. Co-diseño, importación y entrega llave en mano. Precio competitivo en USD.",
  keywords:
    "naves industriales, galpones industriales, estructura metalica, alma llena, solid web, galpones importados argentina",
  openGraph: {
    title: "All Trade Steel | Naves Industriales Importadas",
    description:
      "Naves industriales de alma llena pre-ingenierizadas e importadas desde China. Co-diseño, importación y entrega.",
    type: "website",
    locale: "es_AR",
    siteName: "All Trade Steel",
    url: "https://alltradesteel.com",
    images: [
      {
        url: "https://alltradesteel.com/icon-512.png",
        width: 512,
        height: 512,
        alt: "All Trade Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://alltradesteel.com/icon-512.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/icon-512.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "All Trade Steel",
              description:
                "Naves industriales de alma llena pre-ingenierizadas e importadas desde China.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "R. Casabella 985",
                addressLocality: "Rafaela",
                addressRegion: "Santa Fe",
                addressCountry: "AR",
              },
              telephone: "+54 9 3492 630909",
              email: "sales@alltradetechnology.com",
              url: "https://alltradesteel.com",
            }),
          }}
        />
      </head>
      <body
        className={`${outfit.variable} ${libre.variable} font-body antialiased bg-dark text-body`}
      >
        <ErrorBoundary>{children}</ErrorBoundary>
        <SpeedInsights />
      </body>
    </html>
  );
}

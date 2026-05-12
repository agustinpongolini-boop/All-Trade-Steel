import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSolution from "@/components/ProblemSolution";
import Specs from "@/components/Specs";
import Process from "@/components/Process";
import UseCases from "@/components/UseCases";
import QuoteForm from "@/components/QuoteForm";
import FactoryGallery from "@/components/FactoryGallery";
import BlogPreview from "@/components/BlogPreview";
import Trust from "@/components/Trust";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ChatWidget from "@/components/ChatWidget";

const Configurator3D = dynamic(() => import("@/components/Configurator3D"), {
  ssr: false,
  loading: () => (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <div className="bg-card border border-border rounded-2xl h-[500px] flex items-center justify-center">
          <p className="text-steel font-heading">Cargando configurador 3D...</p>
        </div>
      </div>
    </section>
  ),
});

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <Specs />
        <Configurator3D />
        <Process />
        <UseCases />
        <QuoteForm />
        <FactoryGallery />
        <BlogPreview />
        <Trust />
      </main>
      <Footer />
      <ChatWidget />
      <WhatsAppButton />
    </>
  );
}

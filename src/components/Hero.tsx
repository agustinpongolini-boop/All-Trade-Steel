"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-grid overflow-hidden">
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-transparent to-dark" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Tag */}
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-2 mb-8">
            <div className="w-2 h-2 bg-accent rounded-full" />
            <span className="text-xs font-heading font-medium tracking-widest text-steel uppercase">
              Sistema Alma Llena | Solid Web
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-6"
        >
          Infraestructura que potencia{" "}
          <span className="text-accent">tu rentabilidad.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-body/70 max-w-3xl mx-auto mb-10 font-body"
        >
          Naves industriales de alma llena (Solid Web) pre-ingenierizadas, importadas y entregadas
          en tu predio. Co-diseño, gestión de importación y logística en una sola operación.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <a
            href="#cotizar"
            className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-xl font-heading font-semibold text-lg transition-all hover:shadow-lg hover:shadow-accent/25 flex items-center gap-2"
          >
            Cotizar mi proyecto <ArrowRight size={20} />
          </a>
          <a
            href="#specs"
            className="border border-border hover:border-steel/50 text-white px-8 py-4 rounded-xl font-heading font-medium text-lg transition-all"
          >
            Ver especificaciones
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center justify-center gap-2 text-sm text-body/50"
        >
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="font-heading">Respondemos cotizaciones en 48 horas</span>
        </motion.div>
      </div>
    </section>
  );
}

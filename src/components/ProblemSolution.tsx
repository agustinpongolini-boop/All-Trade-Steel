"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";

const traditional = [
  "Estética sucia con triangulaciones visibles",
  "Tiempos de montaje largos con soldaduras en obra",
  "Desperdicio de espacio por columnas reticuladas",
  "Costos inciertos con sobrecostos ocultos",
];

const almaLlena = [
  "Pórticos sólidos sin triangulaciones — limpieza visual",
  "Montaje 100% abulonado plug & play, sin soldaduras",
  "Mayor altura libre y luces más grandes",
  "Precio cerrado en USD, sin sorpresas",
];

export default function ProblemSolution() {
  return (
    <section id="alma-llena" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-2 mb-6">
            <span className="text-xs font-heading font-medium tracking-widest text-steel uppercase">
              Por qué Alma Llena
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white">
            No todos los galpones son iguales.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Traditional */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl p-8"
          >
            <h3 className="font-heading font-semibold text-xl text-body/50 mb-6">
              Estructura Tradicional
            </h3>
            <ul className="space-y-4">
              {traditional.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0">
                    <X size={12} className="text-red-400" />
                  </div>
                  <span className="text-body/60 font-body">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Alma Llena */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-accent/30 rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-accent text-white text-xs font-heading font-medium px-4 py-1.5 rounded-bl-xl">
              RECOMENDADO
            </div>
            <h3 className="font-heading font-semibold text-xl text-white mb-6">
              Sistema Alma Llena
            </h3>
            <ul className="space-y-4">
              {almaLlena.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Check size={12} className="text-accent" />
                  </div>
                  <span className="text-body font-body">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

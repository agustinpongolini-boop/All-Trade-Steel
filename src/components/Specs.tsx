"use client";

import { motion } from "framer-motion";
import { Layers, Maximize, Box, Shield, Wrench, Settings } from "lucide-react";

const specs = [
  {
    icon: Layers,
    title: "Tipología",
    desc: "Pórticos de Alma Llena (Sección Variable)",
  },
  {
    icon: Maximize,
    title: "Módulos",
    desc: "600 m² a 5.000 m²",
  },
  {
    icon: Box,
    title: "Materiales",
    desc: "Acero Q355B, galvanizado o pintado",
  },
  {
    icon: Shield,
    title: "Cerramientos",
    desc: "Paneles sándwich PUR/PIR o chapa T101",
  },
  {
    icon: Settings,
    title: "Incluye",
    desc: "Estructura principal, correas Z/C galvanizadas, portones, zinguería",
  },
  {
    icon: Wrench,
    title: "Montaje",
    desc: "100% abulonado, sin soldaduras en obra",
  },
];

export default function Specs() {
  return (
    <section id="specs" className="py-24 px-6 bg-darker">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-2 mb-6">
            <span className="text-xs font-heading font-medium tracking-widest text-steel uppercase">
              Especificaciones
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white">
            Ingeniería de precisión
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specs.map((spec, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 hover:border-accent/30 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <spec.icon size={24} className="text-accent" />
              </div>
              <h3 className="font-heading font-semibold text-white text-lg mb-2">{spec.title}</h3>
              <p className="text-body/70 font-body text-sm">{spec.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

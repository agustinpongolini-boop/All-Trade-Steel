"use client";

import { motion } from "framer-motion";
import { PenTool, Search, Ship, Truck } from "lucide-react";

const steps = [
  {
    icon: PenTool,
    title: "Co-diseño",
    desc: "Definición conjunta de la estructura. Adaptación a normas CIRSOC y optimización del diseño.",
    num: "01",
  },
  {
    icon: Search,
    title: "Validación en origen",
    desc: "Auditoría de fábrica, ensayos de materiales, inspecciones durante producción.",
    num: "02",
  },
  {
    icon: Ship,
    title: "Importación & logística",
    desc: "Flete internacional, despacho aduanero, transporte interno.",
    num: "03",
  },
  {
    icon: Truck,
    title: "Entrega en obra",
    desc: "Entrega en tu predio (DDP/DAP), listo para montaje.",
    num: "04",
  },
];

export default function Process() {
  return (
    <section id="proceso" className="py-24 px-6 bg-darker">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-2 mb-6">
            <span className="text-xs font-heading font-medium tracking-widest text-steel uppercase">
              Proceso
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white">
            De la idea a tu predio
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative bg-card border border-border rounded-2xl p-6 group hover:border-accent/30 transition-colors"
            >
              <span className="absolute top-4 right-4 text-4xl font-heading font-bold text-border group-hover:text-accent/20 transition-colors">
                {step.num}
              </span>
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <step.icon size={24} className="text-accent" />
              </div>
              <h3 className="font-heading font-semibold text-white text-lg mb-2">{step.title}</h3>
              <p className="text-body/60 font-body text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

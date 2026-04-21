"use client";

import { motion } from "framer-motion";
import { Warehouse, FlaskConical, Store, HardHat } from "lucide-react";

const cases = [
  {
    icon: Warehouse,
    title: "Centros Logísticos",
    desc: "Máximo volumen de estiba. Grandes luces sin columnas intermedias para optimizar el almacenamiento.",
    tag: "LOGÍSTICA",
  },
  {
    icon: FlaskConical,
    title: "Industria Alimenticia / Farmacéutica",
    desc: "Estructuras sanitarias fáciles de limpiar. Sin triangulaciones donde se acumule polvo.",
    tag: "INDUSTRIA",
  },
  {
    icon: Store,
    title: "Showrooms y Locales Comerciales",
    desc: "Estética premium sin necesidad de cielorrasos. La estructura es parte del diseño.",
    tag: "COMERCIAL",
  },
  {
    icon: HardHat,
    title: "Oil & Gas / Minería",
    desc: "Infraestructura rápida y certificada en zonas remotas. Montaje abulonado en cualquier terreno.",
    tag: "ENERGÍA",
  },
];

export default function UseCases() {
  return (
    <section id="casos" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-2 mb-6">
            <span className="text-xs font-heading font-medium tracking-widest text-steel uppercase">
              Casos de Uso
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white">
            Soluciones para cada industria
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-8 hover:border-accent/30 transition-colors group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <c.icon size={28} className="text-accent" />
                </div>
                <span className="text-[10px] font-heading font-semibold tracking-widest text-accent/60 border border-accent/20 rounded-full px-3 py-1">
                  {c.tag}
                </span>
              </div>
              <h3 className="font-heading font-semibold text-white text-xl mb-3">{c.title}</h3>
              <p className="text-body/60 font-body">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

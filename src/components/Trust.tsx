"use client";

import { motion } from "framer-motion";
import { ShieldCheck, FlaskConical, ClipboardCheck, Container, ExternalLink } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "Supplier Evaluation" },
  { icon: FlaskConical, label: "Laboratory Testing" },
  { icon: ClipboardCheck, label: "Quality Control" },
  { icon: Container, label: "Container Loading Supervision" },
];

export default function Trust() {
  return (
    <section id="respaldo" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-2 mb-6">
            <span className="text-xs font-heading font-medium tracking-widest text-steel uppercase">
              Respaldo
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-6">
            El respaldo de All Trade Technology
          </h2>
          <p className="text-body/70 font-body max-w-3xl mx-auto text-lg leading-relaxed">
            Somos All Trade Technology, el primer operador híbrido del Cono Sur. Las naves Alma
            Llena son la prueba de nuestra capacidad logística. Si podemos importar esto
            eficientemente, podemos importar tu proyecto.
          </p>
        </motion.div>

        {/* Quality badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10"
        >
          {badges.map((badge, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-2xl p-5 flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <badge.icon size={22} className="text-accent" />
              </div>
              <span className="text-xs font-heading font-medium text-body/70">{badge.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Link to ATT */}
        <div className="text-center">
          <a
            href="https://alltradetechnology.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:text-accent-hover font-heading font-medium transition-colors"
          >
            Conocé All Trade Technology <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

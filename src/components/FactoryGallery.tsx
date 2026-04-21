"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const photos = [
  { src: "/factory/factory-1.jpg", caption: "Estructura principal lista para despacho" },
  { src: "/factory/factory-2.jpg", caption: "Conexiones y placas base galvanizadas" },
  { src: "/factory/factory-3.jpg", caption: "Carga en camión — puerto de origen" },
  { src: "/factory/factory-4.jpg", caption: "Perfilería y columnas — control de calidad" },
  { src: "/factory/factory-5.jpg", caption: "Embarque en contenedor" },
  { src: "/factory/factory-6.jpg", caption: "Módulos suspendidos — inspección final" },
  { src: "/factory/factory-7.jpg", caption: "Vigas principales — pre-ensamblaje" },
];

export default function FactoryGallery() {
  return (
    <section id="fabricacion" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-2 mb-6">
            <span className="text-xs font-heading font-medium tracking-widest text-steel uppercase">
              Fabricación
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-6">
            En fabricación. En camino.
          </h2>
          <p className="text-body/70 font-body max-w-3xl mx-auto text-lg leading-relaxed">
            Estas fotos son de tu nave. Tomadas esta semana en la fábrica en China.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, i) => (
            <motion.figure
              key={photo.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08 }}
              className="bg-card border border-border rounded-2xl overflow-hidden group hover:border-accent/30 transition-colors"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-darker">
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="px-5 py-4 text-sm font-body text-body/70">
                {photo.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

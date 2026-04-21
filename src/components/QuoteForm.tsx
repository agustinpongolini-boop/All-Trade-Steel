"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";

const naveTypes = [
  "Depósito / Logística",
  "Planta Industrial",
  "Showroom / Comercial",
  "Hangar",
  "Otro",
];

export default function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    nombre: "",
    empresa: "",
    email: "",
    telefono: "",
    tipoNave: "",
    dimensiones: "",
    ubicacion: "",
    mensaje: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({
          nombre: "",
          empresa: "",
          email: "",
          telefono: "",
          tipoNave: "",
          dimensiones: "",
          ubicacion: "",
          mensaje: "",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="cotizar" className="py-24 px-6 bg-darker">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-2 mb-6">
            <span className="text-xs font-heading font-medium tracking-widest text-steel uppercase">
              Cotizar
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Cotizá tu proyecto
          </h2>
          <p className="text-body/60 font-body">
            Completá el formulario y recibí una propuesta en 48 horas hábiles.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-card border border-border rounded-2xl p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <InputField
              label="Nombre *"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
            <InputField
              label="Empresa *"
              name="empresa"
              value={formData.empresa}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <InputField
              label="Email *"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <InputField
              label="Teléfono"
              name="telefono"
              type="tel"
              value={formData.telefono}
              onChange={handleChange}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm text-body/60 font-heading mb-2">Tipo de nave</label>
              <select
                name="tipoNave"
                value={formData.tipoNave}
                onChange={handleChange}
                className="w-full bg-darker border border-border rounded-xl px-4 py-3 text-white font-heading text-sm focus:outline-none focus:border-accent transition-colors appearance-none"
              >
                <option value="">Seleccionar...</option>
                {naveTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <InputField
              label="Dimensiones aprox. (ancho x largo x alto)"
              name="dimensiones"
              value={formData.dimensiones}
              onChange={handleChange}
              placeholder="Ej: 24m x 60m x 9m"
            />
          </div>

          <InputField
            label="Ubicación de obra *"
            name="ubicacion"
            value={formData.ubicacion}
            onChange={handleChange}
            required
            placeholder="Ciudad, Provincia"
          />

          <div>
            <label className="block text-sm text-body/60 font-heading mb-2">Mensaje</label>
            <textarea
              name="mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              rows={4}
              className="w-full bg-darker border border-border rounded-xl px-4 py-3 text-white font-heading text-sm focus:outline-none focus:border-accent transition-colors resize-none"
              placeholder="Contanos sobre tu proyecto..."
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full bg-accent hover:bg-accent-hover disabled:opacity-60 text-white py-4 rounded-xl font-heading font-semibold text-lg transition-colors flex items-center justify-center gap-2"
          >
            {status === "loading" ? (
              <>
                <Loader2 size={20} className="animate-spin" /> Enviando...
              </>
            ) : (
              <>
                <Send size={20} /> Enviar cotización
              </>
            )}
          </button>

          {status === "success" && (
            <div className="flex items-center gap-2 text-green-400 text-sm font-heading justify-center">
              <CheckCircle size={18} /> Solicitud enviada. Te contactaremos en 48 horas.
            </div>
          )}
          {status === "error" && (
            <div className="flex items-center gap-2 text-red-400 text-sm font-heading justify-center">
              <AlertCircle size={18} /> Error al enviar. Intentá de nuevo o escribinos por WhatsApp.
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
}

function InputField({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm text-body/60 font-heading mb-2">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full bg-darker border border-border rounded-xl px-4 py-3 text-white font-heading text-sm focus:outline-none focus:border-accent transition-colors"
      />
    </div>
  );
}

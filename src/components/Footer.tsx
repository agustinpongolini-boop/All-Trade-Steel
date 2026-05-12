import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-darker border-t border-border py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="font-heading font-bold text-white text-lg">AT</span>
              </div>
              <span className="font-heading font-semibold text-white text-sm tracking-widest">
                ALL TRADE STEEL
              </span>
            </div>
            <p className="text-body/50 font-body text-sm max-w-md leading-relaxed">
              La nueva era de la infraestructura industrial. Naves de alma llena pre-ingenierizadas,
              importadas y entregadas en tu predio.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">Secciones</h4>
            <ul className="space-y-2">
              {[
                ["Alma Llena", "#alma-llena"],
                ["Especificaciones", "#specs"],
                ["Configurador 3D", "#configurador"],
                ["Proceso", "#proceso"],
                ["Casos de Uso", "#casos"],
                ["Blog", "/blog"],
                ["Cotizar", "#cotizar"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-body/50 hover:text-white transition-colors font-heading"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:sales@alltradetechnology.com"
                  className="flex items-center gap-2 text-sm text-body/50 hover:text-white transition-colors font-heading"
                >
                  <Mail size={14} />
                  sales@alltradetechnology.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+5493492630909"
                  className="flex items-center gap-2 text-sm text-body/50 hover:text-white transition-colors font-heading"
                >
                  <Phone size={14} />
                  +54 9 3492 630909
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-body/50 font-heading">
                <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                R. Casabella 985, Rafaela, Santa Fe
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-body/30 font-heading">
            &copy; {new Date().getFullYear()} All Trade Steel. Una unidad de All Trade Technology.
          </p>
          <a
            href="https://alltradetechnology.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-body/30 hover:text-accent transition-colors font-heading"
          >
            alltradetechnology.com
          </a>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#alma-llena", label: "Alma Llena" },
  { href: "#specs", label: "Especificaciones" },
  { href: "#configurador", label: "Configurador 3D" },
  { href: "#proceso", label: "Proceso" },
  { href: "#casos", label: "Casos de Uso" },
  { href: "/blog", label: "Blog" },
  { href: "#cotizar", label: "Cotizar" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-darker/95 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-3"
          aria-label="All Trade Steel — inicio"
        >
          <Image
            src="/att-isotipo.png"
            alt="All Trade Technology"
            width={40}
            height={40}
            priority
            className="w-10 h-10 object-contain"
          />
          <div className="hidden sm:block">
            <span className="font-heading font-semibold text-white text-sm tracking-widest">
              ALL TRADE STEEL
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-body/70 hover:text-white transition-colors font-heading font-light"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cotizar"
            className="bg-accent hover:bg-accent-hover text-white px-5 py-2.5 rounded-lg text-sm font-heading font-medium transition-colors"
          >
            Cotizar mi proyecto
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-darker/98 backdrop-blur-md border-t border-border">
          <div className="px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-body/70 hover:text-white transition-colors font-heading"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#cotizar"
              onClick={() => setMobileOpen(false)}
              className="bg-accent text-white px-5 py-3 rounded-lg text-center font-heading font-medium mt-2"
            >
              Cotizar mi proyecto
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

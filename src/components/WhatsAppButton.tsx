"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5493492630909?text=Hola%2C%20quiero%20cotizar%20una%20nave%20industrial"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BD5A] w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/25 transition-all hover:scale-110"
      aria-label="WhatsApp"
    >
      <MessageCircle size={26} className="text-white" />
    </a>
  );
}

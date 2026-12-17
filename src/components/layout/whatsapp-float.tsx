import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/company";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hola, quiero información sobre sus productos.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed right-4 bottom-4 z-50 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <MessageCircle className="size-7" />
    </a>
  );
}

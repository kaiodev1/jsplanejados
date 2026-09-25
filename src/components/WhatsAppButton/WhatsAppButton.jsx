import { MessageCircle } from "lucide-react";
import { siteConfig, getWhatsAppLink } from "../../config/siteConfig";
import "./WhatsAppButton.css";

export default function WhatsAppButton() {
  if (!siteConfig.whatsapp) return null;

  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Falar com a JS Planejados pelo WhatsApp"
    >
      <MessageCircle aria-hidden="true" />
    </a>
  );
}

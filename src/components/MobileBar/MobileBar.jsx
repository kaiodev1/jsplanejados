import { MessageCircle, ArrowRight } from "lucide-react";
import { siteConfig, getWhatsAppLink } from "../../config/siteConfig";
import "./MobileBar.css";

export default function MobileBar() {
  return (
    <div className="mobile-bar" role="navigation" aria-label="Ações rápidas">
      <a href="#contato" className="mobile-bar__cta">
        Solicitar orçamento
        <ArrowRight aria-hidden="true" />
      </a>
      {siteConfig.whatsapp && (
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-bar__whatsapp"
          aria-label="Falar pelo WhatsApp"
        >
          <MessageCircle aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

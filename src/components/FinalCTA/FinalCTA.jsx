import { ArrowRight } from "lucide-react";
import { siteConfig, getWhatsAppLink } from "../../config/siteConfig";
import { useReveal } from "../../hooks/useReveal";
import "./FinalCTA.css";

export default function FinalCTA() {
  const [ref, visible] = useReveal();

  return (
    <section className="final-cta section--tight">
      <div className={`container final-cta__inner reveal ${visible ? "is-visible" : ""}`} ref={ref}>
        <h2 className="final-cta__title">Seu próximo ambiente começa aqui.</h2>
        <p className="final-cta__text">
          Conte sua ideia para nossa equipe e descubra como podemos transformar
          seu espaço.
        </p>
        <div className="final-cta__actions">
          <a href="#contato" className="btn btn-accent">
            Solicitar orçamento
            <ArrowRight aria-hidden="true" />
          </a>
          {siteConfig.whatsapp && (
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
            >
              Falar pelo WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

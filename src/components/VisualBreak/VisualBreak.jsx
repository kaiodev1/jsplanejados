import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { images } from "../../data/images";
import { useReveal } from "../../hooks/useReveal";
import "./VisualBreak.css";

export default function VisualBreak() {
  const sectionRef = useRef(null);
  const [offset, setOffset] = useState(0);
  const [textRef, textVisible] = useReveal();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const node = sectionRef.current;
        if (node) {
          const rect = node.getBoundingClientRect();
          const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
          setOffset((progress - 0.5) * 40);
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="visual-break">
      <div className="visual-break__media" aria-hidden="true">
        <img
          src={images.gourmet}
          alt=""
          style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.12)` }}
        />
        <div className="visual-break__overlay" />
      </div>

      <div className="container visual-break__content">
        <div ref={textRef} className={`reveal ${textVisible ? "is-visible" : ""}`}>
          <h2 className="visual-break__title">
            Seu espaço pode ser muito mais do que você imagina.
          </h2>
          <p className="visual-break__text">
            Transforme suas ideias em ambientes planejados especialmente para você.
          </p>
          <a href="#contato" className="btn btn-accent">
            Começar meu projeto
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

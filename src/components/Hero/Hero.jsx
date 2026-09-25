import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { images } from "../../data/images";
import "./Hero.css";

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const v = mounted ? "is-visible" : "";

  return (
    <section id="inicio" className="hero">
      <div className="hero__media" aria-hidden="true">
        <img src={images.kitchen} alt="" />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content">
        <p className={`hero__kicker reveal ${v}`}>
          <span className="hero__kicker-line" />
          Móveis planejados sob medida
        </p>

        <h1 className={`hero__title reveal reveal-delay-1 ${v}`}>
          Ambientes planejados para fazer parte da sua história.
        </h1>

        <p className={`hero__subtitle reveal reveal-delay-2 ${v}`}>
          Projetamos móveis sob medida que unem estética, funcionalidade e
          personalidade para transformar cada espaço.
        </p>

        <div className={`hero__actions reveal reveal-delay-3 ${v}`}>
          <a href="#contato" className="btn btn-accent">
            Solicitar orçamento
            <ArrowRight aria-hidden="true" />
          </a>
          <a href="#portfolio" className="btn btn-outline-light">
            Conhecer nossos projetos
          </a>
        </div>

        <p className={`hero__tags reveal reveal-delay-4 ${v}`}>
          Projetos personalizados <span aria-hidden="true">•</span> Fabricação
          sob medida <span aria-hidden="true">•</span> Instalação
          especializada
        </p>
      </div>
    </section>
  );
}

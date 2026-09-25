import { useReveal } from "../../hooks/useReveal";
import { images } from "../../data/images";
import "./Intro.css";

export default function Intro() {
  const [imgRef, imgVisible] = useReveal();
  const [textRef, textVisible] = useReveal();

  return (
    <section className="intro section">
      <div className="container intro__grid">
        <div
          ref={imgRef}
          className={`intro__media reveal-image ${imgVisible ? "is-visible" : ""}`}
        >
          <img
            src={images.living}
            alt="Sala planejada com marcenaria sob medida e luz natural"
          />
        </div>

        <div ref={textRef} className={`intro__text reveal ${textVisible ? "is-visible" : ""}`}>
          <span className="eyebrow">Como pensamos</span>
          <h2 className="section-title">Cada ambiente começa com uma ideia.</h2>
          <p className="section-text" style={{ maxWidth: "42ch" }}>
            Na JS Planejados, cada projeto começa entendendo como você vive e
            utiliza seus espaços. A partir disso, transformamos necessidades,
            referências e medidas em ambientes únicos.
          </p>
          <a href="#processo" className="btn-ghost-link intro__link">
            Conheça nosso processo
          </a>
        </div>
      </div>
    </section>
  );
}

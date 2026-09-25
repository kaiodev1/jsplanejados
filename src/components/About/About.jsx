import { images } from "../../data/images";
import { siteConfig } from "../../config/siteConfig";
import { useReveal } from "../../hooks/useReveal";
import "./About.css";

const indicatorLabels = [
  { key: "projects", suffix: "+", label: "Projetos realizados" },
  { key: "environments", suffix: "", label: "Ambientes entregues" },
  { key: "yearsOfExperience", suffix: "", label: "Anos de experiência" },
];

export default function About() {
  const [textRef, textVisible] = useReveal();
  const [imgRef, imgVisible] = useReveal();

  const hasIndicators = Object.values(siteConfig.indicators).some(
    (value) => value !== null && value !== undefined
  );

  return (
    <section id="sobre" className="about section">
      <div className="container about__grid">
        <div ref={textRef} className={`about__text reveal ${textVisible ? "is-visible" : ""}`}>
          <span className="eyebrow">Sobre a JS Planejados</span>
          <h2 className="section-title">Detalhes que fazem diferença.</h2>
          <p className="section-text" style={{ maxWidth: "48ch" }}>
            A JS Planejados nasce do cuidado com o detalhe: entender o espaço,
            respeitar as medidas reais da casa e desenhar soluções que fazem
            sentido para quem vai viver ali todos os dias.
          </p>
          <p className="section-text" style={{ maxWidth: "48ch" }}>
            Cada projeto passa por planejamento técnico, seleção cuidadosa de
            materiais e acompanhamento próximo — da primeira conversa até a
            instalação final, com atenção redobrada aos acabamentos.
          </p>

          {hasIndicators && (
            <div className="about__indicators">
              {indicatorLabels.map(
                (item) =>
                  siteConfig.indicators[item.key] != null && (
                    <div key={item.key} className="about__indicator">
                      <span className="about__indicator-value">
                        {siteConfig.indicators[item.key]}
                        {item.suffix}
                      </span>
                      <span className="about__indicator-label">{item.label}</span>
                    </div>
                  )
              )}
            </div>
          )}
        </div>

        <div
          ref={imgRef}
          className={`about__media reveal-image ${imgVisible ? "is-visible" : ""}`}
        >
          <img
            src={images.workshop}
            alt="Marcenaria da JS Planejados durante a produção de um projeto sob medida"
          />
        </div>
      </div>
    </section>
  );
}

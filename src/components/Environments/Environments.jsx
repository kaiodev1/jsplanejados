import { ArrowUpRight } from "lucide-react";
import { environments } from "../../data/environments";
import { useReveal } from "../../hooks/useReveal";
import "./Environments.css";

function EnvironmentCard({ item, index }) {
  const [ref, visible] = useReveal();
  return (
    <a
      href="#portfolio"
      ref={ref}
      className={`env-card reveal reveal-delay-${(index % 4) + 1} ${visible ? "is-visible" : ""}`}
    >
      <img src={item.image} alt={`Ambiente planejado — ${item.title}`} loading="lazy" />
      <div className="env-card__overlay" />
      <div className="env-card__content">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
      <span className="env-card__arrow" aria-hidden="true">
        <ArrowUpRight />
      </span>
    </a>
  );
}

export default function Environments() {
  const [headRef, headVisible] = useReveal();

  return (
    <section id="ambientes" className="environments section">
      <div className="container">
        <div ref={headRef} className={`section-head section-head--center reveal ${headVisible ? "is-visible" : ""}`}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            Ambientes
          </span>
          <h2 className="section-title">Planejamos cada espaço da sua casa.</h2>
        </div>

        <div className="environments__grid">
          {environments.map((item, i) => (
            <EnvironmentCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

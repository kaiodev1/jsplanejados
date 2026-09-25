import { Ruler, LayoutGrid, Gem, Compass } from "lucide-react";
import { benefits } from "../../data/benefits";
import { useReveal } from "../../hooks/useReveal";
import "./Benefits.css";

const iconMap = { Ruler, LayoutGrid, Gem, Compass };

function BenefitCard({ item, index }) {
  const [ref, visible] = useReveal();
  const Icon = iconMap[item.icon];
  return (
    <div
      ref={ref}
      className={`benefit-card reveal reveal-delay-${index + 1} ${visible ? "is-visible" : ""}`}
    >
      <span className="benefit-card__icon">
        <Icon aria-hidden="true" />
      </span>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </div>
  );
}

export default function Benefits() {
  const [headRef, headVisible] = useReveal();

  return (
    <section className="benefits section">
      <div className="container">
        <div ref={headRef} className={`section-head section-head--center reveal ${headVisible ? "is-visible" : ""}`}>
          <span className="eyebrow eyebrow--on-dark" style={{ justifyContent: "center" }}>
            Diferenciais
          </span>
          <h2 className="section-title section-title--on-dark">
            Por que planejar com a JS.
          </h2>
        </div>

        <div className="benefits__grid">
          {benefits.map((item, i) => (
            <BenefitCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { processSteps } from "../../data/process";
import { useReveal } from "../../hooks/useReveal";
import "./Process.css";

function ProcessStep({ step, index, isLast }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`process-step reveal reveal-delay-${(index % 4) + 1} ${visible ? "is-visible" : ""}`}
    >
      <div className="process-step__top">
        <span className="process-step__number">{step.number}</span>
        {!isLast && <span className="process-step__line" aria-hidden="true" />}
      </div>
      <h3>{step.title}</h3>
      <p>{step.description}</p>
    </div>
  );
}

export default function Process() {
  const [headRef, headVisible] = useReveal();

  return (
    <section id="processo" className="process section">
      <div className="container">
        <div ref={headRef} className={`section-head section-head--center reveal ${headVisible ? "is-visible" : ""}`}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            Processo
          </span>
          <h2 className="section-title">Do primeiro desenho ao ambiente pronto.</h2>
        </div>

        <div className="process__timeline">
          {processSteps.map((step, i) => (
            <ProcessStep
              key={step.number}
              step={step}
              index={i}
              isLast={i === processSteps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

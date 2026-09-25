import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "../../data/testimonials";
import { useReveal } from "../../hooks/useReveal";
import "./Testimonials.css";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [headRef, headVisible] = useReveal();

  const go = (delta) => {
    setIndex((current) => (current + delta + testimonials.length) % testimonials.length);
  };

  const current = testimonials[index];

  return (
    <section className="testimonials section">
      <div className="container">
        <div
          ref={headRef}
          className={`section-head section-head--center reveal ${headVisible ? "is-visible" : ""}`}
        >
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            Depoimentos
          </span>
          <h2 className="section-title">
            Experiências construídas junto com nossos clientes.
          </h2>
        </div>

        <div className="testimonials__slider">
          <button
            type="button"
            className="testimonials__nav"
            onClick={() => go(-1)}
            aria-label="Depoimento anterior"
          >
            <ChevronLeft />
          </button>

          <div className="testimonials__card">
            {current.placeholder && (
              <span className="testimonials__badge">Depoimento ilustrativo</span>
            )}
            <Quote className="testimonials__quote-icon" aria-hidden="true" />
            <p className="testimonials__quote">{current.quote}</p>
            <div className="testimonials__author">
              <span className="testimonials__name">{current.name}</span>
              <span className="testimonials__project">{current.project}</span>
            </div>
          </div>

          <button
            type="button"
            className="testimonials__nav"
            onClick={() => go(1)}
            aria-label="Próximo depoimento"
          >
            <ChevronRight />
          </button>
        </div>

        <div className="testimonials__dots">
          {testimonials.map((t, i) => (
            <button
              type="button"
              key={t.id}
              className={`testimonials__dot ${i === index ? "is-active" : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Ver depoimento ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

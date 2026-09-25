import { useMemo, useState } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { portfolioFilters, portfolioProjects } from "../../data/portfolio";
import { useReveal } from "../../hooks/useReveal";
import "./Portfolio.css";

function PortfolioCard({ project, onOpen }) {
  const [ref, visible] = useReveal();

  return (
    <button
      ref={ref}
      type="button"
      className={`portfolio__item portfolio__item--${project.size} ${visible ? "is-visible" : ""}`}
      onClick={() => onOpen(project.id)}
      aria-label={`Ver detalhes do projeto ${project.title}`}
    >
      <img src={project.image} alt={`Projeto ${project.title}`} loading="lazy" />
      <span className="portfolio__item-overlay" />
      <span className="portfolio__item-icon" aria-hidden="true">
        <Maximize2 />
      </span>
      <span className="portfolio__item-info">
        <span className="portfolio__item-category">{project.categoryLabel}</span>
        <span className="portfolio__item-title">{project.title}</span>
      </span>
    </button>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("todos");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [headRef, headVisible] = useReveal();

  const filtered = useMemo(() => {
    if (activeFilter === "todos") return portfolioProjects;
    return portfolioProjects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const openLightbox = (id) => {
    const index = filtered.findIndex((p) => p.id === id);
    setLightboxIndex(index);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const step = (delta) => {
    setLightboxIndex((current) => {
      if (current === null) return current;
      const next = (current + delta + filtered.length) % filtered.length;
      return next;
    });
  };

  const activeProject = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="portfolio" className="portfolio section">
      <div className="container">
        <div
          ref={headRef}
          className={`section-head section-head--center reveal ${headVisible ? "is-visible" : ""}`}
        >
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            Portfólio
          </span>
          <h2 className="section-title">Projetos que transformam espaços.</h2>
        </div>

        <div className="portfolio__filters" role="tablist" aria-label="Filtrar projetos por categoria">
          {portfolioFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.id}
              className={`portfolio__filter ${activeFilter === filter.id ? "is-active" : ""}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="portfolio__grid">
          {filtered.map((project) => (
            <PortfolioCard
              key={project.id}
              project={project}
              onOpen={openLightbox}
            />
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="portfolio__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Projeto ${activeProject.title}`}
        >
          <button
            type="button"
            className="portfolio__lightbox-close"
            onClick={closeLightbox}
            aria-label="Fechar"
          >
            <X />
          </button>

          <button
            type="button"
            className="portfolio__lightbox-nav portfolio__lightbox-nav--prev"
            onClick={() => step(-1)}
            aria-label="Projeto anterior"
          >
            <ChevronLeft />
          </button>

          <figure className="portfolio__lightbox-figure">
            <img src={activeProject.image} alt={`Projeto ${activeProject.title}`} />
            <figcaption>
              <span>{activeProject.categoryLabel}</span>
              <h3>{activeProject.title}</h3>
            </figcaption>
          </figure>

          <button
            type="button"
            className="portfolio__lightbox-nav portfolio__lightbox-nav--next"
            onClick={() => step(1)}
            aria-label="Próximo projeto"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}

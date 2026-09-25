import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { useScrolled } from "../../hooks/useScrolled";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { siteConfig } from "../../config/siteConfig";
import logo from "../../assets/logo/js-logo.jpg";
import "./Header.css";

const navLinks = [
  { id: "inicio", label: "Início" },
  { id: "portfolio", label: "Projetos" },
  { id: "ambientes", label: "Ambientes" },
  { id: "sobre", label: "Sobre" },
  { id: "processo", label: "Processo" },
  { id: "contato", label: "Contato" },
];

export default function Header() {
  const scrolled = useScrolled(60);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useScrollSpy(navLinks.map((l) => l.id));

  const handleNavClick = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 961px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="container site-header__inner">
        <a href="#inicio" onClick={handleNavClick} className="site-header__brand" aria-label={`${siteConfig.company} — início`}>
          <img src={logo} alt={`${siteConfig.company} — logotipo`} className="site-header__logo" />
          <span className="site-header__brand-text">
            JS <em>Planejados</em>
          </span>
        </a>

        <nav className="site-header__nav" aria-label="Navegação principal">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={activeId === link.id ? "is-active" : ""}
                  onClick={handleNavClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contato" className="btn btn-accent site-header__cta">
          Solicitar orçamento
          <ArrowRight aria-hidden="true" />
        </a>

        <button
          type="button"
          className="site-header__toggle"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <div id="mobile-navigation" aria-hidden={!menuOpen} inert={menuOpen ? undefined : ""} className={`site-header__mobile ${menuOpen ? "is-open" : ""}`}>
        <nav aria-label="Navegação mobile">
          <ul>
            {navLinks.map((link, i) => (
              <li key={link.id} style={{ transitionDelay: `${i * 40}ms` }}>
                <a href={`#${link.id}`} onClick={handleNavClick}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contato" className="btn btn-accent" onClick={handleNavClick}>
          Solicitar orçamento
          <ArrowRight aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

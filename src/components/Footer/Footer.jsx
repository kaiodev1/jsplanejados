import { Instagram, MessageCircle, MapPin } from "lucide-react";
import { siteConfig, getWhatsAppLink } from "../../config/siteConfig";
import logo from "../../assets/logo/js-logo.jpg";
import "./Footer.css";

const navColumns = [
  {
    title: "Navegação",
    links: [
      { label: "Início", href: "#inicio" },
      { label: "Projetos", href: "#portfolio" },
      { label: "Ambientes", href: "#ambientes" },
      { label: "Sobre", href: "#sobre" },
      { label: "Processo", href: "#processo" },
      { label: "Contato", href: "#contato" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <a href="#inicio" className="site-footer__logo-link">
            <img src={logo} alt={`${siteConfig.company} — logotipo`} />
            <span>
              JS <em>Planejados</em>
            </span>
          </a>
          <p>
            Móveis planejados e projetos sob medida, do desenho à instalação,
            com atenção a cada detalhe do seu espaço.
          </p>

          <div className="site-footer__social">
            {siteConfig.instagram && (
              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram da JS Planejados">
                <Instagram aria-hidden="true" />
              </a>
            )}
            {siteConfig.whatsapp && (
              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da JS Planejados">
                <MessageCircle aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {navColumns.map((column) => (
          <div key={column.title} className="site-footer__column">
            <h4>{column.title}</h4>
            <ul>
              {column.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="site-footer__column">
          <h4>Contato</h4>
          <ul className="site-footer__contact">
            {siteConfig.phone && <li>{siteConfig.phone}</li>}
            {siteConfig.email && <li>{siteConfig.email}</li>}
            {siteConfig.address && (
              <li>
                <MapPin aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>
          © {year} {siteConfig.company} — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

import { useState } from "react";
import { Send, CheckCircle2, Phone, Mail, MapPin } from "lucide-react";
import { siteConfig, getWhatsAppLink } from "../../config/siteConfig";
import { useReveal } from "../../hooks/useReveal";
import "./Contact.css";

const environmentOptions = [
  "Cozinha",
  "Quarto",
  "Closet",
  "Sala",
  "Home Office",
  "Banheiro",
  "Área Gourmet",
  "Comercial",
  "Outro",
];

const initialForm = {
  name: "",
  whatsapp: "",
  email: "",
  city: "",
  environment: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [formRef, formVisible] = useReveal();

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Informe seu nome.";
    if (!form.whatsapp.trim()) nextErrors.whatsapp = "Informe um WhatsApp para contato.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = "Informe um e-mail válido.";
    }
    if (!form.environment) nextErrors.environment = "Selecione um ambiente.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    // Ponto de integração: conectar aqui com Supabase, EmailJS, Formspree
    // ou uma API própria. Por ora, o formulário simula o envio.
    window.setTimeout(() => {
      setStatus("success");
      setForm(initialForm);
    }, 900);
  };

  return (
    <section id="contato" className="contact section">
      <div className="contact__grid">
        <div className="contact__info">
          <div className="container contact__info-inner">
            <span className="eyebrow eyebrow--on-dark">Orçamento</span>
            <h2 className="section-title section-title--on-dark">
              Vamos planejar seu ambiente?
            </h2>
            <p className="section-text section-text--on-dark">
              Conte um pouco sobre o seu projeto e retornaremos o contato para
              entender melhor as suas necessidades.
            </p>

            <ul className="contact__details">
              {siteConfig.phone && (
                <li>
                  <Phone aria-hidden="true" />
                  <span>{siteConfig.phone}</span>
                </li>
              )}
              {siteConfig.email && (
                <li>
                  <Mail aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </li>
              )}
              {siteConfig.city && (
                <li>
                  <MapPin aria-hidden="true" />
                  <span>{siteConfig.city}</span>
                </li>
              )}
            </ul>

            {siteConfig.whatsapp && (
              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
                Falar pelo WhatsApp
              </a>
            )}
          </div>
        </div>

        <div className="contact__form-wrap">
          <form
            ref={formRef}
            className={`contact__form reveal ${formVisible ? "is-visible" : ""}`}
            onSubmit={handleSubmit}
            noValidate
          >
            {status === "success" ? (
              <div className="contact__success" role="status">
                <CheckCircle2 aria-hidden="true" />
                <h3>Recebemos sua solicitação.</h3>
                <p>Em breve nossa equipe entrará em contato com você.</p>
              </div>
            ) : (
              <>
                <div className="contact__field">
                  <label htmlFor="name">Nome</label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    autoComplete="name"
                  />
                  {errors.name && (
                    <span id="name-error" className="contact__error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="contact__field-row">
                  <div className="contact__field">
                    <label htmlFor="whatsapp">WhatsApp</label>
                    <input
                      id="whatsapp"
                      type="tel"
                      value={form.whatsapp}
                      onChange={handleChange("whatsapp")}
                      aria-invalid={Boolean(errors.whatsapp)}
                      aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
                      autoComplete="tel"
                      placeholder="(00) 00000-0000"
                    />
                    {errors.whatsapp && (
                      <span id="whatsapp-error" className="contact__error">
                        {errors.whatsapp}
                      </span>
                    )}
                  </div>

                  <div className="contact__field">
                    <label htmlFor="email">E-mail</label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      autoComplete="email"
                    />
                    {errors.email && (
                      <span id="email-error" className="contact__error">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="contact__field-row">
                  <div className="contact__field">
                    <label htmlFor="city">Cidade</label>
                    <input
                      id="city"
                      type="text"
                      value={form.city}
                      onChange={handleChange("city")}
                      autoComplete="address-level2"
                    />
                  </div>

                  <div className="contact__field">
                    <label htmlFor="environment">Ambiente</label>
                    <select
                      id="environment"
                      value={form.environment}
                      onChange={handleChange("environment")}
                      aria-invalid={Boolean(errors.environment)}
                      aria-describedby={errors.environment ? "environment-error" : undefined}
                    >
                      <option value="">Selecione</option>
                      {environmentOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.environment && (
                      <span id="environment-error" className="contact__error">
                        {errors.environment}
                      </span>
                    )}
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="message">Mensagem</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange("message")}
                    placeholder="Conte um pouco sobre o espaço e o que você imagina para ele."
                  />
                </div>

                <button type="submit" className="btn btn-primary contact__submit" disabled={status === "submitting"}>
                  {status === "submitting" ? "Enviando..." : "Solicitar meu orçamento"}
                  <Send aria-hidden="true" />
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

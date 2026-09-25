import { ArrowUp } from "lucide-react";
import { useScrolled } from "../../hooks/useScrolled";
import "./ScrollToTop.css";

export default function ScrollToTop() {
  const visible = useScrolled(600);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      className={`scroll-top ${visible ? "is-visible" : ""}`}
      onClick={handleClick}
      aria-label="Voltar ao topo da página"
    >
      <ArrowUp aria-hidden="true" />
    </button>
  );
}

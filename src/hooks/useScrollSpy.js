import { useEffect, useState } from "react";

/** Observa seções por id e retorna o id da seção atualmente mais visível. */
export function useScrollSpy(sectionIds = [], options = {}) {
  const { rootMargin = "-45% 0px -50% 0px" } = options;
  const [activeId, setActiveId] = useState(sectionIds[0] || "");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin, threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds, rootMargin]);

  return activeId;
}

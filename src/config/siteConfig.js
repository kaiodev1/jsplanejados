export const siteConfig = {
  company: "JS Planejados",
  fullName: "JS Móveis Planejados",
  responsible: "Jailton Santos",

  // Preencha com os dados reais antes de publicar.
  whatsapp: "", // formato: 5579999999999
  phone: "",
  email: "",
  instagram: "", // ex: https://instagram.com/jsplanejados
  address: "",
  city: "",

  whatsappMessage:
    "Olá! Conheci a JS Planejados pelo site e gostaria de solicitar um orçamento para móveis planejados.",

  // Placeholders opcionais — substituir apenas com dados reais.
  indicators: {
    projects: null, // ex: 120
    environments: null,
    yearsOfExperience: null,
  },
};

export const getWhatsAppLink = (customMessage) => {
  const message = encodeURIComponent(customMessage || siteConfig.whatsappMessage);
  const number = siteConfig.whatsapp || "";
  return `https://wa.me/${number}?text=${message}`;
};

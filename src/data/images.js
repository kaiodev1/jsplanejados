// Banco de imagens de referência (fotografias reais, livres de direitos).
// Substituir pelos ensaios fotográficos reais da JS Planejados quando disponíveis.
const base = "https://images.unsplash.com/photo-";

const build = (id, w = 1600) => `${base}${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  kitchen: build("1682888813734-b1b0a4f79385"),
  closet: build("1718939045285-b67f9e9f9f8b"),
  gourmet: build("1761330439356-48ccd62f7e49"),
  bedroom: build("1683181181112-6ba857b1d2a9"),
  living: build("1620388639945-990753377b58"),
  diningShelf: build("1686572492535-04d5a6d2884d"),
  homeOffice: build("1676223303556-bef6fdac9331"),
  bathroom: build("1613688684111-5c197974be20"),
  workshop: build("1620388639854-6e23776162f0"),
};

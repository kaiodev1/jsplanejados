# JS Planejados — Site Institucional

Site institucional em React + Vite para a JS Planejados (Jailton Santos —
Móveis Planejados), desenvolvido com identidade visual em azul-marinho,
branco e dourado, inspirada na logo oficial da marca.

## Como rodar

```bash
npm install
npm run dev
```

Para gerar a build de produção:

```bash
npm run build
npm run preview
```

## Antes de publicar

1. **`src/config/siteConfig.js`** — preencha `whatsapp` (formato
   `55DDNNNNNNNNN`, sem símbolos), `phone`, `email`, `instagram`,
   `address` e `city`. Enquanto esses campos estiverem vazios, os
   elementos correspondentes (botão de WhatsApp, dados de contato no
   rodapé, indicadores) ficam ocultos automaticamente.
2. **Imagens** — todas as fotografias usadas são imagens reais e livres
   de direitos autorais (Unsplash), escolhidas para combinar com a
   identidade da marca. Estão centralizadas em `src/data/images.js` —
   basta trocar os links pelas fotografias reais dos projetos da JS
   Planejados (ou importar arquivos locais em `src/assets/images/`).
3. **Depoimentos** — `src/data/testimonials.js` contém apenas
   placeholders claramente identificados. Substitua pelos depoimentos
   reais dos clientes antes de publicar.
4. **Indicadores (projetos, ambientes, anos de experiência)** — em
   `siteConfig.js`, o objeto `indicators` está com todos os valores
   `null`. Preencha apenas com números reais; a seção correspondente só
   aparece quando houver ao menos um valor preenchido.
5. **Portfólio** — `src/data/portfolio.js` contém projetos de exemplo.
   Adicione, remova ou edite os itens do array conforme os projetos
   reais da empresa.

## Integração do formulário de orçamento

O formulário em `src/components/Contact/Contact.jsx` já possui
validação client-side e está pronto para receber uma integração real.
O ponto de envio está marcado no código com o comentário:

```js
// Ponto de integração: conectar aqui com Supabase, EmailJS, Formspree
// ou uma API própria.
```

Basta substituir a simulação (`window.setTimeout`) pela chamada real ao
serviço escolhido.

## Estrutura do projeto

```
src/
├── assets/         # Logo e imagens locais
├── components/     # Um diretório por seção (JSX + CSS)
├── config/         # siteConfig.js — dados centrais da empresa
├── data/           # Conteúdo estruturado (ambientes, portfólio, etc.)
├── hooks/          # useReveal, useScrolled, useScrollSpy
├── styles/         # variables.css, global.css, animations.css
├── App.jsx
└── main.jsx
```

## Stack

- React 18 + Vite
- CSS puro com variáveis de design system (sem framework de CSS)
- lucide-react (ícones)

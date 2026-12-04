// Writes one HTML entry per page from the same shell. Run: node scripts-pages.mjs
import { writeFileSync } from "node:fs";
const pages = [
  ["index", "home", "Aviva | Desenvolvimento imobiliário de impacto", "A Aviva desenvolve projetos imobiliários que acrescentam valor à comunidade, à paisagem e à economia local, em Portugal."],
  ["quinta-da-baleia", "quinta-da-baleia", "Quinta da Baleia | Aviva", "12 residências em Supertubos, Peniche: arquitetura de base natural, energia renovável e compromisso com a comunidade."],
  ["ericeira", "ericeira", "Ericeira Coastal Campus | Aviva", "Campus universitário, hotel de padrão seis estrelas operado por estudantes e 25 residências no topo da falésia, em Ericeira."],
  ["madeira", "madeira", "Vila Regenerativa Sênior Madeira | Aviva", "Uma vila sênior de alto padrão na Madeira, ao lado de um grande hospital, com enfermagem própria e o conforto de um resort."],
  ["contato", "contato", "Contato | Aviva", "Fale com a equipe da Aviva: investimento, terrenos, parcerias e residências."],
];
for (const [file, page, title, desc] of pages) {
  writeFileSync(`${file}.html`, `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="robots" content="noindex, nofollow" />
    <title>${title}</title>
    <meta name="description" content="${desc}" />
    <meta name="theme-color" content="#16120f" />
    <link rel="icon" type="image/svg+xml" href="favicon.svg" />
    <link rel="apple-touch-icon" href="apple-touch-icon.png" />
  </head>
  <body>
    <div id="root" data-page="${page}"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`);
}
console.log("pages written:", pages.map((p) => p[0]).join(", "));

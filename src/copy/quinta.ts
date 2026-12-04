// Quinta da Baleia, Supertubos. Programme from the approved PIP; prices from the investor deck (Feb 2025);
// costs, comparables and IRR scenarios from the independent appraisal (CMVM-registered appraiser, Feb 2025).
import type { L, Project } from "./types";

export const quinta: L<Project> = {
  pt: {
    slug: "quinta-da-baleia",
    name: "Quinta da Baleia",
    where: "Supertubos, Peniche",
    card: { img: "render-terrace", line: "Doze casas diante do Atlântico, à beira das dunas de Supertubos, palco do circuito mundial de surfe.", status: "12 residências · VGV até €12 M" },
    seo: { title: "Quinta da Baleia | Aviva", description: "12 residências em Supertubos, Peniche: arquitetura de base natural, energia renovável e compromisso com a comunidade." },
    hero: { img: "hero-supertubos", place: "Quinta da Baleia · Supertubos, Portugal", h1a: "Doze casas", h1b: "diante do Atlântico.", lead: "Uma comunidade privada à beira das dunas de Supertubos, a onda mais famosa da Europa." },
    numbers: [
      { v: "12", k: "Residências T4" },
      { v: "6 987 m²", k: "De terreno, PIP aprovado" },
      { v: "€800 mil", k: "Preço por casa no lançamento" },
      { v: "€12 M", k: "Valor geral de vendas na conclusão" },
      { v: "até 126%", k: "TIR do projeto, por cenário" },
    ],
    statement: {
      text: "Poucas casas. Muito horizonte.",
      body: "A Quinta da Baleia nasce de uma convicção simples: o verdadeiro luxo é deixar um lugar melhor do que o encontramos. Materiais naturais, a energia do sol e um compromisso discreto e permanente com a comunidade que nos recebe.",
    },
    story: {
      kicker: "O lugar",
      h2: "Peniche, Capital da Onda.",
      lead: "A uma hora de Lisboa, Peniche reúne o que o mundo procura: ondas de classe mundial, natureza protegida e uma comunidade que vive ao ritmo do mar.",
      chapters: [
        {
          img: "supertubos-crowd",
          tag: "WSL · Championship Tour",
          h: "O palco do circuito mundial.",
          d: "Desde 2009, Supertubos recebe uma etapa do Championship Tour da World Surf League, a elite do surfe mundial. Chamada de “Pipeline europeu”, a onda reúne dezenas de milhares de pessoas na praia e leva Peniche às telas do mundo inteiro.",
        },
        {
          img: "yoga",
          tag: "Bem-estar e comunidade",
          h: "Ioga, natureza e uma vida mais simples.",
          d: "Retiros de ioga, escolas de surfe, cafés de comida natural e casas partilhadas. À volta de Supertubos e do Baleal vive uma comunidade internacional que escolheu viver de forma mais saudável, mais livre e mais perto da natureza.",
        },
        {
          img: "baleal-aerial",
          tag: "Baleal e Berlengas",
          h: "Mar dos dois lados.",
          d: "A península do Baleal oferece praias para todas as marés e todos os ventos. A dez quilômetros da costa, as ilhas Berlengas são Reserva da Biosfera da UNESCO: mergulho, trilhos e algumas das águas mais limpas do Atlântico.",
        },
        {
          img: "bonfire",
          tag: "O ano inteiro",
          h: "Uma procura que não tem estação.",
          d: "Surfistas, famílias, nômades digitais e quem trocou Lisboa pelo mar mantêm a procura de casas e de arrendamento nos doze meses do ano. Óbidos fica a vinte minutos, e a Nazaré, com as maiores ondas do mundo, a menos de uma hora.",
        },
      ],
    },
    rows: {
      title: "O que nos orienta.",
      items: [
        { img: "interior-wood", t: "Arquitetura de base natural", meta: "Madeira, pedra e cal", d: "Materiais naturais e de origem local, desenho bioclimático e construção que acompanha o relevo das dunas, em vez de enfrentá-lo." },
        { img: "render-rooftop", t: "Energia renovável", meta: "Sol, vento e baixo consumo", d: "Casas pensadas para produzir a própria energia, com painéis solares, ventilação natural e baixo consumo desde o primeiro desenho." },
        { img: "surf-path", t: "Comunidade e inclusão", meta: "Mão de obra e fornecedores da região", d: "Trabalho e compras feitos na região, espaços de convivência abertos e respeito aos direitos humanos, à diversidade e à inclusão em cada etapa." },
        { img: "peniche-dunes", t: "Natureza preservada", meta: "1 702 m² de áreas verdes coletivas", d: "Baixa densidade: apenas 12 casas em quase 7 mil m², com a vegetação das dunas protegida e um quarto do terreno dedicado a jardins comuns." },
      ],
    },
    facts: {
      title: "O projeto",
      lead: "Um conjunto exclusivo de 12 residências modernas à beira das dunas, na praia de Supertubos, com Pedido de Informação Prévia aprovado.",
      items: [
        ["Residências", "12, em 11 lotes"],
        ["Terreno", "6 987 m²"],
        ["Tipologia", "T4, com 4 a 5 banheiros"],
        ["Área por casa", "200 m² e rooftop de 100 m²"],
        ["Rooftop", "Sauna, jacuzzi e lareira"],
        ["Lote médio", "≈ 400 m², piscina opcional"],
        ["Área máxima de construção", "2 400 m²"],
        ["Estacionamento", "33 vagas (24 privadas, 9 públicas)"],
        ["Situação", "PIP aprovado, pronto a urbanizar"],
      ],
      plan: { src: "site-plan", cap: "Planta do loteamento: 11 lotes, arruamentos, estacionamento e áreas verdes coletivas." },
    },
    gallery: {
      items: [
        { src: "render-street", cap: "A rua das casas, aberta para a luz do poente." },
        { src: "render-terrace", cap: "Terraços para viver ao ar livre." },
        { src: "render-garden", cap: "Jardins com vegetação das dunas." },
        { src: "render-rooftop", cap: "O rooftop: lareira, sauna e o horizonte." },
        { src: "render-aerial", cap: "Baixa densidade, com a paisagem preservada." },
      ],
      note: "Imagens ilustrativas do projeto.",
    },
    finance: {
      kicker: "Os números",
      h2: "Um ativo real, com números claros.",
      lead: "Avaliação independente feita por perito registado na CMVM, com PIP aprovado e o terreno pronto a urbanizar e construir.",
      kpis: [
        { v: "€9,6–12 M", k: "Valor geral de vendas", s: "12 casas, do lançamento à conclusão" },
        { v: "≈ €5,7 M", k: "Custo total", s: "Terreno, impostos, infraestrutura, construção e projeto" },
        { v: "€3,9–6,3 M", k: "Margem estimada", s: "Conforme o momento de venda" },
        { v: "46–126%", k: "TIR do projeto", s: "Construção assumida, financiada ou vendida na planta" },
      ],
      tables: [
        {
          title: "Por casa",
          rows: [
            ["Lote infraestruturado", "€200 mil"],
            ["Construção", "€605 mil"],
            ["Preço no lançamento", "€800 mil"],
            ["Valor concluído", "€1 M"],
            ["Área vendável", "230 m²"],
          ],
        },
        {
          title: "Cenários da avaliação",
          rows: [
            ["Construção assumida", "TIR 46%"],
            ["Construção financiada a 4,4%", "TIR 89%"],
            ["Construção vendida na planta", "TIR 126%"],
            ["Taxa de atualização adotada", "18% ao ano"],
            ["Prazo", "≈ 2,5 anos"],
          ],
        },
        {
          title: "Base de cálculo",
          rows: [
            ["Construção, com IVA", "€1 800/m²"],
            ["Venda de referência", "€3 500/m²"],
            ["Novos em Peniche e Ericeira", "€3 270–4 100/m²"],
            ["Infraestrutura", "€50/m² de terreno"],
            ["Lote, valor de mercado hoje", "€133 mil"],
          ],
        },
      ],
      note: "Valores da avaliação imobiliária independente (fevereiro de 2025) e da apresentação a investidores da Aviva. São projeções, não uma garantia de rentabilidade; o detalhe completo é partilhado na apresentação privada.",
    },
    panel: {
      img: "peniche-aerial",
      kicker: "Investimento de impacto",
      h2: "Capital paciente. Impacto duradouro.",
      lead: "Um círculo restrito de investidores que querem ver o seu patrimônio preservar a costa, fortalecer a economia local e provar que o alto padrão pode ser regenerativo.",
      items: [
        { t: "Retorno com propósito", d: "Um ativo real à beira-mar, em Supertubos, que valoriza o lugar onde está em vez de consumi-lo." },
        { t: "Transparência", d: "Acesso direto à equipe, aos números e a cada etapa do projeto, da licença à entrega das chaves." },
        { t: "Longo prazo", d: "Uma empresa familiar com mais de 40 anos de experiência, que constrói para durar gerações." },
      ],
    },
    life: {
      h2: "A vida em Supertubos.",
      lead: "Acordar com o som do mar, surfar antes do café, almoçar fresco e terminar o dia à volta do fogo.",
      imgs: [
        { src: "surfers-boardwalk", cap: "O caminho para a praia" },
        { src: "flowers-woman", cap: "Devagar" },
        { src: "food", cap: "Comida fresca, da terra e do mar" },
        { src: "kites", cap: "Vento para o kitesurf" },
        { src: "sup", cap: "Dias de mar calmo" },
        { src: "boardwalk-friends", cap: "Entre as dunas" },
        { src: "barrel", cap: "A onda" },
        { src: "dune-wave", cap: "Supertubos" },
      ],
    },
  },
  en: {
    slug: "quinta-da-baleia",
    name: "Quinta da Baleia",
    where: "Supertubos, Peniche",
    card: { img: "render-terrace", line: "Twelve homes facing the Atlantic, by the dunes of Supertubos, a stop on the world surfing tour.", status: "12 homes · sales up to €12M" },
    seo: { title: "Quinta da Baleia | Aviva", description: "12 homes in Supertubos, Peniche: nature-based architecture, renewable energy and a commitment to the local community." },
    hero: { img: "hero-supertubos", place: "Quinta da Baleia · Supertubos, Portugal", h1a: "Twelve homes", h1b: "facing the Atlantic.", lead: "A private community by the dunes of Supertubos, Europe's most famous wave." },
    numbers: [
      { v: "12", k: "Four-bedroom homes" },
      { v: "6,987 m²", k: "Of land, plan approved" },
      { v: "€800k", k: "Price per home at launch" },
      { v: "€12M", k: "Gross sales on completion" },
      { v: "up to 126%", k: "Project IRR, by scenario" },
    ],
    statement: {
      text: "Few homes. Endless horizon.",
      body: "Quinta da Baleia begins with a simple conviction: true luxury is leaving a place better than we found it. Natural materials, the energy of the sun, and a quiet, lasting commitment to the community that welcomes us.",
    },
    story: {
      kicker: "The place",
      h2: "Peniche, capital of the wave.",
      lead: "An hour from Lisbon, Peniche has what the world is looking for: world-class waves, protected nature and a community that lives by the sea.",
      chapters: [
        {
          img: "supertubos-crowd",
          tag: "WSL · Championship Tour",
          h: "A stage of the world tour.",
          d: "Since 2009, Supertubos has hosted a stop of the World Surf League Championship Tour, the elite of world surfing. Known as the “European Pipeline”, the wave draws tens of thousands of people to the beach and puts Peniche on screens around the world.",
        },
        {
          img: "yoga",
          tag: "Wellbeing and community",
          h: "Yoga, nature and a simpler life.",
          d: "Yoga retreats, surf schools, wholefood cafés and shared houses. Around Supertubos and Baleal lives an international community that chose a healthier, freer life, closer to nature.",
        },
        {
          img: "baleal-aerial",
          tag: "Baleal and the Berlengas",
          h: "Sea on both sides.",
          d: "The Baleal peninsula has beaches for every tide and every wind. Ten kilometres offshore, the Berlengas islands are a UNESCO Biosphere Reserve: diving, trails and some of the clearest water in the Atlantic.",
        },
        {
          img: "bonfire",
          tag: "All year round",
          h: "Demand without a season.",
          d: "Surfers, families, digital nomads and people who swapped Lisbon for the sea keep demand for homes and rentals going twelve months a year. Óbidos is twenty minutes away, and Nazaré, home of the world's biggest waves, less than an hour.",
        },
      ],
    },
    rows: {
      title: "What guides us.",
      items: [
        { img: "interior-wood", t: "Nature-based architecture", meta: "Wood, stone and lime", d: "Natural, locally sourced materials, bioclimatic design and building that follows the shape of the dunes instead of fighting it." },
        { img: "render-rooftop", t: "Renewable energy", meta: "Sun, wind and low consumption", d: "Homes designed to produce their own energy, with solar panels, natural ventilation and low consumption from the first drawing." },
        { img: "surf-path", t: "Community and inclusion", meta: "Local labour and suppliers", d: "Work and purchasing kept in the region, open shared spaces, and respect for human rights, diversity and inclusion at every stage." },
        { img: "peniche-dunes", t: "Protected nature", meta: "1,702 m² of shared green space", d: "Low density: only 12 homes on almost 7,000 m², with the dune vegetation protected and a quarter of the land given to shared gardens." },
      ],
    },
    facts: {
      title: "The project",
      lead: "An exclusive group of 12 modern homes by the dunes of Supertubos beach, with planning information approved.",
      items: [
        ["Homes", "12, on 11 plots"],
        ["Land", "6,987 m²"],
        ["Layout", "4 bedrooms, 4 to 5 bathrooms"],
        ["Area per home", "200 m² plus a 100 m² rooftop"],
        ["Rooftop", "Sauna, jacuzzi and fireplace"],
        ["Average plot", "≈ 400 m², optional pool"],
        ["Maximum built area", "2,400 m²"],
        ["Parking", "33 spaces (24 private, 9 public)"],
        ["Status", "Plan approved, ready to build"],
      ],
      plan: { src: "site-plan", cap: "Site plan: 11 plots, streets, parking and shared green areas." },
    },
    gallery: {
      items: [
        { src: "render-street", cap: "The street of homes, open to the evening light." },
        { src: "render-terrace", cap: "Terraces made for outdoor living." },
        { src: "render-garden", cap: "Gardens planted with dune vegetation." },
        { src: "render-rooftop", cap: "The rooftop: fireplace, sauna and the horizon." },
        { src: "render-aerial", cap: "Low density, with the landscape preserved." },
      ],
      note: "Illustrative images of the project.",
    },
    finance: {
      kicker: "The numbers",
      h2: "A real asset, with clear numbers.",
      lead: "Independently valued by a CMVM-registered appraiser, with planning approved and the land ready to develop and build.",
      kpis: [
        { v: "€9.6–12M", k: "Gross sales value", s: "12 homes, from launch to completion" },
        { v: "≈ €5.7M", k: "Total cost", s: "Land, taxes, infrastructure, construction and design" },
        { v: "€3.9–6.3M", k: "Estimated margin", s: "Depending on when the homes are sold" },
        { v: "46–126%", k: "Project IRR", s: "Self-funded, financed or sold off-plan" },
      ],
      tables: [
        {
          title: "Per home",
          rows: [
            ["Serviced plot", "€200k"],
            ["Construction", "€605k"],
            ["Launch price", "€800k"],
            ["Value on completion", "€1M"],
            ["Saleable area", "230 m²"],
          ],
        },
        {
          title: "Appraisal scenarios",
          rows: [
            ["Construction self-funded", "IRR 46%"],
            ["Construction financed at 4.4%", "IRR 89%"],
            ["Construction sold off-plan", "IRR 126%"],
            ["Discount rate used", "18% a year"],
            ["Timeline", "≈ 2.5 years"],
          ],
        },
        {
          title: "Basis",
          rows: [
            ["Construction, VAT included", "€1,800/m²"],
            ["Reference sale price", "€3,500/m²"],
            ["New homes, Peniche and Ericeira", "€3,270–4,100/m²"],
            ["Infrastructure", "€50/m² of land"],
            ["Plot, market value today", "€133k"],
          ],
        },
      ],
      note: "Figures from the independent property appraisal (February 2025) and Aviva's investor presentation. They are projections, not a guarantee of return; full detail is shared in the private presentation.",
    },
    panel: {
      img: "peniche-aerial",
      kicker: "Impact investment",
      h2: "Patient capital. Lasting impact.",
      lead: "A small circle of investors who want their wealth to protect the coast, strengthen the local economy and prove that luxury can be regenerative.",
      items: [
        { t: "Return with purpose", d: "A real asset by the sea in Supertubos that adds value to the place it stands on instead of using it up." },
        { t: "Transparency", d: "Direct access to the team, the numbers and every stage of the project, from permits to handing over the keys." },
        { t: "Long term", d: "A family company with more than 40 years of experience, building to last for generations." },
      ],
    },
    life: {
      h2: "Life in Supertubos.",
      lead: "Waking to the sound of the sea, surfing before coffee, eating fresh and ending the day around the fire.",
      imgs: [
        { src: "surfers-boardwalk", cap: "The way to the beach" },
        { src: "flowers-woman", cap: "Slowly" },
        { src: "food", cap: "Fresh food, from land and sea" },
        { src: "kites", cap: "Wind for kitesurfing" },
        { src: "sup", cap: "Calm-sea days" },
        { src: "boardwalk-friends", cap: "Through the dunes" },
        { src: "barrel", cap: "The wave" },
        { src: "dune-wave", cap: "Supertubos" },
      ],
    },
  },
};

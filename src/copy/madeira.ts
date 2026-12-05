// Vila Regenerativa Sênior, Madeira. Concept, jobs and funding routes from the project deck (Figma, 2026);
// the location beside the hospital and the in-house nursing as described by the team. Neighbouring hospital:
// Hospital Central e Universitário da Madeira, Santa Quitéria (Funchal), about 600 beds, under construction,
// opening expected at the end of 2029 (regional government, July 2026); the page says so.
// The financial figures are Aviva's preliminary estimates (construction at the Quinta da Baleia cost of
// €1,800/m², sales at €4,200/m²) and are labelled as estimates on the page.
import type { L, Project } from "./types";

export const madeira: L<Project> = {
  pt: {
    slug: "madeira",
    name: "Vila Regenerativa Sênior",
    where: "Ilha da Madeira",
    card: { img: "r-mad-village-aerial", line: "Uma vila para viver bem a longevidade, ao lado do novo Hospital Central e Universitário da Madeira, com alma de resort, na ilha eleita a melhor do mundo.", status: "70 casas · investimento ≈ €25 M" },
    seo: { title: "Vila Regenerativa Sênior Madeira | Aviva", description: "Uma vila sênior de alto padrão na Madeira, ao lado do novo Hospital Central e Universitário da Madeira, com enfermagem própria e o conforto de um resort." },
    hero: {
      img: "mad-north",
      place: "Vila Regenerativa Sênior · Ilha da Madeira",
      h1a: "Não é um lar. Não é um hospital.",
      h1b: "É uma vila.",
      lead: "Comunidade, natureza e longevidade, numa vila térrea ao lado do novo Hospital Central e Universitário da Madeira.",
    },
    numbers: [
      { v: "70", k: "Casas térreas e acessíveis" },
      { v: "≈ 7 ha", k: "De jardins e caminhos" },
      { v: "24 h", k: "Enfermagem na vila" },
      { v: "150+", k: "Empregos qualificados" },
      { v: "≈ €25 M", k: "Investimento total estimado" },
    ],
    statement: {
      text: "A Europa está envelhecendo. A Madeira pode liderar.",
      body: "Até 2050, cerca de 30% dos europeus terão mais de 60 anos. A solidão, as casas que não se adaptam e uma saúde que trata em vez de prevenir pedem outra resposta. Esta é a nossa: uma vila onde envelhecer é viver bem, com o conforto de um resort e um preço que não é de resort. E o modelo já existe em Portugal: há hotéis de cinco estrelas convertidos em residências sênior, operados por grupos privados e pagos por residente. Desenvolvemos a vila com parceiros locais que conhecem esse modelo por dentro: especialistas em saúde, em construção e em gestão de residências sênior.",
      img: { src: "r-mad-village-aerial", cap: "A vila vista de longe: casas térreas em torno do centro comunitário e de saúde, jardins em socalcos, o mar à frente e o novo hospital central ao lado. Imagem ilustrativa do conceito." },
    },
    story: {
      kicker: "O lugar",
      h2: "Madeira, a pérola do Atlântico.",
      lead: "Uma ilha de montanhas, florestas e mar, a menos de quatro horas de voo das principais capitais europeias.",
      chapters: [
        {
          img: "mad-fanal",
          tag: "Patrimônio Mundial da UNESCO · desde 1999",
          h: "Uma floresta de outra era.",
          d: "A Laurissilva da Madeira é a maior floresta de louro que resta no mundo, relíquia das florestas que cobriam o sul da Europa há milhões de anos. Em 1999, a UNESCO classificou-a como Patrimônio Mundial Natural.",
        },
        {
          img: "mad-cliffs",
          tag: "Melhor Destino Insular do Mundo",
          h: "Eleita, várias vezes, a melhor ilha do mundo.",
          d: "Os World Travel Awards distinguiram a Madeira como Melhor Destino Insular do Mundo em várias edições. Falésias sobre o mar, piscinas naturais de lava e vilas penduradas na encosta, numa das regiões mais seguras da Europa.",
        },
        {
          img: "mad-funchal",
          tag: "Primavera eterna",
          h: "Entre 16 e 26 °C, o ano inteiro.",
          d: "Um clima subtropical suave, sem invernos frios nem verões extremos. O Funchal, com os seus jardins, o mercado e o teleférico sobre a baía, é uma cidade feita para viver devagar.",
        },
        {
          img: "mad-active",
          tag: "Saúde e longevidade",
          h: "Viver mais, e viver bem.",
          d: "Ar puro, mais de 2 000 km de levadas para caminhar, peixe fresco e frutos tropicais, ao ritmo da ilha. E, ao lado da vila, o novo Hospital Central e Universitário da Madeira, com cerca de 600 camas, em construção e com abertura prevista para o fim de 2029.",
        },
      ],
    },
    experience: {
      kicker: "A vida na vila",
      h2: "Um dia na vila.",
      lead: "Como num resort seis estrelas, mas para viver: acordar no jardim, almoçar com amigos, nadar ao fim da manhã e ver o pôr do sol sobre o Atlântico, sempre com cuidado por perto.",
      items: [
        { src: "r-mad-cafe", t: "O restaurante", d: "Cozinha da ilha, peixe fresco e vinho da Madeira, servidos à mesa como num bom hotel. As refeições são o centro da vida social da vila." },
        { src: "r-mad-pool", t: "Bem-estar", d: "Piscina aquecida, aulas de hidroginástica, fisioterapia e massagem, com as portas abertas para o jardim." },
        { src: "r-mad-home", t: "A casa", d: "Térrea, luminosa e sem barreiras: portas largas, chão contínuo e um jardim privado com vista para o mar." },
        { src: "r-mad-sunset", t: "Ao fim do dia", d: "Música, conversa e um copo de vinho no terraço, enquanto o sol se põe sobre o Atlântico." },
      ],
      note: "Imagens ilustrativas do conceito. O projeto de arquitetura está em desenvolvimento.",
    },
    rows: {
      title: "A vida na vila.",
      items: [
        { img: "r-mad-care", t: "Cuidado, sem parecer um hospital", meta: "Enfermagem 24 h · hospital central ao lado", d: "Enfermagem profissional dentro da vila e o novo Hospital Central e Universitário da Madeira ao lado, para quem precisa de atenção médica constante. Tudo isto num lugar que parece férias longas, e não uma instituição." },
        { img: "r-mad-path", t: "Tudo a cinco minutos a pé", meta: "Casas térreas · sem escadas · sem carros", d: "Casas térreas e acessíveis, organizadas em torno de um centro comunitário, com jardins e caminhos para pedestres. Design universal, luz natural e energia limpa." },
        { img: "r-mad-garden", t: "Uma comunidade ativa", meta: "Bem-estar · hortas · programas sociais", d: "Centro de bem-estar, piscina, hortas comunitárias e programas sociais contra o isolamento. Envelhecimento ativo, com integração na vida da ilha." },
      ],
    },
    facts: {
      title: "Projeto piloto",
      lead: "A primeira vila regenerativa sênior da Europa começa na Madeira.",
      items: [
        ["Casas", "70, T1 e T2, de 75 a 110 m²"],
        ["Centro comunitário e de saúde", "≈ 2 500 m²"],
        ["Terreno", "≈ 7 hectares, em identificação"],
        ["Hospital vizinho", "Hospital Central e Universitário da Madeira, ≈ 600 camas, em construção (abertura prevista: fim de 2029)"],
        ["Modelo", "Parceria público-privada"],
        ["Fase piloto", "18 a 24 meses"],
        ["Início da construção", "Previsto para 2027"],
      ],
    },
    finance: {
      kicker: "Os números",
      h2: "Alto padrão, a um preço acessível.",
      lead: "As casas são vendidas, ou cedidas em direito de habitação vitalício. O centro de saúde e bem-estar fica com a Aviva e gera receita recorrente, com mensalidades de serviços previsíveis.",
      kpis: [
        { v: "≈ €25 M", k: "Investimento total", s: "Terreno, infraestrutura, casas e centro" },
        { v: "≈ €35,5 M", k: "Valor do projeto", s: "Vendas das casas e centro em operação" },
        { v: "≈ €1,9 M", k: "Receita recorrente por ano", s: "Serviços, enfermagem e centro de bem-estar" },
        { v: "15–18%", k: "TIR alvo", s: "Antes de fundos europeus" },
      ],
      tables: [
        {
          title: "As casas",
          rows: [
            ["Casas", "70 · T1 e T2"],
            ["Área", "75 a 110 m²"],
            ["Preço médio", "≈ €378 mil"],
            ["Mensalidade de serviços", "≈ €1 500"],
            ["Vendas totais", "≈ €26,5 M"],
          ],
        },
        {
          title: "Investimento",
          rows: [
            ["Casas", "≈ €11,3 M"],
            ["Centro comunitário e de saúde", "≈ €6,3 M"],
            ["Terreno, infraestrutura e jardins", "≈ €5 M"],
            ["Estudos, licenças e gestão", "≈ €2,4 M"],
            ["Total", "≈ €25 M"],
          ],
        },
        {
          title: "Base de cálculo",
          rows: [
            ["Construção, como na Quinta da Baleia", "€1 800/m²"],
            ["Centro de saúde", "€2 500/m²"],
            ["Venda das casas", "€4 200/m²"],
            ["Centro, valor pelo rendimento", "≈ €9 M"],
            ["Fundos europeus", "Horizonte Europa, FEDER, FSE+"],
          ],
        },
      ],
      note: "Estimativas preliminares da Aviva, com o mesmo custo de construção por m² da avaliação da Quinta da Baleia e preços de venda ajustados ao mercado da Madeira. A confirmar no estudo de viabilidade; os fundos europeus podem reduzir o capital necessário.",
    },
    panel: {
      img: "mad-terraces",
      kicker: "Impacto econômico, social e ambiental",
      h2: "Residência permanente. Economia o ano inteiro.",
      lead: "Ao contrário do turismo sazonal, uma comunidade residente sustenta a economia local os 365 dias do ano.",
      items: [
        { t: "Emprego", d: "Mais de 150 postos de trabalho qualificados, na sua maioria locais: enfermagem, cuidados, cozinha, manutenção e bem-estar." },
        { t: "Investimento", d: "Cerca de 25 milhões de euros, com acesso a fundos europeus: Horizonte Europa, FEDER, FSE+ e EIT Health." },
        { t: "Comércio local", d: "Um crescimento estimado de 40% no comércio da envolvente." },
        { t: "Parceiros locais", d: "Uma equipe com especialistas portugueses em saúde, construção e gestão de residências sênior, e diálogo próximo com as autoridades da região, para um projeto feito com a comunidade." },
        { t: "Território", d: "Construção sustentável, energia limpa e preservação da biodiversidade, num modelo replicável noutras ilhas e regiões." },
      ],
    },
    life: {
      h2: "A vida na ilha.",
      lead: "Caminhar na floresta pela manhã, almoçar no jardim, nadar no mar ao fim da tarde, sempre com companhia e com cuidado por perto.",
      imgs: [
        { src: "mad-fanal2", cap: "O Fanal, na Laurissilva" },
        { src: "mad-garden", cap: "Jardins o ano inteiro" },
        { src: "mad-village", cap: "A escala humana da ilha" },
        { src: "mad-friends", cap: "Companhia" },
        { src: "mad-city", cap: "O Funchal" },
        { src: "mad-fanal3", cap: "Nevoeiro na montanha" },
      ],
    },
  },
  en: {
    slug: "madeira",
    name: "Regenerative Senior Village",
    where: "Madeira Island",
    card: { img: "r-mad-village-aerial", line: "A village for living longevity well, beside the new Central and University Hospital of Madeira, with the soul of a resort, on the island voted the world's best.", status: "70 homes · investment ≈ €25M" },
    seo: { title: "Regenerative Senior Village, Madeira | Aviva", description: "A high-end senior village in Madeira, beside the new Central and University Hospital of Madeira, with in-house nursing and the comfort of a resort." },
    hero: {
      img: "mad-north",
      place: "Regenerative Senior Village · Madeira Island",
      h1a: "Not a care home. Not a hospital.",
      h1b: "A village.",
      lead: "Community, nature and longevity, in a single-storey village beside the new Central and University Hospital of Madeira.",
    },
    numbers: [
      { v: "70", k: "Accessible single-storey homes" },
      { v: "≈ 7 ha", k: "Of gardens and paths" },
      { v: "24 h", k: "Nursing in the village" },
      { v: "150+", k: "Skilled jobs" },
      { v: "≈ €25M", k: "Estimated total investment" },
    ],
    statement: {
      text: "Europe is ageing. Madeira can lead.",
      body: "By 2050, about 30% of Europeans will be over 60. Loneliness, homes that do not adapt and healthcare that treats instead of prevents call for a different answer. This is ours: a village where growing older means living well, with the comfort of a resort and a price that is not a resort's. And the model already exists in Portugal: five-star hotels converted into senior residences, run by private groups and paid for per resident. We are developing the village with local partners who know this model from the inside: specialists in healthcare, construction and senior-residence management.",
      img: { src: "r-mad-village-aerial", cap: "The village from afar: single-storey homes around the community and health centre, terraced gardens, the sea ahead and the new central hospital next door. Illustrative image of the concept." },
    },
    story: {
      kicker: "The place",
      h2: "Madeira, pearl of the Atlantic.",
      lead: "An island of mountains, forests and sea, less than four hours' flight from Europe's main capitals.",
      chapters: [
        {
          img: "mad-fanal",
          tag: "UNESCO World Heritage · since 1999",
          h: "A forest from another age.",
          d: "Madeira's Laurisilva is the largest surviving laurel forest in the world, a relic of the forests that covered southern Europe millions of years ago. In 1999 UNESCO listed it as a World Natural Heritage Site.",
        },
        {
          img: "mad-cliffs",
          tag: "World's Leading Island Destination",
          h: "Voted the world's best island, again and again.",
          d: "The World Travel Awards have named Madeira the World's Leading Island Destination in several editions. Cliffs over the sea, natural lava pools and villages clinging to the hillside, in one of the safest regions in Europe.",
        },
        {
          img: "mad-funchal",
          tag: "Eternal spring",
          h: "Between 16 and 26 °C, all year.",
          d: "A mild subtropical climate, with no cold winters and no extreme summers. Funchal, with its gardens, its market and the cable car over the bay, is a city made for living slowly.",
        },
        {
          img: "mad-active",
          tag: "Health and longevity",
          h: "Living longer, and living well.",
          d: "Clean air, more than 2,000 km of levada trails, fresh fish and tropical fruit, at the island's pace. And, next to the village, the new Central and University Hospital of Madeira, with about 600 beds, under construction and expected to open at the end of 2029.",
        },
      ],
    },
    experience: {
      kicker: "Village life",
      h2: "A day in the village.",
      lead: "Like a six-star resort, but to live in: waking up in the garden, lunch with friends, a swim before noon and the sunset over the Atlantic, always with care close by.",
      items: [
        { src: "r-mad-cafe", t: "The restaurant", d: "Island cooking, fresh fish and Madeira wine, served at the table as in a good hotel. Meals are the heart of the village's social life." },
        { src: "r-mad-pool", t: "Wellbeing", d: "A heated pool, aqua classes, physiotherapy and massage, with the doors open to the garden." },
        { src: "r-mad-home", t: "The home", d: "Single-storey, bright and barrier-free: wide doors, level floors and a private garden with a sea view." },
        { src: "r-mad-sunset", t: "At the end of the day", d: "Music, conversation and a glass of wine on the terrace while the sun sets over the Atlantic." },
      ],
      note: "Illustrative images of the concept. The architectural design is in development.",
    },
    rows: {
      title: "Life in the village.",
      items: [
        { img: "r-mad-care", t: "Care, without feeling like a hospital", meta: "24-hour nursing · central hospital next door", d: "Professional nursing inside the village and the new Central and University Hospital of Madeira next door, for those who need constant medical attention. All of it in a place that feels like a long holiday, not an institution." },
        { img: "r-mad-path", t: "Everything five minutes on foot", meta: "Single-storey · no stairs · no cars", d: "Accessible single-storey homes around a community centre, with gardens and footpaths. Universal design, natural light and clean energy." },
        { img: "r-mad-garden", t: "An active community", meta: "Wellness · gardens · social programmes", d: "A wellness centre, a pool, community gardens and social programmes against isolation. Active ageing, woven into island life." },
      ],
    },
    facts: {
      title: "Pilot project",
      lead: "Europe's first regenerative senior village begins in Madeira.",
      items: [
        ["Homes", "70, one and two bedrooms, 75 to 110 m²"],
        ["Community and health centre", "≈ 2,500 m²"],
        ["Land", "≈ 7 hectares, being identified"],
        ["Neighbouring hospital", "Central and University Hospital of Madeira, ≈ 600 beds, under construction (expected opening: end of 2029)"],
        ["Model", "Public-private partnership"],
        ["Pilot phase", "18 to 24 months"],
        ["Construction start", "Planned for 2027"],
      ],
    },
    finance: {
      kicker: "The numbers",
      h2: "High standard, at an accessible price.",
      lead: "The homes are sold, or granted as a lifetime right of residence. The health and wellness centre stays with Aviva and earns recurring income, with predictable monthly service fees.",
      kpis: [
        { v: "≈ €25M", k: "Total investment", s: "Land, infrastructure, homes and centre" },
        { v: "≈ €35.5M", k: "Project value", s: "Home sales and the centre in operation" },
        { v: "≈ €1.9M", k: "Recurring revenue a year", s: "Services, nursing and wellness centre" },
        { v: "15–18%", k: "Target IRR", s: "Before European funds" },
      ],
      tables: [
        {
          title: "The homes",
          rows: [
            ["Homes", "70 · 1 and 2 bedrooms"],
            ["Area", "75 to 110 m²"],
            ["Average price", "≈ €378k"],
            ["Monthly service fee", "≈ €1,500"],
            ["Total sales", "≈ €26.5M"],
          ],
        },
        {
          title: "Investment",
          rows: [
            ["Homes", "≈ €11.3M"],
            ["Community and health centre", "≈ €6.3M"],
            ["Land, infrastructure and gardens", "≈ €5M"],
            ["Studies, permits and management", "≈ €2.4M"],
            ["Total", "≈ €25M"],
          ],
        },
        {
          title: "Basis",
          rows: [
            ["Construction, as at Quinta da Baleia", "€1,800/m²"],
            ["Health centre", "€2,500/m²"],
            ["Sale of the homes", "€4,200/m²"],
            ["Centre, valued on income", "≈ €9M"],
            ["European funds", "Horizon Europe, ERDF, ESF+"],
          ],
        },
      ],
      note: "Aviva's preliminary estimates, with the same construction cost per m² as the Quinta da Baleia appraisal and sale prices adjusted to the Madeira market. To be confirmed in the feasibility study; European funds may reduce the capital required.",
    },
    panel: {
      img: "mad-terraces",
      kicker: "Economic, social and environmental impact",
      h2: "Permanent residents. A year-round economy.",
      lead: "Unlike seasonal tourism, a resident community sustains the local economy all 365 days of the year.",
      items: [
        { t: "Jobs", d: "More than 150 skilled jobs, mostly local: nursing, care, kitchen, maintenance and wellness." },
        { t: "Investment", d: "About €25 million, with access to European funds: Horizon Europe, ERDF, ESF+ and EIT Health." },
        { t: "Local trade", d: "An estimated 40% growth in trade around the village." },
        { t: "Local partners", d: "A team that includes Portuguese specialists in healthcare, construction and senior-residence management, in close dialogue with the region's authorities, for a project built with the community." },
        { t: "Land", d: "Sustainable construction, clean energy and protected biodiversity, in a model that can be repeated on other islands and regions." },
      ],
    },
    life: {
      h2: "Life on the island.",
      lead: "A morning walk in the forest, lunch in the garden, a swim at the end of the day, always with company and with care close by.",
      imgs: [
        { src: "mad-fanal2", cap: "Fanal, in the Laurisilva" },
        { src: "mad-garden", cap: "Gardens all year" },
        { src: "mad-village", cap: "The island's human scale" },
        { src: "mad-friends", cap: "Company" },
        { src: "mad-city", cap: "Funchal" },
        { src: "mad-fanal3", cap: "Mist on the mountain" },
      ],
    },
  },
};

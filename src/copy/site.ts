// Site-wide text: navigation, home page, team, contact page and footer. Brazilian Portuguese and English.
import type { L } from "./types";

export const CONTACT = {
  email: "avivaincorporadora@gmail.com",
  whatsapp: "351931452505",
  whatsappLabel: "+351 931 452 505",
};
export const mailto = (subject: string, body = "") =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
export const waLink = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

export type Member = { img: string; n: string; r: string; d: string };

export const site = {
  pt: {
    nav: { projects: "Projetos", invest: "Investidores", team: "Quem somos", contact: "Contato", home: "Aviva", back: "Todos os projetos" },
    home: {
      seo: { title: "Aviva | Desenvolvimento imobiliário de impacto", description: "A Aviva desenvolve projetos imobiliários que acrescentam valor à comunidade, à paisagem e à economia local, em Portugal." },
      hero: {
        place: "Aviva · Portugal",
        h1a: "Lugares que deixam",
        h1b: "o mundo melhor.",
        lead: "Desenvolvemos projetos imobiliários que acrescentam valor à comunidade, à paisagem e à economia local.",
        cta: "Os projetos",
        ctaInvest: "Acesso para investidores",
      },
      statement: {
        text: "Há quem construa sobre um lugar. Nós construímos com ele.",
        body: "A terra, o mar, a comunidade e o tempo entram no projeto antes do primeiro traço. O resultado são lugares mais bonitos, mais vivos e mais valiosos, porque não tiram nada de onde estão. Esse é o nosso retorno: o da propriedade e o do lugar, em simbiose com quem faz dele o seu lar.",
      },
      numbers: [
        { v: "3", k: "Projetos em Portugal" },
        { v: "≈ 58 ha", k: "Do Atlântico à Madeira" },
        { v: "≈ €195 M", k: "Em investimento" },
        { v: "500+", k: "Empregos permanentes" },
        { v: "40+", k: "Anos de experiência" },
      ],
      values: {
        title: "Quatro formas de acrescentar valor.",
        items: [
          { t: "Social", d: "Inclusão, solidariedade e respeito pelos direitos humanos, do canteiro de obras à vida em comunidade." },
          { t: "Ambiental", d: "Arquitetura de base natural, tetos verdes, energias renováveis e a natureza aproveitada ao máximo." },
          { t: "Econômico", d: "Emprego, fornecedores e comércio locais, e uma economia que vive o ano inteiro, não só na alta temporada." },
          { t: "Urbano", d: "Um urbanismo mais natural, mais bonito e mais prazeroso de viver, sempre à escala humana." },
        ],
      },
      projects: {
        title: "Projetos",
        lead: "Uma carteira em Portugal, do Atlântico à Madeira, em diferentes fases de desenvolvimento.",
        open: "Conhecer o projeto",
        soon: { name: "Projeto urbano", where: "Em breve", line: "Um novo projeto de cidade, com os mesmos princípios." },
      },
      invest: {
        kicker: "Para investidores",
        h2: "Procuramos capital inteligente.",
        lead: "Os nossos projetos são grandes e ambiciosos. Procuramos investidores que se identificam com o impacto social, ambiental e econômico de cada um, e que querem fazer parte dele desde o início.",
        items: [
          { t: "Coinvestimento por projeto", d: "Cada projeto tem a sua estrutura, o seu calendário e os seus números, apresentados em privado." },
          { t: "Parceiros locais", d: "Em cada região, uma rede de especialistas e de pessoas-chave locais: construção, operação, saúde e diálogo com os municípios, para que cada projeto avance com a comunidade." },
          { t: "Transparência", d: "Acesso direto à equipe, às licenças e a cada etapa, do terreno à entrega." },
          { t: "Impacto acompanhado", d: "Social, ambiental e econômico, medido do primeiro dia à entrega." },
          { t: "Longo prazo", d: "Uma empresa familiar com mais de 40 anos de experiência no ramo imobiliário." },
        ],
        cta: "Falar com a equipe",
      },
      team: {
        title: "Quem somos",
        lead: "Uma empresa familiar com mais de 40 anos de experiência no ramo imobiliário e uma trajetória internacional, com projetos em diferentes países.",
        members: [
          { img: "team-leo", n: "Leo", r: "Fundador e diretor de incorporação", d: "A alma da Aviva. Concebe cada projeto, define a visão e a viabilidade econômica, e coloca tudo e todos em movimento." },
          { img: "team-caroline", n: "Caroline", r: "Arquitetura, tendências e liderança de impacto", d: "Visionária de impacto social, urbano e ecológico. Lê o lugar, a cultura e quem vai viver ali, e define a narrativa de cada projeto, da tipologia aos materiais, à luz e ao ar." },
          { img: "team-daniele", n: "Daniele", r: "CEO", d: "Lidera a gestão executiva da Aviva e as suas relações institucionais e comerciais." },
          { img: "team-isaac", n: "Isaac", r: "Diretor de operações", d: "Conduz as aprovações junto às câmaras municipais, as negociações com proprietários de terrenos e as parcerias com advogados, engenheiros, arquitetos e loteadores locais." },
          { img: "team-pedro", n: "Pedro", r: "Marca e marketing digital", d: "Diretor de criação: identidade visual, comunicação e presença digital da Aviva e dos seus projetos." },
        ] as Member[],
      },
      cta: { text: "Tem um terreno, um projeto ou capital para investir com propósito?", link: "Conte-nos" },
    },
    contact: {
      seo: { title: "Contato | Aviva", description: "Fale com a equipe da Aviva: investimento, terrenos, parcerias e residências." },
      h1a: "Vamos construir",
      h1b: "algo que fique.",
      lead: "Tem um terreno, um projeto ou capital para investir com propósito? Conte-nos quem você é e o que procura. Respondemos pessoalmente, com discrição.",
      name: "Nome",
      email: "Email",
      profile: "Seu interesse",
      profiles: ["Investir", "Propor um terreno ou projeto", "Parceria", "Comprar uma casa"],
      project: "Projeto",
      projectAny: "Todos",
      message: "Mensagem",
      send: "Enviar",
      or: "Ou diretamente",
      subject: "Contato pelo site da Aviva",
      investSubject: "Apresentação privada para investidores: Aviva",
      investBody: "Olá, gostaria de receber a apresentação privada para investidores.",
      wa: "Olá, vim pelo site da Aviva e gostaria de conversar.",
    },
    foot: { place: "Portugal", rights: "Aviva Housing", projects: "Projetos", confidential: "Conteúdo confidencial, destinado apenas a convidados." },
  },
  en: {
    nav: { projects: "Projects", invest: "Investors", team: "About us", contact: "Contact", home: "Aviva", back: "All projects" },
    home: {
      seo: { title: "Aviva | Impact real estate development", description: "Aviva develops real estate projects that add value to the community, the landscape and the local economy, in Portugal." },
      hero: {
        place: "Aviva · Portugal",
        h1a: "Places that leave",
        h1b: "the world better.",
        lead: "We develop real estate projects that add value to the community, the landscape and the local economy.",
        cta: "The projects",
        ctaInvest: "Investor access",
      },
      statement: {
        text: "Some build on a place. We build with it.",
        body: "The land, the sea, the community and time come into the project before the first line is drawn. The result is places that are more beautiful, more alive and more valuable, because they take nothing from where they stand. That is our return: the property's and the place's, in symbiosis with those who make it their home.",
      },
      numbers: [
        { v: "3", k: "Projects in Portugal" },
        { v: "≈ 58 ha", k: "From the Atlantic coast to Madeira" },
        { v: "≈ €195M", k: "In investment" },
        { v: "500+", k: "Permanent jobs" },
        { v: "40+", k: "Years of experience" },
      ],
      values: {
        title: "Four ways of adding value.",
        items: [
          { t: "Social", d: "Inclusion, solidarity and respect for human rights, from the building site to community life." },
          { t: "Environmental", d: "Nature-based architecture, green roofs, renewable energy and nature put to use as fully as possible." },
          { t: "Economic", d: "Local jobs, suppliers and trade, and an economy that lives all year, not only in high season." },
          { t: "Urban", d: "Urban design that is more natural, more beautiful and more pleasant to live in, always at a human scale." },
        ],
      },
      projects: {
        title: "Projects",
        lead: "A portfolio in Portugal, from the Atlantic to Madeira, at different stages of development.",
        open: "Discover the project",
        soon: { name: "Urban project", where: "Coming soon", line: "A new city project, built on the same principles." },
      },
      invest: {
        kicker: "For investors",
        h2: "We are looking for smart capital.",
        lead: "Our projects are large and ambitious. We are looking for investors who identify with the social, environmental and economic impact of each one, and who want to be part of it from the start.",
        items: [
          { t: "Project-by-project co-investment", d: "Each project has its own structure, timeline and numbers, presented privately." },
          { t: "Local partners", d: "In each region, a network of specialists and key local people: construction, operations, healthcare and dialogue with the municipalities, so that every project moves forward with the community." },
          { t: "Transparency", d: "Direct access to the team, the permits and every stage, from land to handover." },
          { t: "Tracked impact", d: "Social, environmental and economic, measured from day one to handover." },
          { t: "Long term", d: "A family company with more than 40 years of experience in real estate." },
        ],
        cta: "Talk to the team",
      },
      team: {
        title: "About us",
        lead: "A family company with more than 40 years of experience in real estate and an international track record, with projects in several countries.",
        members: [
          { img: "team-leo", n: "Leo", r: "Founder and head of development", d: "The soul of Aviva. He conceives each project, sets the vision and the economics, and sets everything and everyone in motion." },
          { img: "team-caroline", n: "Caroline", r: "Architecture, trends and impact leadership", d: "A visionary of social, urban and ecological impact. She reads the place, its culture and who will live there, and shapes each project's story, from layouts to materials, light and air." },
          { img: "team-daniele", n: "Daniele", r: "CEO", d: "Leads Aviva's executive management and its institutional and commercial relationships." },
          { img: "team-isaac", n: "Isaac", r: "Head of operations", d: "Leads approvals with municipal councils, negotiations with landowners, and partnerships with local lawyers, engineers, architects and land developers." },
          { img: "team-pedro", n: "Pedro", r: "Brand and digital marketing", d: "Creative director: visual identity, communication and the digital presence of Aviva and its projects." },
        ] as Member[],
      },
      cta: { text: "Do you have land, a project or capital to invest with purpose?", link: "Tell us" },
    },
    contact: {
      seo: { title: "Contact | Aviva", description: "Talk to the Aviva team: investment, land, partnerships and homes." },
      h1a: "Let's build",
      h1b: "something that lasts.",
      lead: "Do you have land, a project or capital to invest with purpose? Tell us who you are and what you are looking for. We answer personally, with discretion.",
      name: "Name",
      email: "Email",
      profile: "Your interest",
      profiles: ["Investing", "Proposing land or a project", "Partnership", "Buying a home"],
      project: "Project",
      projectAny: "All",
      message: "Message",
      send: "Send",
      or: "Or directly",
      subject: "Enquiry from the Aviva website",
      investSubject: "Private investor presentation: Aviva",
      investBody: "Hello, I would like to receive the private investor presentation.",
      wa: "Hello, I found Aviva's website and would like to talk.",
    },
    foot: { place: "Portugal", rights: "Aviva Housing", projects: "Projects", confidential: "Confidential content, for invited guests only." },
  },
} satisfies L<unknown>;

export type SiteCopy = (typeof site)["pt"];

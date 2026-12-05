// Ericeira Coastal Campus. Site facts from the campus deck (Figma, 2026); programme as described by the team.
// The financial figures are Aviva's preliminary estimates, built with the same cost and price per m² as the
// Quinta da Baleia appraisal and adjusted to a cliff-top luxury standard. They are labelled as estimates on the page.
//
// Model (rounded): residences 25 × 450 m², build €2,600/m² (€29M), sale €6,500/m² (≈ €2.9M each, €73M);
// hotel 80 suites, ≈ 12,000 m² at €3,000/m² plus fit-out (€42M), stabilised revenue ≈ €19M/yr, value ≈ €90M;
// campus 1,200 students and 400 beds, ≈ 25,000 m² at €2,200/m² (€55M), revenue ≈ €22M/yr, value ≈ €80M;
// land €15M, infrastructure €8M, studies and fees ≈ €16M. Total ≈ €165M; stabilised value ≈ €240M.
import type { L, Project } from "./types";

export const ericeira: L<Project> = {
  pt: {
    slug: "ericeira",
    name: "Ericeira Coastal Campus",
    where: "Ericeira, Mafra",
    card: { img: "r-eri-campus2", line: "Um campus universitário, um hotel de padrão seis estrelas e 25 residências na Reserva Mundial de Surf.", status: "≈ 50 ha · investimento ≈ €165 M" },
    seo: { title: "Ericeira Coastal Campus | Aviva", description: "Campus universitário, hotel de padrão seis estrelas operado por estudantes e 25 residências no topo da falésia, em Ericeira." },
    hero: {
      img: "eri-sunset",
      place: "Ericeira Coastal Campus · Ericeira, Portugal",
      h1a: "Onde o oceano,",
      h1b: "o conhecimento e o capital convergem.",
      lead: "Um campus universitário, um hotel e 25 residências, sobre cerca de 50 hectares diante do Atlântico.",
    },
    numbers: [
      { v: "≈ 50 ha", k: "Diante do oceano" },
      { v: "1 200", k: "Alunos no campus" },
      { v: "80", k: "Suítes de padrão seis estrelas" },
      { v: "25", k: "Residências na falésia" },
      { v: "≈ €165 M", k: "Investimento total estimado" },
    ],
    statement: {
      text: "Não é um hotel. Não é apenas uma faculdade.",
      body: "É um ecossistema atlântico de conhecimento: educação, hospitalidade, inovação e imobiliário num só lugar, onde cada parte dá sentido às outras e todas dão vida à vila o ano inteiro.",
      img: { src: "r-eri-campus", cap: "O campus no topo da falésia: caminhos pedonais, ciclovias e gramados abertos para o Atlântico. Imagem ilustrativa do conceito." },
    },
    story: {
      kicker: "O lugar",
      h2: "Ericeira, Reserva Mundial de Surf.",
      lead: "A primeira da Europa e a segunda do mundo. Uma vila de pescadores que se tornou o refúgio preferido de Lisboa.",
      chapters: [
        {
          img: "eri-aerial",
          tag: "Reserva Mundial de Surf · desde 2011",
          h: "Sete ondas de classe mundial em quatro quilômetros.",
          d: "Ribeira d'Ilhas, Coxos, Reef, Pedra Branca, Cave, Crazy Left e São Lourenço. Em 2011, Ericeira tornou-se a primeira Reserva Mundial de Surf da Europa, a segunda do mundo depois de Malibu: um título que protege a costa e atrai surfistas de todo o planeta.",
        },
        {
          img: "eri-street",
          tag: "A vila",
          h: "Branca e azul, como sempre foi.",
          d: "Ruas de calçada, casas caiadas com barras azuis, a lota do peixe e esplanadas suspensas sobre o mar. Ericeira cresceu, ficou internacional e mais procurada, sem perder a alma de vila de pescadores.",
        },
        {
          img: "r-eri-lab",
          tag: "Uma universidade prática",
          h: "Aprender fazendo, desde o primeiro dia.",
          d: "Aqui não se estuda hotelaria nos livros: gere-se um hotel de verdade. Engenharia, energia, gastronomia, gestão e empreendedorismo, ensinados em laboratórios, cozinhas e no próprio hotel, por quem já dirigiu grandes empresas. Os alunos trabalham, são pagos com dignidade e saem com experiência real.",
        },
        {
          img: "eri-beach-kid",
          tag: "Para crescer",
          h: "Um lugar para criar os filhos.",
          d: "Praias, natureza, desporto ao ar livre e uma comunidade internacional jovem e próspera. O campus traz o que ainda falta: vida o ano inteiro, cultura, conhecimento e oportunidades para quem cresce aqui.",
        },
      ],
    },
    experience: {
      kicker: "A vida no campus",
      h2: "Um dia no campus.",
      lead: "Das aulas à beira-mar à cozinha profissional, do laboratório ao lobby do hotel: um campus onde se aprende trabalhando, com o oceano sempre à vista.",
      items: [
        { src: "r-eri-walk", t: "Entre aulas", d: "Caminhos de calçada entre edifícios de cal e madeira. Uns levam livros, outros a prancha: a próxima aula começa depois da maré." },
        { src: "r-eri-kitchen", t: "A cozinha-escola", d: "Uma cozinha profissional de nível internacional, onde os futuros chefs cozinham para o restaurante do hotel sob a orientação de chefs consagrados." },
        { src: "r-eri-lobby", t: "O hotel, gerido por alunos", d: "De fato, bloco na mão, a receber os hóspedes: os alunos dirigem a operação do hotel, com executivos experientes ao lado." },
        { src: "r-eri-seminar", t: "Aulas com quem já fez", d: "Turmas pequenas, mesas grandes e professores que já lideraram empresas. O mar do outro lado do vidro." },
        { src: "r-eri-cafe", t: "O refeitório", d: "Comida fresca da região, mesas longas e alunos do mundo inteiro, com o Atlântico como pano de fundo." },
      ],
      note: "Imagens ilustrativas do conceito. O projeto de arquitetura está em desenvolvimento.",
    },
    rows: {
      title: "Três peças, um ecossistema.",
      items: [
        { img: "r-eri-quad", t: "O campus", meta: "1 200 alunos · 25 000 m² · 400 camas", d: "Uma faculdade profissionalizante de hospitalidade, gestão e empreendedorismo, ao estilo dos community colleges americanos à beira-mar. Lisboa, a 35 minutos, já tem universidades centenárias; o que falta à região é formar jovens para o trabalho, e é essa a prioridade do município. Edifícios baixos de pedra, cal e madeira, edifícios baixos de pedra, gramados abertos para o oceano, biblioteca, laboratórios e residência para estudantes." },
        { img: "r-eri-hotel", t: "O hotel", meta: "80 suítes · padrão seis estrelas", d: "Um hotel de porte médio, operado pelos estudantes sob a direção de executivos que já lideraram grandes empresas. Trabalho real, mentoria de primeiro nível e salários dignos, ao serviço de hóspedes exigentes. É a escola e é o negócio." },
        { img: "r-eri-residence", t: "As residências", meta: "25 casas · 450 m² · desde €2,9 M", d: "Vinte e cinco casas no topo da falésia, espaçadas e integradas na paisagem, com jardim, piscina e o Atlântico à frente. Os serviços do hotel à porta e um lugar com vida própria à volta." },
      ],
    },
    facts: {
      title: "O terreno",
      lead: "Entre as praias de São Julião e do Lizandro, numa das linhas costeiras mais icônicas da Europa.",
      items: [
        ["Área", "≈ 50 hectares em frente ao oceano, com acesso a duas praias"],
        ["Paisagem", "Cerca de metade do terreno permanece natural"],
        ["Localização", "Ericeira, Mafra"],
        ["Distância de Lisboa", "35 minutos"],
        ["Vistas", "Atlântico, Serra de Sintra e Cabo da Roca"],
        ["Contexto", "Reserva Mundial de Surf"],
        ["No local", "Patrimônio histórico português"],
      ],
    },
    gallery: {
      items: [
        { src: "campus-ref", cap: "A referência: os grandes campus universitários à beira-mar. Queremos trazer este modelo para o Atlântico, com arquitetura portuguesa." },
        { src: "campus-library", cap: "Biblioteca e espaços de estudo abertos à luz." },
        { src: "eri-wave", cap: "O oceano como parte do campus." },
      ],
      note: "Imagens de referência. O projeto de arquitetura está em desenvolvimento.",
    },
    finance: {
      kicker: "Os números",
      h2: "Três negócios que se sustentam uns aos outros.",
      lead: "As residências são vendidas primeiro e financiam boa parte das fases seguintes. O hotel e o campus geram receita recorrente, o ano inteiro, e dão valor permanente ao conjunto.",
      kpis: [
        { v: "≈ €165 M", k: "Investimento total", s: "Terreno, infraestrutura, construção e projeto, em três fases" },
        { v: "≈ €240 M", k: "Valor do ativo estabilizado", s: "Residências vendidas, hotel e campus em operação" },
        { v: "≈ €41 M", k: "Receita recorrente por ano", s: "Hotel ≈ €19 M e campus ≈ €22 M" },
        { v: "18–22%", k: "TIR alvo", s: "Sobre o capital próprio, em 6 a 8 anos" },
      ],
      tables: [
        {
          title: "Programa",
          rows: [
            ["Residências", "25 × desde €2,9 M"],
            ["Vendas das residências", "≈ €73 M"],
            ["Hotel", "80 suítes · ≈ €19 M/ano"],
            ["Campus", "1 200 alunos · ≈ €22 M/ano"],
            ["Empregos permanentes", "350+"],
          ],
        },
        {
          title: "Investimento por fase",
          rows: [
            ["Fase 1 · anos 1–3 · terreno, infraestrutura e residências", "≈ €60 M"],
            ["Fase 2 · anos 3–5 · hotel", "≈ €45 M"],
            ["Fase 3 · anos 4–7 · campus", "≈ €60 M"],
            ["Total", "≈ €165 M"],
          ],
        },
        {
          title: "Base de cálculo",
          rows: [
            ["Construção das residências", "€2 600/m²"],
            ["Hotel e campus", "€3 000 e €2 200/m²"],
            ["Venda das residências", "€6 500/m²"],
            ["Moradias novas em Ericeira", "€3 270–3 590/m²"],
            ["Referência Quinta da Baleia", "€1 800 e €3 500/m²"],
          ],
        },
      ],
      note: "Estimativas preliminares da Aviva, calculadas com os mesmos parâmetros de custo e de preço por m² da avaliação da Quinta da Baleia, ajustados ao padrão de luxo e à frente de mar. A confirmar no estudo de viabilidade e no projeto de arquitetura.",
    },
    panel: {
      img: "eri-cliff",
      kicker: "Uma nova categoria",
      h2: "Educação, hospitalidade, inovação e imobiliário.",
      lead: "A procura por educação global e por aprendizagem prática não para de crescer, e Portugal tornou-se um destino de escolha. Em Carcavelos, a Nova SBE já provou que um campus à beira-mar atrai alunos do mundo inteiro. Ericeira pode ser o próximo, e o mais belo.",
      items: [
        { t: "Impacto social", d: "Formação com trabalho real e remunerado, mentoria de quem já dirigiu grandes empresas e um programa de bolsas para jovens sem recursos." },
        { t: "Impacto local", d: "Emprego, comércio e vida o ano inteiro numa vila que hoje depende da alta temporada." },
        { t: "Impacto ambiental", d: "Baixa densidade, vegetação nativa, energia renovável e uma arquitetura que respeita a falésia." },
        { t: "Localização", d: "Lisboa a 35 minutos e o aeroporto a 40. O Palácio de Mafra e Sintra, Patrimônio Mundial da UNESCO, ao lado." },
      ],
    },
    life: {
      h2: "A vida em Ericeira.",
      lead: "Surfar antes das aulas, almoçar peixe na vila, estudar com o mar à frente e ver o sol cair sobre o Atlântico.",
      imgs: [
        { src: "eri-surf-bw", cap: "Ribeira d'Ilhas" },
        { src: "eri-evening", cap: "A vila ao fim da tarde" },
        { src: "eri-boats", cap: "Os barcos dos pescadores" },
        { src: "eri-town", cap: "A praia dos Pescadores" },
        { src: "eri-surf-bw2", cap: "Mar o ano inteiro" },
        { src: "eri-land", cap: "A costa, vista de cima" },
        { src: "eri-wave", cap: "As ondas da Reserva" },
        { src: "eri-sunset", cap: "O poente" },
      ],
    },
  },
  en: {
    slug: "ericeira",
    name: "Ericeira Coastal Campus",
    where: "Ericeira, Mafra",
    card: { img: "r-eri-campus2", line: "A university campus, a six-star-standard hotel and 25 homes in a World Surfing Reserve.", status: "≈ 50 ha · investment ≈ €165M" },
    seo: { title: "Ericeira Coastal Campus | Aviva", description: "A university campus, a six-star hotel run by students and 25 cliff-top homes in Ericeira." },
    hero: {
      img: "eri-sunset",
      place: "Ericeira Coastal Campus · Ericeira, Portugal",
      h1a: "Where the ocean,",
      h1b: "knowledge and capital meet.",
      lead: "A university campus, a hotel and 25 homes, on about 50 hectares facing the Atlantic.",
    },
    numbers: [
      { v: "≈ 50 ha", k: "Facing the ocean" },
      { v: "1,200", k: "Students on campus" },
      { v: "80", k: "Six-star-standard suites" },
      { v: "25", k: "Cliff-top homes" },
      { v: "≈ €165M", k: "Estimated total investment" },
    ],
    statement: {
      text: "Not a hotel. Not just a college.",
      body: "An Atlantic ecosystem of knowledge: education, hospitality, innovation and real estate in one place, where each part gives meaning to the others and all of them keep the town alive all year.",
      img: { src: "r-eri-campus", cap: "The campus on top of the cliff: footpaths, cycle lanes and lawns open to the Atlantic. Illustrative image of the concept." },
    },
    story: {
      kicker: "The place",
      h2: "Ericeira, World Surfing Reserve.",
      lead: "The first in Europe and the second in the world. A fishing town that became Lisbon's favourite escape.",
      chapters: [
        {
          img: "eri-aerial",
          tag: "World Surfing Reserve · since 2011",
          h: "Seven world-class waves in four kilometres.",
          d: "Ribeira d'Ilhas, Coxos, Reef, Pedra Branca, Cave, Crazy Left and São Lourenço. In 2011 Ericeira became Europe's first World Surfing Reserve, the second in the world after Malibu: a title that protects the coast and draws surfers from all over the planet.",
        },
        {
          img: "eri-street",
          tag: "The town",
          h: "White and blue, as it always was.",
          d: "Cobbled streets, whitewashed houses trimmed in blue, the fish market and terraces hanging over the sea. Ericeira has grown, become international and sought after, without losing the soul of a fishing town.",
        },
        {
          img: "r-eri-lab",
          tag: "A practical university",
          h: "Learning by doing, from day one.",
          d: "Here hospitality is not learned from books: students run a real hotel. Engineering, energy, gastronomy, management and entrepreneurship, taught in labs, kitchens and the hotel itself, by people who have run major companies. Students work, are paid with dignity and leave with real experience.",
        },
        {
          img: "eri-beach-kid",
          tag: "A place to grow up",
          h: "A place to raise children.",
          d: "Beaches, nature, outdoor sport and a young, prosperous international community. The campus brings what is still missing: year-round life, culture, knowledge and opportunities for those who grow up here.",
        },
      ],
    },
    experience: {
      kicker: "Campus life",
      h2: "A day on campus.",
      lead: "From seaside classes to the professional kitchen, from the lab to the hotel lobby: a campus where you learn by working, with the ocean always in view.",
      items: [
        { src: "r-eri-walk", t: "Between classes", d: "Cobbled paths between buildings of lime and wood. Some carry books, others a board: the next class starts after the tide." },
        { src: "r-eri-kitchen", t: "The teaching kitchen", d: "A world-class professional kitchen, where future chefs cook for the hotel restaurant under acclaimed chefs." },
        { src: "r-eri-lobby", t: "The hotel, run by students", d: "In a suit, notepad in hand, welcoming guests: students run the hotel's operation, with experienced executives beside them." },
        { src: "r-eri-seminar", t: "Taught by people who have done it", d: "Small classes, big tables and teachers who have led companies. The sea on the other side of the glass." },
        { src: "r-eri-cafe", t: "The dining hall", d: "Fresh local food, long tables and students from all over the world, with the Atlantic as the backdrop." },
      ],
      note: "Illustrative images of the concept. The architectural design is in development.",
    },
    rows: {
      title: "Three parts, one ecosystem.",
      items: [
        { img: "r-eri-quad", t: "The campus", meta: "1,200 students · 25,000 m² · 400 beds", d: "A vocational college of hospitality, management and entrepreneurship, in the spirit of America's seaside community colleges. Lisbon, 35 minutes away, already has centuries-old universities; what the region lacks is training young people for work, and that is the municipality's priority. Low buildings low buildings of stone, lime and wood, lawns open to the ocean, a library, innovation labs and student housing." },
        { img: "r-eri-hotel", t: "The hotel", meta: "80 suites · six-star standard", d: "A mid-sized hotel run by the students under executives who have led major companies. Real work, first-rate mentorship and dignified salaries, serving demanding guests. It is the school, and it is the business." },
        { img: "r-eri-residence", t: "The homes", meta: "25 homes · 450 m² · from €2.9M", d: "Twenty-five homes on top of the cliff, well spaced and part of the landscape, with a garden, a pool and the Atlantic ahead. The hotel's services at the door and a place with a life of its own around it." },
      ],
    },
    facts: {
      title: "The land",
      lead: "Between the beaches of São Julião and Lizandro, on one of Europe's most iconic coastlines.",
      items: [
        ["Area", "≈ 50 hectares facing the ocean, with access to two beaches"],
        ["Landscape", "About half of the land stays natural"],
        ["Location", "Ericeira, Mafra"],
        ["Distance from Lisbon", "35 minutes"],
        ["Views", "The Atlantic, Serra de Sintra and Cabo da Roca"],
        ["Setting", "World Surfing Reserve"],
        ["On site", "Portuguese historic heritage"],
      ],
    },
    gallery: {
      items: [
        { src: "campus-ref", cap: "The reference: the great seaside university campuses. We want to bring this model to the Atlantic, with Portuguese architecture." },
        { src: "campus-library", cap: "A library and study spaces open to the light." },
        { src: "eri-wave", cap: "The ocean as part of the campus." },
      ],
      note: "Reference images. The architectural design is in development.",
    },
    finance: {
      kicker: "The numbers",
      h2: "Three businesses that support each other.",
      lead: "The homes are sold first and fund a large part of the later phases. The hotel and the campus earn recurring income all year and give the whole lasting value.",
      kpis: [
        { v: "≈ €165M", k: "Total investment", s: "Land, infrastructure, construction and design, in three phases" },
        { v: "≈ €240M", k: "Stabilised asset value", s: "Homes sold, hotel and campus operating" },
        { v: "≈ €41M", k: "Recurring revenue a year", s: "Hotel ≈ €19M and campus ≈ €22M" },
        { v: "18–22%", k: "Target IRR", s: "On equity, over 6 to 8 years" },
      ],
      tables: [
        {
          title: "Programme",
          rows: [
            ["Homes", "25 × from €2.9M"],
            ["Home sales", "≈ €73M"],
            ["Hotel", "80 suites · ≈ €19M/yr"],
            ["Campus", "1,200 students · ≈ €22M/yr"],
            ["Permanent jobs", "350+"],
          ],
        },
        {
          title: "Investment by phase",
          rows: [
            ["Phase 1 · years 1–3 · land, infrastructure and homes", "≈ €60M"],
            ["Phase 2 · years 3–5 · hotel", "≈ €45M"],
            ["Phase 3 · years 4–7 · campus", "≈ €60M"],
            ["Total", "≈ €165M"],
          ],
        },
        {
          title: "Basis",
          rows: [
            ["Construction of the homes", "€2,600/m²"],
            ["Hotel and campus", "€3,000 and €2,200/m²"],
            ["Sale of the homes", "€6,500/m²"],
            ["New houses in Ericeira", "€3,270–3,590/m²"],
            ["Quinta da Baleia reference", "€1,800 and €3,500/m²"],
          ],
        },
      ],
      note: "Aviva's preliminary estimates, built with the same cost and price per m² as the Quinta da Baleia appraisal, adjusted to a luxury, ocean-front standard. To be confirmed in the feasibility study and the architectural design.",
    },
    panel: {
      img: "eri-cliff",
      kicker: "A new category",
      h2: "Education, hospitality, innovation and real estate.",
      lead: "Demand for global education and hands-on learning keeps growing, and Portugal has become a destination of choice. In Carcavelos, Nova SBE has already shown that a seaside campus draws students from all over the world. Ericeira can be the next, and the most beautiful.",
      items: [
        { t: "Social impact", d: "Training through real, paid work, mentoring from people who have run major companies, and a scholarship programme for young people without means." },
        { t: "Local impact", d: "Jobs, trade and year-round life in a town that today depends on the high season." },
        { t: "Environmental impact", d: "Low density, native vegetation, renewable energy and architecture that respects the cliff." },
        { t: "Location", d: "Lisbon 35 minutes away and the airport 40. Mafra Palace and Sintra, UNESCO World Heritage, next door." },
      ],
    },
    life: {
      h2: "Life in Ericeira.",
      lead: "Surfing before class, fish for lunch in the town, studying with the sea in front of you and watching the sun go down over the Atlantic.",
      imgs: [
        { src: "eri-surf-bw", cap: "Ribeira d'Ilhas" },
        { src: "eri-evening", cap: "The town at dusk" },
        { src: "eri-boats", cap: "The fishermen's boats" },
        { src: "eri-town", cap: "Praia dos Pescadores" },
        { src: "eri-surf-bw2", cap: "Sea all year round" },
        { src: "eri-land", cap: "The coast from above" },
        { src: "eri-wave", cap: "The Reserve's waves" },
        { src: "eri-sunset", cap: "Sunset" },
      ],
    },
  },
};

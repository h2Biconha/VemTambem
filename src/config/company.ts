export interface Route {
  title: string;
  slug: string;
  duration: string;
  difficulty?: string;
  included: string[];
  description: string;
  shortDescription: string;
  category: 'historico' | 'ecoturismo' | 'familiar' | 'religioso' | 'customizado';
  image: string;
  faq: { question: string; answer: string }[];
}

export interface SEOPage {
  title: string;
  slug: string;
  description: string;
  keywords: string[];
}

export interface CompanyConfig {
  name: string;
  slogan: string;
  description: string;
  whatsappNumber: string; // Ex: 5532999999999
  whatsappLink: string;
  whatsappMessageDefault: string;
  email: string;
  phone: string;
  instagram: string;
  instagramUser: string;
  tripAdvisor: string;
  beholdFeedUrl?: string;
  googleRating: {
    score: number;
    count: number;
  };
  regions: {
    name: string;
    description: string;
    coordinates: { x: number; y: number }; // Para o mapa SVG interativo
  }[];
  routes: Route[];
  seoPages: SEOPage[];
  instagramFeed: {
    id: string;
    imageUrl: string;
    postUrl: string;
    caption: string;
  }[];
  testimonials: {
    name: string;
    type: 'familia' | 'casal' | 'grupo' | 'cultural';
    rating: number;
    comment: string;
    date: string;
    avatarLetter: string;
  }[];
}

export const companyConfig: CompanyConfig = {
  name: "Vem Também Turismo",
  slogan: "Descubra Minas com quem vive a região.",
  description: "Especialistas em turismo de experiência em São João del Rei e na Serra de São José. Oferecemos roteiros históricos, ecoturismo e atividades exclusivas para famílias com suporte completo.",
  whatsappNumber: "5532984109531", // Substituível pelo cliente
  whatsappLink: "https://wa.me/5532984109531",
  whatsappMessageDefault: "Olá! Gostaria de planejar meu roteiro com a Vem Também.",
  email: "vemtambemsj@gmail.com",
  phone: "(32) 98410-9531",
  instagram: "https://instagram.com/vemtambemturismo",
  instagramUser: "@vemtambemturismo",
  tripAdvisor: "https://tripadvisor.com",
  beholdFeedUrl: "",
  googleRating: {
    score: 4.9,
    count: 128
  },
  regions: [
    {
      name: "São João del Rei",
      description: "Cidade colonial com rica arquitetura barroca, igrejas históricas e a famosa Maria Fumaça.",
      coordinates: { x: 35, y: 55 }
    },
    {
      name: "Serra do Lenheiro",
      description: "Monumento geológico e arqueológico de São João del Rei, famoso por suas formações rochosas esculpidas e pinturas rupestres pré-históricas.",
      coordinates: { x: 26, y: 49 }
    },
    {
      name: "Serra de São José",
      description: "Uma imponente barreira de quartzito que abriga trilhas, cachoeiras e altíssima biodiversidade.",
      coordinates: { x: 50, y: 40 }
    },
    {
      name: "Tiradentes",
      description: "Charme colonial, gastronomia premiada e ruas de calçamento de pedra ao pé da serra.",
      coordinates: { x: 65, y: 45 }
    },
    {
      name: "Bichinho",
      description: "Distrito artístico famoso pelo artesanato criativo, móveis rústicos e quitutes mineiros.",
      coordinates: { x: 70, y: 32 }
    },
    {
      name: "Prados",
      description: "Terra da música, famosa também pela produção de artesanato em couro e madeira.",
      coordinates: { x: 80, y: 25 }
    },
    {
      name: "Resende Costa",
      description: "Capital do artesanato têxtil, famosa por suas lojas e produção tradicional em tear manual de tapetes e colchas.",
      coordinates: { x: 20, y: 28 }
    },
    {
      name: "Campo das Vertentes",
      description: "Região mineira rica em história, cultura colonial, hospitalidade e natureza exuberante.",
      coordinates: { x: 50, y: 80 }
    }
  ],
  routes: [
    {
      title: "Caça ao Tesouro Vem Também",
      slug: "caca-ao-tesouro",
      duration: "2 a 3 horas",
      difficulty: "Fácil (Para todas as idades)",
      category: "familiar",
      shortDescription: "Aventura lúdica e educativa no Centro Histórico projetada especialmente para famílias com crianças.",
      description: "Esqueça passeios históricos entediantes para os pequenos! A Caça ao Tesouro é uma jornada de exploração interativa. Equipados com um mapa temático e pistas enigmáticas, pais e filhos decifram segredos do Brasil Colônia, interagem com lendas locais e descobrem marcos arquitetônicos enquanto se divertem longe das telas.",
      included: [
        "Acompanhamento de especialista local (Guia/Facilitador)",
        "Mapa temático da Caça ao Tesouro",
        "Kit de exploração infantil com lupa e itens interativos",
        "Prêmio surpresa especial no final",
        "Suporte completo de bem-estar (água e frutas)"
      ],
      image: "/images/caca-tesouro.jpg",
      faq: [
        {
          question: "Para qual faixa etária é recomendada?",
          answer: "A experiência é ideal para crianças de 4 a 12 anos, mas os desafios envolvem toda a família e divertem também os adultos."
        },
        {
          question: "O roteiro exige muito esforço físico?",
          answer: "Não. Caminhamos pelo centro histórico de São João del Rei em ritmo leve, com paradas estratégicas à sombra e locais de descanso."
        },
        {
          question: "O que acontece em caso de chuva?",
          answer: "Caso chova forte no horário agendado, podemos readaptar a experiência para áreas cobertas (museus e casarões históricos) ou reagendar conforme disponibilidade."
        }
      ]
    },
    {
      title: "City Tour Histórico São João del Rei",
      slug: "city-tour-historico",
      duration: "2 a 4 horas",
      difficulty: "Leve",
      category: "historico",
      shortDescription: "Uma viagem no tempo pelas ruas de pedra, casarões imperiais e igrejas barrocas da cidade.",
      description: "Acompanhado por historiadores e guias credenciados apaixonados pela região, você conhecerá a fundo os segredos da Inconfidência Mineira, os mistérios dos sinos que falam e a deslumbrante arte sacra colonial de São João del Rei. Um tour intimista e profundo que vai muito além de datas e nomes.",
      included: [
        "Guia credenciado especialista em História e Arte Sacra",
        "Entrada facilitada e agendamento prévio nos monumentos",
        "Indicações exclusivas de gastronomia mineira tradicional",
        "Apoio logístico e consultoria pré-chegada"
      ],
      image: "/images/city-tour.jpg",
      faq: [
        {
          question: "As entradas para as igrejas estão inclusas?",
          answer: "As taxas de visitação das igrejas são pagas diretamente na bilheteria local (valores simbólicos). Nós cuidamos de todo o agendamento prévio para evitar filas."
        },
        {
          question: "O passeio é privado?",
          answer: "Sim, todos os nossos passeios são privativos para o grupo contratante, garantindo atenção total e ritmo personalizado."
        }
      ]
    },
    {
      title: "Experiência Serra de São José",
      slug: "serra-de-sao-jose",
      duration: "Meio período ou Integral",
      difficulty: "Moderada (Trilhas na natureza)",
      category: "ecoturismo",
      shortDescription: "Caminhadas ecológicas seguras pela exuberante biodiversidade e mirantes da serra.",
      description: "Explore os encantos naturais da Serra de São José, uma das formações de quartzito mais importantes de Minas Gerais. Caminhe por trilhas de Mata Atlântica e Cerrado, descubra piscinas naturais e desfrute de vistas panorâmicas de tirar o fôlego, tudo com a segurança de guias locais experientes.",
      included: [
        "Condutor local especialista em geologia, fauna e flora",
        "Kit de primeiros socorros e seguro de aventura individual",
        "Dicas de preparação e checklist de vestuário pré-trilha",
        "Água potável e lanche de trilha com produtos artesanais locais"
      ],
      image: "/images/serra.jpg",
      faq: [
        {
          question: "Qual o nível de condicionamento físico necessário?",
          answer: "Temos opções de roteiros que variam de caminhadas leves de 2km a travessias mais desafiadoras de 8km. Adaptamos o roteiro ao perfil do seu grupo."
        },
        {
          question: "O que é obrigatório levar?",
          answer: "Recomendamos calçado fechado antiderrapante (tênis ou bota de trilha), protetor solar, repelente, boné e uma jaqueta corta-vento leve."
        }
      ]
    },
    {
      title: "Experiência Serra do Lenheiro",
      slug: "serra-do-lenheiro",
      duration: "3 a 4 horas (Meio período)",
      difficulty: "Leve a Moderada",
      category: "ecoturismo",
      shortDescription: "Descubra pinturas rupestres de 6.000 anos, formações rochosas exuberantes e a bela vista panorâmica da cidade.",
      description: "A Serra do Lenheiro é um verdadeiro monumento arqueológico e geológico a céu aberto em São João del Rei. Conhecida por suas imponentes formações rochosas de quartzito que formam muralhas esculpidas pelo tempo, a serra abriga sítios arqueológicos com pinturas rupestres pré-históricas de mais de 6.000 anos. Nessa experiência exclusiva, caminhamos por trilhas de fácil acesso, apreciamos a vegetação de cerrado mineiro de altitude e desfrutamos do topo da serra com uma incrível vista panorâmica de toda a região histórica. Ideal para os amantes de história, fotografia e caminhadas na natureza.",
      included: [
        "Condutor credenciado especialista em arqueologia e geologia regional",
        "Seguro de aventura individual e kit de primeiros socorros",
        "Visita guiada aos painéis de pinturas rupestres milenares",
        "Lanche leve artesanal de trilha e água potável"
      ],
      image: "/images/lenheiro.png",
      faq: [
        {
          question: "Qual o nível de condicionamento físico necessário?",
          answer: "O nível varia de leve a moderado. Caminhamos por trilhas tranquilas sobre rochas de quartzito, com algumas subidas leves. É acessível para a maioria das pessoas."
        },
        {
          question: "O que é obrigatório levar?",
          answer: "Recomendamos calçado fechado com boa aderência, protetor solar, repelente, boné, água e câmera ou celular para tirar fotos."
        }
      ]
    },
    {
      title: "Arte e Turismo Religioso",
      slug: "turismo-religioso",
      duration: "2 a 4 horas",
      difficulty: "Leve",
      category: "religioso",
      shortDescription: "A imersão definitiva na fé, arte barroca e tradições musicais setecentistas.",
      description: "Visita guiada detalhada às grandes catedrais e igrejas barrocas de São João del Rei, como a Catedral do Pilar e a Igreja de São Francisco de Assis. Descubra a evolução da talha dourada, a história do Mestre Aleijadinho e a fascinante tradição das orquestras coloniais que ainda tocam nas celebrações religiosas da cidade.",
      included: [
        "Especialista em Arte Sacra Colonial",
        "Acesso prioritário a acervos históricos",
        "Guia impresso com detalhes arquitetônicos da região",
        "Planejamento de horários alinhado a apresentações de órgãos históricos"
      ],
      image: "/images/religioso.jpg",
      faq: [
        {
          question: "É permitido fotografar no interior das igrejas?",
          answer: "Algumas igrejas proíbem fotografias com flash ou fotos de qualquer natureza para preservar o acervo. O guia orientará sobre as regras específicas de cada monumento."
        }
      ]
    },
    {
      title: "Roteiro Personalizado e Concierge",
      slug: "roteiro-personalizado",
      duration: "A combinar (Multidia)",
      difficulty: "Adaptada ao cliente",
      category: "customizado",
      shortDescription: "Planejamento completo da sua viagem incluindo hospedagem, restaurantes e experiências exclusivas.",
      description: "Quer viver uma imersão inesquecível de 3 ou mais dias no Campo das Vertentes sem se preocupar com absolutamente nada? Nós desenhamos sua viagem perfeita do zero. Da curadoria de hotéis de charme ao aluguel de transporte, reservas nos melhores restaurantes e agendamento de passeios exclusivos nas cidades da região.",
      included: [
        "Roteiro digital interativo e personalizado dia a dia",
        "Suporte Concierge via WhatsApp disponível 12h por dia",
        "Reserva de restaurantes e experiências gastronômicas",
        "Logística de transporte interno coordenada"
      ],
      image: "/images/personalizado.jpg",
      faq: [
        {
          question: "Como funciona a contratação?",
          answer: "Você preenche o formulário informando seu perfil de viagem e nós fazemos uma chamada rápida para propor o escopo inicial. Após aprovação, desenhamos o itinerário completo."
        }
      ]
    },
    {
      title: "Turismo para Famílias e Lazer",
      slug: "turismo-familias",
      duration: "Sob medida",
      difficulty: "Leve",
      category: "familiar",
      shortDescription: "Passeios confortáveis de Maria Fumaça, piqueniques na serra e momentos inesquecíveis.",
      description: "Desenvolvido para famílias que desejam curtir a calmaria de Minas Gerais sem estresse. Inclui passeios clássicos como a viagem de trem Maria Fumaça até Tiradentes, caminhadas curtas pela Serra de São José com piqueniques privativos ao ar livre e passeios adaptados para carrinhos de bebê e avós.",
      included: [
        "Guia com perfil focado no acolhimento familiar",
        "Organização de piquenique com queijos, pães e doces locais",
        "Ingressos da Maria Fumaça reservados com antecedência",
        "Logística de apoio para idosos e bebês"
      ],
      image: "/images/familia.jpg",
      faq: [
        {
          question: "Nós precisamos comprar os bilhetes da Maria Fumaça?",
          answer: "Não. Nós realizamos a compra antecipada e a entrega dos bilhetes para o seu grupo, garantindo os melhores assentos e evitando as longas filas da bilheteria."
        }
      ]
    }
  ],
  seoPages: [
    {
      title: "O que fazer em São João del Rei - Guia Prático",
      slug: "o-que-fazer-em-sao-joao-del-rei",
      description: "Descubra as principais atrações, igrejas coloniais, passeios de Maria Fumaça, museus e o que fazer em São João del Rei segundo especialistas locais.",
      keywords: ["o que fazer em sao joao del rei", "turismo sao joao del rei", "pontos turisticos sao joao del rei", "igrejas sao joao del rei"]
    },
    {
      title: "Trilhas e Atrativos: O que fazer na Serra de São José",
      slug: "o-que-fazer-na-serra-de-sao-jose",
      description: "Guia completo de ecoturismo na Serra de São José. Conheça as melhores trilhas, cachoeiras, mirantes e dicas essenciais de segurança e preservação.",
      keywords: ["serra de sao jose", "ecoturismo sao joao del rei", "trilhas serra de sao jose", "cachoeiras sao joao del rei"]
    },
    {
      title: "Turismo em Tiradentes - Roteiros e Dicas de Viagem",
      slug: "turismo-em-tiradentes",
      description: "Tudo o que você precisa saber para planejar sua visita a Tiradentes. Roteiros históricos, onde comer, passeio de trem e muito mais.",
      keywords: ["turismo em tiradentes", "o que fazer em tiradentes", "dicas tiradentes mg", "maria fumaca tiradentes"]
    },
    {
      title: "Turismo no Campo das Vertentes - Roteiro Regional",
      slug: "turismo-no-campo-das-vertentes",
      description: "Conheça o Campo das Vertentes: São João del Rei, Tiradentes, Bichinho, Prados, Resende Costa. Arte, natureza e culinária mineira.",
      keywords: ["campo das vertentes turismo", "cidades historicas de minas", "bichinho mg o que fazer", "prados mg turismo"]
    },
    {
      title: "Guia Completo de São João del Rei para Turistas",
      slug: "guia-completo-de-sao-joao-del-rei",
      description: "O guia definitivo para planejar sua viagem a São João del Rei. Hospedagem, transporte, alimentação, clima e roteiros de 2 a 5 dias.",
      keywords: ["guia sao joao del rei", "onde se hospedar em sao joao del rei", "onde comer em sao joao del rei", "sao joao del rei roteiro"]
    }
  ],
  instagramFeed: [
    {
      id: "ig_post_1",
      imageUrl: "/images/instagram/post1.jpg",
      postUrl: "https://instagram.com/p/mock1",
      caption: "Crianças se divertindo na Caça ao Tesouro Vem Também no centro histórico de São João del Rei! Aprendizado, cultura e muita diversão longe das telas. 🗺️✨ #SaoJoaoDelRei #TurismoFamiliar #MinasGerais"
    },
    {
      id: "ig_post_2",
      imageUrl: "/images/instagram/post2.jpg",
      postUrl: "https://instagram.com/p/mock2",
      caption: "O nascer do sol dourado refletindo nos paredões da Serra de São José. Um convite irrecusável para quem ama trilhas, ar puro e a exuberância da natureza mineira. ⛰️☀️ #Ecoturismo #SerraDeSaoJose #Trilhas"
    },
    {
      id: "ig_post_3",
      imageUrl: "/images/instagram/post3.jpg",
      postUrl: "https://instagram.com/p/mock3",
      caption: "Os detalhes da arte sacra na Igreja de São Francisco de Assis. Nossos guias especialistas revelam as histórias e símbolos ocultos no barroco mineiro. ⛪🎨 #ArteSacra #TurismoCultural #HistoriaDoBrasil"
    },
    {
      id: "ig_post_4",
      imageUrl: "/images/instagram/post4.jpg",
      postUrl: "https://instagram.com/p/mock4",
      caption: "Maria Fumaça apitando e partindo para mais uma jornada cheia de charme entre São João del Rei e Tiradentes. Já reservou seu bilhete com o nosso suporte concierge? 🚂💨 #MariaFumaca #Tiradentes #VemTambem"
    }
  ],
  testimonials: [
    {
      name: "Mariana Costa",
      type: "familia",
      rating: 5,
      comment: "A Caça ao Tesouro foi a salvação da nossa viagem! Meus filhos de 6 e 9 anos ficaram fascinados decifrando as pistas e nem lembraram de celular. O guia foi super paciente e divertido. Super recomendo para quem viaja com crianças!",
      date: "Maio de 2026",
      avatarLetter: "M"
    },
    {
      name: "Rodrigo Alencar",
      type: "casal",
      rating: 5,
      comment: "Contratamos o Roteiro Personalizado de 3 dias e foi perfeito. O suporte de concierge nos indicou pousadas incríveis e restaurantes maravilhosos que não estão nos guias turísticos convencionais. A caminhada na Serra de São José com piquenique privativo foi inesquecível.",
      date: "Abril de 2026",
      avatarLetter: "R"
    },
    {
      name: "Ana Beatriz Ramos",
      type: "cultural",
      rating: 5,
      comment: "Sou professora de história e fiquei maravilhada com o nível de conhecimento do guia. O City Tour Histórico foi uma aula espetacular sobre a Inconfidência e a arquitetura das igrejas barrocas. Nada de informações superficiais. Profissionalismo puro!",
      date: "Junho de 2026",
      avatarLetter: "A"
    },
    {
      name: "Felipe e Carol",
      type: "grupo",
      rating: 5,
      comment: "Fizemos a travessia guiada na Serra de São José. Segurança total do início ao fim, explicações ricas sobre a flora local e mirantes surpresa com vistas sensacionais. Parabéns à equipe Vem Também pelo suporte excelente!",
      date: "Março de 2026",
      avatarLetter: "F"
    }
  ]
};

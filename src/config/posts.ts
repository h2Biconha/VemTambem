export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  contentHtml: string; // HTML formatado para renderização direta e segura
  date: string;
  readTime: string;
  category: 'sao-joao-del-rei' | 'tiradentes' | 'serra-de-sao-jose' | 'familiar' | 'gastronomia' | 'ecoturismo';
  image: string;
  relatedRouteSlug: string; // Vincula ao slug do roteiro no companyConfig.routes
  keywords: string[];
}

export const blogPosts: BlogPost[] = [
  {
    title: "O que fazer em São João del Rei: O Guia Definitivo dos Especialistas Locais",
    slug: "o-que-fazer-em-sao-joao-del-rei",
    excerpt: "Conheça as igrejas barrocas, os mistérios dos sinos, os museus coloniais e as melhores experiências na cidade histórica mais musical de Minas Gerais.",
    date: "14 de Junho de 2026",
    readTime: "6 min de leitura",
    category: "sao-joao-del-rei",
    image: "/images/blog/sjdr-guia.jpg",
    relatedRouteSlug: "city-tour-historico",
    keywords: ["o que fazer em sao joao del rei", "turismo sao joao del rei", "pontos turisticos sao joao del rei", "igrejas sao joao del rei"],
    contentHtml: `
      <p>Bem-vindo a São João del Rei, a encantadora cidade mineira onde a história vive no presente e o som dos sinos guia o ritmo dos dias. Conhecida como a <em>Terra da Música e dos Sinos</em>, São João del Rei preserva um acervo histórico e cultural espetacular, unindo a grandiosidade barroca a uma atmosfera universitária pulsante e à exuberância da Serra de São José.</p>
      
      <p>Neste guia, nossa equipe de especialistas locais reuniu tudo o que você precisa saber para aproveitar a cidade ao máximo, escapando de roteiros superficiais.</p>

      <h3>🏛️ 1. O Centro Histórico e a Magia dos Sinos</h3>
      <p>Começar sua jornada pelo centro histórico é obrigatório. Diferente de outras cidades históricas mineiras, as ruas de São João del Rei são planas, facilitando uma caminhada agradável para todas as idades. O grande diferencial aqui é a <strong>Linguagem dos Sinos</strong>: cada igreja possui toques específicos para anunciar missas, falecimentos, comemorações e até a chegada do bispo. Os sinos literalmente conversam com a comunidade!</p>
      
      <p>Os principais monumentos que você deve incluir no seu roteiro:</p>
      <ul>
        <li><strong>Igreja de São Francisco de Assis:</strong> Com um deslumbrante jardim de palmeiras imperiais, esta igreja é um dos maiores símbolos do barroco tardio. O projeto original é de Aleijadinho e abriga no cemitério adjacente o túmulo do ex-presidente Tancredo Neves.</li>
        <li><strong>Catedral Basílica de Nossa Senhora do Pilar:</strong> O coração espiritual da cidade, famosa pelo seu interior recoberto de ouro e rica talha barroca que representa o apogeu da exploração aurífera.</li>
        <li><strong>Rua das Casas Tortas (Rua Santo Antônio):</strong> Uma ladeira charmosa repleta de casarões do século XVIII com fachadas inclinadas e calçamento de pé-de-moleque.</li>
      </ul>

      <h3>🚂 2. O Passeio de Maria Fumaça</h3>
      <p>Uma viagem no tempo imperdível é o passeio de locomotiva a vapor Maria Fumaça, que liga São João del Rei a Tiradentes. É a ferrovia de bitola estreita mais antiga em funcionamento contínuo no mundo. Durante o trajeto de 12 km ao longo do Rio das Mortes, você contempla belas paisagens da Serra de São José.</p>
      <p><strong>Dica de especialista:</strong> Fique atento à rotação da locomotiva na rotunda de São João del Rei antes da partida — um espetáculo de engenharia mecânica antiga mantido vivo até hoje!</p>

      <h3>⛰️ 3. A Conexão com a Natureza</h3>
      <p>Para quem busca ar puro, a cidade serve de portal de entrada para a <strong>Serra de São José</strong>. Com trilhas históricas de quartzito por onde passavam os bandeirantes, cachoeiras de águas cristalinas e mirantes que revelam todo o vale, a serra é um convite irrecusável ao ecoturismo seguro.</p>
    `
  },
  {
    title: "As Melhores Trilhas da Serra de São José: Guia de Ecoturismo Seguro",
    slug: "melhores-trilhas-serra-de-sao-jose",
    excerpt: "Explore as rotas de quartzito, cachoeiras secretas e a riquíssima biodiversidade da Serra de São José com total segurança.",
    date: "10 de Junho de 2026",
    readTime: "5 min de leitura",
    category: "serra-de-sao-jose",
    image: "/images/blog/serra-trilhas.jpg",
    relatedRouteSlug: "serra-de-sao-jose",
    keywords: ["serra de sao jose", "trilhas serra de sao jose", "ecoturismo sao joao del rei", "cachoeiras tiradentes"],
    contentHtml: `
      <p>A Serra de São José é o principal cartão-postal ecológico do Campo das Vertentes. Com seus paredões de quartzito que mudam de cor conforme a luz do sol, ela abriga uma riquíssima interseção de Mata Atlântica e Cerrado, sendo refúgio para espécies raras de fauna e flora (como a famosa libélula azul).</p>
      
      <p>Fazer caminhadas na serra é uma experiência transformadora, mas exige planejamento e cuidado. Conheça as principais rotas recomendadas por nossos condutores locais:</p>

      <h3>🥾 1. Trilha do Carteiro</h3>
      <p>Historicamente utilizada pelos carteiros que faziam a pé o trajeto postal entre São João del Rei e Tiradentes no século XIX. É uma subida clássica feita sobre degraus de quartzito assentados por mãos escravizadas no período colonial.</p>
      <ul>
        <li><strong>Dificuldade:</strong> Moderada a Difícil (exige fôlego na subida).</li>
        <li><strong>Destaque:</strong> Passagem por calçamentos antigos bem preservados e chegada ao topo da crista da serra com vista de 360 graus.</li>
      </ul>

      <h3>💦 2. Trilha das Águas e Poço do Carteiro</h3>
      <p>Uma rota voltada para contemplação de riachos e poços de águas cristalinas na base da serra. Ideal para dias quentes de verão, com paradas refrescantes em locais sombreados de floresta de galeria.</p>
      <ul>
        <li><strong>Dificuldade:</strong> Leve a Moderada.</li>
        <li><strong>Destaque:</strong> Banho de cachoeira em piscinas naturais de águas limpas e refrescantes.</li>
      </ul>

      <h3>⚠️ 3. Recomendações Críticas de Segurança</h3>
      <p>A serra é um ambiente selvagem. O clima pode mudar rapidamente, neblinas densas podem cobrir as trilhas em minutos e há risco de perda de sinal de celular. Por isso:</p>
      <ol>
        <li>Nunca suba a serra sozinho ou sem um guia credenciado que conheça a geografia do quartzito.</li>
        <li>Leve sempre água suficiente, protetor solar, repelente e corta-vento.</li>
        <li>Respeite os limites das trilhas demarcadas para preservação ambiental.</li>
      </ol>
    `
  },
  {
    title: "Turismo com Crianças em Minas Gerais: Como Evitar o Tédio e Criar Memórias",
    slug: "turismo-com-criancas-minas-gerais",
    excerpt: "Dicas práticas para viajar com filhos pequenos por cidades históricas sem telas e com muita interatividade.",
    date: "08 de Junho de 2026",
    readTime: "4 min de leitura",
    category: "familiar",
    image: "/images/blog/turismo-criancas.jpg",
    relatedRouteSlug: "caca-ao-tesouro",
    keywords: ["turismo com criancas minas gerais", "o que fazer com criancas em sao joao del rei", "turismo familiar minas"],
    contentHtml: `
      <p>Viajar com crianças para destinos históricos pode ser um desafio. Diante de monumentos barrocos antigos, museus sacros repletos de regras de silêncio e longas caminhadas sob o sol, é comum que os pequenos fiquem entediados e peçam pelas telas dos celulares.</p>
      
      <p>Como transformar uma viagem histórica em uma aventura inesquecível para os seus filhos? Nossos especialistas locais em lazer familiar desenvolveram 3 dicas de ouro.</p>

      <h3>🔍 1. Mude a Narrativa: Transforme Visita em Missão</h3>
      <p>Em vez de dizer: <em>"Vamos ver a arquitetura da igreja do século XVIII"</em>, diga: <em>"Vamos investigar o mistério do construtor que deixou um símbolo secreto esculpido na fachada!"</em>. Transformar o passeio passivo em uma atividade de descoberta engaja a mente curiosa das crianças instantaneamente.</p>

      <h3>🚂 2. Alterne História com Natureza e Lazer Ativo</h3>
      <p>Crianças precisam gastar energia física. Organize o dia intercalando atividades culturais na parte da manhã com atividades dinâmicas à tarde (como o passeio de Maria Fumaça, um piquenique em gramados seguros ou uma caminhada curta e plana na mata).</p>

      <h3>🏆 3. A Caça ao Tesouro Temática</h3>
      <p>Para resolver definitivamente a dor das crianças entediadas, nossa equipe desenvolveu a <strong>Caça ao Tesouro Vem Também</strong>. Uma experiência guiada por especialistas locais onde as crianças recebem um mapa temático real, decifram enigmas nos pontos turísticos e ganham uma recompensa de verdade, conectando-se à história viva de Minas Gerais de forma lúdica.</p>
    `
  },
  {
    title: "Roteiro Romântico em São João del Rei e Tiradentes para Casais",
    slug: "roteiro-romantico-sao-joao-del-rei-tiradentes",
    excerpt: "Passeios de charrete, jantares à luz de velas, trilhas privativas e momentos exclusivos para viver a dois no Campo das Vertentes.",
    date: "05 de Junho de 2026",
    readTime: "5 min de leitura",
    category: "tiradentes",
    image: "/images/blog/casal-romantico.jpg",
    relatedRouteSlug: "roteiro-personalizado",
    keywords: ["roteiro romantico tiradentes", "sao joao del rei casal", "fim de semana romantico minas"],
    contentHtml: `
      <p>São João del Rei e Tiradentes formam um dos eixos mais românticos do Brasil. O casario colonial iluminado por lampiões à noite, a imponente silhueta da Serra de São José e a gastronomia requintada criam o cenário ideal para casais celebrarem momentos especiais.</p>
      
      <p>Preparamos uma sugestão de roteiro romântico inesquecível de fim de semana para você viver a dois.</p>

      <h3>🕯️ Dia 1: O Charme Colonial e Jantar Exclusivo</h3>
      <p>Comece a tarde com uma caminhada tranquila pelas ruas de calçamento de Tiradentes, admirando as fachadas floridas. Ao anoitecer, desfrute de um jantar à luz de velas em um restaurante contemporâneo que reinventa a culinária mineira tradicional com toques gourmet.</p>

      <h3>⛰️ Dia 2: Piquenique Privativo ao Pé da Serra</h3>
      <p>Pela manhã, faça uma caminhada leve até um dos mirantes de quartzito da base da Serra de São José. Nossa equipe organiza um piquenique privativo completo para casais, repleto de queijos artesanais locais, pães de queijo recheados, doces mineiros de panela e frutas frescas.</p>

      <h3>🛎️ Dica Especial de Hospedagem</h3>
      <p>A região possui uma rica seleção de pousadas boutique focadas em casais, oferecendo quartos com lareira, banheiras de hidromassagem e jardins exuberantes voltados para a serra. Deixe que nosso suporte concierge ajude na curadoria perfeita da sua hospedagem.</p>
    `
  }
];

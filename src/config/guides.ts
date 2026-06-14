export interface Guide {
  title: string;
  slug: string;
  excerpt: string;
  contentHtml: string;
  date: string;
  readTime: string;
  image: string;
  relatedRouteSlug: string;
  keywords: string[];
}

export const guidesData: Guide[] = [
  {
    title: "O que fazer em São João del Rei: Guia de Pontos Turísticos",
    slug: "o-que-fazer-em-sao-joao-del-rei",
    excerpt: "Descubra as principais igrejas barrocas, os museus coloniais, o passeio de trem e os encantos históricos de São João del Rei.",
    date: "14 de Junho de 2026",
    readTime: "5 min de leitura",
    image: "/images/guides/sjdr.jpg",
    relatedRouteSlug: "city-tour-historico",
    keywords: ["o que fazer em sao joao del rei", "turismo sao joao del rei", "pontos turisticos sao joao del rei"],
    contentHtml: `
      <p>São João del Rei é uma das maiores e mais importantes cidades históricas de Minas Gerais. Fundada no início do século XVIII, a cidade desempenhou papel central no Ciclo do Ouro e na Inconfidência Mineira. Hoje, preserva um vasto patrimônio colonial que convive de forma harmoniosa com o dinamismo de uma cidade universitária.</p>
      
      <h3>⛪ Principais Igrejas Históricas</h3>
      <p>A arquitetura sacra é o grande destaque da cidade. Não deixe de visitar:</p>
      <ul>
        <li><strong>Igreja de São Francisco de Assis:</strong> Construída a partir de 1774, destaca-se pelo projeto de Aleijadinho e pelo imponente jardim circundante composto por palmeiras imperiais. O interior abriga impressionantes esculturas e ornamentações em estilo rococó.</li>
        <li><strong>Catedral Basílica de Nossa Senhora do Pilar:</strong> Concluída em 1721, é uma das igrejas mais ricas de Minas Gerais, com altares entalhados recobertos por folhas de ouro que demonstram a opulência colonial.</li>
        <li><strong>Igreja de Nossa Senhora do Carmo:</strong> Destaca-se pela fachada simétrica elegante e pelas esculturas de autoria de Aleijadinho na portada.</li>
      </ul>

      <h3>🚂 Passeio de Maria Fumaça para Tiradentes</h3>
      <p>A famosa Maria Fumaça é uma das atrações mais concorridas. O passeio percorre 12 km de trilhos de bitola estreita datados do século XIX, oferecendo vistas belíssimas da Serra de São José e do Rio das Mortes. É essencial comprar os bilhetes com antecedência ou contar com nosso suporte concierge para agendar sem filas.</p>
    `
  },
  {
    title: "O que fazer na Serra de São José: Ecoturismo e Cachoeiras",
    slug: "o-que-fazer-na-serra-de-sao-jose",
    excerpt: "Conheça os segredos da Serra de São José. Poços de água mineral, trilhas históricas dos bandeirantes e mirantes deslumbrantes.",
    date: "12 de Junho de 2026",
    readTime: "4 min de leitura",
    image: "/images/guides/serra.jpg",
    relatedRouteSlug: "serra-de-sao-jose",
    keywords: ["serra de sao jose", "ecoturismo sao joao del rei", "trilhas serra de sao jose"],
    contentHtml: `
      <p>A Serra de São José é um refúgio ecológico imponente de quartzito que se estende por São João del Rei, Tiradentes, Santa Cruz de Minas e Prados. Seus paredões íngremes abrigam florestas de galeria, cachoeiras cristalinas e uma rica biodiversidade que atrai biólogos e ecoturistas do mundo inteiro.</p>

      <h3>🥾 Caminhadas pelos Caminhos Históricos</h3>
      <p>A serra possui trilhas que remontam ao século XVIII, outrora percorridas por tropeiros e bandeirantes. O caminho mais conhecido é a <strong>Trilha do Carteiro</strong>, feita sobre calçamentos de pedra coloniais bem preservados na floresta de encosta. O topo oferece uma vista fantástica da região do Campo das Vertentes.</p>

      <h3>💦 Poços e Banhos de Cachoeira</h3>
      <p>Na encosta norte da serra encontram-se poços naturais de águas frescas formados por córregos de quartzito. O <strong>Poço do Carteiro</strong> é um dos pontos mais procurados pelos trilheiros para um banho revigorante antes do retorno.</p>
      
      <p><em>Importante: Contar com guias credenciados é fundamental para garantir a segurança física e a preservação ambiental da serra.</em></p>
    `
  },
  {
    title: "Turismo em Tiradentes: Melhores Dicas de Viagem",
    slug: "turismo-em-tiradentes",
    excerpt: "Planeje sua visita à cidade de Tiradentes. Ruas de calçamento colonial, gastronomia de alto padrão e passeios na natureza.",
    date: "10 de Junho de 2026",
    readTime: "5 min de leitura",
    image: "/images/guides/tiradentes.jpg",
    relatedRouteSlug: "roteiro-personalizado",
    keywords: ["turismo em tiradentes", "o que fazer em tiradentes", "dicas tiradentes mg"],
    contentHtml: `
      <p>Tiradentes é sinônimo de charme, calmaria e boa mesa. Localizada aos pés da Serra de São José, a cidade preserva um dos conjuntos arquitetônicos coloniais mais charmosos e bem-cuidados do Brasil, oferecendo uma experiência focada na tranquilidade, romance e alta gastronomia.</p>

      <h3>🌿 Pontos Turísticos Históricos</h3>
      <p>Caminhe sem pressa pelas ruas centenárias e conheça:</p>
      <ul>
        <li><strong>Igreja Matriz de Santo Antônio:</strong> Uma das mais belas igrejas barrocas do país, com fachada projetada por Aleijadinho e interior decorado com dezenas de quilos de ouro.</li>
        <li><strong>Chafariz de São José:</strong> Construído em 1749 para abastecer a vila com água potável da serra, destaca-se pela fachada de pedra e imagem de São José.</li>
        <li><strong>Museu de Sant'Ana:</strong> Localizado na antiga cadeia pública, abriga uma coleção belíssima de imagens de Sant'Ana produzidas por artistas anônimos e consagrados do período colonial.</li>
      </ul>

      <h3>🍽️ Polo Gastronômico</h3>
      <p>A cidade atrai chefs renomados e abriga o famoso Festival de Gastronomia de Tiradentes. É possível saborear desde a tradicional comida mineira feita em fogão a lenha até pratos contemporâneos elaborados em bistrôs charmosos.</p>
    `
  },
  {
    title: "Turismo no Campo das Vertentes: Roteiro Regional Completo",
    slug: "turismo-no-campo-das-vertentes",
    excerpt: "Explore o circuito histórico das Vertentes: São João del Rei, Tiradentes, Bichinho, Prados e Coronel Xavier Chaves.",
    date: "08 de Junho de 2026",
    readTime: "6 min de leitura",
    image: "/images/guides/vertentes.jpg",
    relatedRouteSlug: "roteiro-personalizado",
    keywords: ["campo das vertentes turismo", "cidades historicas de minas", "bichinho mg o que fazer"],
    contentHtml: `
      <p>A região do Campo das Vertentes é o destino ideal para quem quer vivenciar a verdadeira essência mineira. Em um curto raio de distância, você encontra patrimônio histórico mundial, ecoturismo de ponta, culinária excepcional e artesanatos riquíssimos.</p>

      <h3>🏺 O Circuito de Artesanato e História</h3>
      <p>O roteiro perfeito pela região inclui:</p>
      <ul>
        <li><strong>São João del Rei:</strong> O centro urbano colonial com igrejas opulentas e orquestras históricas ativas.</li>
        <li><strong>Tiradentes:</strong> Charme, calmaria e hospedagens de alto nível para casais.</li>
        <li><strong>Bichinho (Vitoriano Veloso):</strong> Distrito artístico repleto de oficinas de artesãos, móveis de madeira de demolição, esculturas e a famosa Oficina de Agosto.</li>
        <li><strong>Prados:</strong> Famosa pela produção de peças de artesanato em madeira (como os tradicionais leões esculpidos) e artigos em couro.</li>
        <li><strong>Coronel Xavier Chaves:</strong> Onde se localiza o Alambique do Engenho Boa Vista, o mais antigo em funcionamento contínuo no Brasil, pertencente à família de Tiradentes.</li>
      </ul>
    `
  },
  {
    title: "Guia Completo de São João del Rei para Turistas: Guia Secreto",
    slug: "guia-completo-de-sao-joao-del-rei",
    excerpt: "O roteiro definitivo de planejamento de viagem. Onde comer, onde se hospedar e rotas recomendadas pelos locais.",
    date: "05 de Junho de 2026",
    readTime: "6 min de leitura",
    image: "/images/guides/guia-completo.jpg",
    relatedRouteSlug: "roteiro-personalizado",
    keywords: ["guia sao joao del rei", "onde se hospedar em sao joao del rei", "sao joao del rei roteiro"],
    contentHtml: `
      <p>Planejar uma viagem para o Campo das Vertentes exige saber coordenar as atrações das diferentes cidades. Este guia prático auxilia na organização da logística ideal da sua estadia em São João del Rei.</p>

      <h3>🛎️ Onde se Hospedar</h3>
      <p>São João del Rei possui ótimas opções que unem o custo-benefício de hotéis centrais à calmaria de pousadas coloniais. Hospedar-se próximo ao centro histórico permite fazer os passeios culturais a pé. Para quem prefere sossego total, pousadas na base da serra oferecem contato direto com a natureza.</p>

      <h3>🍽️ Onde Comer</h3>
      <p>A gastronomia local celebra o melhor de Minas. Experimente pratos clássicos como o feijão tropeiro, tutu de feijão, frango com quiabo e o lombo assado nos restaurantes do centro. Não saia da cidade sem saborear o tradicional rocambole de Lagoa Dourada e os queijos artesanais produzidos no Campo das Vertentes.</p>
    `
  }
];

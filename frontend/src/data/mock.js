// Mock data for Adriana Eugênio Buffet - will be replaced by backend API

export const siteConfig = {
  whatsappNumber: "5563991338936",
  instagram: "adrianaveugenio",
  instagramUrl: "https://instagram.com/adrianaveugenio",
  location: "Palmas – TO, Brasil",
  phone: "+55 63 99133-8936",
  email: "contato@adrianaeugeniobuffet.com.br",
  brandName: "Adriana Eugênio",
  tagline: "Buffet para Eventos | Gastrônoma e Personal Chef",
  subtitle: "Experiências gastronômicas sofisticadas, pensadas nos mínimos detalhes."
};

export const menuCategories = [
  { id: "todos", name: "Todos" },
  { id: "frios", name: "Frios" },
  { id: "salgados", name: "Salgados" },
  { id: "quiches", name: "Quiches" },
  { id: "quentes", name: "Quentes" },
  { id: "especiais", name: "Menus Especiais" }
];

export const menuItems = [
  {
    id: "1",
    name: "Carpaccio de Filé Mignon",
    category: "frios",
    description: "Finas fatias de filé mignon com rúcula, parmesão e molho trufado",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
    dietary: ["Sem glúten"],
    featured: true
  },
  {
    id: "2",
    name: "Tábua de Queijos Artesanais",
    category: "frios",
    description: "Seleção de queijos artesanais com geleia de pimenta, nozes e frutas secas",
    image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?w=600&h=400&fit=crop",
    dietary: ["Vegetariano"],
    featured: false
  },
  {
    id: "3",
    name: "Ceviche de Peixe Branco",
    category: "frios",
    description: "Peixe branco fresco marinado em limão, com cebola roxa, coentro e leite de tigre",
    image: "https://images.unsplash.com/photo-1663530761401-15eefb544889?w=600&h=400&fit=crop",
    dietary: ["Sem glúten", "Sem lactose"],
    featured: true
  },
  {
    id: "4",
    name: "Mini Coxinha de Frango com Catupiry",
    category: "salgados",
    description: "Massa crocante recheada com frango desfiado e catupiry cremoso",
    image: "https://images.pexels.com/photos/2337823/pexels-photo-2337823.jpeg?w=600&h=400&fit=crop",
    dietary: [],
    featured: false
  },
  {
    id: "5",
    name: "Empada de Palmito",
    category: "salgados",
    description: "Massa amanteigada com recheio cremoso de palmito e ervas finas",
    image: "https://images.pexels.com/photos/995743/pexels-photo-995743.jpeg?w=600&h=400&fit=crop",
    dietary: ["Vegetariano"],
    featured: false
  },
  {
    id: "6",
    name: "Bolinho de Bacalhau Premium",
    category: "salgados",
    description: "Bacalhau desfiado com batata, azeitonas e temperos especiais",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=600&h=400&fit=crop",
    dietary: [],
    featured: true
  },
  {
    id: "7",
    name: "Quiche Lorraine Tradicional",
    category: "quiches",
    description: "Massa folhada com recheio de bacon, queijo gruyère e nata",
    image: "https://images.pexels.com/photos/14048839/pexels-photo-14048839.jpeg?w=600&h=400&fit=crop",
    dietary: [],
    featured: false
  },
  {
    id: "8",
    name: "Quiche de Alho-Poró e Brie",
    category: "quiches",
    description: "Combinação delicada de alho-poró caramelizado com queijo brie",
    image: "https://images.unsplash.com/photo-1576842546422-60562b9242ae?w=600&h=400&fit=crop",
    dietary: ["Vegetariano"],
    featured: true
  },
  {
    id: "9",
    name: "Filé Mignon ao Molho de Vinho",
    category: "quentes",
    description: "Medalhão de filé mignon com redução de vinho tinto e ervas",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
    dietary: ["Sem glúten"],
    featured: true
  },
  {
    id: "10",
    name: "Risoto de Cogumelos Selvagens",
    category: "quentes",
    description: "Arroz arbóreo cremoso com mix de cogumelos frescos e parmesão",
    image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?w=600&h=400&fit=crop",
    dietary: ["Vegetariano", "Sem glúten"],
    featured: false
  },
  {
    id: "11",
    name: "Menu Degustação Chef",
    category: "especiais",
    description: "Experiência completa com 7 tempos harmonizados pela chef Adriana",
    image: "https://images.unsplash.com/photo-1663530761401-15eefb544889?w=600&h=400&fit=crop",
    dietary: [],
    featured: true
  },
  {
    id: "12",
    name: "Menu Executivo Premium",
    category: "especiais",
    description: "Menu completo para eventos corporativos com entrada, prato principal e sobremesa",
    image: "https://images.pexels.com/photos/995743/pexels-photo-995743.jpeg?w=600&h=400&fit=crop",
    dietary: [],
    featured: false
  }
];

export const tableware = [
  {
    id: "1",
    name: "Coleção Clássica",
    style: "classico",
    description: "Porcelana branca com detalhes dourados, elegância atemporal para eventos formais",
    image: "https://images.unsplash.com/photo-1758348616109-4feb5538f3e6?w=600&h=400&fit=crop",
    items: ["Pratos rasos", "Pratos fundos", "Pratos de sobremesa", "Xícaras"]
  },
  {
    id: "2",
    name: "Coleção Contemporânea",
    style: "moderno",
    description: "Linhas limpas e acabamento mate, para eventos com estética moderna",
    image: "https://images.unsplash.com/photo-1760594308373-3e9b009aeae8?w=600&h=400&fit=crop",
    items: ["Talheres dourados", "Guardanapos de linho", "Taças de cristal", "Bandejas"]
  },
  {
    id: "3",
    name: "Coleção Minimalista",
    style: "minimalista",
    description: "Design puro e sofisticado, perfeito para eventos intimistas e coquetéis",
    image: "https://images.unsplash.com/photo-1758789891883-2058dd8d5898?w=600&h=400&fit=crop",
    items: ["Pratos cerâmicos", "Bowls artesanais", "Talheres escovados", "Copo de vidro"]
  }
];

export const eventGallery = [
  {
    id: "1",
    title: "Jantar Corporativo - Grupo Empresarial",
    category: "corporativo",
    image: "https://images.unsplash.com/photo-1653821355736-0c2598d0a63e?w=800&h=600&fit=crop",
    description: "Jantar para 120 convidados com menu degustação"
  },
  {
    id: "2",
    title: "Coquetel de Lançamento",
    category: "coqueteis",
    image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?w=800&h=600&fit=crop",
    description: "Coquetel sofisticado com finger foods premium"
  },
  {
    id: "3",
    title: "Casamento Elegante",
    category: "social",
    image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?w=800&h=600&fit=crop",
    description: "Buffet completo para celebração com 200 convidados"
  },
  {
    id: "4",
    title: "Confraternização Executiva",
    category: "corporativo",
    image: "https://images.unsplash.com/photo-1591243315780-978fd00ff9db?w=800&h=600&fit=crop",
    description: "Evento para 80 convidados com menu harmonizado"
  },
  {
    id: "5",
    title: "Aniversário Premium",
    category: "social",
    image: "https://images.pexels.com/photos/2337823/pexels-photo-2337823.jpeg?w=800&h=600&fit=crop",
    description: "Celebração intimista com cardápio autoral"
  },
  {
    id: "6",
    title: "Sunset Cocktail Party",
    category: "coqueteis",
    image: "https://images.unsplash.com/photo-1569924995250-4e0efa9bfb2b?w=800&h=600&fit=crop",
    description: "Coquetel ao pôr do sol com drinks artesanais"
  }
];

export const eventCategories = [
  { id: "todos", name: "Todos" },
  { id: "corporativo", name: "Corporativo Premium" },
  { id: "social", name: "Eventos Sociais" },
  { id: "coqueteis", name: "Coquetéis" }
];

export const testimonials = [
  {
    id: "1",
    name: "Maria Helena Campos",
    role: "Diretora Executiva",
    text: "A Adriana transformou nosso evento corporativo em uma experiência inesquecível. Cada detalhe foi pensado com um cuidado extraordinário. A comida estava impecável e o serviço, irrepreensível.",
    rating: 5
  },
  {
    id: "2",
    name: "Roberto Almeida",
    role: "Noivo",
    text: "Nosso casamento foi perfeito graças à Adriana. O buffet superou todas as expectativas dos convidados. A montagem das mesas e a escolha das louças criaram uma atmosfera mágica.",
    rating: 5
  },
  {
    id: "3",
    name: "Patrícia Duarte",
    role: "Organizadora de Eventos",
    text: "Trabalho com eventos há 15 anos e a Adriana é, sem dúvida, a melhor profissional que já contratei. Sua atenção aos detalhes e a qualidade gastronômica são incomparáveis.",
    rating: 5
  }
];

export const aboutTimeline = [
  {
    year: "2010",
    title: "O Início",
    description: "Formação em Gastronomia e primeiros passos como Personal Chef"
  },
  {
    year: "2014",
    title: "Especialização",
    description: "Aprofundamento em cozinha autoral e técnicas de alta gastronomia"
  },
  {
    year: "2017",
    title: "Adriana Eugênio Buffet",
    description: "Nascimento do buffet com foco em eventos premium e experiências completas"
  },
  {
    year: "2020",
    title: "Referência Regional",
    description: "Consolidação como referência em buffet de alto padrão em Palmas"
  },
  {
    year: "2025",
    title: "Excelência Contínua",
    description: "Mais de 500 eventos realizados com curadoria gastronômica impecável"
  }
];

export const values = [
  {
    title: "Cuidado com cada detalhe",
    description: "Da escolha dos ingredientes à apresentação final, cada elemento é pensado para encantar."
  },
  {
    title: "Atendimento personalizado",
    description: "Cada evento é único. Criamos experiências sob medida para cada cliente."
  },
  {
    title: "Sofisticação sem excessos",
    description: "Elegância genuína que encanta pela simplicidade refinada e bom gosto."
  },
  {
    title: "Sustentabilidade elegante",
    description: "Compromisso com fornecedores locais e práticas sustentáveis com requinte."
  },
  {
    title: "Experiência acima do produto",
    description: "Mais do que servir pratos, criamos momentos que ficam na memória."
  }
];

export const serviceTypes = [
  { id: "buffet_completo", name: "Buffet Completo" },
  { id: "coquetel", name: "Coquetel" },
  { id: "jantar_sentado", name: "Jantar Sentado" },
  { id: "brunch", name: "Brunch" },
  { id: "coffee_break", name: "Coffee Break Premium" }
];

export const eventTypes = [
  { id: "corporativo", name: "Corporativo" },
  { id: "casamento", name: "Casamento" },
  { id: "aniversario", name: "Aniversário" },
  { id: "confraternizacao", name: "Confraternização" },
  { id: "coquetel", name: "Coquetel" },
  { id: "outro", name: "Outro" }
];

// Calendar mock - dates that are booked
export const bookedDates = [
  new Date(2025, 7, 15),
  new Date(2025, 7, 22),
  new Date(2025, 7, 28),
  new Date(2025, 8, 5),
  new Date(2025, 8, 12),
  new Date(2025, 8, 20),
  new Date(2025, 8, 27),
  new Date(2025, 9, 3),
  new Date(2025, 9, 10),
  new Date(2025, 9, 18),
  new Date(2025, 9, 25)
];

// Chat assistant mock responses
export const chatResponses = {
  greeting: "Olá! Sou a assistente virtual do Adriana Eugênio Buffet. Como posso ajudar você a criar uma experiência gastronômica inesquecível?",
  menu: "Nosso cardápio é totalmente autoral e personalizado. A chef Adriana cria cada menu pensando no perfil do seu evento. Posso te ajudar a entender nossas opções?",
  pricing: "Cada evento é único e o investimento varia conforme o número de convidados, tipo de serviço e cardápio escolhido. Que tal solicitar um orçamento exclusivo?",
  tableware: "Oferecemos curadoria completa de louças, talheres e acessórios premium. Temos coleções clássicas, contemporâneas e minimalistas que harmonizam perfeitamente com seu evento.",
  availability: "Para verificar disponibilidade, acesse nossa agenda ou entre em contato pelo WhatsApp. A chef Adriana atende um número limitado de eventos por mês para garantir a excelência.",
  default: "Que ótima pergunta! Para uma resposta mais completa e personalizada, recomendo falar diretamente com nossa equipe pelo WhatsApp. Posso te direcionar?"
};

import { QuizStep, DateChoice } from '../types';

export const QUIZ_STEPS: QuizStep[] = [
  // Bloco 1: As Origens (1 a 6)
  {
    title: "Onde tudo começou",
    category: "As Nossas Origens",
    icon: "MapPin",
    question: "Onde foi o exato momento em que a nossa história começou a tomar forma?",
    options: [
      { text: "Na Disneylândia", correct: false, feedback: "Quase um conto de fadas, mas não foi lá!" },
      { text: "Na Praia", correct: true, feedback: "Exato! O cenário perfeito com a brisa do mar para a nossa primeira grande memória." },
      { text: "Em um sonho", correct: false, feedback: "Até parece sonho de tão bom, mas foi na realidade!" }
    ]
  },
  {
    title: "O Brinde Oficial",
    category: "As Nossas Origens",
    icon: "Beer",
    question: "Qual foi a bebida responsável por unir os nossos caminhos e oficializar nossa sintonia?",
    options: [
      { text: "Chocolate quente", correct: false, feedback: "Delicioso, mas não foi o responsável!" },
      { text: "Chopp geladinho", correct: true, feedback: "Sim! O famoso chopp que marcou o brinde e o início de tudo." },
      { text: "Milkshake e Água de coco", correct: false, feedback: "Não foi essa a escolha da noite!" }
    ]
  },
  {
    title: "A Primeira Impressão",
    category: "As Nossas Origens",
    icon: "Sparkles",
    question: "O que passou pela minha cabeça no momento em que te vi pela primeira vez?",
    options: [
      { text: "Quem é essa pessoa?", correct: false, feedback: "Errado! Meu pensamento foi bem diferente..." },
      { text: "Uau, ela é absolutamente cativante", correct: true, feedback: "A verdade é que meu mundo parou ali mesmo no mesmo segundo." },
      { text: "Só mais um dia normal", correct: false, feedback: "De jeito nenhum! Foi um dia inesquecível na minha vida." }
    ]
  },
  {
    title: "O Apelido Especial",
    category: "Identidade & Carinho",
    icon: "Star",
    question: "Como eu costumo te chamar e te tratar com todo o meu carinho?",
    options: [
      { text: "Minha patroa", correct: false, feedback: "Quase, mas tem um ainda mais brilhante!" },
      { text: "Minha celebridade", correct: true, feedback: "Exato! Porque para mim, você brilha mais do que qualquer estrela de cinema." },
      { text: "Minha vizinha", correct: false, feedback: "Não tem nada a ver com isso haha!" }
    ]
  },
  {
    title: "O Apelido Único",
    category: "Identidade & Carinho",
    icon: "HeartHandshake",
    question: "Além de ser a mulher mais linda, qual é a palavra especial que resume o apelido carinhoso que é só nosso?",
    options: [
      { text: "Nicole", correct: false, feedback: "Esse é o seu lindo nome, mas temos o nosso apelido!" },
      { text: "BABE", correct: true, feedback: "Isso mesmo, Babe. O apelido que carrega todo o meu aconchego e carinho por você." },
      { text: "Amor", correct: false, feedback: "Também, mas o nosso apelido único é outro!" }
    ]
  },
  {
    title: "O Nome Dela",
    category: "Identidade & Carinho",
    icon: "Crown",
    question: "Qual é o nome da mulher mais incrível, dona de todos os meus melhores pensamentos?",
    options: [
      { text: "Mariana", correct: false, feedback: "Errou o nome da dona do meu coração!" },
      { text: "Nicole", correct: true, feedback: "Sim! Nicole, a mulher que transformou a minha vida para melhor." },
      { text: "Beatriz", correct: false, feedback: "Não é esse nem de longe!" }
    ]
  },

  // Bloco 2: Sintonia, Música e Símbolos (7 a 12)
  {
    title: "A Nossa Música",
    category: "Sintonia & Símbolos",
    icon: "Music",
    question: "Qual é a música que toca e automaticamente faz a gente lembrar um do outro?",
    options: [
      { text: "Uma música aleatória do rádio", correct: false, feedback: "Não, a nossa faixa é lendária e muito especial." },
      { text: "Just Two of Us", correct: true, feedback: "Exato! 'Just Two of Us' é a trilha sonora perfeita para o nosso amor." },
      { text: "Uma música triste de fossa", correct: false, feedback: "De jeito nenhum, nossa vibe é leve e apaixonada!" }
    ]
  },
  {
    title: "O Símbolo da União",
    category: "Sintonia & Símbolos",
    icon: "Compass",
    question: "Qual é o símbolo que representa perfeitamente o nosso equilíbrio e a nossa união?",
    options: [
      { text: "O infinito", correct: false, feedback: "É forte, mas temos um símbolo com ainda mais equilíbrio." },
      { text: "O Yin Yang", correct: true, feedback: "Sim, o Yin Yang! Você completa os meus vazios e eu os seus, em perfeita harmonia." },
      { text: "Um trevo de quatro folhas", correct: false, feedback: "Não foi esse que escolhemos como nossa marca!" }
    ]
  },
  {
    title: "A Sintonia de Conversa",
    category: "Sintonia & Símbolos",
    icon: "MessageCircleHeart",
    question: "O que acontece todas as vezes que começamos a conversar sobre qualquer assunto?",
    options: [
      { text: "O tempo voa e as horas parecem minutos", correct: true, feedback: "Exatamente. A nossa facilidade de conversar e rir juntos é um privilégio raro." },
      { text: "A gente fica sem assunto", correct: false, feedback: "Sério? Com a gente isso nunca aconteceu!" },
      { text: "Cada um olha para o celular", correct: false, feedback: "Nunca! Nossa presença um para o outro é total." }
    ]
  },
  {
    title: "Manias e Detalhes",
    category: "Sintonia & Símbolos",
    icon: "Smile",
    question: "Qual destas características suas é a que mais me faz sorrir por dentro?",
    options: [
      { text: "Seu jeitinho único e suas manias fofas", correct: true, feedback: "Sim, cada pequeno detalhe seu me traz uma paz e alegria gigantes, Babe." },
      { text: "O seu silêncio", correct: false, feedback: "Gosto de te ouvir sempre!" },
      { text: "Quando você reclama do frio", correct: false, feedback: "Até isso é fofo, mas é o conjunto todo do seu jeito!" }
    ]
  },
  {
    title: "O Poder do Sorriso",
    category: "Sintonia & Símbolos",
    icon: "Sun",
    question: "O que acontece com o meu dia automaticamente quando você manda um áudio ou foto rindo?",
    options: [
      { text: "Nada demais", correct: false, feedback: "Claro que muda tudo sim!" },
      { text: "Meu dia ruim se transforma instantaneamente em um dia feliz", correct: true, feedback: "O seu riso ilumina tudo ao redor e tem poder curativo sobre mim, Nicole." },
      { text: "Eu nem presto atenção", correct: false, feedback: "Impossível não prestar atenção em você!" }
    ]
  },
  {
    title: "Inteligência e Garra",
    category: "Sintonia & Símbolos",
    icon: "Flame",
    question: "O que mais me inspira na mulher incrível que você é?",
    options: [
      { text: "Nada", correct: false, feedback: "Resposta erradíssima! Você me inspira todo santo dia." },
      { text: "Sua inteligência, sua força e a garra com que você corre atrás dos seus sonhos", correct: true, feedback: "Você é uma mulher admirável e brilhante que me faz querer ser melhor a cada dia." }
    ]
  },

  // Bloco 3: O Valor da Relação (13 a 17)
  {
    title: "O Antes e o Depois",
    category: "O Nosso Vínculo",
    icon: "Sunrise",
    question: "Como ficou a minha vida depois que os nossos caminhos se cruzaram?",
    options: [
      { text: "Ficou igualzinha", correct: false, feedback: "Mentira! Mudou completamente de nível." },
      { text: "Ficou infinitamente mais colorida, leve e cheia de sentido", correct: true, feedback: "Minha vida ganhou novas cores, paz e um propósito muito mais bonito com você." }
    ]
  },
  {
    title: "Parceira de Verdade",
    category: "O Nosso Vínculo",
    icon: "Home",
    question: "Na alegria, na rotina ou nos momentos de calmaria, qual é o meu lugar favorito no mundo?",
    options: [
      { text: "Qualquer lugar, desde que seja ao seu lado", correct: true, feedback: "Exato. Você é o meu lar e o meu porto seguro em qualquer lugar do planeta." },
      { text: "Sozinho jogando videogame", correct: false, feedback: "Videogame é divertido, mas você ganha de lavada sempre!" },
      { text: "No trânsito ou no trabalho", correct: false, feedback: "Nem pensar!" }
    ]
  },
  {
    title: "O Grau de Importância",
    category: "O Nosso Vínculo",
    icon: "Heart",
    question: "Quem é a dona oficial do meu coração e dos meus melhores sentimentos?",
    options: [
      { text: "Ela mesma, a mulher mais incrível deste quiz", correct: true, feedback: "Resposta definitiva, incontestável e gravada a ferro e fogo! ❤️" },
      { text: "Meu cachorro", correct: false, feedback: "Ele é muito fofo, mas o trono do meu coração é seu!" },
      { text: "Meu videogame", correct: false, feedback: "Nem perto disso!" }
    ]
  },
  {
    title: "O Equilíbrio da Relação",
    category: "O Nosso Vínculo",
    icon: "Scale",
    question: "O que nós dois somos quando estamos juntos, refletindo o nosso Yin Yang?",
    options: [
      { text: "Uma dupla imbatível que se completa em tudo", correct: true, feedback: "Exato! Um complementa a essência do outro com respeito e sintonia fina." },
      { text: "Duas pessoas distantes", correct: false, feedback: "Jamais! Nossa conexão é profunda." }
    ]
  },
  {
    title: "A Trilha Sonora da Vida",
    category: "O Nosso Vínculo",
    icon: "Disc3",
    question: "Se a nossa história tivesse uma trilha sonora oficial tocando de fundo agora, qual seria?",
    options: [
      { text: "Just Two of Us, bem pertinho de você", correct: true, feedback: "Sim! 'Building castles in the sky, just the two of us, you and I...'" },
      { text: "Um som aleatório sem sentido", correct: false, feedback: "Não, o nosso hino tem nome e sentimento!" }
    ]
  },

  // Bloco 4: O Reconhecimento e o Pedido de Desculpa (18 a 22)
  {
    title: "A Realidade da Vida",
    category: "Maturidade & Verdade",
    icon: "CheckCircle2",
    question: "Nós sabemos que nenhuma relação é perfeita e que todo casal passa por momentos de atrito, certo?",
    options: [
      { text: "Certo, o importante é como lidamos com os erros e evoluímos", correct: true, feedback: "Exatamente. O amor verdadeiro se prova na coragem de reconhecer, pedir desculpa e melhorar." },
      { text: "Errado, casais perfeitos nunca erram", correct: false, feedback: "Casais perfeitos não existem, o que existe é compromisso real de quem se ama." }
    ]
  },
  {
    title: "O Reconhecimento da Falha",
    category: "Maturidade & Verdade",
    icon: "ShieldAlert",
    question: "Quem foi o responsável por eu ter pisado na bola com você e vacilado recentemente?",
    options: [
      { text: "Aconteceu sem querer por acaso", correct: false, feedback: "Assumir a responsabilidade é a única postura digna de quem te ama." },
      { text: "Eu, 100% por minha conta e risco", correct: true, feedback: "Sem desculpas, subterfúgios ou rodeios: eu errei e assumo total responsabilidade pela minha mancada." },
      { text: "O alinhamento dos planetas", correct: false, feedback: "Não coloque a culpa no universo, a mancada foi toda minha!" }
    ]
  },
  {
    title: "O Peso do Arrependimento",
    category: "Maturidade & Verdade",
    icon: "HeartCrack",
    question: "Como eu me senti depois de perceber que tinha magoado a minha celebridade?",
    options: [
      { text: "Indiferente", correct: false, feedback: "Nunca na vida! Você é a pessoa mais preciosa para mim." },
      { text: "Com o coração apertado e uma vontade enorme de consertar tudo logo", correct: true, feedback: "Ver você chateada ou ferida por minha causa destrói o meu dia por completo, Babe." }
    ]
  },
  {
    title: "Orgulho x Amor",
    category: "Maturidade & Verdade",
    icon: "FlameKindling",
    question: "O que é maior para mim: o meu orgulho ou o amor que sinto por você?",
    options: [
      { text: "O meu orgulho", correct: false, feedback: "Orgulho bobo não tem espaço quando se trata de você." },
      { text: "O meu amor por você, que é mil vezes maior do que qualquer coisa", correct: true, feedback: "O orgulho vale zero perto do valor inestimável do que nós construímos juntos." }
    ]
  },
  {
    title: "O Pedido Sincero",
    category: "Maturidade & Verdade",
    icon: "Gift",
    question: "Qual é a única coisa que eu mais quero te pedir neste momento?",
    options: [
      { text: "Que você me dê a chance de consertar as coisas e me desculpe de coração", correct: true, feedback: "Sim. Meu pedido de perdão vem do fundo da alma, porque você é a pessoa mais importante da minha vida." },
      { text: "Nada, deixar como está", correct: false, feedback: "Eu quero e vou fazer de tudo para consertar e te ver sorrindo de novo!" }
    ]
  },

  // Bloco 5: A Reta Final e O Veredito (23 a 25)
  {
    title: "A Disposição para Mudar",
    category: "O Novo Começo",
    icon: "Sparkle",
    question: "O que eu estou disposto a fazer para garantir que você se sinta sempre amada e segura comigo?",
    options: [
      { text: "O que for preciso: evoluir, ouvir, valorizar e cuidar de você todos os dias", correct: true, feedback: "Prometo colocar a minha melhor versão em prática por você e pelo nosso futuro juntos." }
    ]
  },
  {
    title: "A Pergunta do Perdão",
    category: "O Grande Veredito",
    icon: "HeartHandshake",
    question: "Nicole, considerando a nossa história, o nosso Yin Yang, 'Just Two of Us' e tudo o que a gente é... Você me perdoa por essa mancada?",
    options: [
      { text: "Sim, eu te perdoo ❤️", correct: true, final: true, feedback: "Eu sabia que o nosso amor e o seu coração gigante e maravilhoso iam vencer! Agora vem a melhor parte..." },
      { text: "Não / De jeito nenhum", correct: false, fugitive: true, feedback: "Opa! Essa opção é proibida pelas leis da nossa física quântica do amor!" }
    ]
  }
];

export const DATE_EXPERIENCES: DateChoice[] = [
  {
    id: "sushi",
    title: "Noite de Sushi Premium",
    subtitle: "Combinados frescos, sashimis & vinhos",
    icon: "🍣",
    badge: "Gastronomia & Brinde",
    description: "Uma noite inesquecível em um restaurante japonês maravilhoso, saboreando os melhores hossomakis, uramakis e sashimis com um chopp ou vinho para brindar.",
    highlights: ["Sashimis selecionados & Rolls especiais", "Chopp geladinho ou vinho para brindar", "Ambiente aconchegante para conversar"]
  },
  {
    id: "cesta",
    title: "Cesta Bauducco Especial",
    subtitle: "Chocolates, biscoitos finos & guloseimas",
    icon: "🍫",
    badge: "Doçura & Aconchego",
    description: "Uma cesta recheada com os melhores quitutes, biscoitos artesanais, pães de mel, chocolates nobres e tudo o que a minha celebridade tem direito.",
    highlights: ["Chocolates e cookies Bauducco finos", "Pães de mel, brownies e mimos", "Café quentinho & carinho sem pressa"]
  },
  {
    id: "filme",
    title: "Filme com os Dois + Efeitos Relaxantes",
    subtitle: "Sessão de cinema privativa com massagem & paz",
    icon: "🌿🎬",
    badge: "Conforto Máximo",
    description: "Sessão de cinema coladinhos com cobertor macio, sua escolha de filme favorita, aromas relaxantes, petiscos deliciosos e muito carinho.",
    highlights: ["Sessão de cinema com iluminação suave", "Aromaterapia & massagem relaxante", "Pipoca gourmet e brigadeiro de colher"]
  },
  {
    id: "hidro",
    title: "Banheira de Hidromassagem",
    subtitle: "Espuma aromática, velas & relaxamento a dois",
    icon: "🛁",
    badge: "Spa & Romance",
    description: "Uma experiência de spa relaxante com água quentinha, sais de banho, espuma perfumada, velas aromáticas e o clima perfeito para recarregar as energias.",
    highlights: ["Hidro aquecida com sais de banho e espuma", "Luz de velas e música relaxante (Just Two of Us)", "Momento de paz e renovação a dois"]
  }
];

export const MEMORY_PILLARS = [
  { label: "Local Sagrado", value: "A Praia", icon: "Waves", color: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-400" },
  { label: "Brinde Oficial", value: "Chopp Gelado", icon: "Beer", color: "from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400" },
  { label: "Símbolo", value: "Yin & Yang", icon: "Compass", color: "from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400" },
  { label: "Trilha Sonora", value: "Just Two of Us", icon: "Music", color: "from-rose-500/20 to-red-500/20 border-rose-500/30 text-rose-400" },
];

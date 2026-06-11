export type QuizOption = {
  id: string
  text: string
  correct: boolean
  feedback: string
}

export type QuizQuestion = {
  id: string
  prompt: string
  options: QuizOption[]
}

export type LessonSlide = {
  title: string
  body: string
  tip?: string
}

export type Lesson = {
  id: string
  title: string
  summary: string
  minutes: number
  xp: number
  slides: LessonSlide[]
  quiz: QuizQuestion[]
}

export type Module = {
  id: string
  title: string
  emoji: string
  color: string
  tagline: string
  available: boolean
  lessons: Lesson[]
}

export const modules: Module[] = [
  {
    id: 'burlas-transferencia',
    title: 'Burlas por Transferência',
    emoji: '💸',
    color: '#e11d36',
    tagline: 'Multicaixa Express, IBAN falso e pedidos de PIN',
    available: true,
    lessons: [
      {
        id: 'transferencia-101',
        title: 'Reconhecer uma burla de transferência',
        summary:
          'Aprende a identificar os truques mais usados em Angola para te roubar dinheiro por transferência.',
        minutes: 3,
        xp: 60,
        slides: [
          {
            title: 'O banco NUNCA pede o teu PIN',
            body: 'Nenhum banco, operadora ou app de pagamento legítima te pede o PIN, palavra-passe ou código por SMS, chamada ou WhatsApp. Se alguém pedir, é burla.',
            tip: 'O teu PIN é como a tua escova de dentes: não se empresta a ninguém.',
          },
          {
            title: 'O "comprovativo" falso',
            body: 'Vendeste algo na OLX/Jikulumessu? O burlão envia uma imagem de comprovativo de transferência e pede que entregues o produto "já que o dinheiro está a caminho". O dinheiro nunca chega.',
            tip: 'Só entrega quando o valor estiver MESMO na tua conta — confirma na app do banco, não na imagem.',
          },
          {
            title: 'Pressa e medo são as armas deles',
            body: 'Mensagens como "a sua conta vai ser bloqueada em 30 minutos" ou "confirme já para não perder o prémio" servem para te tirar a calma e fazer-te agir sem pensar.',
            tip: 'Respira. Liga tu para o número oficial do banco (no cartão), nunca para o número da mensagem.',
          },
          {
            title: 'Links encurtados e números estranhos',
            body: 'Desconfia de links curtos (bit.ly, etc.) e de números internacionais ou que imitam o banco. Um link de pagamento verdadeiro mostra o domínio oficial.',
            tip: 'Na dúvida, não cliques. Escreve tu o endereço oficial no navegador.',
          },
        ],
        quiz: [
          {
            id: 'q1',
            prompt:
              'Recebes um SMS: "BAI: a sua conta será suspensa. Confirme o seu PIN aqui: bit.ly/bai-seg". O que fazes?',
            options: [
              {
                id: 'a',
                text: 'Clico e introduzo o PIN para não perder a conta',
                correct: false,
                feedback:
                  'Nunca! O banco jamais pede o PIN por link. Isto entregaria a tua conta ao burlão.',
              },
              {
                id: 'b',
                text: 'Ignoro o link e ligo para o número oficial no meu cartão',
                correct: true,
                feedback:
                  'Exacto! Verificar pelo canal oficial é sempre o caminho seguro.',
              },
              {
                id: 'c',
                text: 'Reencaminho para a família para avisar',
                correct: false,
                feedback:
                  'Avisar é bom, mas primeiro não interajas — e reportar o link evita que outros caiam.',
              },
            ],
          },
          {
            id: 'q2',
            prompt:
              'Vendeste um telemóvel. O comprador manda foto de um comprovativo de transferência. Quando entregas?',
            options: [
              {
                id: 'a',
                text: 'Assim que vejo a imagem do comprovativo',
                correct: false,
                feedback:
                  'Imagens falsificam-se em segundos. Comprovativo não é dinheiro na conta.',
              },
              {
                id: 'b',
                text: 'Só quando o valor aparece confirmado na app/conta do banco',
                correct: true,
                feedback:
                  'Boa! Confirma sempre na tua conta antes de entregar o produto.',
              },
            ],
          },
          {
            id: 'q3',
            prompt: 'Qual destas mensagens tem maior sinal de burla?',
            options: [
              {
                id: 'a',
                text: '"Ganhou 500.000 Kz! Confirme já os seus dados em 10 min ou perde o prémio."',
                correct: true,
                feedback:
                  'Prémio inesperado + pressa de tempo + pedido de dados = clássico golpe.',
              },
              {
                id: 'b',
                text: '"A sua fatura mensal está disponível na agência."',
                correct: false,
                feedback:
                  'Esta é neutra e não pede dados nem mete pressa.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'phishing',
    title: 'Phishing & Mensagens Falsas',
    emoji: '🎣',
    color: '#60a5fa',
    tagline: 'E-mails, SMS e WhatsApp que imitam quem confias',
    available: false,
    lessons: [],
  },
  {
    id: 'senhas',
    title: 'Senhas Fortes',
    emoji: '🔑',
    color: '#ffce3a',
    tagline: 'Cria e guarda senhas que ninguém adivinha',
    available: false,
    lessons: [],
  },
  {
    id: 'redes-sociais',
    title: 'Segurança no WhatsApp & Facebook',
    emoji: '📱',
    color: '#34d399',
    tagline: 'Protege as tuas contas e a tua família',
    available: false,
    lessons: [],
  },
]

export function findLesson(lessonId: string): { module: Module; lesson: Lesson } | null {
  for (const module of modules) {
    const lesson = module.lessons.find((l) => l.id === lessonId)
    if (lesson) return { module, lesson }
  }
  return null
}

export const totalAvailableLessons = modules
  .filter((m) => m.available)
  .reduce((acc, m) => acc + m.lessons.length, 0)

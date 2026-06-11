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
    available: true,
    lessons: [
      {
        id: 'phishing-101',
        title: 'Apanhar o anzol antes de morderes',
        summary:
          'Aprende a desmontar mensagens falsas que imitam bancos, operadoras e pessoas de confiança.',
        minutes: 3,
        xp: 60,
        slides: [
          {
            title: 'O que é phishing?',
            body: 'Phishing é quando alguém finge ser uma entidade de confiança (banco, Unitel, um amigo) para te enganar e roubar dados, dinheiro ou contas. Chega por e-mail, SMS, WhatsApp ou chamada.',
            tip: 'Pensa: "Pedi isto? Conheço o remetente? Porquê a pressa?"',
          },
          {
            title: 'Confere o remetente e o link',
            body: 'Os burlões imitam nomes (ex.: "unitel-promo.net" em vez do site oficial). Passa o dedo/rato sobre o link antes de clicar e desconfia de domínios estranhos (.online, .info, links bit.ly).',
            tip: 'O domínio verdadeiro está SEMPRE antes da primeira "/". Lê da direita para a esquerda.',
          },
          {
            title: 'Urgência e emoção são bandeiras vermelhas',
            body: '"A sua conta expira hoje", "ganhou um prémio", "o seu filho teve um acidente". O objectivo é fazer-te clicar/pagar sem pensar. Entidades sérias não te pressionam assim.',
            tip: 'Quanto mais urgente parecer, mais devagar deves ir.',
          },
          {
            title: 'Na dúvida, verifica pelo canal oficial',
            body: 'Não respondas nem cliques. Vai tu ao site/app oficial ou liga para o número do cartão/contracto. Reporta a mensagem e apaga-a.',
            tip: 'Reportar protege também os teus familiares e vizinhos.',
          },
        ],
        quiz: [
          {
            id: 'q1',
            prompt:
              'Recebes um e-mail de "suporte@unitel-premios.net" a dizer que ganhaste um telemóvel. Qual é o maior sinal de alerta?',
            options: [
              {
                id: 'a',
                text: 'O domínio não é o oficial da Unitel e prometem um prémio inesperado',
                correct: true,
                feedback: 'Certo! Domínio falso + prémio que não pediste = phishing clássico.',
              },
              {
                id: 'b',
                text: 'O e-mail tem um logótipo bonito',
                correct: false,
                feedback: 'Logótipos copiam-se facilmente. O domínio e o pedido é que denunciam a burla.',
              },
              {
                id: 'c',
                text: 'Chegou de manhã',
                correct: false,
                feedback: 'A hora não importa. Foca-te no remetente, no link e no pedido.',
              },
            ],
          },
          {
            id: 'q2',
            prompt: 'Qual é a forma mais segura de confirmar se uma mensagem do teu banco é verdadeira?',
            options: [
              {
                id: 'a',
                text: 'Clicar no link da mensagem e iniciar sessão',
                correct: false,
                feedback: 'Nunca! Esse link pode levar a uma página falsa que rouba a tua senha.',
              },
              {
                id: 'b',
                text: 'Abrir tu a app oficial ou ligar para o número do cartão',
                correct: true,
                feedback: 'Exacto! Usa sempre um canal oficial que tu próprio inicias.',
              },
            ],
          },
          {
            id: 'q3',
            prompt: 'Um "amigo" escreve de um número novo a pedir um código que te vai chegar por SMS. O que fazes?',
            options: [
              {
                id: 'a',
                text: 'Envio o código, é meu amigo',
                correct: false,
                feedback: 'É assim que roubam contas de WhatsApp. NUNCA partilhes códigos de verificação.',
              },
              {
                id: 'b',
                text: 'Não envio e confirmo a identidade por uma chamada de voz',
                correct: true,
                feedback: 'Boa! Códigos de verificação não se partilham com ninguém, nem com amigos.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'senhas',
    title: 'Senhas Fortes',
    emoji: '🔑',
    color: '#ffce3a',
    tagline: 'Cria e guarda senhas que ninguém adivinha',
    available: true,
    lessons: [
      {
        id: 'senhas-101',
        title: 'Senhas que ninguém adivinha',
        summary:
          'Cria senhas fortes, únicas e fáceis de lembrar — e activa a verificação em duas etapas.',
        minutes: 3,
        xp: 60,
        slides: [
          {
            title: 'Tamanho vence complexidade',
            body: 'Uma senha longa é mais difícil de quebrar do que uma curta com símbolos. Usa uma "frase-passe": 3-4 palavras aleatórias, ex.: "Quitanda-Girafa-Kwanza-7".',
            tip: 'Mínimo 12 caracteres. Quanto mais longa, melhor.',
          },
          {
            title: 'Uma senha diferente para cada conta',
            body: 'Se reutilizas a mesma senha em todo o lado, quando UM site é pirateado, perdes TUDO (e-mail, banco, redes sociais). Cada conta importante merece a sua senha.',
            tip: 'Nunca uses a senha do e-mail em mais lado nenhum — é a chave-mestra.',
          },
          {
            title: 'Usa um gestor de senhas',
            body: 'É impossível lembrar dezenas de senhas fortes. Um gestor de senhas (no telemóvel ou navegador) cria-as e guarda-as por ti, em segurança. Só tens de lembrar uma senha-mestra.',
            tip: 'O teu cérebro guarda 1 senha-mestra; o gestor guarda as outras.',
          },
          {
            title: 'Activa a verificação em duas etapas (2FA)',
            body: 'Mesmo que descubram a tua senha, o 2FA pede um segundo código (app ou SMS) para entrar. É a melhor protecção para WhatsApp, e-mail e banco.',
            tip: 'No WhatsApp: Definições → Conta → Verificação em duas etapas.',
          },
        ],
        quiz: [
          {
            id: 'q1',
            prompt: 'Qual destas é a senha mais segura?',
            options: [
              {
                id: 'a',
                text: 'Benfica2024',
                correct: false,
                feedback: 'Curta e previsível (nome + ano). Adivinha-se em segundos.',
              },
              {
                id: 'b',
                text: 'Mukua-Palanca-Chuva-93!',
                correct: true,
                feedback: 'Boa! Longa, com palavras aleatórias — difícil de quebrar e fácil de lembrar.',
              },
              {
                id: 'c',
                text: '123456',
                correct: false,
                feedback: 'É das senhas mais usadas do mundo — e das primeiras que tentam.',
              },
            ],
          },
          {
            id: 'q2',
            prompt: 'Porque é que NÃO deves usar a mesma senha em vários sites?',
            options: [
              {
                id: 'a',
                text: 'Se um site for pirateado, os atacantes entram em todas as tuas outras contas',
                correct: true,
                feedback: 'Exacto! Uma fuga num site compromete tudo o resto.',
              },
              {
                id: 'b',
                text: 'Porque é proibido por lei',
                correct: false,
                feedback: 'Não é proibido — é apenas muito arriscado.',
              },
            ],
          },
          {
            id: 'q3',
            prompt: 'O que faz a verificação em duas etapas (2FA)?',
            options: [
              {
                id: 'a',
                text: 'Pede um segundo código para entrar, mesmo que saibam a tua senha',
                correct: true,
                feedback: 'Certo! É uma segunda fechadura na porta da tua conta.',
              },
              {
                id: 'b',
                text: 'Torna a tua senha mais comprida automaticamente',
                correct: false,
                feedback: 'Não altera a senha — adiciona um segundo passo de verificação.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'redes-sociais',
    title: 'Segurança no WhatsApp & Facebook',
    emoji: '📱',
    color: '#34d399',
    tagline: 'Protege as tuas contas e a tua família',
    available: true,
    lessons: [
      {
        id: 'redes-101',
        title: 'Blinda o teu WhatsApp e Facebook',
        summary:
          'Evita o roubo de conta, controla a tua privacidade e reconhece os golpes mais comuns nas redes.',
        minutes: 3,
        xp: 60,
        slides: [
          {
            title: 'O golpe do código de 6 dígitos',
            body: 'O ataque mais comum ao WhatsApp: alguém regista o teu número noutro telemóvel e a app envia-TE o código de verificação. Depois pedem-te esse código fingindo ser um amigo ou suporte.',
            tip: 'NUNCA partilhes o código de 6 dígitos. Nem com amigos, nem com "suporte".',
          },
          {
            title: 'Liga a verificação em duas etapas',
            body: 'No WhatsApp, activa um PIN próprio (Definições → Conta → Verificação em duas etapas). Mesmo que roubem o código, sem o teu PIN não entram.',
            tip: 'Faz o mesmo no Facebook: Definições → Segurança → Autenticação de dois factores.',
          },
          {
            title: 'Controla quem vê os teus dados',
            body: 'Limita quem vê a tua foto, "visto por último" e estados. No Facebook, revê as publicações como "só amigos" e desconfia de pedidos de amizade de perfis estranhos.',
            tip: 'Menos exposição = menos material para os burlões te enganarem.',
          },
          {
            title: 'Desconfia de "emergências" e dinheiro',
            body: 'Conta clonada de um familiar a pedir transferência urgente? Liga por voz para confirmar. Perfis falsos de figuras públicas a oferecer "investimentos" são burla.',
            tip: 'Pedido de dinheiro inesperado = confirma sempre por outro canal.',
          },
        ],
        quiz: [
          {
            id: 'q1',
            prompt: 'Chega-te um SMS com um código de 6 dígitos do WhatsApp que não pediste, e logo a seguir um "amigo" pede esse código. O que aconteceu?',
            options: [
              {
                id: 'a',
                text: 'Alguém está a tentar roubar a minha conta — não partilho o código',
                correct: true,
                feedback: 'Certo! Esse código é a chave da tua conta. Nunca o partilhes.',
              },
              {
                id: 'b',
                text: 'É normal, envio o código ao meu amigo',
                correct: false,
                feedback: 'É exactamente assim que roubam contas. O verdadeiro amigo nunca precisa do teu código.',
              },
            ],
          },
          {
            id: 'q2',
            prompt: 'Qual é a melhor protecção extra para a tua conta de WhatsApp?',
            options: [
              {
                id: 'a',
                text: 'Activar a verificação em duas etapas com um PIN',
                correct: true,
                feedback: 'Boa! Sem o teu PIN, ninguém regista a tua conta noutro telemóvel.',
              },
              {
                id: 'b',
                text: 'Mudar a foto de perfil com frequência',
                correct: false,
                feedback: 'Não protege a conta. O 2FA é que faz a diferença.',
              },
            ],
          },
          {
            id: 'q3',
            prompt: 'Uma conta com o nome e foto do teu primo pede-te 30.000 Kz "com urgência". O que fazes primeiro?',
            options: [
              {
                id: 'a',
                text: 'Transfiro logo, é o meu primo',
                correct: false,
                feedback: 'Contas clonam-se. Pode não ser ele — confirma antes de enviar.',
              },
              {
                id: 'b',
                text: 'Ligo-lhe por voz para o número que conheço e confirmo',
                correct: true,
                feedback: 'Exacto! Uma chamada de voz desmascara a maioria destes golpes.',
              },
            ],
          },
        ],
      },
    ],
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
